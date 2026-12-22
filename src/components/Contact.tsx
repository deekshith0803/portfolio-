"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Snowflake } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { SocialIcon } from "@/components/SocialIcon";
import { profile } from "@/data/portfolio";

export default function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section id="contact" className="bg-transparent pt-6 pb-8 scroll-mt-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="rounded-xl bg-white/75 dark:bg-zinc-950/65 backdrop-blur-md border border-slate-200/80 dark:border-white/10 p-6 sm:p-8 shadow-sm dark:shadow-none">
          {/* Header */}
          <div className="mb-8">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-[11px] font-mono text-slate-700 dark:text-zinc-300 mb-3">
              <Snowflake
                className="w-3 h-3 text-sky-500 dark:text-sky-200"
                aria-hidden="true"
              />
              <span>Get in Touch</span>
              <span className="font-handwriting text-sm text-zinc-400 dark:text-zinc-500 ml-1">
                say hi!
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white mb-2">
              Let&apos;s Work Together
            </h2>

            <p className="text-sm text-slate-600 dark:text-zinc-400 max-w-xl leading-relaxed">
              {profile.availability}. Reach out directly through any channel
              below or send a message straight to my inbox.
            </p>
          </div>

          {/* Balanced 2-Column Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            {/* Column 1: Direct Contact List */}
            <div className="space-y-3">
              <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-zinc-400 mb-2">
                Direct Contact
              </h3>

              {/* WhatsApp */}
              <a
                href={profile.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-xl bg-slate-100/75 dark:bg-white/[0.04] border border-slate-200/90 dark:border-white/10 p-3.5 hover:border-[#25D366]/50 hover:bg-white dark:hover:bg-white/[0.07] transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-lg bg-[#25D366]/10 border border-[#25D366]/25 flex items-center justify-center shrink-0">
                    <SocialIcon kind="whatsapp" className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-900 dark:text-white">
                      WhatsApp
                    </p>
                    <p className="text-xs font-mono text-slate-500 dark:text-zinc-400 truncate">
                      {profile.whatsappDisplay}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 text-[#25D366]/70 group-hover:text-[#25D366] shrink-0 transition-colors"
                  aria-hidden="true"
                />
              </a>

              {/* LinkedIn */}
              <a
                href={profile.linkedinProfile}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-xl bg-slate-100/75 dark:bg-white/[0.04] border border-slate-200/90 dark:border-white/10 p-3.5 hover:border-[#0A66C2]/50 hover:bg-white dark:hover:bg-white/[0.07] transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-lg bg-[#0A66C2]/10 border border-[#0A66C2]/25 flex items-center justify-center shrink-0">
                    <SocialIcon kind="linkedin" className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-900 dark:text-white">
                      LinkedIn
                    </p>
                    <p className="text-xs font-mono text-slate-500 dark:text-zinc-400 truncate">
                      in/deekshith-m-378bb9302
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 text-[#0A66C2]/70 group-hover:text-[#0A66C2] shrink-0 transition-colors"
                  aria-hidden="true"
                />
              </a>

              {/* Instagram */}
              <a
                href={profile.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-xl bg-slate-100/75 dark:bg-white/[0.04] border border-slate-200/90 dark:border-white/10 p-3.5 hover:border-[#E4405F]/50 hover:bg-white dark:hover:bg-white/[0.07] transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-lg bg-[#E4405F]/10 border border-[#E4405F]/25 flex items-center justify-center shrink-0">
                    <SocialIcon kind="instagram" className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-900 dark:text-white">
                      Instagram
                    </p>
                    <p className="text-xs font-mono text-slate-500 dark:text-zinc-400 truncate">
                      {profile.instagramHandle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 text-[#E4405F]/70 group-hover:text-[#E4405F] shrink-0 transition-colors"
                  aria-hidden="true"
                />
              </a>

              {/* Email with mailto + Copy */}
              <div className="flex items-center justify-between gap-3 rounded-xl bg-slate-100/75 dark:bg-white/[0.04] border border-slate-200/90 dark:border-white/10 p-3.5">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-3 min-w-0 group flex-1"
                >
                  <span className="w-9 h-9 rounded-lg bg-[#EA4335]/10 border border-[#EA4335]/25 flex items-center justify-center shrink-0">
                    <SocialIcon kind="email" className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-900 dark:text-white group-hover:underline">
                      Email
                    </p>
                    <p className="text-xs font-mono text-slate-600 dark:text-zinc-300 truncate">
                      {profile.email}
                    </p>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-[11px] font-medium shrink-0 transition-colors ${
                    copiedEmail
                      ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-700 dark:text-emerald-300"
                      : "bg-white dark:bg-white/10 border-slate-200 dark:border-white/15 text-slate-700 dark:text-zinc-200 hover:bg-slate-50 dark:hover:bg-white/20"
                  }`}
                >
                  {copiedEmail ? (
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

              {/* Buy Me a Coffee */}
              <a
                href={profile.buyMeACoffeeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Buy Me a Coffee"
                className="group flex items-center justify-between gap-3 rounded-xl bg-slate-100/75 dark:bg-white/[0.04] border border-slate-200/90 dark:border-white/10 p-3.5 hover:border-[#FFDD00]/70 hover:bg-white dark:hover:bg-white/[0.07] transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-lg bg-[#FFDD00]/20 dark:bg-[#FFDD00]/10 border border-amber-400/45 dark:border-[#FFDD00]/30 flex items-center justify-center shrink-0">
                    <SocialIcon kind="buymeacoffee" className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-900 dark:text-white">
                      Buy Me a Coffee
                    </p>
                    <p className="text-xs font-mono text-slate-500 dark:text-zinc-400 truncate">
                      buymeacoffee.com/deekshith0803
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 text-amber-500/80 dark:text-[#FFDD00]/80 group-hover:text-amber-600 dark:group-hover:text-[#FFDD00] shrink-0 transition-colors"
                  aria-hidden="true"
                />
              </a>
            </div>

            {/* Column 2: Send a Message on Email */}
            <div className="rounded-xl bg-slate-100/50 dark:bg-white/[0.02] border border-slate-200/80 dark:border-white/[0.08] p-5">
              <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-zinc-400 mb-4">
                Send a Message on Email
              </h3>
              <ContactForm showPhone={false} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
