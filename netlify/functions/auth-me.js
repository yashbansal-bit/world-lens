import crypto from "node:crypto";

export default async (request) => {
  const sessionSecret = process.env.SESSION_SECRET;
  const cookie = request.headers.get("cookie") || "";
  const match = cookie.match(/(?:^|;\s*)worldlens_session=([^;]+)/);
  if (!sessionSecret || !match) return jsonResponse({});

  const [payload, signature] = match[1].split(".");
  if (!payload || !signature) return jsonResponse({});

  const expected = crypto
    .createHmac("sha256", sessionSecret)
    .update(payload)
    .digest("base64url");
  if (
    Buffer.from(signature).length !== Buffer.from(expected).length ||
    !crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected))
  ) {
    return jsonResponse({});
  }

  try {
    const user = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    if (!user.exp || user.exp < Date.now()) return jsonResponse({});
    return jsonResponse({ user });
  } catch {
    return jsonResponse({});
  }
};

function jsonResponse(body) {
  return new Response(JSON.stringify(body), {
    status: 200,
    headers: { "Content-Type": "application/json" }
  });
}
