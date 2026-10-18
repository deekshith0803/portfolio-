import React from "react";
import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";

const projects = [
  {
    title: "LearnHub",
    category: "Backend System",
    subtitle: "E-Learning Management System",
    description:
      "A scalable backend architecture for e-learning platforms featuring course administration, role-based access control, secure JWT authentication, and structured RESTful API endpoints.",
    tags: ["Node.js", "Express.js", "MongoDB", "JWT", "REST API"],
    link: "https://github.com/deekshith0803/LearnHub-Backend-E-Learning-Management-System",
  },
  {
    title: "CineTrack",
    category: "Web Application",
    subtitle: "Movie & Series Tracker",
    description:
      "A responsive media tracking application designed for cinematic discovery, personalized watchlists, and browsing trending entertainment powered by the TMDB API.",
    tags: ["React", "JavaScript", "Tailwind CSS", "TMDB API"],
    link: "https://github.com/deekshith0803/CineTrack-Movie-Series-Tracker",
  },
  {
    title: "Fixora",
    category: "Full-Stack Platform",
    subtitle: "Service Booking Platform",
    description:
      "An on-demand service-booking platform connecting clients with skilled professionals, built with structured booking workflows, responsive UI, and full-stack database management.",
    tags: ["React", "Node.js", "Express.js", "MongoDB"],
    link: "https://github.com/deekshith0803/Service-booking-platform",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 lg:py-32 border-t border-white/[0.08] bg-[#0E1013]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="mb-14 sm:mb-18 max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D6C795]" />
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D6C795]">
              Featured Projects
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#F5F5F7] mb-4">
            Selected Works
          </h2>
          <p className="text-base text-[#9CA0AC] leading-relaxed">
            Focused software engineering projects spanning backend systems architecture,
            dynamic frontend applications, and full-stack service workflows.
          </p>
        </motion.div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
                ease: [0.21, 0.47, 0.32, 0.98],
              }}
              className="group bg-[#15171C] rounded-2xl border border-white/[0.08] p-7 flex flex-col justify-between hover:border-[#D6C795]/60 hover:bg-[#181B21] transition-all duration-300 shadow-sm"
            >
              <div>
                {/* Meta Top Line */}
                <div className="flex items-center justify-between text-xs font-mono mb-5 pb-3.5 border-b border-white/[0.06]">
                  <span className="text-[#D6C795] font-medium">{project.category}</span>
                  <span className="text-[#656872]">0{index + 1}</span>
                </div>

                {/* Title & Subtitle */}
                <h3 className="text-xl font-semibold text-[#F5F5F7] group-hover:text-[#D6C795] transition-colors mb-1.5">
                  {project.title}
                </h3>
                <p className="text-xs font-medium text-[#9CA0AC] mb-4 font-mono">
                  {project.subtitle}
                </p>

                {/* Description */}
                <p className="text-sm text-[#9CA0AC] leading-relaxed mb-6 font-normal">
                  {project.description}
                </p>
              </div>

              <div>
                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded bg-white/[0.05] border border-white/[0.08] text-[11px] font-mono text-[#9CA0AC]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* GitHub Action Link */}
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-between w-full pt-4 border-t border-white/[0.06] text-xs font-medium text-[#F5F5F7] group-hover:text-[#D6C795] transition-colors"
                  aria-label={`View ${project.title} repository on GitHub`}
                >
                  <span className="flex items-center gap-2">
                    <FaGithub className="text-sm" />
                    <span>View Repository</span>
                  </span>
                  <span className="font-mono text-sm transition-transform duration-200 group-hover:translate-x-0.5">
                    →
                  </span>
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
