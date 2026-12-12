import { Suspense, type ReactNode } from "react";
import {
  ShieldCheck,
  ShieldAlert,
  AlertTriangle,
  Clock,
  Gavel,
  Link2,
  AtSign,
  Users,
  Fish,
  Target,
  Crown,
  Mail,
  Hand,
  Eye,
  PhoneCall,
  KeyRound,
  Paperclip,
  Gift,
  UserX,
  SpellCheck,
  MessageSquareText,
  QrCode,
  BellRing,
  AudioLines,
  Siren,
  LockKeyhole,
  Fingerprint,
  Flag,
  Lightbulb,
  BadgeAlert,
} from "lucide-react";
import TemplateClues from "./awareness/template-clues";
import PhishQuiz from "./awareness/phish-quiz";

const CONTACT_EMAIL = "tsvetta@rilaglobal.com";

const takeaways = [
  {
    icon: Hand,
    title: "Pause",
    text: "Urgency is the attacker's main tool. A few seconds of doubt beats a quick click.",
  },
  {
    icon: Eye,
    title: "Inspect",
    text: "Check the sender's full address and hover over links before you trust them.",
  },
  {
    icon: PhoneCall,
    title: "Verify",
    text: "Unsure? Confirm through a channel you already trust, never by replying.",
  },
];

const consequences = [
  {
    title: "Your password gets stolen",
    text: "The link usually opens a perfect copy of a login page. Whatever you type goes straight to the attacker, who can then read your email, files and chats.",
  },
  {
    title: "Malware gets onto your device",
    text: 'A "document" can install software that records keystrokes, encrypts files for ransom, or quietly spreads to colleagues.',
  },
  {
    title: "Your account is used against your colleagues",
    text: "Your account becomes a trusted sender. Attackers use it to phish your contacts, send fake invoices or redirect payments.",
  },
];

const warningSigns = [
  {
    icon: Clock,
    title: "Urgency or fear",
    text: '"Your account will be closed in 24 hours." Deadlines are there to stop you thinking it through.',
  },
  {
    icon: Gavel,
    title: "Accusations or threats",
    text: '"Unusual activity detected" or "you violated policy". These push you to defend yourself quickly instead of checking.',
  },
  {
    icon: AtSign,
    title: "Sender doesn't match",
    text: 'The display name says "Google" or a colleague, but the address behind it is a different or lookalike domain.',
  },
  {
    icon: Link2,
    title: "Links that go somewhere else",
    text: "The text says one thing, but hovering (or long-pressing on mobile) shows a different URL.",
  },
  {
    icon: KeyRound,
    title: "Asks for credentials or codes",
    text: "Legitimate services never ask for your password or MFA code by email, chat or phone.",
  },
  {
    icon: Paperclip,
    title: "Unexpected attachments",
    text: "Be wary of .zip, .html, .exe and Office files asking you to \"enable content\", especially from someone you weren't expecting.",
  },
  {
    icon: Gift,
    title: "Too good to be true",
    text: "Refunds, prizes, bonuses or a surprise invoice to \"review\" all play on curiosity or greed.",
  },
  {
    icon: SpellCheck,
    title: "Small inconsistencies",
    text: "Generic greetings, odd formatting, mixed branding or slightly wrong logos. AI has made typos rarer, so don't rely on spelling alone.",
  },
];

const ifYouClicked = [
  {
    title: "Stop",
    text: "Close the page. Don't enter anything else and don't open any downloaded file.",
  },
  {
    title: "Change your password if you typed it",
    text: "Open a new tab, go to the real site yourself, and change the password there and anywhere else you use it.",
  },
  {
    title: "Disconnect if you opened a file",
    text: "Turn off Wi-Fi or unplug the network cable so malware can't spread, and leave the device as it is for IT.",
  },
  {
    title: "Report it right away",
    text: `Email ${CONTACT_EMAIL} with what happened. Minutes matter, and reporting is never held against you.`,
  },
];

