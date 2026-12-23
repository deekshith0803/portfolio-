"use client";

import Link from "next/link";
import { Home } from "lucide-react";
import { SocialIcon } from "@/components/SocialIcon";
import { profile, socialLinks } from "@/data/portfolio";

function PeekingOwlMark() {
  return (
    <svg
      viewBox="0 0 24 22"
      shapeRendering="crispEdges"
      role="img"
      aria-label="Peeking pixel white owl perched on footer border"
      className="w-16 h-16 sm:w-24 sm:h-24 drop-shadow-[0_6px_14px_rgba(15,23,42,0.28)] dark:drop-shadow-[0_6px_16px_rgba(0,0,0,0.8)]"
    >
      {/* Crisp outline so the white owl pops cleanly on both light & dark themes */}
      <rect x="4" y="1" width="4" height="3" fill="#334155" />
      <rect x="16" y="1" width="4" height="3" fill="#334155" />
      <rect x="5" y="3" width="14" height="17" fill="#334155" />
      <rect x="3" y="12" width="18" height="8" fill="#334155" />

      {/* Frosty ear tufts */}
      <rect x="5" y="2" width="2" height="2" fill="#BAE6FD" />
      <rect x="17" y="2" width="2" height="2" fill="#BAE6FD" />

      {/* White snowy plumage */}
      <rect x="6" y="4" width="12" height="3" fill="#FFFFFF" />
      <rect x="5" y="7" width="14" height="6" fill="#F8FAFC" />
      <rect x="4" y="13" width="16" height="6" fill="#F1F5F9" />
      <rect x="6" y="19" width="12" height="2" fill="#E2E8F0" />

      {/* Subtle wing & chest frost shading */}
      <rect x="4" y="13" width="2" height="5" fill="#CBD5E1" />
      <rect x="18" y="13" width="2" height="5" fill="#CBD5E1" />
      <rect x="9" y="14" width="6" height="5" fill="#E0F2FE" />
      <rect x="10" y="15" width="1" height="1" fill="#64748B" />
      <rect x="13" y="15" width="1" height="1" fill="#64748B" />

      {/* Expressive eyes */}
      <rect x="6" y="7" width="5" height="4" fill="#E0F2FE" />
      <rect x="13" y="7" width="5" height="4" fill="#E0F2FE" />
      <rect x="7" y="8" width="3" height="3" fill="#FFFFFF" />
      <rect x="14" y="8" width="3" height="3" fill="#FFFFFF" />
      <rect x="8" y="9" width="1.5" height="1.5" fill="#0F172A" />
      <rect x="15" y="9" width="1.5" height="1.5" fill="#0F172A" />

      {/* Golden beak & perched toes resting on the footer border line */}
      <rect x="11" y="10" width="2" height="2" fill="#FBBF24" />
      <rect x="7" y="20" width="3" height="2" fill="#F59E0B" />
      <rect x="14" y="20" width="3" height="2" fill="#F59E0B" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="relative bg-transparent mt-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative">
        {/* Peeking White Owl perched above the top-right edge of the footer divider */}
        <div className="absolute -top-[58px] sm:-top-[88px] right-4 sm:right-14 pointer-events-none select-none z-20">
          <PeekingOwlMark />
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-200/80 dark:border-white/10 pt-6 pb-24 md:pb-8">
          {/* Left: Copyright & Quote */}
          <div className="text-center sm:text-left">
            <p className="text-xs font-mono text-slate-600 dark:text-zinc-300">
              © {profile.year} {profile.name}
            </p>
            <p className="text-xs text-slate-500 dark:text-zinc-500 mt-1 italic">
              &ldquo;Stay hungry, stay curious, keep moving forward.&rdquo;
            </p>
            <p className="text-xs text-slate-500 dark:text-zinc-500 mt-1">
              Design inspired by{" "}
              <a
                href="https://rithick.online/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-2 hover:underline hover:text-slate-700 dark:hover:text-zinc-300 transition-colors"
              >
                rithick.online
              </a>
            </p>
          </div>

          {/* Right: Icon-only Links + Buy Me a Coffee */}
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-2">
            <Link
              href="/"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Home"
              title="Home"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white/75 dark:bg-zinc-950/65 backdrop-blur-md border border-slate-200/80 dark:border-white/10 text-slate-700 dark:text-zinc-300 hover:text-slate-900 dark:hover:text-white hover:border-slate-300 dark:hover:border-white/25 hover:bg-white dark:hover:bg-white/[0.08] transition-colors"
            >
              <Home
                className="w-4 h-4 text-sky-600 dark:text-sky-400"
                aria-hidden="true"
              />
            </Link>

            {socialLinks.map((link) => {
              const isMail = link.href.startsWith("mailto:");
              return (
                <a
                  key={link.id}
                  href={link.href}
                  target={isMail ? undefined : "_blank"}
                  rel={isMail ? undefined : "noopener noreferrer"}
                  aria-label={link.ariaLabel}
                  title={link.name}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white/75 dark:bg-zinc-950/65 backdrop-blur-md border border-slate-200/80 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/25 hover:bg-white dark:hover:bg-white/[0.08] transition-colors"
                >
                  <SocialIcon kind={link.id} className="w-4 h-4" />
                </a>
              );
            })}

            <a
              href={profile.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Chat on WhatsApp (${profile.whatsappDisplay})`}
              title="WhatsApp"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white/75 dark:bg-zinc-950/65 backdrop-blur-md border border-slate-200/80 dark:border-white/10 hover:border-[#25D366]/50 hover:bg-white dark:hover:bg-white/[0.08] transition-colors"
            >
              <SocialIcon kind="whatsapp" className="w-4 h-4" />
            </a>

            <a
              href={profile.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Deekshith M on Instagram"
              title={`Instagram (${profile.instagramHandle})`}
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white/75 dark:bg-zinc-950/65 backdrop-blur-md border border-slate-200/80 dark:border-white/10 hover:border-[#E4405F]/50 hover:bg-white dark:hover:bg-white/[0.08] transition-colors"
            >
              <SocialIcon kind="instagram" className="w-4 h-4" />
            </a>

            <a
              href={profile.buyMeACoffeeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Buy Me a Coffee"
              title="Buy Me a Coffee"
              className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg bg-white/75 dark:bg-zinc-950/65 backdrop-blur-md border border-slate-200/80 dark:border-white/10 text-xs font-medium text-slate-700 dark:text-zinc-200 hover:border-amber-400/60 dark:hover:border-[#FFDD00]/50 hover:bg-white dark:hover:bg-white/[0.08] transition-colors"
            >
              <SocialIcon kind="buymeacoffee" className="w-4 h-4" />
              <span>Buy Me a Coffee</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
