import { Resend } from "resend";
import { MAX_MESSAGE_LENGTH, ROLE_OPTIONS } from "@/lib/contact";

/**
 * "Send Us a Message" on /contact.
 *
 * Sends the visitor's message by email through Resend. Settings live in
 * environment variables (local `.env.local` and Vercel):
 * - RESEND_API_KEY      secret key from resend.com (API Keys)
 * - CONTACT_TO_EMAIL    who receives messages, e.g. Luther.Shealy@thepurpleheartproject.org
 * - CONTACT_FROM_EMAIL  sender on PHP's verified domain,
 *                       e.g. Purple Heart Project Website <website@thepurpleheartproject.org>
 * Replies go straight to the visitor (Reply-To).
 */

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_NAME_LENGTH = 100;
const MAX_EMAIL_LENGTH = 254;

function text(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = ((await request.json()) ?? {}) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "invalid_request" }, { status: 400 });
  }

  // Honeypot: real visitors never see or fill the hidden "company" field.
  // Pretend success so bots get no signal.
  if (text(body.company, 200) !== "") {
    return Response.json({ ok: true });
  }

  const firstName = text(body.firstName, MAX_NAME_LENGTH);
  const lastName = text(body.lastName, MAX_NAME_LENGTH);
  const email = text(body.email, MAX_EMAIL_LENGTH + 1);
  const roleInput = text(body.role, 200);
  const role = (ROLE_OPTIONS as readonly string[]).includes(roleInput) ? roleInput : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!email || email.length > MAX_EMAIL_LENGTH || !EMAIL_PATTERN.test(email)) {
    return Response.json({ error: "invalid_email" }, { status: 400 });
  }
  if (!message) {
    return Response.json({ error: "missing_message" }, { status: 400 });
  }
  if (message.length > MAX_MESSAGE_LENGTH) {
    return Response.json({ error: "message_too_long" }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    console.error("Contact form: RESEND_API_KEY, CONTACT_TO_EMAIL or CONTACT_FROM_EMAIL is not set.");
    return Response.json({ error: "not_configured" }, { status: 503 });
  }

  const name = [firstName, lastName].filter(Boolean).join(" ");
  const subject = `Website message from ${name || email}${role ? ` (${role})` : ""}`;

  const rows: [string, string][] = [
    ["Name", name || "(not given)"],
    ["Email", email],
    ["I am a", role || "(not selected)"],
  ];

  const plainText = [
    "New message from the Contact Us form on the Purple Heart Project website.",
    "",
    ...rows.map(([label, value]) => `${label}: ${value}`),
    "",
    "Message:",
    message,
    "",
    "Reply to this email to answer the sender directly.",
  ].join("\n");

  const html = `
    <p>New message from the Contact Us form on the Purple Heart Project website.</p>
    <table cellpadding="4" style="border-collapse:collapse">
      ${rows
        .map(
          ([label, value]) =>
            `<tr><td style="font-weight:bold;vertical-align:top">${escapeHtml(label)}</td><td>${escapeHtml(value)}</td></tr>`,
        )
        .join("")}
    </table>
    <p style="font-weight:bold;margin-bottom:4px">Message:</p>
    <p style="white-space:pre-wrap;margin-top:0">${escapeHtml(message)}</p>
    <p style="color:#555">Reply to this email to answer the sender directly.</p>
  `;

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to: to.split(",").map((address) => address.trim()).filter(Boolean),
      replyTo: email,
      subject,
      text: plainText,
      html,
    });
    if (error) {
      console.error("Contact form: Resend rejected the email:", error);
      return Response.json({ error: "send_failed" }, { status: 502 });
    }
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Contact form: sending failed:", error);
    return Response.json({ error: "send_failed" }, { status: 502 });
  }
}
