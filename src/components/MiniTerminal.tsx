"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
  type ReactNode,
} from "react";

import { profile } from "@/data/portfolio";

type TerminalCommand =
  | "help"
  | "whoami"
  | "skills"
  | "projects"
  | "experience"
  | "education"
  | "contact"
  | "clear";

interface HistoryEntry {
  id: number;
  command: string;
  output: ReactNode;
}

const QUICK_COMMANDS: readonly TerminalCommand[] = [
  "help",
  "whoami",
  "skills",
  "projects",
  "experience",
  "education",
  "contact",
  "clear",
];

const COMMAND_DESCRIPTIONS: readonly { cmd: TerminalCommand; desc: string }[] = [
  { cmd: "whoami", desc: "Short bio & developer profile" },
  { cmd: "skills", desc: "Grouped technical stack & tools" },
  { cmd: "projects", desc: "Featured projects with GitHub links" },
  { cmd: "experience", desc: "Internships & hands-on experience" },
  { cmd: "education", desc: "Academic background & coursework" },
  { cmd: "contact", desc: "GitHub, LinkedIn, and email" },
  { cmd: "clear", desc: "Clear terminal output" },
];

function buildOutput(rawCommand: string): ReactNode {
  const cmd = rawCommand.trim().toLowerCase();

  switch (cmd) {
    case "help":
      return (
        <ul className="space-y-1 text-slate-700 dark:text-zinc-300">
          {COMMAND_DESCRIPTIONS.map((item) => (
            <li key={item.cmd} className="flex flex-wrap gap-2">
              <span className="w-24 text-sky-600 dark:text-sky-300 font-semibold shrink-0">
                {item.cmd}
              </span>
              <span className="text-slate-600 dark:text-zinc-400">
                — {item.desc}
              </span>
            </li>
          ))}
        </ul>
      );

    case "whoami":
      return (
        <p className="text-slate-700 dark:text-zinc-300 leading-relaxed">
          Deekshith M — Full-Stack Developer based in Kerala, India. Former
          MERN Stack Intern at Futura Labs; TypeScript, PostgreSQL, Docker, AWS
          EC2, and AI/LLM integrations are self-taught through hands-on
          projects.
        </p>
      );

    case "skills":
      return (
        <ul className="space-y-1 text-slate-700 dark:text-zinc-300 leading-relaxed">
          <li>
            <span className="text-amber-600 dark:text-amber-400 font-semibold">
              Languages:
            </span>{" "}
            JavaScript, TypeScript, Python
          </li>
          <li>
            <span className="text-sky-600 dark:text-sky-400 font-semibold">
              Frontend:
            </span>{" "}
            React.js, Next.js, Tailwind CSS, Formik, Bootstrap
          </li>
          <li>
            <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
              Backend &amp; Realtime:
            </span>{" "}
            Node.js, Express.js, FastAPI, REST APIs, Socket.IO, Webhooks
          </li>
          <li>
            <span className="text-teal-600 dark:text-teal-400 font-semibold">
              Databases:
            </span>{" "}
            MongoDB, Mongoose, PostgreSQL
          </li>
          <li>
            <span className="text-violet-600 dark:text-violet-400 font-semibold">
              Auth &amp; State:
            </span>{" "}
            JWT, Clerk, Redux Toolkit, Zustand
          </li>
          <li>
            <span className="text-blue-600 dark:text-blue-400 font-semibold">
              Cloud, Media &amp; DevOps:
            </span>{" "}
            Docker, AWS EC2, Linux, Vercel, ImageKit, Git, GitHub
          </li>
          <li>
            <span className="text-pink-600 dark:text-pink-400 font-semibold">
              AI &amp; Tools:
            </span>{" "}
            Antigravity, ChatGPT, Groq API, OpenAI API, Hugging Face, Postman, Cursor AI
          </li>
        </ul>
      );

    case "projects":
      return (
        <ul className="space-y-2 text-slate-700 dark:text-zinc-300">
          <li>
            <span className="font-semibold text-slate-900 dark:text-white">
              iMessage — Real-Time Chat App
            </span>{" "}
            —{" "}
            <a
              href="https://github.com/deekshith0803/my-chat-app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-600 dark:text-sky-300 underline underline-offset-2 hover:opacity-80"
            >
              GitHub Repo
            </a>
            {" · "}
            <a
              href="https://my-chat-app-crsk.onrender.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-600 dark:text-sky-300 underline underline-offset-2 hover:opacity-80"
            >
              Live Demo
            </a>
          </li>

          <li>
            <span className="font-semibold text-slate-900 dark:text-white">
              LearnHub (E-Learning LMS)
            </span>{" "}
            —{" "}
            <a
              href="https://github.com/deekshith0803/LearnHub-E-Learning-Management-System"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-600 dark:text-sky-300 underline underline-offset-2 hover:opacity-80"
            >
              Frontend Repo
            </a>
            {" · "}
            <a
              href="https://github.com/deekshith0803/LearnHub-Backend-E-Learning-Management-System"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-600 dark:text-sky-300 underline underline-offset-2 hover:opacity-80"
            >
              Backend Repo
            </a>
          </li>

          <li>
            <span className="font-semibold text-slate-900 dark:text-white">
              Task Manager App
            </span>{" "}
            —{" "}
            <a
              href="https://github.com/deekshith0803/Task-Manager-App--client"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-600 dark:text-sky-300 underline underline-offset-2 hover:opacity-80"
            >
              Client Repo
            </a>
            {" · "}
            <a
              href="https://github.com/deekshith0803/Task-Manager-App--server"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-600 dark:text-sky-300 underline underline-offset-2 hover:opacity-80"
            >
              Server Repo
            </a>
          </li>

          <li>
            <span className="font-semibold text-slate-900 dark:text-white">
              CineTrack (Movie &amp; Series Tracker)
            </span>{" "}
            —{" "}
            <a
              href="https://github.com/deekshith0803/CineTrack-Movie-Series-Tracker"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-600 dark:text-sky-300 underline underline-offset-2 hover:opacity-80"
            >
              GitHub Repo
            </a>
          </li>
        </ul>
      );

    case "experience":
      return (
        <div className="space-y-2 text-slate-700 dark:text-zinc-300">
          <p>
            <span className="text-amber-600 dark:text-amber-300">→</span>{" "}
            <strong className="text-slate-900 dark:text-white">
              MERN Stack Intern
            </strong>{" "}
            — Futura Labs
          </p>
          <p className="text-slate-600 dark:text-zinc-400">
            Note: Everything outside Futura Labs (TypeScript, PostgreSQL,
            Docker, AWS EC2, AI/LLM integrations) is self-taught through
            hands-on projects.
          </p>
        </div>
      );

    case "education":
      return (
        <p className="text-slate-700 dark:text-zinc-300">
          <strong className="text-slate-900 dark:text-white">
            BCA (Bachelor of Computer Applications)
          </strong>{" "}
          — Kerala, India (Coursework completed April 2026).
        </p>
      );

    case "contact":
      return (
        <ul className="space-y-1 text-slate-700 dark:text-zinc-300">
          <li>
            <span className="text-sky-600 dark:text-sky-300">GitHub:</span>{" "}
            <a
              href="https://github.com/deekshith0803"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-slate-900 dark:hover:text-white"
            >
              https://github.com/deekshith0803
            </a>
          </li>
          <li>
            <span className="text-sky-600 dark:text-sky-300">LinkedIn:</span>{" "}
            <a
              href={profile.linkedinProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-slate-900 dark:hover:text-white"
            >
              {profile.linkedinProfile}
            </a>
          </li>
          <li>
            <span className="text-sky-600 dark:text-sky-300">WhatsApp:</span>{" "}
            <a
              href={profile.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-slate-900 dark:hover:text-white"
            >
              {profile.whatsappDisplay}
            </a>
          </li>
          <li>
            <span className="text-sky-600 dark:text-sky-300">Instagram:</span>{" "}
            <a
              href={profile.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-slate-900 dark:hover:text-white"
            >
              {profile.instagramHandle}
            </a>
          </li>
          <li>
            <span className="text-sky-600 dark:text-sky-300">
              Buy Me a Coffee:
            </span>{" "}
            <a
              href={profile.buyMeACoffeeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-slate-900 dark:hover:text-white"
            >
              {profile.buyMeACoffeeUrl}
            </a>
          </li>
          <li>
            <span className="text-sky-600 dark:text-sky-300">Email:</span>{" "}
            <a
              href={`mailto:${profile.email}`}
              className="underline underline-offset-2 hover:text-slate-900 dark:hover:text-white"
            >
              {profile.email}
            </a>
          </li>
        </ul>
      );

    default:
      return (
        <p className="text-rose-600 dark:text-rose-300">
          Command not found: {rawCommand.trim()}. Type &ldquo;help&rdquo; for
          available commands.
        </p>
      );
  }
}

export default function MiniTerminal() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [commandLog, setCommandLog] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);

  const nextIdRef = useRef(1);
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [history]);

  const executeCommand = (rawCmd: string) => {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;

    setCommandLog((prev) => [...prev, trimmed]);
    setHistoryIndex(-1);

    if (trimmed.toLowerCase() === "clear") {
      setHistory([]);
      return;
    }

    const id = nextIdRef.current;
    nextIdRef.current += 1;

    setHistory((prev) => [
      ...prev,
      {
        id,
        command: trimmed,
        output: buildOutput(trimmed),
      },
    ]);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    executeCommand(input);
    setInput("");
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (commandLog.length === 0) return;

      const nextIndex =
        historyIndex === -1
          ? commandLog.length - 1
          : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIndex);
      setInput(commandLog[nextIndex] ?? "");
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      if (historyIndex === -1) return;

      if (historyIndex >= commandLog.length - 1) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        const nextIndex = historyIndex + 1;
        setHistoryIndex(nextIndex);
        setInput(commandLog[nextIndex] ?? "");
      }
    }
  };

  return (
    <section
      aria-label="Interactive developer terminal"
      className="bg-transparent py-6"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="rounded-xl border border-slate-200/90 dark:border-white/10 bg-white/85 dark:bg-zinc-950/80 backdrop-blur-md shadow-xl dark:shadow-2xl overflow-hidden">
          {/* Title Bar */}
          <div className="relative flex items-center justify-between px-4 py-3 border-b border-slate-200/80 dark:border-white/10 bg-slate-100/85 dark:bg-white/[0.03]">
            <div className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="w-3 h-3 rounded-full bg-[#FF5F56]"
              />
              <span
                aria-hidden="true"
                className="w-3 h-3 rounded-full bg-[#FFBD2E]"
              />
              <span
                aria-hidden="true"
                className="w-3 h-3 rounded-full bg-[#27C93F]"
              />
            </div>

            <span className="absolute left-1/2 -translate-x-1/2 text-xs font-mono text-slate-600 dark:text-zinc-400 select-none">
              deekshith@portfolio: ~
            </span>

            <span className="w-12" aria-hidden="true" />
          </div>

          {/* Quick-Run Command Chips */}
          <div className="flex flex-wrap items-center gap-1.5 px-4 py-2.5 border-b border-slate-200/70 dark:border-white/[0.07] bg-slate-50/70 dark:bg-white/[0.02]">
            {QUICK_COMMANDS.map((cmd) => (
              <button
                key={cmd}
                type="button"
                onClick={() => {
                  executeCommand(cmd);
                  inputRef.current?.focus();
                }}
                className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-white dark:bg-white/[0.05] border border-slate-200 dark:border-white/10 text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-white/15 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                {cmd}
              </button>
            ))}
          </div>

          {/* Scrollable Terminal Body */}
          <div
            ref={bodyRef}
            onClick={(e) => {
              if ((e.target as HTMLElement).tagName !== "A") {
                inputRef.current?.focus();
              }
            }}
            className="p-4 sm:p-5 font-mono text-xs space-y-3.5 min-h-[280px] sm:min-h-[360px] max-h-[420px] overflow-y-auto cursor-text"
          >
            <p className="text-slate-500 dark:text-zinc-400">
              Type{" "}
              <code className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white">
                help
              </code>{" "}
              to see available commands.
            </p>

            {history.map((entry) => (
              <div key={entry.id} className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                    deekshith@portfolio:~$
                  </span>
                  <span className="text-slate-900 dark:text-white">
                    {entry.command}
                  </span>
                </div>
                <div className="pl-2 sm:pl-4">{entry.output}</div>
              </div>
            ))}

            {/* Prompt Input */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 pt-1"
            >
              <label
                htmlFor="mini-terminal-input"
                className="text-emerald-600 dark:text-emerald-400 font-semibold shrink-0"
              >
                deekshith@portfolio:~$
              </label>
              <input
                ref={inputRef}
                id="mini-terminal-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="help"
                autoComplete="off"
                spellCheck={false}
                style={{ outline: "none", boxShadow: "none", border: "none" }}
                className="terminal-input w-full bg-transparent border-none outline-none focus:outline-none focus-visible:outline-none focus:ring-0 focus:border-none shadow-none caret-emerald-600 dark:caret-green-400 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-zinc-600"
              />
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
