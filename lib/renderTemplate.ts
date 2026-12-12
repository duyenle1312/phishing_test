// Server-only: reads an email template's HTML from the /emails folder and
// fills in the per-recipient placeholders. Never import this from a client
// component (it uses the Node fs module).
import fs from "node:fs";
import path from "node:path";
import { getTemplateMeta } from "./templates";

export type RenderVars = {
  /** Full tracking link, e.g. https://host/security-awareness?template_id=1&email=... */
  trackingUrl: string;
  /** Recipient display name shown in the greeting. */
  name: string;
  /** Recipient email address. */
  email: string;
};

/** Escape a value before inserting it into HTML attribute/text context. */
function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Build the tracking URL for a recipient and template. */
export function buildTrackingUrl(templateId: number, email: string): string {
  const base = (
    process.env.NEXT_PUBLIC_APP_URL || "https://rila-notifications.vercel.app"
  ).replace(/\/$/, "");
  return `${base}/security-awareness?template_id=${templateId}&email=${encodeURIComponent(email)}`;
}

/**
 * Render a template's HTML for one recipient.
 * Throws if the template id is unknown.
 */
export function renderTemplate(templateId: number, vars: RenderVars): string {
  const meta = getTemplateMeta(templateId);
  if (!meta) {
    throw new Error(`Unknown template id: ${templateId}`);
  }

  const filePath = path.join(process.cwd(), "emails", meta.file);
  const raw = fs.readFileSync(filePath, "utf8");

  // The tracking URL is already a safe URL we constructed; name/email are
  // user-provided and must be escaped before landing in the HTML.
  return raw
    .split("{{TRACKING_URL}}")
    .join(vars.trackingUrl)
    .split("{{RECIPIENT_NAME}}")
    .join(escapeHtml(vars.name))
    .split("{{RECIPIENT_EMAIL}}")
    .join(escapeHtml(vars.email));
}
