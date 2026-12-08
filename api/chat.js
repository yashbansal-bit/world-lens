export default async function handler(req, res) {
  res.setHeader("Allow", "POST");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const { message = "", country = null } = typeof req.body === "object" ? req.body : {};
  const prompt = String(message).slice(0, 1200);
  if (!prompt) return res.status(400).json({ error: "A message is required" });

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return res.status(200).json({
      answer: `${country ? `${country.name}: ` : ""}Atlas is connected to the local humanities guide. Add OPENAI_API_KEY in Vercel to enable generated answers.`
    });
  }

  const system = `You are Atlas, a factual humanities country guide. Answer clearly and avoid invented claims. Cover geography, history, culture, society, economy, public policy, and political tensions. Keep answers concise and suitable for a student project. ${country ? `The selected country is ${country.name}. Its data: ${JSON.stringify(country)}` : "Ask for the country name when needed."}`;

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
