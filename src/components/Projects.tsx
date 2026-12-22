import Image from "next/image";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { SocialIcon } from "@/components/SocialIcon";
import { projects } from "@/data/portfolio";
import { getTechIcon } from "@/utils/techIcons";

export default function Projects() {
  return (
    <section id="projects" className="bg-transparent py-6 scroll-mt-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between gap-4 mb-5">
          <div>
            <p className="font-handwriting text-base tracking-wide text-slate-500 dark:text-zinc-400">
              things I&apos;ve built
            </p>
            <h2 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-white mt-0.5">
              Featured Projects
            </h2>
          </div>
          <span className="text-xs font-mono text-slate-500 dark:text-zinc-500">
            0{projects.length}
          </span>
        </div>

        {/* Single-Column Horizontal Cards */}
        <div className="flex flex-col gap-6">
          {projects.map((project) => (
            <article
              key={project.id}
              className="group rounded-xl bg-white/75 dark:bg-zinc-950/65 backdrop-blur-md border border-slate-200/80 dark:border-white/10 p-5 sm:p-6 hover:border-slate-300 dark:hover:border-white/25 transition-colors shadow-sm dark:shadow-none"
            >
              <div className="flex flex-col md:flex-row gap-5 items-center">
                {/* Left Thumbnail */}
                <div className="relative md:w-80 w-full aspect-video overflow-hidden rounded-t-lg md:rounded-lg border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-zinc-900 shrink-0">
                  <Image
                    src={`${project.image}?v=2`}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 320px"
                    className="object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>

                {/* Right Details */}
                <div className="flex-1 min-w-0 w-full">
                  <h3 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white mb-2">
                    {project.title}
                  </h3>

                  <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed mb-3.5">
                    {project.description}
                  </p>

                  <ul
                    aria-label={`${project.title} tech stack`}
                    className="flex flex-wrap gap-1.5 mb-4"
                  >
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono text-slate-700 dark:text-zinc-300 bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08]"
                      >
                        {getTechIcon(tag)}
                        <span>{tag}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-200/80 dark:border-white/10">
                    {project.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${link.label} for ${project.title}`}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                          link.kind === "live"
                            ? "bg-slate-900 text-white border-slate-900 hover:bg-slate-800 dark:bg-white dark:text-[#060608] dark:border-white dark:hover:bg-zinc-200"
                            : "bg-slate-100 text-slate-800 border-slate-200 hover:bg-slate-200/80 dark:bg-white/[0.04] dark:text-zinc-200 dark:border-white/10 dark:hover:bg-white/[0.09] dark:hover:border-white/25"
                        }`}
                      >
                        {link.kind === "github" ? (
                          <SocialIcon kind="github" className="w-3.5 h-3.5" />
                        ) : (
                          <ExternalLink
                            className="w-3.5 h-3.5 text-sky-300 dark:text-sky-600"
                            aria-hidden="true"
                          />
                        )}
                        <span>{link.label}</span>
                        {link.kind === "github" && (
                          <ArrowUpRight
                            className="w-3 h-3 text-sky-600 dark:text-sky-400"
                            aria-hidden="true"
                          />
                        )}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