const habits = [
  {
    icon: Fingerprint,
    title: "Turn on multi-factor authentication",
    text: "Even if your password is stolen, the attacker still needs your second factor. Passkeys and authenticator apps are the strongest options.",
  },
  {
    icon: LockKeyhole,
    title: "Use a password manager",
    text: "It only autofills on the real domain. If it won't fill in your password, that's a strong sign the site is fake.",
  },
  {
    icon: Mail,
    title: "Go direct, not through the link",
    text: "Got a notice about your Drive, bank or HR portal? Type the address or use your bookmark instead.",
  },
  {
    icon: Flag,
    title: "Report anything that looks off",
    text: "One report can protect the whole team. False alarms are fine; it's always better to ask.",
  },
];

const attackTypes = [
  {
    icon: Users,
    title: "Social engineering",
    text: "Manipulating people, not systems, to give up access or information, by email, phone, chat or in person.",
  },
  {
    icon: Fish,
    title: "Phishing",
    text: "Mass emails pretending to be a trusted brand to steal logins, payment details or install malware.",
  },
  {
    icon: Target,
    title: "Spear phishing",
    text: "A tailored attack using real names, projects or colleagues (often from LinkedIn) to look legitimate.",
  },
  {
    icon: Crown,
    title: "CEO fraud / BEC",
    text: "Impersonating an executive or supplier to get money transferred, bank details changed or data sent.",
  },
  {
    icon: MessageSquareText,
    title: "Smishing & vishing",
    text: 'Phishing by SMS, WhatsApp or phone call, e.g. a fake "bank fraud team" or "IT helpdesk".',
  },
  {
    icon: QrCode,
    title: "Quishing",
    text: "A QR code in an email, poster or parking meter that hides a malicious link your scanner won't show in full.",
  },
  {
    icon: BellRing,
    title: "MFA fatigue",
    text: "Sending sign-in prompts again and again until the victim taps \"Approve\" just to make them stop.",
  },
  {
    icon: AudioLines,
    title: "AI voice & deepfakes",
    text: "Cloned voices or video of a manager asking for an urgent favour. Always verify unusual requests.",
  },
];

function SectionHeading({
  icon,
  title,
  subtitle,
}: {
  icon: ReactNode;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-6 text-center">
      <div className="flex items-center justify-center gap-2">
        {icon}
        <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
          {title}
        </h2>
      </div>
      {subtitle && (
        <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-600">
          {subtitle}
        </p>
      )}
    </div>
  );
}

