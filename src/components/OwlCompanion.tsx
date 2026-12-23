"use client";

import { useEffect, useRef, useState } from "react";

export default function OwlCompanion() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const bodyRef = useRef<SVGSVGElement | null>(null);
  const leftPupilRef = useRef<SVGRectElement | null>(null);
  const rightPupilRef = useRef<SVGRectElement | null>(null);
  const isFlyingRef = useRef<boolean>(false);

  const [isFlying, setIsFlying] = useState(false);
  const [blinking, setBlinking] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const getBounds = () => {
      const isSmall = window.innerWidth < 640;
      return {
        maxX: Math.max(16, window.innerWidth - (isSmall ? 52 : 68)),
        maxY: Math.max(16, window.innerHeight - (isSmall ? 64 : 72)),
      };
    };

    const initialBounds = getBounds();
    let currentX = initialBounds.maxX - 16;
    let currentY = initialBounds.maxY - 24;
    let targetX = currentX;
    let targetY = currentY;
    let cursorX = currentX;
    let cursorY = currentY;
    let lastTime = performance.now();
    let frameId = 0;

    const updateTargetFromPoint = (clientX: number, clientY: number) => {
      cursorX = clientX;
      cursorY = clientY;
      const { maxX, maxY } = getBounds();
      const offsetX = window.innerWidth < 640 ? 18 : 28;
      const offsetY = window.innerWidth < 640 ? 18 : 24;

      targetX = Math.min(Math.max(clientX + offsetX, 12), maxX);
      targetY = Math.min(Math.max(clientY + offsetY, 12), maxY);
    };

    const handleMouseMove = (event: MouseEvent) => {
      updateTargetFromPoint(event.clientX, event.clientY);
    };

    const handleTouch = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (!touch) return;
      updateTargetFromPoint(touch.clientX, touch.clientY);
    };

    const handleResize = () => {
      const { maxX, maxY } = getBounds();
      targetX = Math.min(targetX, maxX);
      targetY = Math.min(targetY, maxY);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("touchstart", handleTouch, { passive: true });
    window.addEventListener("touchmove", handleTouch, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });

    // Periodic calm pixel blink only while resting stationary
    const blinkInterval = window.setInterval(() => {
      if (!isFlyingRef.current) {
        setBlinking(true);
        window.setTimeout(() => setBlinking(false), 150);
      }
    }, 3400);

    const tick = (now: number) => {
      if (mediaQuery.matches) {
        const { maxX, maxY } = getBounds();
        if (wrapperRef.current) {
          wrapperRef.current.style.transform = `translate3d(${maxX - 12}px, ${maxY - 12}px, 0)`;
        }
        return;
      }

      const dtSeconds = Math.min(Math.max((now - lastTime) / 1000, 0.001), 0.05);
      lastTime = now;

      const dx = targetX - currentX;
      const dy = targetY - currentY;
      const distance = Math.hypot(dx, dy);
      const moving = distance > 6;

      if (moving !== isFlyingRef.current) {
        isFlyingRef.current = moving;
        setIsFlying(moving);
      }

      if (distance > 0.5) {
        // Frame-rate-independent slow glide (~0.018 per 60fps frame)
        const followFactor = 1 - Math.exp(-1.15 * dtSeconds);
        currentX += dx * followFactor;
        currentY += dy * followFactor;
      } else {
        currentX = targetX;
        currentY = targetY;
      }

      // Gentle flying bob ONLY while actively gliding toward pointer/touch
      const flyBob = moving ? Math.sin(now * 0.012) * 3 : 0;

      if (wrapperRef.current) {
        wrapperRef.current.style.transform = `translate3d(${currentX.toFixed(1)}px, ${(currentY + flyBob).toFixed(1)}px, 0)`;
      }

      const tiltDeg = moving ? Math.max(-8, Math.min(8, dx * 0.05)) : 0;
      if (bodyRef.current) {
        bodyRef.current.style.transform = `rotate(${tiltDeg.toFixed(2)}deg)`;
      }

      const owlHalf = window.innerWidth < 640 ? 20 : 24;
      const owlCenterX = currentX + owlHalf;
      const owlCenterY = currentY + owlHalf;
      const angle = Math.atan2(cursorY - owlCenterY, cursorX - owlCenterX);
      const pupilOffsetX = Math.cos(angle) * 1.4;
      const pupilOffsetY = Math.sin(angle) * 1.2;

      const pupilTransform = `translate(${pupilOffsetX.toFixed(2)}px, ${pupilOffsetY.toFixed(2)}px)`;
      if (leftPupilRef.current) {
        leftPupilRef.current.style.transform = pupilTransform;
      }
      if (rightPupilRef.current) {
        rightPupilRef.current.style.transform = pupilTransform;
      }

      frameId = window.requestAnimationFrame(tick);
    };

    frameId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchstart", handleTouch);
      window.removeEventListener("touchmove", handleTouch);
      window.removeEventListener("resize", handleResize);
      window.clearInterval(blinkInterval);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="fixed top-0 left-0 z-50 pointer-events-none select-none will-change-transform"
    >
      <svg
        ref={bodyRef}
        viewBox="0 0 24 24"
        shapeRendering="crispEdges"
        className="w-10 h-10 sm:w-12 sm:h-12 drop-shadow-[0_6px_14px_rgba(0,0,0,0.45)] transition-transform duration-150"
      >
        {/* Subtle outline so owl stays crisp in both light & dark modes */}
        <rect x="4" y="1" width="4" height="3" fill="#334155" />
        <rect x="16" y="1" width="4" height="3" fill="#334155" />
        <rect x="5" y="3" width="14" height="17" fill="#334155" />
        <rect x="3" y="12" width="18" height="7" fill="#334155" />

        {/* Ear tufts (frosty white & icy blue tips) */}
        <rect x="5" y="2" width="2" height="2" fill="#BAE6FD" />
        <rect x="17" y="2" width="2" height="2" fill="#BAE6FD" />
        <rect x="6" y="3" width="2" height="2" fill="#F8FAFC" />
        <rect x="16" y="3" width="2" height="2" fill="#F8FAFC" />

        {/* Head & body silhouette */}
        <rect x="6" y="4" width="12" height="3" fill="#FFFFFF" />
        <rect x="5" y="7" width="14" height="6" fill="#F8FAFC" />
        <rect x="4" y="13" width="16" height="5" fill="#F1F5F9" />
        <rect x="6" y="18" width="12" height="2" fill="#E2E8F0" />

        {/* Animated wings: flap ONLY when actively flying toward cursor/touch; folded still when idle */}
        {isFlying ? (
          <>
            <g className="owl-wing-left">
              <rect x="1" y="10" width="4" height="4" fill="#334155" />
              <rect x="2" y="11" width="3" height="3" fill="#E2E8F0" />
            </g>
            <g className="owl-wing-right">
              <rect x="19" y="10" width="4" height="4" fill="#334155" />
              <rect x="19" y="11" width="3" height="3" fill="#E2E8F0" />
            </g>
          </>
        ) : (
          <>
            <rect x="4" y="13" width="2" height="4" fill="#CBD5E1" />
            <rect x="18" y="13" width="2" height="4" fill="#CBD5E1" />
          </>
        )}

        {/* Belly frost shading */}
        <rect x="9" y="14" width="6" height="4" fill="#E0F2FE" />
        <rect x="10" y="15" width="1" height="1" fill="#94A3B8" />
        <rect x="13" y="15" width="1" height="1" fill="#94A3B8" />
        <rect x="11" y="17" width="2" height="1" fill="#94A3B8" />

        {/* Facial disc */}
        <rect x="6" y="7" width="5" height="4" fill="#E0F2FE" />
        <rect x="13" y="7" width="5" height="4" fill="#E0F2FE" />

        {/* Eyes */}
        {blinking && !isFlying ? (
          <>
            <rect x="7" y="9" width="3" height="1" fill="#0F172A" />
            <rect x="14" y="9" width="3" height="1" fill="#0F172A" />
          </>
        ) : (
          <>
            <rect x="7" y="8" width="3" height="3" fill="#FFFFFF" />
            <rect x="14" y="8" width="3" height="3" fill="#FFFFFF" />
            <rect
              ref={leftPupilRef}
              x="8"
              y="9"
              width="1.5"
              height="1.5"
              fill="#09090B"
            />
            <rect
              ref={rightPupilRef}
              x="15"
              y="9"
              width="1.5"
              height="1.5"
              fill="#09090B"
            />
          </>
        )}

        {/* Golden pixel beak */}
        <rect x="11" y="10" width="2" height="2" fill="#FBBF24" />
        <rect x="11.5" y="12" width="1" height="1" fill="#D97706" />

        {/* Little claws */}
        <rect x="8" y="20" width="2" height="1" fill="#F59E0B" />
        <rect x="14" y="20" width="2" height="1" fill="#F59E0B" />
      </svg>
    </div>
  );
}
