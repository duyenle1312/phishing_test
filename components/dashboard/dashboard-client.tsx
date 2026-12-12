"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Send,
  Eye,
  LogOut,
  Users,
  Mail,
  CheckCircle2,
  XCircle,
  BarChart3,
} from "lucide-react";
import type { TemplateMeta } from "@/lib/templates";

type Recipient = { email: string; name: string };
type SendResult = {
  email: string;
  status: "sent" | "failed";
  detail?: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Parse one recipient line: "Name <email>" or a bare email. */
function parseRecipientLine(line: string): Recipient | null {
  const trimmed = line.trim();
  if (!trimmed) return null;
  const angle = trimmed.match(/^(.*?)<([^>]+)>$/);
  if (angle) {
    const email = angle[2].trim();
    return EMAIL_RE.test(email) ? { name: angle[1].trim(), email } : null;
  }
  return EMAIL_RE.test(trimmed) ? { name: "", email: trimmed } : null;
}

function parseRecipients(text: string): Recipient[] {
  return text
    .split("\n")
    .map(parseRecipientLine)
    .filter((r): r is Recipient => r !== null);
}

function parseEmails(text: string): string[] {
  return text
    .split(/[\n,]/)
    .map((e) => e.trim())
    .filter((e) => EMAIL_RE.test(e));
}

export default function DashboardClient({
  templates,
  senderEmail,
}: {
  templates: TemplateMeta[];
  senderEmail: string;
}) {
  const router = useRouter();
  const [templateId, setTemplateId] = useState(templates[0]?.id ?? 1);
  const selected = useMemo(
    () => templates.find((t) => t.id === templateId) ?? templates[0],
    [templates, templateId],
  );

  const [subject, setSubject] = useState(selected?.subject ?? "");
  const [fromName, setFromName] = useState(selected?.fromName ?? "");
  const [recipientsText, setRecipientsText] = useState("");
  const [bccText, setBccText] = useState("");

  const [previewHtml, setPreviewHtml] = useState("");
  const [sending, setSending] = useState(false);
  const [results, setResults] = useState<SendResult[] | null>(null);
  const [error, setError] = useState("");

  const recipients = useMemo(() => parseRecipients(recipientsText), [recipientsText]);
  const bcc = useMemo(() => parseEmails(bccText), [bccText]);

  // Reset subject/fromName when the template changes.
  useEffect(() => {
    if (!selected) return;
    setSubject(selected.subject);
    setFromName(selected.fromName);
  }, [selected]);

  // Live preview, using the first recipient (or a sample) for personalisation.
  useEffect(() => {
    const first = recipients[0];
    const email = first?.email || "sample.recipient@rilaglobal.com";
    const name = first?.name || first?.email?.split("@")[0] || "there";
    const params = new URLSearchParams({
      id: String(templateId),
      email,
      name,
    });
    let cancelled = false;
    fetch(`/api/dashboard/preview?${params.toString()}`)
      .then((r) => (r.ok ? r.text() : Promise.reject(new Error("preview"))))
      .then((html) => {
        if (!cancelled) setPreviewHtml(html);
      })
      .catch(() => {
        if (!cancelled) setPreviewHtml("");
      });
    return () => {
      cancelled = true;
    };
  }, [templateId, recipients]);

  async function handleLogout() {
    await fetch("/api/dashboard/logout", { method: "POST" });
    router.push("/dashboard/login");
    router.refresh();
  }

  async function handleSend() {
    setError("");
    setResults(null);
    if (recipients.length === 0) {
      setError("Add at least one valid recipient email.");
      return;
    }
    const total = recipients.length + bcc.length;
    if (
      !confirm(
        `Send the "${selected?.name}" simulation to ${recipients.length} recipient(s)` +
          (bcc.length ? ` (plus ${bcc.length} BCC on each)` : "") +
          `?\n\nThis sends ${recipients.length} real email(s) from ${senderEmail}.`,
      )
    ) {
      return;
    }
    setSending(true);
    try {
      const res = await fetch("/api/dashboard/send", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          templateId,
          subject,
          fromName,
          recipients,
          bcc,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Send failed.");
      } else {
        setResults(data.results as SendResult[]);
      }
    } catch {
      setError("Network error while sending.");
    } finally {
      setSending(false);
    }
  }

  const inputClass =
    "w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  return (
    <div className="mx-auto max-w-6xl px-5 py-10">
      {/* Header */}
      <header className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-blue-600">
            <span className="h-2 w-2 rounded-full bg-blue-500" />
            Security Awareness
          </span>
          <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
            Send a Simulation
          </h1>
          <p className="text-sm text-gray-500">
            Choose a template, add recipients, preview, and send.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
          >
            <BarChart3 className="h-4 w-4" />
            Results
          </Link>
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
          >
            <LogOut className="h-4 w-4" />
            Lock
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Form column */}
        <div className="flex flex-col gap-5">
          {/* Template */}
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Template
            </label>
            <select
              value={templateId}
              onChange={(e) => setTemplateId(Number(e.target.value))}
              className={inputClass}
            >
              {templates.map((t) => (
                <option key={t.id} value={t.id}>
                  #{t.id} — {t.name}
                </option>
              ))}
            </select>
            {selected && (
              <p className="mt-2 text-xs leading-relaxed text-gray-500">
                {selected.description}
              </p>
            )}
          </div>

          {/* From + subject */}
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  From name
                </label>
                <input
                  value={fromName}
                  onChange={(e) => setFromName(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  From address
                </label>
                <input
                  value={senderEmail}
                  readOnly
                  className={`${inputClass} cursor-not-allowed bg-gray-50 text-gray-500`}
                />
              </div>
            </div>
            <div className="mt-4">
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Subject
              </label>
              <input
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          {/* Recipients */}
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <label className="mb-1 flex items-center gap-2 text-sm font-medium text-gray-700">
              <Users className="h-4 w-4 text-gray-400" />
              Recipients
              <span className="ml-auto rounded-full bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700">
                {recipients.length} valid
              </span>
            </label>
            <p className="mb-2 text-xs text-gray-500">
              One per line. Use <code>Name &lt;email&gt;</code> or just an email.
              Each person gets their own personalised tracking link.
            </p>
            <textarea
              value={recipientsText}
              onChange={(e) => setRecipientsText(e.target.value)}
              rows={5}
              placeholder={"Ivanna Ivanova <ivanna@rilaglobal.com>\njohn@rilaglobal.com"}
              className={`${inputClass} font-mono`}
            />
          </div>

          {/* BCC */}
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <label className="mb-1 flex items-center gap-2 text-sm font-medium text-gray-700">
              <Mail className="h-4 w-4 text-gray-400" />
              BCC
              <span className="ml-auto rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-600">
                {bcc.length} valid
              </span>
            </label>
            <p className="mb-2 text-xs text-gray-500">
              Emails only, one per line or comma-separated. Added to{" "}
              <strong>every</strong> message sent.
            </p>
            <textarea
              value={bccText}
              onChange={(e) => setBccText(e.target.value)}
              rows={2}
              placeholder="security-team@rilaglobal.com"
              className={`${inputClass} font-mono`}
            />
          </div>

          {/* Send */}
          <div className="flex flex-col gap-3">
            <button
              onClick={handleSend}
              disabled={sending || recipients.length === 0}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
              {sending
                ? "Sending…"
                : `Send to ${recipients.length} recipient${recipients.length === 1 ? "" : "s"}`}
            </button>
            {error && <p className="text-sm text-red-600">{error}</p>}

            {results && (
              <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
                <p className="mb-3 text-sm font-medium text-gray-700">
                  {results.filter((r) => r.status === "sent").length} sent,{" "}
                  {results.filter((r) => r.status === "failed").length} failed
                </p>
                <ul className="flex flex-col gap-1.5 text-sm">
                  {results.map((r) => (
                    <li key={r.email} className="flex items-start gap-2">
                      {r.status === "sent" ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                      ) : (
                        <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                      )}
                      <span className="text-gray-700">{r.email}</span>
                      {r.detail && (
                        <span className="text-xs text-red-500">— {r.detail}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Preview column */}
        <div className="lg:sticky lg:top-6 lg:self-start">
          <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <div className="flex items-center gap-2 border-b border-gray-100 bg-gray-50 px-4 py-2.5 text-sm font-medium text-gray-600">
              <Eye className="h-4 w-4" />
              Email preview
              <span className="ml-auto text-xs font-normal text-gray-400">
                {recipients[0]?.email ?? "sample recipient"}
              </span>
            </div>
            {previewHtml ? (
              <iframe
                title="Email preview"
                srcDoc={previewHtml}
                className="h-[640px] w-full bg-white"
              />
            ) : (
              <div className="flex h-[640px] items-center justify-center text-sm text-gray-400">
                No preview available.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
