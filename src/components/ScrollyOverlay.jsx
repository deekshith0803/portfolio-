import React from "react";
import { FaArrowDown } from "react-icons/fa";

/**
 * Calculates opacity and translateY for each scroll storytelling phase
 * with smooth transitions and zero overlapping artifacts.
 */
function getPhaseStyle(progress, startFadeIn, peakStart, peakEnd, endFadeOut) {
  let opacity = 0;
  let translateY = 18;

  if (startFadeIn === 0 && progress <= peakStart) {
    opacity = 1;
    translateY = 0;
  } else if (progress >= startFadeIn && progress <= endFadeOut) {
    if (progress < peakStart) {
      const t = (progress - startFadeIn) / (peakStart - startFadeIn);
      opacity = t;
      translateY = (1 - t) * 18;
    } else if (progress <= peakEnd) {
      opacity = 1;
      translateY = 0;
    } else {
      const t = (progress - peakEnd) / (endFadeOut - peakEnd);
      opacity = Math.max(0, 1 - t);
      translateY = -t * 18;
    }
  } else if (progress > endFadeOut) {
    opacity = 0;
    translateY = -18;
  }

  const pointerEvents = opacity > 0.35 ? "auto" : "none";
  const visibility = opacity > 0.02 ? "visible" : "hidden";

  return {
    opacity,
    visibility,
    transform: `translate3d(0, ${translateY}px, 0)`,
    pointerEvents,
    transition: "opacity 0.25s ease-out, transform 0.25s ease-out",
  };
}

