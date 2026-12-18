"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "@/context/ThemeContext";

export default function DotMatrixBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { theme } = useTheme();
  const isDark = theme === "dark";

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animationFrameId = 0;
    let width = 0;
    let height = 0;

    const spacing = 22;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (timeMs: number) => {
      ctx.clearRect(0, 0, width, height);

      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      const t = timeMs * 0.0014;

      for (let row = 0; row < rows; row += 1) {
        const y = row * spacing;
        for (let col = 0; col < cols; col += 1) {
          const x = col * spacing;

          const waveA = Math.sin(col * 0.22 + row * 0.16 - t);
          const waveB = Math.cos(col * 0.14 - row * 0.2 + t * 0.8);
          const intensity = (waveA + waveB) * 0.25 + 0.5;

          const radius = 0.95 + intensity * 1.45;

          if (isDark) {
            const alpha = 0.14 + intensity * 0.41;
            const useIceTint = intensity > 0.72;
            ctx.fillStyle = useIceTint
              ? `rgba(186, 230, 253, ${alpha.toFixed(3)})`
              : `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
          } else {
            const alpha = 0.07 + intensity * 0.2;
            ctx.fillStyle = `rgba(15, 23, 42, ${alpha.toFixed(3)})`;
          }

          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });

    if (mediaQuery.matches) {
      drawFrame(0);
    } else {
      const render = (now: number) => {
        drawFrame(now);
        animationFrameId = window.requestAnimationFrame(render);
      };
      animationFrameId = window.requestAnimationFrame(render);
    }

    return () => {
      window.removeEventListener("resize", resize);
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, [isDark]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          background: isDark
            ? "radial-gradient(ellipse at 50% 40%, rgba(6,6,8,0.08) 0%, rgba(6,6,8,0.45) 75%, rgba(6,6,8,0.82) 100%)"
            : "radial-gradient(ellipse at 50% 40%, rgba(248,250,252,0.05) 0%, rgba(248,250,252,0.38) 75%, rgba(248,250,252,0.75) 100%)",
        }}
      />
    </div>
  );
}
