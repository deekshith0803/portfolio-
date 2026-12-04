import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Send } from "lucide-react";
import { profile, socialLinks } from "../data/portfolio";

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${formState.name}`);
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setFormState({ name: "", email: "", message: "" });
    setTimeout(() => setSubmitted(false), 4500);
  };

  return (
    <section
      id="contact"
      className="relative z-10 py-28 lg:py-36 border-t border-white/[0.08] bg-transparent overflow-hidden"
    >
      {/* Subtle Radial Warm Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/4 w-[520px] h-[360px] rounded-full opacity-15 blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(214,199,149,0.6) 0%, transparent 72%)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start"
        >
          {/* Left Editorial Contact Info */}
          <div className="lg:col-span-5">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#D6C795] block mb-3">
              Contact
            </span>

            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#F5F5F7] mb-5 leading-[1.08]">
              Start a{" "}
              <span className="font-serif italic font-normal text-[#D6C795]">
                conversation
              </span>
              .
            </h2>

            <p className="text-sm sm:text-base text-[#9CA0AC] leading-relaxed mb-8">
              Available for full-time engineering roles, freelance builds, or
              discussing new web products.
            </p>

            <div className="mb-8">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-3 text-sm font-mono text-[#F5F5F7] hover:text-[#D6C795] transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span className="text-emerald-400">Copied {profile.email}</span>
                  </>
                ) : (
                  <>
                    <span className="underline underline-offset-4 decoration-white/20">
                      {profile.email}
                    </span>
                    <Copy className="w-3.5 h-3.5 text-[#9CA0AC]" />
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-6 border-t border-white/[0.08]">
              {socialLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-1 text-xs font-mono text-[#9CA0AC] hover:text-[#D6C795] transition-colors"
                >
                  <span>{item.name}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity" />
                </a>
              ))}
            </div>
          </div>

          {/* Right Clean Architectural Form (Zero Nested Box Clutter) */}
          <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-[11px] font-mono uppercase tracking-[0.16em] text-[#656872] mb-2"
                >
                  01 / Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, name: e.target.value }))
                  }
                  placeholder="Your name"
                  className="w-full h-11 bg-transparent border-b border-white/15 text-sm sm:text-base text-[#F5F5F7] placeholder:text-[#656872] focus:border-[#D6C795] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-[11px] font-mono uppercase tracking-[0.16em] text-[#656872] mb-2"
                >
                  02 / Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, email: e.target.value }))
                  }
                  placeholder="you@example.com"
                  className="w-full h-11 bg-transparent border-b border-white/15 text-sm sm:text-base text-[#F5F5F7] placeholder:text-[#656872] focus:border-[#D6C795] focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-[11px] font-mono uppercase tracking-[0.16em] text-[#656872] mb-2"
              >
                03 / Message
              </label>
              <textarea
                id="contact-message"
                rows={3}
                required
                value={formState.message}
                onChange={(e) =>
                  setFormState((prev) => ({ ...prev, message: e.target.value }))
                }
                placeholder="Tell me about your project or opportunity..."
                className="w-full py-2.5 bg-transparent border-b border-white/15 text-sm sm:text-base text-[#F5F5F7] placeholder:text-[#656872] focus:border-[#D6C795] focus:outline-none transition-colors resize-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="submit"
                className="inline-flex items-center gap-2.5 h-12 px-7 rounded-full bg-[#D6C795] text-[#090A0E] text-sm font-semibold hover:bg-[#EAE0BA] transition-all shadow-[0_0_28px_-8px_rgba(214,199,149,0.5)]"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send Message</span>
              </button>

              {submitted && (
                <span className="text-xs font-mono text-emerald-400">
                  Opening your mail client...
                </span>
              )}
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
