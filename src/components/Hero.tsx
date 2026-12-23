"use client";

import { useEffect, useState, type MouseEvent } from "react";
import Image from "next/image";
import {
  Clock,
  FileText,
  MapPin,
  MessageSquare,
  Snowflake,
  TreePine,
} from "lucide-react";
import { SocialIcon, type SocialIconKind } from "@/components/SocialIcon";
import { useResume } from "@/context/ResumeContext";
import { profile } from "@/data/portfolio";

interface HeroSocialButton {
  readonly id: SocialIconKind;
  readonly label: string;
  readonly href: string;
  readonly external?: boolean;
}

const HERO_SOCIAL_ICONS: readonly HeroSocialButton[] = [
  {
    id: "email",
    label: "Email",
    href: `mailto:${profile.email}`,
    external: false,
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    href: profile.whatsappUrl,
    external: true,
  },
  {
    id: "github",
    label: "GitHub",
    href: profile.githubProfile,
    external: true,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: profile.linkedinProfile,
    external: true,
  },
  {
    id: "instagram",
    label: "Instagram",
    href: profile.instagramUrl,
    external: true,
  },
];

function SantaHatAccent() {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute -top-3 -right-2.5 w-7 h-7 rotate-12 drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]"
    >
      <path
        d="M6 21C7.5 11.5 13.5 6.5 21 7.5C23.5 7.8 25.5 9.8 26.5 13L21 15L24 21H6Z"
        fill="#DC2626"
      />
      <path
        d="M15 7.5C18.5 8.2 21.5 11 23 15.5L24 21H18.5C18.5 15.5 17 11 15 7.5Z"
        fill="#B91C1C"
      />
      <circle cx="26.5" cy="12.5" r="3" fill="#F8FAFC" />
      <rect x="4.5" y="19.5" width="21" height="5" rx="2.5" fill="#F8FAFC" />
    </svg>
  );
}

function UnmaskCallout() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute -bottom-2 -left-14 sm:-left-16 z-10 flex flex-col items-start text-zinc-400 dark:text-zinc-500"
    >
      {/* Curved arrow sweeping up and right toward bottom-left edge of DP */}
      <svg
        viewBox="0 0 48 34"
        fill="none"
        className="w-10 h-7 ml-6 -mb-1 text-current"
      >
        <path
          d="M6 29C10 16 21 9 39 7"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray="2 2.5"
        />
        <path
          d="M34 3.5L40.5 7L35 12"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="font-handwriting text-lg sm:text-xl leading-none lowercase -rotate-6">
        unmask me
      </span>
    </div>
  );
}

const ROTATING_ROLES = [
  "Software Engineer",
  "Full Stack Developer",
  "AI Engineer",
  "MERN Stack Developer",
] as const;

function RotatingRole() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charCount, setCharCount] = useState<number>(ROTATING_ROLES[0].length);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {
      const timer = window.setInterval(() => {
        setRoleIndex((prev) => {
          const next = (prev + 1) % ROTATING_ROLES.length;
          const nextRole = ROTATING_ROLES[next] ?? ROTATING_ROLES[0];
          setCharCount(nextRole.length);
          return next;
        });
      }, 2600);
      return () => window.clearInterval(timer);
    }

    const currentRole = ROTATING_ROLES[roleIndex] ?? ROTATING_ROLES[0];

    if (!isDeleting && charCount === currentRole.length) {
      const pauseTimer = window.setTimeout(() => setIsDeleting(true), 1700);
      return () => window.clearTimeout(pauseTimer);
    }

    if (isDeleting && charCount === 0) {
      const nextTimer = window.setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % ROTATING_ROLES.length);
      }, 240);
      return () => window.clearTimeout(nextTimer);
    }

    const stepDelay = isDeleting ? 32 : 55;
    const stepTimer = window.setTimeout(() => {
      setCharCount((prev) => prev + (isDeleting ? -1 : 1));
    }, stepDelay);

    return () => window.clearTimeout(stepTimer);
  }, [charCount, isDeleting, roleIndex]);

  const currentRole = ROTATING_ROLES[roleIndex] ?? ROTATING_ROLES[0];
  const visibleText = currentRole.slice(0, charCount);

  return (
    <div
      className="min-h-[1.75rem] flex items-center mb-3"
      aria-label={currentRole}
    >
      <p className="inline-flex items-center text-[13px] sm:text-sm font-mono font-medium text-zinc-900 dark:text-white tracking-tight whitespace-nowrap">
        <span className="text-slate-400 dark:text-zinc-500 mr-1.5" aria-hidden="true">
          &gt;
        </span>
        <span>{visibleText}</span>
        <span
          aria-hidden="true"
          className="inline-block w-[2px] h-4 ml-1 bg-zinc-900 dark:bg-white animate-pulse"
        />
      </p>
    </div>
  );
}

