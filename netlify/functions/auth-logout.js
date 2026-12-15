export default async () => {
  return new Response(null, {
    status: 302,
    headers: {
      Location: "/",
      "Set-Cookie": "worldlens_session=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0"
    }
  });
};
