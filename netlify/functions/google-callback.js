import crypto from "node:crypto";

export default async (request) => {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
  const redirectUri =
    process.env.GOOGLE_REDIRECT_URI ||
    "https://jocular-sorbet-c0bc3b.netlify.app/api/auth/callback";
  const sessionSecret = process.env.SESSION_SECRET;

  if (!code) return textResponse("Google did not return an authorization code.", 400);
  if (!clientId || !clientSecret || !sessionSecret) {
    return textResponse("Google sign-in is not fully configured.", 503);
  }

  const tokenResponse = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      code,
      client_id: clientId,
      client_secret: clientSecret,
      redirect_uri: redirectUri,
      grant_type: "authorization_code"
    })
  });
  if (!tokenResponse.ok) return textResponse("Google account verification failed.", 502);

  const tokens = await tokenResponse.json();
  const userResponse = await fetch("https://openidconnect.googleapis.com/v1/userinfo", {
    headers: { Authorization: `Bearer ${tokens.access_token}` }
  });
  if (!userResponse.ok) return textResponse("Could not read the verified Google profile.", 502);

  const profile = await userResponse.json();
  const payload = Buffer.from(JSON.stringify({
    sub: profile.sub,
    name: profile.name,
    email: profile.email,
    picture: profile.picture,
    exp: Date.now() + 7 * 24 * 60 * 60 * 1000
  })).toString("base64url");
  const signature = crypto
    .createHmac("sha256", sessionSecret)
    .update(payload)
    .digest("base64url");

  return new Response(null, {
    status: 302,
    headers: {
      Location: "/",
      "Set-Cookie": `worldlens_session=${payload}.${signature}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${7 * 24 * 60 * 60}`
    }
  });
};

function textResponse(body, status) {
  return new Response(body, {
    status,
    headers: { "Content-Type": "text/plain; charset=utf-8" }
  });
}
