export default function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.url === "/api/auth/login" || req.url === "/login") {
    return res.status(200).json({ ok: true, message: "Login endpoint ready" });
  }

  return res.status(200).json({ status: "ok", service: "student-app-backend" });
}
