import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { profile, projects } from "../data/portfolio";

const Projects = () => {
  return (
    <section
      id="projects"
      className="relative z-10 py-24 lg:py-32 border-t border-white/[0.08] bg-transparent"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14"
        >
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#D6C795] block mb-2.5">
              Selected Works · 04 Projects
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#F5F5F7]">
              Featured{" "}
              <span className="font-serif italic font-normal text-[#D6C795]">
                Projects
              </span>
            </h2>
          </div>

          <a
            href={profile.githubProfile}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#9CA0AC] hover:text-[#D6C795] underline underline-offset-4 transition-colors"
          >
            <span>All Repositories on GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </motion.div>

        {/* Redesigned 2x2 Frosted Glass Bento Grid (Vertical Scroll, Zero Images, No Case Study) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
          {projects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="group relative rounded-3xl border border-white/[0.09] bg-[#11131A]/65 backdrop-blur-xl p-7 sm:p-8 flex flex-col justify-between overflow-hidden hover:border-[#D6C795]/45 hover:bg-[#141720]/80 transition-all duration-300 shadow-[0_20px_60px_-24px_rgba(0,0,0,0.85)]"
            >
              {/* Subtle Corner Hover Aura */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 w-52 h-52 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-3xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(214,199,149,0.8) 0%, transparent 70%)",
                }}
              />

              <div className="relative z-10">
                {/* Top Meta Bar */}
                <div className="flex items-center justify-between gap-3 mb-5 pb-4 border-b border-white/[0.07]">
                  <div className="flex items-baseline gap-3">
                    <span className="font-serif italic text-2xl sm:text-3xl text-[#D6C795]">
                      {project.index}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/[0.08] text-[#9CA0AC]">
                      {project.category}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-[#656872]">
                    {project.year}
                  </span>
                </div>

                {/* Title & Subtitle */}
                <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F7] group-hover:text-[#D6C795] transition-colors mb-1">
                  {project.title}
                </h3>
                <p className="font-mono text-xs text-[#9CA0AC] mb-4">
                  {project.subtitle}
                </p>

                {/* Description */}
                <p className="text-sm text-[#9CA0AC] leading-relaxed mb-5">
                  {project.description}
                </p>

                {/* Key Highlights */}
                <ul className="space-y-1.5 mb-6 border-l border-[#D6C795]/30 pl-3.5">
                  {project.highlights.map((item) => (
                    <li key={item} className="text-xs text-[#9CA0AC]/90">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Footer: Tags & GitHub Links */}
              <div className="relative z-10 pt-5 border-t border-white/[0.07]">
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-[11px] font-mono text-[#9CA0AC]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {project.links.map((repo) => (
                    <a
                      key={repo.label}
                      href={repo.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.05] border border-white/15 text-xs font-medium text-[#F5F5F7] hover:border-[#D6C795] hover:text-[#D6C795] transition-colors"
                    >
                      <FaGithub className="text-sm" />
                      <span>{repo.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
