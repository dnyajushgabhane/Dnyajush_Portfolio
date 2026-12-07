import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  website?: unknown; // honeypot field
}

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;
const ipRateLimitMap = new Map<string, RateLimitEntry>();

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const existing = ipRateLimitMap.get(ip);

  if (!existing || now > existing.resetAt) {
    ipRateLimitMap.set(ip, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW_MS,
    });
    return false;
  }

  if (existing.count >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }

  existing.count += 1;
  return false;
}

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  // Honeypot spam trap: silently succeed if bots fill hidden field
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json(
      { success: true, message: "Message received." },
      { status: 200 }
    );
  }

  const clientIp = getClientIp(request);
  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      {
        error:
          "Too many requests. Please wait a few minutes before sending another message.",
      },
      { status: 429 }
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (name.length < 2 || name.length > 100) {
    return NextResponse.json(
      { error: "Name must be between 2 and 100 characters." },
      { status: 400 }
    );
  }

  if (!EMAIL_REGEX.test(email) || email.length > 150) {
    return NextResponse.json(
      { error: "Please provide a valid email address." },
      { status: 400 }
    );
  }

  if (message.length < 10 || message.length > 3000) {
    return NextResponse.json(
      { error: "Message must be between 10 and 3000 characters." },
      { status: 400 }
    );
  }

  const smtpEmail = process.env.SMTP_EMAIL?.trim();
  const smtpAppPassword = process.env.SMTP_APP_PASSWORD?.replace(/\s+/g, "");

  if (!smtpEmail || !smtpAppPassword) {
    console.error(
      "[api/contact] Missing SMTP_EMAIL or SMTP_APP_PASSWORD environment variables."
    );
    return NextResponse.json(
      {
        error:
          "Email service is not configured on the server. Please email dnyajushgabhane@gmail.com directly.",
      },
      { status: 500 }
    );
  }

  const timestamp = new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "short",
  });

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");

  const plainText = [
    `New Portfolio Inquiry`,
    `----------------------`,
    `Name: ${name}`,
    `Email: ${email}`,
    `Timestamp: ${timestamp} IST`,
    ``,
    `Message:`,
    message,
  ].join("\n");

  const htmlTemplate = `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body style="margin:0;padding:24px;background-color:#09090b;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#e4e4e7;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background-color:#111113;border:1px solid #27272a;border-radius:12px;overflow:hidden;">
          <tr>
            <td style="padding:24px 28px;border-bottom:1px solid #27272a;">
              <p style="margin:0 0 6px;font-family:monospace;font-size:11px;letter-spacing:0.1em;text-transform:uppercase;color:#38bdf8;">
                Portfolio Contact Form
              </p>
              <h1 style="margin:0;font-size:20px;font-weight:700;color:#fafafa;">
                New Inquiry from ${safeName}
              </h1>
            </td>
          </tr>
          <tr>
            <td style="padding:24px 28px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-bottom:20px;background-color:#09090b;border:1px solid #27272a;border-radius:8px;">
                <tr>
                  <td style="padding:12px 16px;border-bottom:1px solid #27272a;font-size:13px;">
                    <strong style="color:#a1a1aa;">Sender Name:</strong>
                    <span style="color:#fafafa;margin-left:6px;">${safeName}</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding:12px 16px;border-bottom:1px solid #27272a;font-size:13px;">
                    <strong style="color:#a1a1aa;">Sender Email:</strong>
                    <a href="mailto:${safeEmail}" style="color:#38bdf8;text-decoration:none;margin-left:6px;">${safeEmail}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding:12px 16px;font-size:13px;">
                    <strong style="color:#a1a1aa;">Timestamp:</strong>
                    <span style="color:#d4d4d8;margin-left:6px;">${escapeHtml(timestamp)} IST</span>
                  </td>
                </tr>
              </table>

              <p style="margin:0 0 8px;font-family:monospace;font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:#10b981;">
                Message
              </p>
              <div style="padding:16px;background-color:#09090b;border:1px solid #27272a;border-radius:8px;font-size:14px;line-height:1.65;color:#e4e4e7;">
                ${safeMessage}
              </div>
            </td>
          </tr>
          <tr>
            <td style="padding:16px 28px;border-top:1px solid #27272a;font-size:12px;color:#71717a;">
              Hit <strong>Reply</strong> in Gmail to respond directly to ${safeName} (${safeEmail}).
            </td>
          </tr>
        </table>
      </body>
    </html>
  `;

  try {
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: smtpEmail,
        pass: smtpAppPassword,
      },
    });

    await transporter.sendMail({
      from: `"Portfolio Contact" <${smtpEmail}>`,
      to: "dnyajushgabhane@gmail.com",
      replyTo: email,
      subject: `Portfolio Inquiry from ${name}`,
      text: plainText,
      html: htmlTemplate,
    });

    return NextResponse.json(
      { success: true, message: "Message sent! I will get back to you soon." },
      { status: 200 }
    );
  } catch (error) {
    console.error("[api/contact] Failed to send email via Gmail SMTP:", error);
    return NextResponse.json(
      {
        error:
          "Failed to send message. Please try again later or email dnyajushgabhane@gmail.com directly.",
      },
      { status: 500 }
    );
  }
}