const ScrollyOverlay = ({ progress }) => {
  // Phase 1: 0% - 24% (Opening: Hero Statement)
  const phase1Style = getPhaseStyle(progress, 0.0, 0.0, 0.18, 0.25);

  // Phase 2: 25% - 52% (Movement: Walking & Creative Craft)
  const phase2Style = getPhaseStyle(progress, 0.25, 0.30, 0.46, 0.53);

  // Phase 3: 53% - 78% (Interaction: Turn & System Architecture)
  const phase3Style = getPhaseStyle(progress, 0.53, 0.58, 0.72, 0.80);

  // Phase 4: 80% - 100% (Closing: Selected Works & Transition)
  const phase4Style = getPhaseStyle(progress, 0.80, 0.84, 0.96, 1.0);

  return (
    <div className="absolute inset-0 pointer-events-none z-20 flex flex-col justify-between">
      {/* Top minimal status indicator */}
      <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-20 2xl:px-24 pt-20 sm:pt-24 flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-mono text-[#9CA0AC]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#D6C795]" />
          <span className="font-medium text-[#F5F5F7]">PORTFOLIO '26</span>
          <span className="text-white/20">—</span>
          <span>DEEKSHITH M.</span>
        </div>
      </div>

      {/* Main Left-Aligned Storytelling Content Block */}
      <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-20 2xl:px-24 my-auto flex items-end lg:items-center pb-24 lg:pb-0 min-h-[calc(100vh-10rem)]">
        <div className="w-full max-w-xl lg:max-w-2xl text-left">
          <div className="grid grid-cols-1 grid-rows-1 w-full">

            {/* ================= PHASE 1: OPENING (0%–25%) ================= */}
            <div style={phase1Style} className="col-start-1 row-start-1 flex flex-col items-start w-full">
              {/* Step indicator */}
              <span className="text-[10px] sm:text-[11px] font-mono text-[#D6C795] font-semibold mb-1.5 sm:mb-2 block tracking-wider">
                01 // OVERVIEW
              </span>

              {/* Eyebrow Label */}
              <div className="inline-flex items-center gap-2 mb-3 sm:mb-4 px-2.5 sm:px-3 py-1 rounded-full bg-[#D6C795]/10 border border-[#D6C795]/30">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D6C795]" />
                <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#D6C795]">
                  DEVELOPER / CREATIVE TECHNOLOGIST
                </span>
              </div>

              {/* Heading */}
              <h1 className="text-2xl sm:text-4xl lg:text-[3.5rem] font-semibold tracking-tight text-[#F5F5F7] leading-[1.12] mb-3 sm:mb-5">
                Building thoughtful <br className="hidden sm:inline" />
                digital experiences.
              </h1>

              {/* Description */}
              <p className="text-xs sm:text-base lg:text-lg text-[#9CA0AC] leading-relaxed max-w-lg mb-5 sm:mb-8 font-normal">
                I’m Deekshith M, a developer focused on clean software architecture and
                intuitive digital interfaces. I pair reliable engineering with calm, purposeful design.
              </p>

              {/* Buttons */}
              <div className="flex flex-wrap items-center gap-3 pointer-events-auto">
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center h-10 sm:h-11 px-5 sm:px-6 rounded-full bg-[#D6C795] text-[#0E1013] text-xs sm:text-sm font-semibold hover:bg-white transition-all shadow-md gap-2"
                >
                  <span>View Projects</span>
                  <FaArrowDown className="text-xs" />
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center justify-center h-10 sm:h-11 px-5 sm:px-6 rounded-full border border-white/15 bg-white/[0.05] text-[#F5F5F7] text-xs sm:text-sm font-medium hover:border-[#D6C795] hover:text-[#D6C795] hover:bg-[#D6C795]/10 transition-colors shadow-sm"
                >
                  Get in Touch
                </a>
              </div>
            </div>

            {/* ================= PHASE 2: MOVEMENT & CRAFT (25%–52%) ================= */}
            <div style={phase2Style} className="col-start-1 row-start-1 flex flex-col items-start w-full">
              {/* Step indicator */}
              <span className="text-[10px] sm:text-[11px] font-mono text-[#D6C795] font-semibold mb-1.5 sm:mb-2 block tracking-wider">
                02 // PHILOSOPHY
              </span>

              {/* Eyebrow */}
              <div className="inline-flex items-center gap-2 mb-3 sm:mb-4 px-2.5 sm:px-3 py-1 rounded-full bg-[#D6C795]/10 border border-[#D6C795]/30">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D6C795]" />
                <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#D6C795]">
                  MOTION & CRAFT
                </span>
              </div>

              {/* Heading */}
              <h2 className="text-2xl sm:text-4xl lg:text-[3.5rem] font-semibold tracking-tight text-[#F5F5F7] leading-[1.12] mb-3 sm:mb-4">
                Where system logic <br className="hidden sm:inline" />
                meets fluid motion.
              </h2>

              {/* Description */}
              <p className="text-xs sm:text-base lg:text-lg text-[#9CA0AC] leading-relaxed max-w-lg mb-4 sm:mb-6 font-normal">
                Mathematical precision married to natural interactive design. Crafting
                user interfaces that feel tactile, responsive, and alive across every interaction.
              </p>

              {/* Feature Pills */}
              <div className="flex flex-wrap gap-2 mb-5 sm:mb-7">
                <span className="px-2.5 sm:px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-[11px] sm:text-xs font-mono text-[#9CA0AC]">
                  Fluid Motion
                </span>
                <span className="px-2.5 sm:px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-[11px] sm:text-xs font-mono text-[#9CA0AC]">
                  Interactive 3D
                </span>
                <span className="px-2.5 sm:px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-[11px] sm:text-xs font-mono text-[#9CA0AC]">
                  Design Systems
                </span>
              </div>

              {/* Action Link */}
              <div className="pointer-events-auto">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-[#D6C795] hover:text-white font-semibold transition-colors"
                >
                  <span>Explore Featured Work</span>
                  <span>→</span>
                </a>
              </div>
            </div>

            {/* ================= PHASE 3: INTERACTION & SYSTEMS (53%–78%) ================= */}
            <div style={phase3Style} className="col-start-1 row-start-1 flex flex-col items-start w-full">
              {/* Step indicator */}
              <span className="text-[10px] sm:text-[11px] font-mono text-[#D6C795] font-semibold mb-1.5 sm:mb-2 block tracking-wider">
                03 // CAPABILITIES
              </span>

              {/* Eyebrow */}
              <div className="inline-flex items-center gap-2 mb-3 sm:mb-4 px-2.5 sm:px-3 py-1 rounded-full bg-[#D6C795]/10 border border-[#D6C795]/30">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D6C795]" />
                <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#D6C795]">
                  SYSTEM ARCHITECTURE
                </span>
              </div>

              {/* Heading */}
              <h2 className="text-2xl sm:text-4xl lg:text-[3.5rem] font-semibold tracking-tight text-[#F5F5F7] leading-[1.12] mb-3 sm:mb-4">
                Engineered for <br className="hidden sm:inline" />
                peak performance.
              </h2>

              {/* Description */}
              <p className="text-xs sm:text-base lg:text-lg text-[#9CA0AC] leading-relaxed max-w-lg mb-4 sm:mb-6 font-normal">
                End-to-end modern stack architecture. Translating complex system requirements
                into high-speed, secure, and resilient full-stack applications.
              </p>

              {/* Specs Grid */}
              <div className="grid grid-cols-2 gap-2.5 sm:gap-3 mb-5 sm:mb-7 w-full max-w-md">
                <div className="p-2.5 sm:p-3 rounded-xl bg-[#15171C] border border-white/10">
                  <span className="text-[10px] font-mono uppercase text-[#656872] block">Stack</span>
                  <span className="text-[11px] sm:text-xs font-mono font-medium text-[#F5F5F7]">React • Node • MongoDB</span>
                </div>
                <div className="p-2.5 sm:p-3 rounded-xl bg-[#15171C] border border-white/10">
                  <span className="text-[10px] font-mono uppercase text-[#656872] block">Standards</span>
                  <span className="text-[11px] sm:text-xs font-mono font-medium text-[#D6C795]">Clean & Modular</span>
                </div>
              </div>

              {/* Button */}
              <div className="pointer-events-auto">
                <a
                  href="#about"
                  className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-[#D6C795] hover:text-white font-semibold transition-colors"
                >
                  <span>Read About Stack</span>
                  <span>→</span>
                </a>
              </div>
            </div>

            {/* ================= PHASE 4: CLOSING & TRANSITION (80%–100%) ================= */}
            <div style={phase4Style} className="col-start-1 row-start-1 flex flex-col items-start w-full">
              {/* Step indicator */}
              <span className="text-[10px] sm:text-[11px] font-mono text-[#D6C795] font-semibold mb-1.5 sm:mb-2 block tracking-wider">
                04 // SHOWCASE
              </span>

              {/* Eyebrow */}
              <div className="inline-flex items-center gap-2 mb-3 sm:mb-4 px-2.5 sm:px-3 py-1 rounded-full bg-[#D6C795]/10 border border-[#D6C795]/30">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D6C795]" />
                <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#D6C795]">
                  SELECTED WORKS
                </span>
              </div>

              {/* Heading */}
              <h2 className="text-2xl sm:text-4xl lg:text-[3.5rem] font-semibold tracking-tight text-[#F5F5F7] leading-[1.12] mb-3 sm:mb-4">
                Explore the <br className="hidden sm:inline" />
                featured projects.
              </h2>

              {/* Description */}
              <p className="text-xs sm:text-base lg:text-lg text-[#9CA0AC] leading-relaxed max-w-lg mb-5 sm:mb-7 font-normal">
                Curated builds including the LearnHub e-learning backend, CineTrack media explorer,
                and Fixora on-demand service platform.
              </p>

              {/* Action Button */}
              <div className="pointer-events-auto">
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center h-10 sm:h-11 px-5 sm:px-6 rounded-full bg-[#D6C795] text-[#0E1013] text-xs sm:text-sm font-semibold hover:bg-white transition-all shadow-md gap-2"
                >
                  <span>Continue to Projects</span>
                  <FaArrowDown className="text-xs" />
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Floating Bottom Scroll Tracker */}
      <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-20 2xl:px-24 pb-6 sm:pb-8 flex items-center justify-between text-xs font-mono text-[#9CA0AC] pointer-events-auto">
        <div
          className={`flex items-center gap-2 transition-opacity duration-300 ${
            progress > 0.12 ? "opacity-0" : "opacity-100"
          }`}
        >
          <span className="text-[10px] sm:text-[11px] uppercase tracking-wider">Scroll to explore</span>
          <FaArrowDown className="text-[#D6C795] text-[10px] animate-bounce" />
        </div>

        <div className="ml-auto flex items-center gap-2.5 sm:gap-3">
          <span className="text-[10px] sm:text-[11px] font-mono text-[#D6C795] font-semibold">
            {progress < 0.25 ? "01" : progress < 0.53 ? "02" : progress < 0.80 ? "03" : "04"} / 04
          </span>
          <div className="w-16 sm:w-28 h-1 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#D6C795] rounded-full transition-all duration-150"
              style={{ width: `${Math.round(progress * 100)}%` }}
            />
          </div>
          <span className="text-[10px] sm:text-[11px] font-mono text-[#9CA0AC]">
            {Math.round(progress * 100)}%
          </span>
        </div>
      </div>
    </div>
  );
};

export default ScrollyOverlay;
