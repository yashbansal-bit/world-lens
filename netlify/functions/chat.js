export default async (request) => {
  if (request.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { "Content-Type": "application/json" }
    });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    body = {};
  }

  const prompt = String(body.message || "").trim().slice(0, 1200);
  if (!prompt) {
    return new Response(JSON.stringify({ error: "A message is required" }), {
      status: 400,
      headers: { "Content-Type": "application/json" }
    });
  }

  const apiKey = process.env.NETLIFY_AI_GATEWAY_KEY || process.env.OPENAI_API_KEY;
  const apiBaseUrl = process.env.OPENAI_BASE_URL || process.env.NETLIFY_AI_GATEWAY_URL;

  let sourceContext = "";
  let sourceUrl = null;
  try {
    const search = await fetch(
      `https://en.wikipedia.org/w/api.php?action=query&list=search&format=json&srsearch=${encodeURIComponent(prompt)}&srlimit=3`
    );
    if (search.ok) {
      const searchData = await search.json();
      const summaries = [];
      for (const result of (searchData.query?.search || []).slice(0, 3)) {
        const summaryResponse = await fetch(
          `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(result.title.replace(/ /g, "_"))}`
        );
        if (!summaryResponse.ok) continue;
        const summary = await summaryResponse.json();
        summaries.push(`${summary.title}: ${summary.extract}`);
        sourceUrl ||= summary.content_urls?.desktop?.page || null;
      }
      if (summaries.length) {
        sourceContext = `\n\nReference summaries:\n${summaries.join("\n\n")}`;
      }
    }
  } catch {}

  if (!apiKey) {
    if (/^(hi|hello|hey|good (morning|afternoon|evening))[!.,\s]*$/i.test(prompt)) {
      return jsonResponse("Hello! I am Atlas. Ask me about any country, compare countries, or ask a general knowledge question.");
    }

    const wikiName = prompt.match(/\b[A-Z][a-z]+(?:[ -][A-Z][a-z]+)*\b/g)?.[0];
    if (wikiName) {
      try {
        const response = await fetch(
          `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(wikiName.replace(/ /g, "_"))}`
        );
        if (response.ok) {
          const summary = await response.json();
          return jsonResponse(`${summary.title}: ${summary.extract}`, summary.content_urls?.desktop?.page);
        }
      } catch {}
    }

    return jsonResponse("I can help with country information, history, geography, culture, comparisons, and general factual research. Please add more detail to your question.");
  }

  try {
    const endpoint = apiBaseUrl
      ? `${apiBaseUrl.replace(/\/$/, "")}/v1/chat/completions`
      : "https://api.openai.com/v1/chat/completions";
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-6.1-sol",
        messages: [
          {
            role: "system",
            content: `You are Atlas, a helpful general-purpose AI assistant and global knowledge guide. Answer every legitimate question directly, including questions unrelated to countries. Use complete, accurate knowledge and explain complex topics clearly. Distinguish facts from opinions, cite the supplied reference when useful, and ask a clarifying question only when the request is genuinely ambiguous. Do not say the topic is outside your scope. ${sourceContext}`
          },
          { role: "user", content: prompt }
        ]
      })
    });

    if (!response.ok) {
      const detail = await response.text();
      return new Response(JSON.stringify({ error: "The Atlas model request failed", detail }), {
        status: 502,
        headers: { "Content-Type": "application/json" }
      });
    }

    const data = await response.json();
    return jsonResponse(
      data.choices?.[0]?.message?.content || "I could not generate a response.",
      sourceUrl
    );
  } catch {
    return new Response(JSON.stringify({ error: "Atlas could not reach the model service" }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
};

function jsonResponse(answer, source = null) {
  return new Response(JSON.stringify({ answer, source }), {
    status: 200,
    headers: { "Content-Type": "application/json" }
  });
}
