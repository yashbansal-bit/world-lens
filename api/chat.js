export default async function handler(req, res) {
  res.setHeader("Allow", "POST");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const { message = "", country = null } = typeof req.body === "object" ? req.body : {};
  const prompt = String(message).slice(0, 1200);
  if (!prompt) return res.status(400).json({ error: "A message is required" });

  let countryData = country;
  if (!countryData) {
    try {
      const countriesResponse = await fetch("https://restcountries.com/v3.1/all?fields=name,capital,region,subregion,population,area,languages,currencies,flags,maps,unMember");
      if (countriesResponse.ok) {
        const countries = await countriesResponse.json();
        const words = prompt.toLowerCase();
        countryData = countries.find(item => {
          const common = item.name?.common?.toLowerCase();
          const official = item.name?.official?.toLowerCase();
          return (common && words.includes(common)) || (official && words.includes(official));
        });
      }
    } catch {
      // Continue with the model and app context if the country dataset is unavailable.
    }
  }

  let dataContext = countryData ? JSON.stringify(countryData) : null;
  if (countryData?.name?.common) {
    dataContext = JSON.stringify({
      name: countryData.name.common,
      officialName: countryData.name.official,
      capital: countryData.capital,
      region: countryData.region,
      subregion: countryData.subregion,
      population: countryData.population,
      area: countryData.area,
      languages: countryData.languages,
      currencies: countryData.currencies,
      unMember: countryData.unMember
    });
  }

  if (!process.env.OPENAI_API_KEY) {
    if (countryData?.name?.common) {
      const name = countryData.name.common;
      const capital = countryData.capital?.join(", ") || "not available";
      const population = countryData.population?.toLocaleString("en-US") || "not available";
      const area = countryData.area ? `${countryData.area.toLocaleString("en-US")} km²` : "not available";
      const languages = countryData.languages ? Object.values(countryData.languages).join(", ") : "not available";
      const region = countryData.region || "not available";
      return res.status(200).json({
        answer: `${name} is in ${region}. Its capital is ${capital}; its population is approximately ${population}; its area is ${area}; and its main languages include ${languages}.`
      });
    }
    return res.status(200).json({
      answer: "Atlas can discuss all 195 countries. Add OPENAI_API_KEY in Vercel for extended explanations, history, policy analysis, and policy briefs."
    });
  }

  const apiKey = process.env.OPENAI_API_KEY;

  const system = `You are Atlas, a factual humanities country guide that knows about every country. Answer clearly and distinguish verified facts from disputed or sensitive claims. Cover geography, history, culture, society, economy, public policy, major events, and political tensions. Keep answers concise, educational, source-aware, and suitable for a student project. ${dataContext ? `Country data: ${dataContext}` : "Identify the country named in the question before answering."}`;

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-4o-mini",
        temperature: 0.4,
        messages: [
          { role: "system", content: system },
          { role: "user", content: prompt }
        ]
      })
    });
    if (!response.ok) {
      const detail = await response.text();
      return res.status(502).json({ error: "The Atlas model request failed", detail });
    }
    const data = await response.json();
    return res.status(200).json({ answer: data.choices?.[0]?.message?.content || "I could not generate a response." });
  } catch (error) {
    return res.status(500).json({ error: "Atlas could not reach the model service" });
  }
}
