// Email template registry — metadata only (no Node APIs), safe to import from
// both client and server. The actual HTML lives in /emails and is read by
// lib/renderTemplate.ts (server-only).

export type TemplateMeta = {
  id: number;
  name: string;
  description: string;
  /** Default subject line (editable in the dashboard). */
  subject: string;
  /** Filename inside the /emails folder. */
  file: string;
  /** Default "from" display name shown to the recipient. */
  fromName: string;
};

export const TEMPLATES: TemplateMeta[] = [
  {
    id: 1,
    name: "Deleted files / Recycle Bin",
    description:
      "Mimics a storage-provider notice warning that recently deleted files will be permanently removed. Urgency + fake restore link.",
    subject: "Action needed: your deleted files will be permanently removed",
    file: "template-1-recycle-bin.html",
    fromName: "Drive Notifications",
  },
  {
    id: 2,
    name: "Google Drive — file shared",
    description:
      'Mimics a Google Drive "A file has been shared with you" notification with an Open button on a spreadsheet card.',
    subject: "A file has been shared with you",
    file: "template-2-google-drive.html",
    fromName: "Google Drive",
  },
];

export function getTemplateMeta(id: number): TemplateMeta | undefined {
  return TEMPLATES.find((t) => t.id === id);
}
