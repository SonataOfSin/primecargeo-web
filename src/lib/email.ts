import nodemailer from "nodemailer";
import { SITE_CONFIG } from "./config";
import { getSiteSettings } from "./db";

interface EmailPayload {
  to?: string;
  subject: string;
  text: string;
  html?: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function renderBrandedEmailHtml(opts: {
  eyebrow: string;
  heading: string;
  intro?: string;
  rows: Array<{ label: string; value: string }>;
  cta?: { label: string; href: string };
  footerNote?: string;
}): string {
  const rowsHtml = opts.rows
    .filter((r) => r.value && r.value !== "-")
    .map(
      (r) => `
      <tr>
        <td style="padding:12px 0;border-bottom:1px solid #263329;color:#9da996;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;width:36%;vertical-align:top;">
          ${escapeHtml(r.label)}
        </td>
        <td style="padding:12px 0;border-bottom:1px solid #263329;color:#ffffff;font-size:14px;line-height:1.5;vertical-align:top;">
          ${escapeHtml(r.value)}
        </td>
      </tr>`,
    )
    .join("");

  const ctaHtml = opts.cta
    ? `<div style="margin-top:28px;">
        <a href="${escapeHtml(opts.cta.href)}" style="display:inline-block;border-radius:999px;background:#d8ef7b;color:#111712;text-decoration:none;font-size:12px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;padding:14px 26px;">
          ${escapeHtml(opts.cta.label)}
        </a>
      </div>`
    : "";

  return `<!doctype html>
<html lang="en">
<body style="margin:0;padding:0;background:#0e150f;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#ffffff;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#0e150f;padding:36px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background:#1a231c;border:1px solid #263329;">
          <tr>
            <td style="padding:28px 32px;border-bottom:1px solid #263329;">
              <span style="font-family:Georgia,'Times New Roman',serif;font-size:24px;letter-spacing:0.02em;color:#ffffff;">
                PrimeCar<span style="color:#d8ef7b;">Geo</span>
              </span>
              <span style="float:right;font-size:10px;letter-spacing:0.22em;text-transform:uppercase;color:#9da996;padding-top:8px;">
                Tbilisi · Georgia
              </span>
            </td>
          </tr>
          <tr>
            <td style="padding:32px;">
              <p style="margin:0 0 8px 0;font-size:10px;letter-spacing:0.22em;text-transform:uppercase;color:#d8ef7b;">
                ${escapeHtml(opts.eyebrow)}
              </p>
              <h1 style="margin:0 0 14px 0;font-family:Georgia,'Times New Roman',serif;font-size:28px;font-weight:400;line-height:1.2;color:#ffffff;">
                ${escapeHtml(opts.heading)}
              </h1>
              ${
                opts.intro
                  ? `<p style="margin:0 0 24px 0;font-size:14px;line-height:1.65;color:#cfd8c8;">${escapeHtml(opts.intro)}</p>`
                  : ""
              }
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-top:1px solid #263329;">
                ${rowsHtml}
              </table>
              ${ctaHtml}
            </td>
          </tr>
          <tr>
            <td style="padding:20px 32px;border-top:1px solid #263329;background:#0e150f;font-size:12px;color:#9da996;line-height:1.5;">
              ${escapeHtml(
                opts.footerNote ||
                  "PrimeCarGeo Private Chauffeur · Confirmed in writing prior to dispatch · 24/7 Concierge",
              )}
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export async function sendNotificationEmail({ to, subject, text, html }: EmailPayload): Promise<void> {
  const settings = getSiteSettings();
  const recipient = to || process.env.EMAIL_TO || settings.contact_email || SITE_CONFIG.contactEmail;
  const from = process.env.EMAIL_FROM || "PrimeCarGeo Concierge <noreply@primecargeo.com>";
  const resendKey = process.env.RESEND_API_KEY;

  if (resendKey) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ from, to: [recipient], subject, text, ...(html ? { html } : {}) }),
      });
      if (!res.ok) {
        console.warn("[email] Resend returned status", res.status);
      }
      return;
    } catch (err) {
      console.warn("[email] Resend failed:", err);
    }
  }

  const smtpHost = process.env.SMTP_HOST;
  if (smtpHost) {
    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: Number(process.env.SMTP_PORT || 587),
        secure: Number(process.env.SMTP_PORT || 587) === 465,
        auth: process.env.SMTP_USER
          ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS || "" }
          : undefined,
      });
      await transporter.sendMail({ from, to: recipient, subject, text, ...(html ? { html } : {}) });
      return;
    } catch (err) {
      console.warn("[email] SMTP failed:", err);
    }
  }

  console.info(`[notification -> ${recipient}] ${subject}\n${text}`);
}
