// Guards the /api/admin/* endpoints that Mekabot calls. The bot sends one shared key;
// nothing here knows Telegram exists, so the coupling stays a URL and a secret.
export function authorized(req: Request): boolean {
  const key = process.env.ADMIN_API_KEY;
  if (!key) return false; // unconfigured means closed, never open
  const sent = req.headers.get("x-admin-api-key");
  return Boolean(sent) && sent === key;
}

export const unauthorized = () =>
  Response.json({ ok: false, error: "Unauthorized" }, { status: 401 });