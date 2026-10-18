import React, { useEffect, useRef, useState, useCallback } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ScrollyOverlay from "./ScrollyOverlay";

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 240;
const FRAME_PATH = (index) =>
  `/sequence/ezgif-frame-${String(index).padStart(3, "0")}.jpg`;

/**
 * Accurately tracks the horizontal center ratio of the 3D character
 * across the 240 frames (measured from source 1920x1080 frames):
 * Frame 001: x=1480 (0.77)
 * Frame 080: x=1240 (0.65)
 * Frame 160: x=1380 (0.72)
 * Frame 240: x=1260 (0.66)
 */
function getCharCenterRatio(progress) {
  const p = Math.max(0, Math.min(1, progress));
  if (p < 0.35) {
    // Frames 1 to ~84: character walks from right (x=0.77) towards left (x=0.65)
    const t = p / 0.35;
    return 0.77 - t * 0.12;
  } else if (p < 0.65) {
    // Frames 85 to ~156: turns towards camera (x=0.65 -> x=0.72)
    const t = (p - 0.35) / 0.30;
    return 0.65 + t * 0.07;
  } else {
    // Frames 157 to 240: steps forward into final pose (x=0.72 -> x=0.66)
    const t = (p - 0.65) / 0.35;
    return 0.72 - t * 0.06;
  }
}

