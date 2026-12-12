"use client";

import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { getTemplateMeta } from "@/lib/templates";

/**
 * "What gave this email away": the red flags specific to the simulated email
 * the visitor clicked, picked from the template_id in the tracking link.
 * Renders nothing when the page is opened without a known template.
 */
export default function TemplateClues() {
  const searchParams = useSearchParams();
  const template = getTemplateMeta(Number(searchParams.get("template_id")));

  if (!template) return null;

  return (
    <section className="mt-10 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-amber-200">
      <div className="flex items-start gap-3 border-b border-amber-100 bg-amber-50 px-6 py-5 sm:px-8">
        <Search className="mt-1 h-5 w-5 flex-shrink-0 text-amber-700" />
        <div>
          <h2 className="text-lg font-bold text-slate-900 sm:text-xl">
            What gave this email away
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            The email you clicked was disguised as {template.disguise}. Here
            are the clues you could have spotted:
          </p>
        </div>
      </div>
      <ol className="divide-y divide-slate-100">
        {template.redFlags.map((flag, i) => (
          <li key={flag.title} className="flex gap-4 px-6 py-4 sm:px-8">
            <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-amber-100 text-sm font-bold text-amber-800">
              {i + 1}
            </span>
            <div>
              <h3 className="font-semibold text-slate-900">{flag.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                {flag.detail}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
