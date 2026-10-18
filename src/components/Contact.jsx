import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedinIn,
  FaEnvelope,
  FaCoffee,
  FaCheck,
  FaArrowRight,
} from "react-icons/fa";

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/deekshith0803",
    icon: FaGithub,
    label: "github.com/deekshith0803",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/deekshith-m-378bb9302/",
    icon: FaLinkedinIn,
    label: "linkedin.com/in/deekshith-m",
  },
  {
    name: "Buy Me a Coffee",
    href: "https://buymeacoffee.com/deekshith0803",
    icon: FaCoffee,
    label: "buymeacoffee.com/deekshith0803",
  },
];

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const email = "deekshithm321@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section id="contact" className="py-24 lg:py-32 border-t border-white/[0.08] bg-[#0E1013]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="bg-[#15171C] rounded-3xl border border-white/[0.08] p-8 sm:p-14 lg:p-16 max-w-4xl mx-auto shadow-xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="text-center max-w-xl mx-auto"
          >
            {/* Small uppercase label */}
            <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 rounded-full bg-[#D6C795]/10 border border-[#D6C795]/30">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D6C795]" />
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D6C795]">
                Get in Touch
              </span>
            </div>

            {/* Clear Heading */}
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#F5F5F7] mb-4">
              Let’s build something together.
            </h2>

            <p className="text-base text-[#9CA0AC] leading-relaxed mb-8">
              Whether you have an upcoming project, an engineering role to discuss,
              or would like to connect, my inbox is always open.
            </p>

            {/* Email Box & Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-10">
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center justify-center h-11 px-6 rounded-full bg-[#D6C795] text-[#0E1013] text-xs sm:text-sm font-semibold hover:bg-white transition-all shadow-md gap-2 w-full sm:w-auto"
              >
                <FaEnvelope className="text-xs" />
                <span>Send an Email</span>
                <FaArrowRight className="text-[10px]" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-center h-11 px-5 rounded-full border border-white/15 bg-white/[0.05] text-[#F5F5F7] text-xs sm:text-sm font-medium hover:border-[#D6C795] hover:text-[#D6C795] hover:bg-[#D6C795]/10 transition-colors gap-2 w-full sm:w-auto"
              >
                {copied ? (
                  <>
                    <FaCheck className="text-xs text-[#D6C795]" />
                    <span className="text-[#D6C795]">Email Copied</span>
                  </>
                ) : (
                  <>
                    <span className="font-mono text-xs">{email}</span>
                    <span className="text-xs text-[#9CA0AC]">(Copy)</span>
                  </>
                )}
              </button>
            </div>

            {/* Verified Links Grid */}
            <div className="pt-8 border-t border-white/[0.06] flex flex-wrap items-center justify-center gap-6 text-xs">
              {socialLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-[#9CA0AC] hover:text-[#D6C795] transition-colors"
                >
                  <item.icon className="text-sm text-[#D6C795]" />
                  <span className="font-medium">{item.name}</span>
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
