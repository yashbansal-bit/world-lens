export default async function handler(req, res) {
  res.setHeader("Allow", "POST");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const { message = "", country = null } = typeof req.body === "object" ? req.body : {};
  const prompt = String(message).slice(0, 1200);
  if (!prompt) return res.status(400).json({ error: "A message is required" });

  const countryNames = ["Afghanistan","Albania","Algeria","Andorra","Angola","Antigua and Barbuda","Argentina","Armenia","Australia","Austria","Azerbaijan","Bahamas","Bahrain","Bangladesh","Barbados","Belarus","Belgium","Belize","Benin","Bhutan","Bolivia","Bosnia and Herzegovina","Botswana","Brazil","Brunei","Bulgaria","Burkina Faso","Burundi","Cabo Verde","Cambodia","Cameroon","Canada","Central African Republic","Chad","Chile","China","Colombia","Comoros","Costa Rica","Croatia","Cuba","Cyprus","Czechia","Democratic Republic of the Congo","Denmark","Djibouti","Dominica","Dominican Republic","Ecuador","Egypt","El Salvador","Equatorial Guinea","Eritrea","Estonia","Eswatini","Ethiopia","Fiji","Finland","France","Gabon","Gambia","Georgia","Germany","Ghana","Greece","Grenada","Guatemala","Guinea","Guinea-Bissau","Guyana","Haiti","Honduras","Hungary","Iceland","India","Indonesia","Iran","Iraq","Ireland","Israel","Italy","Ivory Coast","Jamaica","Japan","Jordan","Kazakhstan","Kenya","Kiribati","Kuwait","Kyrgyzstan","Laos","Latvia","Lebanon","Lesotho","Liberia","Libya","Liechtenstein","Lithuania","Luxembourg","Madagascar","Malawi","Malaysia","Maldives","Mali","Malta","Marshall Islands","Mauritania","Mauritius","Mexico","Micronesia","Moldova","Monaco","Mongolia","Montenegro","Morocco","Mozambique","Myanmar","Namibia","Nauru","Nepal","Netherlands","New Zealand","Nicaragua","Niger","Nigeria","North Korea","North Macedonia","Norway","Oman","Pakistan","Palau","Palestine","Panama","Papua New Guinea","Paraguay","Peru","Philippines","Poland","Portugal","Qatar","Republic of the Congo","Romania","Russia","Rwanda","Saint Kitts and Nevis","Saint Lucia","Saint Vincent and the Grenadines","Samoa","San Marino","Sao Tome and Principe","Saudi Arabia","Senegal","Serbia","Seychelles","Sierra Leone","Singapore","Slovakia","Slovenia","Solomon Islands","Somalia","South Africa","South Korea","South Sudan","Spain","Sri Lanka","Sudan","Suriname","Sweden","Switzerland","Syria","Taiwan","Tajikistan","Tanzania","Thailand","Timor-Leste","Togo","Tonga","Trinidad and Tobago","Tunisia","Turkey","Turkmenistan","Tuvalu","Uganda","Ukraine","United Arab Emirates","United Kingdom","United States","Uruguay","Uzbekistan","Vanuatu","Vatican City","Venezuela","Vietnam","Yemen","Zambia","Zimbabwe"];

  const words = prompt.toLowerCase();
  const detectedName = country?.name || countryNames.find(name => words.includes(name.toLowerCase()));
  let countrySummary = null;
  if (detectedName) {
    try {
      const wikiName = encodeURIComponent(detectedName.replace(/ /g, "_"));
      const wikiResponse = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${wikiName}`);
      if (wikiResponse.ok) countrySummary = await wikiResponse.json();
    } catch {
      // Continue with the model or a clear fallback.
    }
  }

  let dataContext = countrySummary ? `Verified overview from Wikipedia: ${countrySummary.extract}` : null;
  if (!process.env.OPENAI_API_KEY) {
    if (/^(hi|hello|hey|good (morning|afternoon|evening))[!.,\s]*$/i.test(prompt)) {
      return res.status(200).json({
        answer: "Hello! I am Atlas. Ask me about any country, compare countries, or ask a general knowledge question."
      });
    }

    const comparisonNames = countryNames.filter(name => words.includes(name.toLowerCase()));
    if (/compare|difference|versus|\bvs\.?\b/i.test(prompt) && comparisonNames.length >= 2) {
      const summaries = [];
      for (const name of comparisonNames.slice(0, 4)) {
        try {
          const response = await fetch(
            `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(name.replace(/ /g, "_"))}`
          );
          if (response.ok) {
            const summary = await response.json();
            summaries.push(`${name}: ${summary.extract}`);
          }
        } catch {}
      }
      if (summaries.length >= 2) {
        return res.status(200).json({ answer: `Comparison:\n\n${summaries.join("\n\n")}` });
      }
    }

    if (countrySummary?.title) {
      return res.status(200).json({
        answer: `${countrySummary.title}: ${countrySummary.extract}`,
        source: countrySummary.content_urls?.desktop?.page || null
      });
    }

    try {
      const searchResponse = await fetch(
        `https://en.wikipedia.org/w/api.php?action=query&list=search&format=json&srsearch=${encodeURIComponent(prompt)}&srlimit=3`
      );
      if (searchResponse.ok) {
        const searchData = await searchResponse.json();
        const result = searchData.query?.search?.[0];
        if (result) {
          const summaryResponse = await fetch(
            `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(result.title.replace(/ /g, "_"))}`
          );
          if (summaryResponse.ok) {
            const summary = await summaryResponse.json();
            return res.status(200).json({
              answer: `${summary.title}: ${summary.extract}`,
              source: summary.content_urls?.desktop?.page || null
            });
          }
        }
      }
    } catch {}

    if (/^(what|who|when|where|why|how)\b/i.test(prompt)) {
      return res.status(200).json({
        answer: "I could not verify a concise answer in the reference sources available to Atlas. Please add more detail or name a country or topic."
      });
    }

    return res.status(200).json({
      answer: "I can help with country information, history, geography, culture, comparisons, and general factual research. Please add more detail to your question."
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
