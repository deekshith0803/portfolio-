"use client";

import { useEffect } from "react";
import { Printer, X } from "lucide-react";
import {
  coreConcepts,
  educationList,
  experiences,
  profile,
  projects,
  techStack,
} from "@/data/portfolio";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl bg-white dark:bg-[#0B0C10] border border-slate-200 dark:border-white/15 p-6 text-left shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200 dark:border-white/10">
          <div>
            <h2
              id="resume-modal-title"
              className="text-xl font-bold text-slate-900 dark:text-white"
            >
              {profile.name} — Resume
            </h2>
            <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1">
              {profile.location} · {profile.phone} · {profile.email}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 text-white dark:bg-white dark:text-[#060608] text-xs font-semibold hover:bg-slate-800 dark:hover:bg-zinc-200 transition-colors"
            >
              <Printer
                className="w-3.5 h-3.5 text-sky-300 dark:text-sky-600"
                aria-hidden="true"
              />
              <span>Print / PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-white/[0.06] border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-600 dark:text-zinc-300 hover:text-slate-900 dark:hover:text-white"
            >
              <X
                className="w-4 h-4 text-rose-500 dark:text-rose-400"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        <div className="space-y-5 pt-4 text-sm">
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-zinc-400 mb-1.5">
              Professional Summary
            </h3>
            <p className="text-slate-700 dark:text-zinc-300 leading-relaxed">
              {profile.summary}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-zinc-400 mb-1.5">
              Experience
            </h3>
            {experiences.map((exp) => (
              <div key={exp.id} className="space-y-1">
                <div className="flex flex-wrap justify-between gap-2 text-slate-900 dark:text-white font-medium">
                  <span>
                    {exp.role} — {exp.organization}
                  </span>
                  <span className="text-xs font-mono text-slate-500 dark:text-zinc-400">
                    {exp.period}
                  </span>
                </div>
                <ul className="list-disc list-inside text-xs text-slate-600 dark:text-zinc-400 space-y-1">
                  {exp.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-zinc-400 mb-1.5">
              Projects
            </h3>
            <ul className="space-y-2 text-xs text-slate-700 dark:text-zinc-300">
              {projects.map((p) => (
                <li key={p.id}>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {p.title}:
                  </span>{" "}
                  {p.description}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-zinc-400 mb-1.5">
              Education
            </h3>
            <ul className="space-y-1.5 text-xs text-slate-700 dark:text-zinc-300">
              {educationList.map((edu) => (
                <li
                  key={edu.id}
                  className="flex flex-wrap justify-between gap-2"
                >
                  <span>
                    <strong className="text-slate-900 dark:text-white">
                      {edu.degree}
                    </strong>{" "}
                    — {edu.institution}
                  </span>
                  <span className="font-mono text-slate-500 dark:text-zinc-400">
                    {edu.period}
                    {edu.detail ? ` · ${edu.detail}` : ""}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-zinc-400 mb-1.5">
              Skills &amp; Concepts
            </h3>
            <p className="text-xs text-slate-700 dark:text-zinc-300 leading-relaxed">
              {techStack.map((t) => t.name).join(" · ")} ·{" "}
              {coreConcepts.join(" · ")}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
