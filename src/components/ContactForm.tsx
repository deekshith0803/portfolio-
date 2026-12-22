"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Phone, Send } from "lucide-react";
import { profile } from "@/data/portfolio";

interface FormValues {
  name: string;
  email: string;
  message: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ContactFormProps {
  showPhone?: boolean;
}

export default function ContactForm({ showPhone = true }: ContactFormProps) {
  const [values, setValues] = useState<FormValues>({
    name: "",
    email: "",
    message: "",
  });
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [submittedName, setSubmittedName] = useState<string>("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage("");

    const trimmedName = values.name.trim();
    const trimmedEmail = values.email.trim();
    const trimmedMessage = values.message.trim();

    if (trimmedName.length < 2) {
      setErrorMessage("Please enter your name (at least 2 characters).");
      return;
    }

    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    if (trimmedMessage.length < 5) {
      setErrorMessage("Please write a brief message (at least 5 characters).");
      return;
    }

    setSubmittedName(trimmedName);
    setValues({ name: "", email: "", message: "" });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="flex flex-col gap-4">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1.5"
          >
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            placeholder="Your name"
            value={values.name}
            onChange={(e) => {
              setValues((prev) => ({ ...prev, name: e.target.value }));
              if (submittedName) setSubmittedName("");
            }}
            className="w-full rounded-lg bg-slate-100/80 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-zinc-500 focus:border-sky-500 dark:focus:border-sky-200/60 focus:bg-white dark:focus:bg-white/[0.06] focus:outline-none transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1.5"
          >
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            placeholder="you@example.com"
            value={values.email}
            onChange={(e) => {
              setValues((prev) => ({ ...prev, email: e.target.value }));
              if (submittedName) setSubmittedName("");
            }}
            className="w-full rounded-lg bg-slate-100/80 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-zinc-500 focus:border-sky-500 dark:focus:border-sky-200/60 focus:bg-white dark:focus:bg-white/[0.06] focus:outline-none transition-colors"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1.5"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          placeholder="Tell me about the role, project, or opportunity..."
          value={values.message}
          onChange={(e) => {
            setValues((prev) => ({ ...prev, message: e.target.value }));
            if (submittedName) setSubmittedName("");
          }}
          className="w-full rounded-lg bg-slate-100/80 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-zinc-500 focus:border-sky-500 dark:focus:border-sky-200/60 focus:bg-white dark:focus:bg-white/[0.06] focus:outline-none transition-colors resize-none"
        />
      </div>

      {errorMessage && (
        <p
          role="alert"
          className="text-xs text-rose-700 dark:text-rose-300 bg-rose-500/10 border border-rose-500/25 rounded-lg px-3 py-2"
        >
          {errorMessage}
        </p>
      )}

      {submittedName && (
        <div
          role="status"
          className="flex items-start gap-2.5 text-xs text-emerald-800 dark:text-emerald-200 bg-emerald-500/10 border border-emerald-500/25 rounded-lg px-3.5 py-2.5"
        >
          <CheckCircle2
            className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <span>
            Thanks {submittedName}! Your message has been prepared—you can also
            reach me directly at {profile.email}.
          </span>
        </div>
      )}

      <div className="flex flex-col gap-3 pt-1">
        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-slate-100/75 dark:bg-white/[0.04] border border-slate-200/90 dark:border-white/10 px-4 py-3 text-xs font-semibold text-slate-900 dark:text-white hover:border-slate-300 dark:hover:border-white/25 hover:bg-white dark:hover:bg-white/[0.07] transition-colors"
        >
          <Send
            className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400"
            aria-hidden="true"
          />
          <span>Send Message</span>
        </button>

        {showPhone && (
          <div className="inline-flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-zinc-400">
            <Phone
              className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400"
              aria-hidden="true"
            />
            <a
              href={`tel:${profile.phone.replace(/\s+/g, "")}`}
              className="hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              {profile.phone}
            </a>
            <span>·</span>
            <span>{profile.location}</span>
          </div>
        )}
      </div>
    </form>
  );
}
