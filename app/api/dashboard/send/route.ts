import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/dashboardAuth";
import { getTemplateMeta } from "@/lib/templates";
import { buildTrackingUrl, renderTemplate } from "@/lib/renderTemplate";

const BREVO_ENDPOINT = "https://api.brevo.com/v3/smtp/email";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const runtime = "nodejs";

type Recipient = { email: string; name: string };

export async function POST(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const apiKey = process.env.BREVO_API_KEY;
  const senderEmail = process.env.BREVO_SENDER_EMAIL || "hello@rilaglobal.com";
  if (!apiKey) {
    return NextResponse.json(
      { error: "BREVO_API_KEY is not configured on the server." },
      { status: 500 },
    );
  }

  let body: any;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const templateId = Number(body?.templateId);
  const meta = getTemplateMeta(templateId);
  if (!meta) {
    return NextResponse.json({ error: "Unknown template." }, { status: 400 });
  }

  const subject =
    typeof body?.subject === "string" && body.subject.trim()
      ? body.subject.trim()
      : meta.subject;
  const fromName =
    typeof body?.fromName === "string" && body.fromName.trim()
      ? body.fromName.trim()
      : meta.fromName;

  const recipients: Recipient[] = Array.isArray(body?.recipients)
    ? body.recipients
        .map((r: any) => ({
          email: String(r?.email ?? "").trim(),
          name: String(r?.name ?? "").trim(),
        }))
        .filter((r: Recipient) => EMAIL_RE.test(r.email))
    : [];

  const bcc: string[] = Array.isArray(body?.bcc)
    ? body.bcc.map((e: any) => String(e).trim()).filter((e: string) => EMAIL_RE.test(e))
    : [];

  if (recipients.length === 0) {
    return NextResponse.json(
      { error: "No valid recipient email addresses." },
      { status: 400 },
    );
  }

  const bccField = bcc.length > 0 ? bcc.map((email) => ({ email })) : undefined;

  const results: { email: string; status: "sent" | "failed"; detail?: string }[] = [];

  for (const recipient of recipients) {
    const name = recipient.name || recipient.email.split("@")[0];
    try {
      const htmlContent = renderTemplate(templateId, {
        trackingUrl: buildTrackingUrl(templateId, recipient.email),
        name,
        email: recipient.email,
      });

      const res = await fetch(BREVO_ENDPOINT, {
        method: "POST",
        headers: {
          "api-key": apiKey,
          "content-type": "application/json",
          accept: "application/json",
        },
        body: JSON.stringify({
          sender: { name: fromName, email: senderEmail },
          to: [{ email: recipient.email, name }],
          ...(bccField ? { bcc: bccField } : {}),
          subject,
          htmlContent,
        }),
      });

      if (res.ok) {
        results.push({ email: recipient.email, status: "sent" });
      } else {
        const text = await res.text();
        results.push({
          email: recipient.email,
          status: "failed",
          detail: `Brevo ${res.status}: ${text.slice(0, 200)}`,
        });
      }
    } catch (err) {
      results.push({
        email: recipient.email,
        status: "failed",
        detail: err instanceof Error ? err.message : "Send error",
      });
    }
  }

  const sent = results.filter((r) => r.status === "sent").length;
  return NextResponse.json({
    sent,
    failed: results.length - sent,
    bccCount: bcc.length,
    results,
  });
}