const ScrollyCanvas = () => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  // References for animation state
  const imagesRef = useRef([]);
  const loadedFramesSet = useRef(new Set());
  const currentRenderedFrameRef = useRef(1);
  const targetFrameRef = useRef(1);
  const rafIdRef = useRef(null);
  const isUnmountedRef = useRef(false);

  // User-facing states
  const [scrollProgress, setScrollProgress] = useState(0);
  const [loadProgress, setLoadProgress] = useState(0);
  const [isInitialReady, setIsInitialReady] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Draw image onto canvas with cover scaling, responsive positioning, and focal tracking
  const drawImageToCanvas = useCallback((img, progress = 0) => {
    const canvas = canvasRef.current;
    if (!canvas || !img || !img.complete || img.naturalWidth === 0) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const viewWidth = window.innerWidth;
    const viewHeight = window.innerHeight;

    const targetCanvasWidth = Math.floor(viewWidth * dpr);
    const targetCanvasHeight = Math.floor(viewHeight * dpr);

    if (canvas.width !== targetCanvasWidth || canvas.height !== targetCanvasHeight) {
      canvas.width = targetCanvasWidth;
      canvas.height = targetCanvasHeight;
    }

    ctx.save();
    ctx.scale(dpr, dpr);

    // Cover math preserving 16:9 aspect ratio
    const imgWidth = img.naturalWidth || 1920;
    const imgHeight = img.naturalHeight || 1080;
    const imgRatio = imgWidth / imgHeight;
    const viewRatio = viewWidth / viewHeight;

    let renderWidth, renderHeight;
    if (viewRatio > imgRatio) {
      renderWidth = viewWidth;
      renderHeight = viewWidth / imgRatio;
    } else {
      renderHeight = viewHeight;
      renderWidth = viewHeight * imgRatio;
    }

    // Subtle editorial camera zoom
    const clampedProgress = Math.max(0, Math.min(1, progress));
    const subtleZoom = 1.0 + clampedProgress * 0.05;
    renderWidth *= subtleZoom;
    renderHeight *= subtleZoom;

    // Get exact horizontal character center in source image
    const charCenterInFrame = getCharCenterRatio(clampedProgress);

    let drawX, drawY;

    if (viewWidth >= 1024) {
      // Desktop: place character in the right column (~70% across viewport)
      const targetScreenX = viewWidth * 0.70;
      const idealX = targetScreenX - renderWidth * charCenterInFrame;
      drawX = Math.min(0, Math.max(viewWidth - renderWidth, idealX));

      // Vertical centering aligned with eye level
      const idealY = viewHeight * 0.44 - renderHeight * 0.40;
      drawY = Math.min(0, Math.max(viewHeight - renderHeight, idealY));
    } else {
      // Mobile / Tablet: ALWAYS place character in the exact horizontal center of the screen
      // (viewWidth * 0.50) is the dead center!
      drawX = viewWidth * 0.50 - renderWidth * charCenterInFrame;

      // Position character so head, glasses & torso sit comfortably below the navbar
      drawY = Math.max(-renderHeight * 0.05, 68 - renderHeight * 0.06);
    }

    ctx.drawImage(img, drawX, drawY, renderWidth, renderHeight);
    ctx.restore();
  }, []);

  // Find nearest loaded frame if current target frame isn't ready yet
  const getNearestLoadedFrame = useCallback((targetIndex) => {
    if (loadedFramesSet.current.has(targetIndex)) {
      return imagesRef.current[targetIndex];
    }

    for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
      const prev = targetIndex - offset;
      if (prev >= 1 && loadedFramesSet.current.has(prev)) {
        return imagesRef.current[prev];
      }
      const next = targetIndex + offset;
      if (next <= TOTAL_FRAMES && loadedFramesSet.current.has(next)) {
        return imagesRef.current[next];
      }
    }
    return imagesRef.current[1] || null;
  }, []);

  const renderCurrent = useCallback(() => {
    const target = targetFrameRef.current;
    const frameImg = getNearestLoadedFrame(target);
    if (frameImg) {
      drawImageToCanvas(frameImg, scrollProgress);
      currentRenderedFrameRef.current = target;
    }
  }, [drawImageToCanvas, getNearestLoadedFrame, scrollProgress]);

  // Reduced motion preference
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  // Preloading image sequence with concurrency
  useEffect(() => {
    isUnmountedRef.current = false;
    imagesRef.current = new Array(TOTAL_FRAMES + 1);

    let loadedCount = 0;

    const onFrameLoad = (index, img) => {
      if (isUnmountedRef.current) return;
      imagesRef.current[index] = img;
      loadedFramesSet.current.add(index);
      loadedCount++;

      setLoadProgress(Math.round((loadedCount / TOTAL_FRAMES) * 100));

      if (index === 1 && !isInitialReady) {
        setIsInitialReady(true);
        drawImageToCanvas(img, 0);
      } else if (index === targetFrameRef.current) {
        drawImageToCanvas(img, scrollProgress);
      }
    };

    // Stage 1: Critical Frame 1
    const img1 = new Image();
    img1.src = FRAME_PATH(1);
    img1.onload = () => onFrameLoad(1, img1);

    // Stage 2: Staggered keyframes for immediate responsive scrub
    const keyframes = [];
    for (let i = 2; i <= TOTAL_FRAMES; i += 5) {
      keyframes.push(i);
    }
    if (!keyframes.includes(TOTAL_FRAMES)) keyframes.push(TOTAL_FRAMES);

    // Stage 3: Remaining frames
    const remainingFrames = [];
    for (let i = 2; i <= TOTAL_FRAMES; i++) {
      if (!keyframes.includes(i)) {
        remainingFrames.push(i);
      }
    }

    const loadQueue = [...keyframes, ...remainingFrames];
    const CONCURRENCY = 6;
    let activeLoads = 0;
    let queueIndex = 0;

    const pumpQueue = () => {
      if (isUnmountedRef.current) return;
      while (activeLoads < CONCURRENCY && queueIndex < loadQueue.length) {
        const frameNum = loadQueue[queueIndex++];
        activeLoads++;

        const img = new Image();
        img.src = FRAME_PATH(frameNum);
        img.onload = () => {
          activeLoads--;
          onFrameLoad(frameNum, img);
          pumpQueue();
        };
        img.onerror = () => {
          activeLoads--;
          pumpQueue();
        };
      }
    };

    pumpQueue();

    return () => {
      isUnmountedRef.current = true;
    };
  }, [drawImageToCanvas]);

  // GSAP ScrollTrigger Integration
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let ticking = false;

    const handleProgressUpdate = (progress) => {
      setScrollProgress(progress);

      if (!prefersReducedMotion) {
        const frameIndex = Math.min(
          TOTAL_FRAMES,
          Math.max(1, Math.round(progress * (TOTAL_FRAMES - 1)) + 1)
        );
        targetFrameRef.current = frameIndex;

        const frameImg = getNearestLoadedFrame(frameIndex);
        if (frameImg) {
          drawImageToCanvas(frameImg, progress);
        }
      }
    };

    const trigger = ScrollTrigger.create({
      trigger: container,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        if (!ticking) {
          rafIdRef.current = requestAnimationFrame(() => {
            handleProgressUpdate(self.progress);
            ticking = false;
          });
          ticking = true;
        }
      },
    });

    const handleResize = () => {
      renderCurrent();
      ScrollTrigger.refresh();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
      trigger.kill();
    };
  }, [drawImageToCanvas, getNearestLoadedFrame, renderCurrent, prefersReducedMotion]);

  // Bottom fade calculation to glide seamlessly into the Projects section
  const bottomFadeOpacity = Math.max(0, Math.min(1, (scrollProgress - 0.78) * 4.5));

  return (
    <section
      ref={containerRef}
      id="home"
      className="relative w-full h-[360vh] sm:h-[390vh] lg:h-[420vh] bg-[#0E1013]"
    >
      {/* Sticky Full-Viewport Canvas Stage */}
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden z-10">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full block object-cover"
          style={{ willChange: "transform" }}
        />

        {/* Desktop Left-Side Dark Gradient Mask matching image background #0E1013 */}
        <div
          className="hidden lg:block absolute inset-y-0 left-0 w-[64%] pointer-events-none z-10"
          style={{
            background:
              "linear-gradient(to right, #0E1013 0%, #0E1013 46%, rgba(14, 16, 19, 0.94) 56%, rgba(14, 16, 19, 0.6) 72%, transparent 100%)",
          }}
        />

        {/* Mobile / Tablet Bottom-Up Dark Gradient Mask */}
        <div
          className="lg:hidden absolute inset-x-0 bottom-0 h-[56%] pointer-events-none z-10"
          style={{
            background:
              "linear-gradient(to top, #0E1013 0%, #0E1013 42%, rgba(14, 16, 19, 0.9) 68%, transparent 100%)",
          }}
        />

        {/* Ambient Top Dark Gradient under Navbar */}
        <div
          className="absolute top-0 left-0 w-full h-24 pointer-events-none z-10"
          style={{
            background:
              "linear-gradient(to bottom, #0E1013 0%, rgba(14, 16, 19, 0.85) 60%, transparent 100%)",
          }}
        />

        {/* Seamless Bottom Gradient Fade into Projects section */}
        <div
          className="absolute bottom-0 left-0 w-full h-36 pointer-events-none z-10 transition-opacity duration-200"
          style={{
            opacity: bottomFadeOpacity,
            background:
              "linear-gradient(to top, #0E1013 0%, #0E1013 40%, rgba(14, 16, 19, 0.9) 70%, transparent 100%)",
          }}
        />

        {/* Minimal Initial Loading State */}
        {!isInitialReady && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0E1013] z-30 transition-opacity duration-500">
            <div className="flex flex-col items-center gap-3">
              <div className="w-8 h-8 rounded-full border-2 border-white/10 border-t-[#D6C795] animate-spin" />
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#9CA0AC]">
                Loading Experience • {loadProgress}%
              </span>
            </div>
          </div>
        )}

        {/* Scrollytelling Typography Overlay */}
        <ScrollyOverlay progress={scrollProgress} />
      </div>
    </section>
  );
};

export default ScrollyCanvas;
