"use client";

import { useState, type MouseEvent } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  Check,
  Copy,
  FileText,
  Layers,
  MapPin,
  MessageSquare,
  Snowflake,
} from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { SocialIcon } from "@/components/SocialIcon";
import { useResume } from "@/context/ResumeContext";
import { profile } from "@/data/portfolio";

const ENGAGEMENT_OPTIONS = ["Full-time", "Internship", "Freelance"] as const;

const FOCUS_AREAS = [
  "Full-stack web apps (MERN / TypeScript)",
  "REST APIs & Databases (MongoDB, PostgreSQL)",
  "Cloud & Docker Deployment (AWS EC2)",
  "AI / LLM integrations (Python, FastAPI, Groq API)",
] as const;

export default function HireMeClient() {
  const { openResume } = useResume();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleScrollToForm = (event: MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById("hire-contact-form");
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="bg-transparent pt-24 sm:pt-28 pb-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
        {/* Back Home Link */}
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            <ArrowLeft
              className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400"
              aria-hidden="true"
            />
            <span>Back home</span>
          </Link>
        </div>

        {/* Heading & Intro Card */}
        <section className="rounded-2xl bg-white/75 dark:bg-zinc-950/65 backdrop-blur-md border border-slate-200/80 dark:border-white/10 p-6 sm:p-8 shadow-sm dark:shadow-none">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-xs font-mono text-emerald-700 dark:text-emerald-300 mb-4">
            <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400" />
            <span>Open to opportunities</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mb-3">
            Hire me
          </h1>

          <p className="text-sm sm:text-base text-slate-600 dark:text-zinc-300 leading-relaxed max-w-2xl">
            Full-Stack Developer (MERN/MEAN &amp; TypeScript) based in Kerala,
            India. Here&apos;s my availability and how to reach me.
          </p>
        </section>

        {/* Availability Info Frosted Glass Card */}
        <section className="rounded-2xl bg-white/75 dark:bg-zinc-950/65 backdrop-blur-md border border-slate-200/80 dark:border-white/10 p-6 sm:p-8 shadow-sm dark:shadow-none space-y-6">
          <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-200/80 dark:border-white/10">
            <div className="flex items-center gap-2">
              <Snowflake
                className="w-4 h-4 text-sky-500 dark:text-sky-200"
                aria-hidden="true"
              />
              <h2 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white">
                Availability Details
              </h2>
            </div>
            <span className="text-xs font-mono text-emerald-700 dark:text-emerald-300">
              Open to opportunities
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Start */}
            <div className="rounded-xl bg-slate-100/70 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08] p-4">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-zinc-400 mb-1.5">
                <Calendar
                  className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400"
                  aria-hidden="true"
                />
                <span>Start</span>
              </div>
              <p className="text-sm font-medium text-slate-900 dark:text-white">
                Flexible — let&apos;s talk
              </p>
            </div>

            {/* Location & Time Zone */}
            <div className="rounded-xl bg-slate-100/70 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08] p-4">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-zinc-400 mb-1.5">
                <MapPin
                  className="w-3.5 h-3.5 text-rose-500 dark:text-rose-400"
                  aria-hidden="true"
                />
                <span>Location &amp; Time zone</span>
              </div>
              <p className="text-sm font-medium text-slate-900 dark:text-white">
                Kerala, India · UTC+5:30 (IST)
              </p>
              <p className="text-xs text-slate-600 dark:text-zinc-400 mt-1">
                Open to Remote &amp; On-site roles
              </p>
            </div>
          </div>

          {/* Engagement */}
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-zinc-400 mb-2.5">
              Engagement
            </p>
            <div className="flex flex-wrap gap-2">
              {ENGAGEMENT_OPTIONS.map((option) => (
                <span
                  key={option}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-white/[0.05] border border-slate-200 dark:border-white/10 text-slate-800 dark:text-zinc-200"
                >
                  {option}
                </span>
              ))}
            </div>
          </div>

          {/* Focus */}
          <div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-zinc-400 mb-2.5">
              <Layers
                className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400"
                aria-hidden="true"
              />
              <span>Focus</span>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {FOCUS_AREAS.map((area) => (
                <li
                  key={area}
                  className="rounded-lg bg-slate-100/70 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08] px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 dark:text-zinc-200"
                >
                  {area}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Direct Reach-Out & Action Buttons */}
        <section className="rounded-2xl bg-white/75 dark:bg-zinc-950/65 backdrop-blur-md border border-slate-200/80 dark:border-white/10 p-6 sm:p-8 shadow-sm dark:shadow-none">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white mb-2">
            Let&apos;s build something together.
          </h2>
          <p className="text-sm text-slate-600 dark:text-zinc-400 mb-6">
            Connect via my profiles below, copy my email, or send a quick
            message directly.
          </p>

          {/* Direct Links + Copyable Email */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 mb-6">
            <a
              href={profile.linkedinProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-between sm:justify-start gap-2 px-4 py-2.5 sm:py-2 rounded-lg bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-xs font-medium text-slate-800 dark:text-zinc-200 hover:bg-slate-200/70 dark:hover:bg-white/[0.09] transition-colors"
            >
              <span className="inline-flex items-center gap-2">
                <SocialIcon kind="linkedin" className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
              </span>
              <ArrowUpRight
                className="w-3 h-3 text-[#0A66C2]/75"
                aria-hidden="true"
              />
            </a>

            <a
              href={profile.githubProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-between sm:justify-start gap-2 px-4 py-2.5 sm:py-2 rounded-lg bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-xs font-medium text-slate-800 dark:text-zinc-200 hover:bg-slate-200/70 dark:hover:bg-white/[0.09] transition-colors"
            >
              <span className="inline-flex items-center gap-2">
                <SocialIcon kind="github" className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </span>
              <ArrowUpRight
                className="w-3 h-3 text-slate-500 dark:text-zinc-400"
                aria-hidden="true"
              />
            </a>

            <a
              href={profile.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-between sm:justify-start gap-2 px-4 py-2.5 sm:py-2 rounded-lg bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-xs font-medium text-slate-800 dark:text-zinc-200 hover:bg-slate-200/70 dark:hover:bg-white/[0.09] transition-colors"
            >
              <span className="inline-flex items-center gap-2">
                <SocialIcon kind="whatsapp" className="w-3.5 h-3.5" />
                <span>WhatsApp ({profile.whatsappDisplay})</span>
              </span>
              <ArrowUpRight
                className="w-3 h-3 text-[#25D366]/80"
                aria-hidden="true"
              />
            </a>

            <a
              href={profile.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-between sm:justify-start gap-2 px-4 py-2.5 sm:py-2 rounded-lg bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-xs font-medium text-slate-800 dark:text-zinc-200 hover:bg-slate-200/70 dark:hover:bg-white/[0.09] transition-colors"
            >
              <span className="inline-flex items-center gap-2">
                <SocialIcon kind="instagram" className="w-3.5 h-3.5" />
                <span>Instagram ({profile.instagramHandle})</span>
              </span>
              <ArrowUpRight
                className="w-3 h-3 text-[#E4405F]/80"
                aria-hidden="true"
              />
            </a>

            <a
              href={profile.buyMeACoffeeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Buy Me a Coffee"
              className="inline-flex items-center justify-between sm:justify-start gap-2 px-4 py-2.5 sm:py-2 rounded-lg bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-xs font-medium text-slate-800 dark:text-zinc-200 hover:border-amber-400/60 dark:hover:border-[#FFDD00]/50 hover:bg-[#FFDD00]/15 dark:hover:bg-[#FFDD00]/10 transition-colors"
            >
              <span className="inline-flex items-center gap-2">
                <SocialIcon kind="buymeacoffee" className="w-3.5 h-3.5" />
                <span>Buy Me a Coffee</span>
              </span>
              <ArrowUpRight
                className="w-3 h-3 text-amber-500 dark:text-[#FFDD00]"
                aria-hidden="true"
              />
            </a>

            <div className="inline-flex items-center justify-between sm:justify-start gap-2 pl-3 pr-1.5 py-1.5 sm:py-1 rounded-lg bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-xs text-slate-700 dark:text-zinc-200 min-w-0 max-w-full">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 min-w-0 hover:underline"
              >
                <SocialIcon kind="email" className="w-3.5 h-3.5 shrink-0" />
                <span className="font-mono truncate">{profile.email}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md border text-[11px] font-medium shrink-0 transition-colors ${
                  copied
                    ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-700 dark:text-emerald-300"
                    : "bg-white dark:bg-white/10 border-slate-200 dark:border-white/15 text-slate-800 dark:text-white hover:bg-slate-50 dark:hover:bg-white/20"
                }`}
              >
                {copied ? (
                  <>
                    <Check
                      className="w-3 h-3 text-emerald-600 dark:text-emerald-400"
                      aria-hidden="true"
                    />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy
                      className="w-3 h-3 text-sky-600 dark:text-sky-400"
                      aria-hidden="true"
                    />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Primary Action Buttons */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pb-6 border-b border-slate-200/80 dark:border-white/10">
            <button
              type="button"
              onClick={openResume}
              className="inline-flex items-center justify-center gap-2 h-10 sm:h-9 px-4 rounded-lg bg-slate-900 text-white dark:bg-white dark:text-[#060608] text-xs font-semibold hover:bg-slate-800 dark:hover:bg-zinc-200 transition-colors"
            >
              <FileText
                className="w-3.5 h-3.5 text-sky-300 dark:text-sky-600"
                aria-hidden="true"
              />
              <span>View Resume</span>
            </button>

            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center justify-center gap-2 h-10 sm:h-9 px-4 rounded-lg bg-white/85 dark:bg-zinc-900/85 border border-slate-300 dark:border-white/15 text-xs font-medium text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors"
            >
              <SocialIcon kind="email" className="w-3.5 h-3.5" />
              <span>Send Email</span>
            </a>

            <a
              href="#hire-contact-form"
              onClick={handleScrollToForm}
              className="inline-flex items-center justify-center gap-2 h-10 sm:h-9 px-4 rounded-lg bg-white/85 dark:bg-zinc-900/85 border border-slate-300 dark:border-white/15 text-xs font-medium text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors"
            >
              <MessageSquare
                className="w-3.5 h-3.5 text-violet-500 dark:text-violet-400"
                aria-hidden="true"
              />
              <span>Send a Message</span>
            </a>

            <a
              href={profile.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 h-10 sm:h-9 px-4 rounded-lg bg-[#25D366]/10 border border-[#25D366]/35 text-xs font-medium text-emerald-700 dark:text-emerald-300 hover:bg-[#25D366]/20 transition-colors"
            >
              <SocialIcon kind="whatsapp" className="w-3.5 h-3.5" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          {/* Contact Form */}
          <div id="hire-contact-form" className="pt-6 scroll-mt-24">
            <ContactForm showPhone={false} />
          </div>
        </section>
      </div>
    </div>
  );
}
