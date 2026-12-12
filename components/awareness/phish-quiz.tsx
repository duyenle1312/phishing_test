"use client";

import { useState } from "react";
import { CheckCircle2, XCircle, RotateCcw } from "lucide-react";

type Question = {
  prompt: string;
  /** Shown in a monospace box, e.g. a URL or sender line. */
  sample?: string;
  options: string[];
  answer: number;
  explanation: string;
};

const QUESTIONS: Question[] = [
  {
    prompt: "Which of these links actually takes you to Google Drive?",
    options: [
      "https://drive.google.com.share-docs.net/file/123",
      "https://drive.google.com/file/d/123",
      "https://google-drive-secure.com/file/123",
    ],
    answer: 1,
    explanation:
      'The real domain is the part just before the first single "/". In the first link that is share-docs.net, and "drive.google.com" is only a decoy prefix. The third is a lookalike domain that Google doesn\'t own.',
  },
  {
    prompt:
      "You get this email asking you to reset your password within 24 hours. Is it safe?",
    sample: "IT Support <it-support@rilaglobaI.com>",
    options: ["Yes, it's from our own domain", "No, it's a phishing attempt"],
    answer: 1,
    explanation:
      'Look closely: "rilaglobaI" ends in a capital I, not a lowercase l. Lookalike domains swap similar characters (I/l, rn/m, 0/o). Also, IT teams don\'t ask you to reset passwords through an email link.',
  },
  {
    prompt:
      "Your CEO messages you on WhatsApp from a new number: \"In a meeting, need you to buy gift cards for a client urgently. Keep this between us.\" What do you do?",
    options: [
      "Buy them quickly, since it's the CEO",
      "Reply and ask what the gift cards are for",
      "Contact the CEO through a channel you already know and trust",
    ],
    answer: 2,
    explanation:
      "This is classic CEO fraud: authority, urgency and secrecy together. Replying keeps you talking to the scammer. Check with the person through a number or channel you already had.",
  },
  {
    prompt:
      "Your phone keeps showing sign-in approval requests (MFA prompts) that you didn't start. What should you do?",
    options: [
      "Approve one so they stop",
      "Deny them, change your password, and report it",
      "Ignore them",
    ],
    answer: 1,
    explanation:
      "Unexpected MFA prompts mean someone already has your password and is hoping you'll tap \"Approve\" to make them stop (\"MFA fatigue\"). Deny them, change the password right away, and tell IT.",
  },
];

export default function PhishQuiz() {
  const [picked, setPicked] = useState<(number | null)[]>(() =>
    QUESTIONS.map(() => null),
  );

  const answered = picked.filter((p) => p !== null).length;
  const correct = picked.filter((p, i) => p === QUESTIONS[i].answer).length;

  const choose = (q: number, option: number) =>
    setPicked((prev) =>
      prev[q] !== null ? prev : prev.map((p, i) => (i === q ? option : p)),
    );

  return (
    <div className="space-y-4">
      {QUESTIONS.map((q, qi) => {
        const choice = picked[qi];
        const done = choice !== null;
        return (
          <div
            key={q.prompt}
            className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200"
          >
            <p className="font-medium text-slate-900">
              <span className="mr-2 text-slate-400">{qi + 1}.</span>
              {q.prompt}
            </p>
            {q.sample && (
              <p className="mt-3 rounded-md bg-slate-100 px-3 py-2 font-mono text-sm text-slate-800">
                {q.sample}
              </p>
            )}
            <div className="mt-4 grid gap-2">
              {q.options.map((opt, oi) => {
                const isAnswer = oi === q.answer;
                const isChoice = oi === choice;
                let style =
                  "border-slate-200 bg-white hover:border-blue-300 hover:bg-blue-50";
                if (done && isAnswer)
                  style = "border-green-300 bg-green-50 text-green-900";
                else if (done && isChoice)
                  style = "border-red-300 bg-red-50 text-red-900";
                else if (done) style = "border-slate-200 bg-white opacity-60";
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={done}
                    onClick={() => choose(qi, oi)}
                    className={`flex items-center justify-between gap-3 rounded-lg border px-4 py-2.5 text-left text-sm transition ${style} ${
                      q.options[0].startsWith("http") ? "font-mono break-all" : ""
                    }`}
                  >
                    <span>{opt}</span>
                    {done && isAnswer && (
                      <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-green-600" />
                    )}
                    {done && isChoice && !isAnswer && (
                      <XCircle className="h-5 w-5 flex-shrink-0 text-red-600" />
                    )}
                  </button>
                );
              })}
            </div>
            {done && (
              <p
                className={`mt-4 rounded-lg px-4 py-3 text-sm leading-relaxed ${
                  choice === q.answer
                    ? "bg-green-50 text-green-900"
                    : "bg-amber-50 text-amber-900"
                }`}
              >
                <strong>
                  {choice === q.answer ? "Correct. " : "Not quite. "}
                </strong>
                {q.explanation}
              </p>
            )}
          </div>
        );
      })}

      {answered === QUESTIONS.length && (
        <div className="flex flex-col items-center gap-3 rounded-xl bg-blue-50 px-6 py-5 text-center ring-1 ring-blue-200 sm:flex-row sm:justify-between sm:text-left">
          <p className="font-semibold text-blue-900">
            You got {correct} of {QUESTIONS.length} right.{" "}
            {correct === QUESTIONS.length
              ? "Nice work: you'd spot these in the wild."
              : "Read the explanations above; they're the habits that count."}
          </p>
          <button
            type="button"
            onClick={() => setPicked(QUESTIONS.map(() => null))}
            className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-medium text-blue-900 ring-1 ring-blue-200 transition hover:bg-blue-100"
          >
            <RotateCcw className="h-4 w-4" /> Try again
          </button>
        </div>
      )}
    </div>
  );
}
