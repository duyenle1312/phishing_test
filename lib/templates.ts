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
  /**
   * Shown on the /security-awareness landing page to people who clicked this
   * template: what it pretended to be and the specific clues that gave it away.
   */
  disguise: string;
  redFlags: { title: string; detail: string }[];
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
    disguise: "a cloud-storage warning that your deleted files were about to be permanently removed",
    redFlags: [
      {
        title: "A deadline designed to rush you",
        detail:
          '"Permanently removed after 3 days" is there to make you act before you think. Real services rarely email you about routine trash clean-up, and they never need you to act within minutes.',
      },
      {
        title: "Something you didn't do",
        detail:
          'The email claimed you "deleted a large number of files". If you can\'t remember doing that, treat it as a red flag rather than a reason to panic. Open Drive yourself to check; don\'t use the link.',
      },
      {
        title: "A sender name with no real address behind it",
        detail:
          'The sender was shown as "Drive Notifications", but the actual address was not @google.com. Anyone can set any display name. Always expand the sender to see the full address.',
      },
      {
        title: "The link went somewhere else",
        detail:
          "Hovering over (or long-pressing) the Recycle Bin link showed a domain that has nothing to do with Google. A genuine Drive link points to drive.google.com.",
      },
      {
        title: "Mixed-up branding",
        detail:
          "A Google Drive logo paired with Microsoft-style fonts and colours is a sign the email was put together from copied pieces. Small inconsistencies like this are worth noticing.",
      },
    ],
  },
  {
    id: 2,
    name: "Google Drive — file shared",
    description:
      'Mimics a Google Drive "A file has been shared with you" notification with an Open button on a spreadsheet card.',
    subject: "A file has been shared with you",
    file: "template-2-google-drive.html",
    fromName: "Google Drive",
    disguise: "a Google Drive notification that a colleague had shared a file with you",
    redFlags: [
      {
        title: "A familiar name used to win your trust",
        detail:
          "It showed a real colleague's name and email address inside the message, but that address appeared in the body, not as the sender. This is spear phishing: attackers research your organisation so the message feels routine. A familiar name is not proof the message is real.",
      },
      {
        title: "The wrong sending address",
        detail:
          'Genuine Drive shares come from a Google address (e.g. drive-shares-dm-noreply@google.com). This one only had "Google Drive" as the display name, and the address behind it was not Google\'s.',
      },
      {
        title: "Pressure to open it now",
        detail:
          '"Review it before access expires" adds urgency that real share notifications don\'t have. A shared file normally stays shared until the owner changes it.',
      },
      {
        title: "A file you weren't expecting",
        detail:
          "Did you expect a spreadsheet from this person? If not, ask them on Slack, Teams or by phone before opening it. Don't reply to the email.",
      },
      {
        title: "The link didn't lead to Google",
        detail:
          "Hovering over the file card showed a URL outside drive.google.com. Safer still: open Drive yourself and look in \"Shared with me\". If the file is real, it will be there.",
      },
    ],
  },
];

export function getTemplateMeta(id: number): TemplateMeta | undefined {
  return TEMPLATES.find((t) => t.id === id);
}