function formatKolkataTime(): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  }).format(new Date());
}

export default function Hero() {
  const { openResume } = useResume();
  const [istTime, setIstTime] = useState<string>("");
  const [avatarError, setAvatarError] = useState<boolean>(false);
  const [maskError, setMaskError] = useState<boolean>(false);
  const [isUnmasked, setIsUnmasked] = useState(false);

  useEffect(() => {
    const syncTime = () => setIstTime(formatKolkataTime());
    syncTime();
    const timer = window.setInterval(syncTime, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const handleTalkClick = (event: MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById("contact");
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="home" className="bg-transparent pt-24 sm:pt-28 pb-6 scroll-mt-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Side-by-Side Split Hero Layout */}
        <div className="rounded-2xl bg-white/75 dark:bg-zinc-950/65 backdrop-blur-md border border-slate-200/80 dark:border-white/10 p-6 sm:p-8 shadow-sm dark:shadow-[0_16px_48px_rgba(0,0,0,0.45)]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Left Side: Name, Role Badge, Bio, Buttons, Social Links */}
            <div className="md:col-span-7 flex flex-col items-start text-left">
              <div className="inline-flex items-center gap-2 py-0.5 bg-transparent border-0 shadow-none text-xs font-mono text-zinc-900 dark:text-white mb-3">
                <Snowflake
                  className="w-3.5 h-3.5 text-sky-500 dark:text-sky-200"
                  aria-hidden="true"
                />
                <span>{profile.role}</span>
              </div>

              <div className="flex flex-wrap items-baseline gap-2.5 mb-1.5">
                <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
                  {profile.name}
                </h1>
                <span className="font-handwriting text-base sm:text-lg text-zinc-400 dark:text-zinc-500">
                  — building for the web
                </span>
              </div>

              <RotatingRole />

              <p className="text-sm sm:text-[15px] text-slate-700 dark:text-zinc-300 leading-relaxed mb-6">
                {profile.summary}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <button
                  type="button"
                  onClick={openResume}
                  className="inline-flex items-center gap-2 h-9 px-4 rounded-lg bg-slate-900 text-white dark:bg-white dark:text-[#060608] text-xs font-semibold hover:bg-slate-800 dark:hover:bg-zinc-200 transition-colors"
                >
                  <FileText
                    className="w-3.5 h-3.5 text-sky-300 dark:text-sky-600"
                    aria-hidden="true"
                  />
                  <span>Resume</span>
                </button>

                <a
                  href="#contact"
                  onClick={handleTalkClick}
                  className="relative inline-flex items-center gap-2 h-9 px-4 rounded-lg bg-white/85 dark:bg-zinc-900/85 border border-slate-300 dark:border-white/15 text-xs font-medium text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-zinc-800 dark:hover:border-white/25 transition-colors"
                >
                  <SantaHatAccent />
                  <MessageSquare
                    className="w-3.5 h-3.5 text-amber-500 dark:text-amber-300"
                    aria-hidden="true"
                  />
                  <span>Let&apos;s Talk</span>
                </a>
              </div>

              {/* Social Links + Location */}
              <div className="w-full pt-4 border-t border-slate-200/80 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  {HERO_SOCIAL_ICONS.map((item) => (
                    <a
                      key={item.id}
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      aria-label={item.label}
                      title={item.label}
                      className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-slate-100/80 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 hover:bg-slate-200/70 dark:hover:bg-white/[0.09] dark:hover:border-white/20 transition-colors"
                    >
                      <SocialIcon kind={item.id} className="w-4 h-4" />
                    </a>
                  ))}

                  <a
                    href={profile.buyMeACoffeeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Buy Me a Coffee"
                    title="Buy Me a Coffee"
                    className="group inline-flex items-center gap-1.5 h-9 px-3 rounded-lg bg-slate-100/80 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-xs font-medium text-slate-700 dark:text-zinc-300 hover:text-slate-900 dark:hover:text-white hover:border-amber-500/45 dark:hover:border-amber-400/45 hover:bg-amber-50/70 dark:hover:bg-amber-500/10 transition-colors"
                  >
                    <SocialIcon kind="buymeacoffee" className="w-4 h-4" />
                    <span>Buy Me a Coffee</span>
                  </a>
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-zinc-400">
                  <MapPin
                    className="w-3.5 h-3.5 text-rose-500 dark:text-rose-400"
                    aria-hidden="true"
                  />
                  <span>{profile.location}</span>
                </span>
              </div>
            </div>

            {/* Right Side: One-Time Spider-Man DP Reveal + Live IST Pill */}
            <div className="md:col-span-5 flex flex-col items-center justify-center gap-4">
              <div className="relative">
                {!isUnmasked && <UnmaskCallout />}

                <button
                  type="button"
                  onClick={() => !isUnmasked && setIsUnmasked(true)}
                  aria-label={
                    isUnmasked
                      ? `${profile.name} profile photo`
                      : "Unmask Spider-Man avatar to reveal Deekshith M"
                  }
                  className={`relative p-2 rounded-full bg-white/70 dark:bg-white/[0.04] backdrop-blur-md border border-slate-200 dark:border-white/20 shadow-[0_12px_36px_-10px_rgba(15,23,42,0.18)] dark:shadow-[0_0_44px_-10px_rgba(186,230,253,0.32)] transition-transform duration-300 ${
                    isUnmasked
                      ? "cursor-default"
                      : "cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
                  }`}
                >
                  <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full overflow-hidden bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-white/15 flex items-center justify-center">
                    {/* Revealed Real Profile Photo */}
                    {!avatarError ? (
                      <Image
                        src={profile.avatarUrl}
                        alt={`${profile.name} — Full-Stack Developer profile photo`}
                        fill
                        sizes="(max-width: 640px) 144px, 176px"
                        className={`object-cover transition-all duration-700 ease-out ${
                          isUnmasked
                            ? "opacity-100 scale-100"
                            : "opacity-0 scale-95"
                        }`}
                        onError={() => setAvatarError(true)}
                      />
                    ) : (
                      <span className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                        {profile.initials}
                      </span>
                    )}

                    {/* Initial Spider-Man Halftone Mask Layer */}
                    {!maskError && (
                      <Image
                        src="/spiderman.jpeg"
                        alt="Stylized Spider-Man halftone illustration — click to unmask"
                        fill
                        preload
                        sizes="(max-width: 640px) 144px, 176px"
                        className={`object-cover transition-all duration-700 ease-out ${
                          isUnmasked
                            ? "opacity-0 scale-110 pointer-events-none"
                            : "opacity-100 scale-100"
                        }`}
                        onError={() => setMaskError(true)}
                      />
                    )}
                  </div>
                </button>
              </div>

              <div className="inline-flex items-center gap-1.5 py-0.5 bg-transparent border-0 shadow-none text-xs font-mono tabular-nums text-slate-600 dark:text-zinc-300 mt-1">
                <Clock
                  className="w-3.5 h-3.5 text-sky-500 dark:text-sky-200"
                  aria-hidden="true"
                />
                <span>{istTime ? `${istTime} IST` : "IST (Asia/Kolkata)"}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Compact Featured Focus Strip */}
        <div
          id="about"
          className="mt-4 rounded-xl bg-white/75 dark:bg-zinc-950/65 backdrop-blur-md border border-slate-200/80 dark:border-white/10 px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm dark:shadow-none scroll-mt-24"
        >
          <div className="flex items-start sm:items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center shrink-0 mt-0.5 sm:mt-0">
              <TreePine
                className="w-4 h-4 text-emerald-600 dark:text-emerald-400"
                aria-hidden="true"
              />
            </div>
            <div>
              <p className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                Current Focus
              </p>
              <p className="text-xs sm:text-sm text-slate-800 dark:text-zinc-200 leading-snug">
                {profile.currentFocus}
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 self-start sm:self-center shrink-0 px-2.5 py-1 rounded-full bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-[11px] font-mono text-amber-700 dark:text-amber-200/90">
            <Snowflake
              className="w-3 h-3 text-sky-500 dark:text-sky-200"
              aria-hidden="true"
            />
            <span>BCA 2026</span>
          </span>
        </div>

        {/* Tiny Winter Snowflake Divider */}
        <div
          aria-hidden="true"
          className="mt-6 flex items-center justify-center gap-3"
        >
          <span className="h-px flex-1 bg-slate-200 dark:bg-white/10" />
          <Snowflake className="w-3.5 h-3.5 text-sky-500/70 dark:text-sky-200/60" />
          <span className="h-px flex-1 bg-slate-200 dark:bg-white/10" />
        </div>
      </div>
    </section>
  );
}
