// Fail closed. The browser only needs a boolean, never server configuration.
export default function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "GET") return res.status(405).end();

  const required = ["SMTP_HOST", "SMTP_PORT", "SMTP_USER", "SMTP_PASS", "MAIL_TO", "BLOB_READ_WRITE_TOKEN"];
  const enabled = required.every((key) => Boolean(process.env[key]?.trim()))
    && Number(process.env.SMTP_PORT) > 0;
  return res.status(200).json({ enabled });
}
