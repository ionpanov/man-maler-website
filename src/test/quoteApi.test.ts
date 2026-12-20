import { afterEach, describe, expect, it, vi } from "vitest";
import availability from "../../api/quote-assistant.js";
import contact from "../../api/contact.js";

const { sendMail } = vi.hoisted(() => ({ sendMail: vi.fn().mockResolvedValue({}) }));
vi.mock("nodemailer", () => ({
  default: { createTransport: () => ({ sendMail }) },
}));

function response() {
  return { setHeader: vi.fn(), status: vi.fn().mockReturnThis(), json: vi.fn(), end: vi.fn() };
}

afterEach(() => {
  vi.unstubAllEnvs();
  vi.clearAllMocks();
});

describe("Quote configuration and existing contact endpoint", () => {
  it("only exposes readiness when mail and optional photo handling are configured", () => {
    const required = ["SMTP_HOST", "SMTP_PORT", "SMTP_USER", "SMTP_PASS", "MAIL_TO", "BLOB_READ_WRITE_TOKEN"];
    for (const key of required) vi.stubEnv(key, key === "SMTP_PORT" ? "587" : "test-only");
    const result = response();
    availability({ method: "GET" }, result);
    expect(result.json).toHaveBeenCalledWith({ enabled: true });
    expect(result.setHeader).toHaveBeenCalledWith("Cache-Control", "no-store");
    for (const key of required) {
      vi.stubEnv(key, "");
      availability({ method: "GET" }, result);
      expect(result.json).toHaveBeenLastCalledWith({ enabled: false });
      vi.stubEnv(key, key === "SMTP_PORT" ? "587" : "test-only");
    }
    expect(sendMail).not.toHaveBeenCalled();
  });

  it("handles a confirmed form payload without contacting an SMTP service", async () => {
    vi.stubEnv("MAIL_TO", "team@example.invalid");
    const result = response();
    const body = {
      name: "Test", email: "test@example.invalid", phone: "00000000",
      services: ["Indvendig maling"], message: "Vægge <test>\nGulvareal 80 m²",
      photos: ["https://example.invalid/rejected", "https://test.public.blob.vercel-storage.com/inquiries/test.jpg"],
    };
    await contact({ method: "POST", body }, result);
    expect(sendMail).toHaveBeenCalledTimes(1);
    expect(sendMail.mock.calls[0][0].to).toBe("team@example.invalid");
    const html = sendMail.mock.calls[0][0].html;
    expect(html).toContain("Vægge &lt;test&gt;");
    expect(html).toContain(body.photos[1]);
    expect(html).not.toContain(body.photos[0]);
    expect(result.json).toHaveBeenCalledWith({ success: true });
  });

  it("rejects incomplete requests", async () => {
    const result = response();
    await contact({ method: "POST", body: {} }, result);
    expect(result.status).toHaveBeenCalledWith(400);
    expect(sendMail).not.toHaveBeenCalled();
  });
});
