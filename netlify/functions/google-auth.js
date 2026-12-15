export default async () => {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const redirectUri =
    process.env.GOOGLE_REDIRECT_URI ||
    "https://jocular-sorbet-c0bc3b.netlify.app/api/auth/callback";

  if (!clientId) {
    return new Response(
      "Google sign-in is not configured yet. GOOGLE_CLIENT_ID is missing.",
      { status: 503, headers: { "Content-Type": "text/plain" } }
    );
  }

  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUri,
    response_type: "code",
    scope: "openid email profile",
    access_type: "online",
    prompt: "select_account"
  });

  return Response.redirect(
    `https://accounts.google.com/o/oauth2/v2/auth?${params}`,
    302
  );
};
