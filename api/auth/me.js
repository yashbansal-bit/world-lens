import crypto from "node:crypto";

function sign(value, secret) {
  return crypto.createHmac("sha256", secret).update(value).digest("base64url");
}

export default function handler(req, res) {
  const secret = process.env.SESSION_SECRET;
  const cookie = req.headers.cookie || "";
  const match = cookie.match(/(?:^|;\s*)worldlens_session=([^;]+)/);
  if (!secret || !match) return res.status(200).json({ user: null });

  const [payload, signature] = match[1].split(".");
  if (!payload || !signature || sign(payload, secret) !== signature) {
    return res.status(200).json({ user: null });
  }

  try {
    const user = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    if (!user.exp || user.exp < Date.now()) return res.status(200).json({ user: null });
    return res.status(200).json({ user: { name: user.name, email: user.email, picture: user.picture } });
  } catch {
    return res.status(200).json({ user: null });
  }
}