/** Visual breakdown of a deceptive URL, showing which part is the real domain. */
function UrlAnatomy() {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
      <p className="text-sm text-slate-600">
        Find the first single <code className="rounded bg-slate-100 px-1">/</code>{" "}
        after <code className="rounded bg-slate-100 px-1">https://</code>. The
        two words just before it (the{" "}
        <strong className="text-slate-900">registered domain</strong>) show who
        really owns the site. Everything to its left can be made up by the
        attacker.
      </p>

      <div className="mt-5 overflow-x-auto rounded-lg bg-slate-900 px-4 py-4 font-mono text-sm sm:text-base">
        <span className="text-slate-400">https://</span>
        <span className="text-amber-300">drive.google.com.</span>
        <span className="rounded bg-red-500/20 px-1 font-bold text-red-300 ring-1 ring-red-400/50">
          share-docs.net
        </span>
        <span className="text-slate-400">/login?file=Q3-report</span>
      </div>
      <div className="mt-3 grid gap-2 text-xs sm:grid-cols-3 sm:text-sm">
        <p className="flex items-start gap-2 text-slate-600">
          <span className="mt-1.5 h-2 w-2 flex-shrink-0 rounded-full bg-amber-400" />
          <span>
            <strong className="text-slate-900">Decoy:</strong> looks like
            Google, but it's only a subdomain the attacker chose.
          </span>
        </p>
        <p className="flex items-start gap-2 text-slate-600">
          <span className="mt-1.5 h-2 w-2 flex-shrink-0 rounded-full bg-red-500" />
          <span>
            <strong className="text-slate-900">Real owner:</strong>{" "}
            share-docs.net, which isn't Google.
          </span>
        </p>
        <p className="flex items-start gap-2 text-slate-600">
          <span className="mt-1.5 h-2 w-2 flex-shrink-0 rounded-full bg-slate-400" />
          <span>
            <strong className="text-slate-900">Path:</strong> can say anything
            and proves nothing.
          </span>
        </p>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-slate-200 p-4 text-sm">
          <p className="font-semibold text-slate-900">On a computer</p>
          <p className="mt-1 text-slate-600">
            Hover your mouse over the link or button without clicking. The real
            address appears in the bottom corner of the window.
          </p>
        </div>
        <div className="rounded-lg border border-slate-200 p-4 text-sm">
          <p className="font-semibold text-slate-900">On a phone</p>
          <p className="mt-1 text-slate-600">
            Press and hold the link to preview the address. Check the sender by
            tapping their name to see the full email address.
          </p>
        </div>
      </div>

      <p className="mt-5 flex items-start gap-2 rounded-lg bg-amber-50 p-3 text-sm text-amber-900">
        <BadgeAlert className="mt-0.5 h-4 w-4 flex-shrink-0" />
        <span>
          Watch for lookalikes too:{" "}
          <code className="font-semibold">rnicrosoft.com</code> (rn, not m),{" "}
          <code className="font-semibold">g00gle.com</code> (zeros), or{" "}
          <code className="font-semibold">rilaglobaI.com</code> (capital I, not
          l). A padlock icon only means the connection is encrypted. It doesn't
          mean the site is safe.
        </span>
      </p>
    </div>
  );
}

