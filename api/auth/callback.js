import crypto from "node:crypto";

function sign(value, secret) {
  return crypto.createHmac("sha256", secret).update(value).digest("base64url");
}

export default async function handler(req, res) {
  const { code } = req.query;
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
  const redirectUri = process.env.GOOGLE_REDIRECT_URI;
  const sessionSecret = process.env.SESSION_SECRET;

  if (!code) return res.status(400).send("Google did not return an authorization code.");
  if (!clientId || !clientSecret || !redirectUri || !sessionSecret) {
    return res.status(503).send("Google sign-in is not fully configured.");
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
  if (!tokenResponse.ok) return res.status(502).send("Google account verification failed.");

  const tokens = await tokenResponse.json();
  const response = await fetch("https://openidconnect.googleapis.com/v1/userinfo", {
    headers: { Authorization: `Bearer ${tokens.access_token}` }
  });
  if (!response.ok) return res.status(502).send("Could not read the verified Google profile.");

  const profile = await response.json();
  const payload = Buffer.from(JSON.stringify({
    sub: profile.sub,
    name: profile.name,
    email: profile.email,
    picture: profile.picture,
    exp: Date.now() + 7 * 24 * 60 * 60 * 1000
  })).toString("base64url");
  const signature = sign(payload, sessionSecret);

  res.setHeader("Set-Cookie", `worldlens_session=${payload}.${signature}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${7 * 24 * 60 * 60}`);
  res.redirect(302, "/");
}