const CyberSecurityInfo = () => {
  return (
    <div className="w-full min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 px-4 py-10 sm:py-16">
      <div className="mx-auto max-w-4xl">
        {/* Hero */}
        <div className="overflow-hidden rounded-2xl bg-white shadow-xl ring-1 ring-slate-200">
          <div className="bg-gradient-to-r from-red-600 to-orange-500 px-6 py-10 text-center sm:px-10">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white/20 ring-4 ring-white/30">
              <ShieldAlert className="h-9 w-9 text-white" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              You&apos;re lucky! This could have been a phishing email&hellip;
            </h1>
            <p className="mx-auto mt-3 max-w-xl text-sm text-white/90 sm:text-base">
              No harm done, but take 3 minutes to learn how to spot the next one.
            </p>
          </div>

          <div className="space-y-5 px-6 py-8 sm:px-10">
            <p className="text-base leading-relaxed text-slate-600">
              The email you just clicked is part of an authorised phishing
              simulation run by{" "}
              <strong className="font-semibold text-slate-900">
                RILA GLOBAL CONSULTING
              </strong>
              . Real attackers send emails like this every day, and a single
              click is often all they need. This page shows what to look out
              for so you can recognise and stop these attacks.
            </p>

            <div className="flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4">
              <ShieldCheck className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-600" />
              <p className="text-sm font-medium text-green-800">
                There is no danger to you, your data or your device. Nothing
                was installed and nothing you typed was collected. The
                simulation is for training purposes only.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {takeaways.map(({ icon: Icon, title, text }) => (
                <div
                  key={title}
                  className="rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200"
                >
                  <div className="flex items-center gap-2">
                    <Icon className="h-5 w-5 text-red-600" />
                    <h3 className="font-semibold text-slate-900">{title}</h3>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Template-specific clues (only when we know which email was clicked) */}
        <Suspense fallback={null}>
          <TemplateClues />
        </Suspense>

        {/* Why it matters */}
        <section className="mt-12">
          <SectionHeading
            icon={<Siren className="h-6 w-6 text-red-600" />}
            title="If this had been real…"
            subtitle="Verizon's 2024 Data Breach Investigations Report found that 68% of breaches involved a human element, such as someone clicking a link or being tricked. Here is what one click can lead to:"
          />
          <div className="grid gap-4 sm:grid-cols-3">
            {consequences.map(({ title, text }, i) => (
              <div
                key={title}
                className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200"
              >
                <span className="text-2xl font-bold text-red-200">
                  0{i + 1}
                </span>
                <h3 className="mt-1 font-semibold text-slate-900">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Reading links */}
        <section className="mt-12">
          <SectionHeading
            icon={<Link2 className="h-6 w-6 text-blue-700" />}
            title="Learn to read a link"
            subtitle="This is the most useful skill for spotting phishing, and it takes about 5 seconds."
          />
          <UrlAnatomy />
        </section>

        {/* Warning signs */}
        <section className="mt-12">
          <SectionHeading
            icon={<AlertTriangle className="h-6 w-6 text-red-600" />}
            title="8 warning signs of a phishing message"
            subtitle="One sign is a reason to slow down. Two or more mean you should stop and verify before doing anything."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {warningSigns.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="flex gap-4 rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200 transition hover:shadow-md hover:ring-red-200"
              >
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-red-50">
                  <Icon className="h-5 w-5 text-red-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    {text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Quiz */}
        <section className="mt-12">
          <SectionHeading
            icon={<Lightbulb className="h-6 w-6 text-amber-500" />}
            title="Test yourself: spot the phish"
            subtitle="Four quick scenarios. Pick an answer to see the explanation."
          />
          <PhishQuiz />
        </section>

        {/* What to do */}
        <section className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-red-200">
            <div className="flex items-center gap-2">
              <UserX className="h-6 w-6 text-red-600" />
              <h2 className="text-lg font-bold text-slate-900 sm:text-xl">
                Clicked a real one? Act fast
              </h2>
            </div>
            <ol className="mt-5 space-y-4">
              {ifYouClicked.map(({ title, text }, i) => (
                <li key={title} className="flex gap-3">
                  <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-red-600 text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold text-slate-900">{title}</h3>
                    <p className="mt-0.5 text-sm leading-relaxed text-slate-600">
                      {text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-green-200">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-6 w-6 text-green-600" />
              <h2 className="text-lg font-bold text-slate-900 sm:text-xl">
                Habits that protect you
              </h2>
            </div>
            <ul className="mt-5 space-y-4">
              {habits.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex gap-3">
                  <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-green-50">
                    <Icon className="h-4 w-4 text-green-700" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">{title}</h3>
                    <p className="mt-0.5 text-sm leading-relaxed text-slate-600">
                      {text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Glossary */}
        <section className="mt-12">
          <SectionHeading
            icon={<ShieldCheck className="h-6 w-6 text-blue-700" />}
            title="Know the attack types"
            subtitle="Phishing doesn't only happen by email. The same tricks show up in texts, calls, QR codes and even video calls."
          />
          <div className="grid gap-3 sm:grid-cols-2">
            {attackTypes.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="flex gap-3 rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-200"
              >
                <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-blue-50">
                  <Icon className="h-5 w-5 text-blue-700" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">{title}</h3>
                  <p className="mt-0.5 text-sm leading-relaxed text-slate-600">
                    {text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact CTA */}
        <div className="mt-12 flex flex-col items-center gap-3 rounded-2xl bg-slate-900 px-6 py-8 text-center sm:flex-row sm:justify-center sm:gap-4">
          <Mail className="h-6 w-6 flex-shrink-0 text-slate-300" />
          <p className="text-sm text-slate-200 sm:text-base">
            Have a question or suspect an email is phishing? Email{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-semibold text-white underline decoration-slate-500 underline-offset-4 transition hover:decoration-white"
            >
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default CyberSecurityInfo;
