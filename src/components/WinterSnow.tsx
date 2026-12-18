"use client";

import type { CSSProperties } from "react";
import { useTheme } from "@/context/ThemeContext";

interface Snowflake {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
  drift: number;
  icy: boolean;
}

type SnowStyle = CSSProperties & {
  "--snow-drift": string;
};

const SNOWFLAKES: readonly Snowflake[] = [
  { id: 1, left: 3, size: 3, duration: 15, delay: -2, opacity: 0.35, drift: 14, icy: false },
  { id: 2, left: 7, size: 2, duration: 19, delay: -11, opacity: 0.25, drift: -10, icy: true },
  { id: 3, left: 11, size: 4, duration: 14, delay: -6, opacity: 0.4, drift: 18, icy: false },
  { id: 4, left: 15, size: 2.5, duration: 21, delay: -15, opacity: 0.28, drift: -12, icy: true },
  { id: 5, left: 19, size: 3.5, duration: 16, delay: -4, opacity: 0.36, drift: 12, icy: false },
  { id: 6, left: 23, size: 2, duration: 22, delay: -9, opacity: 0.22, drift: -14, icy: false },
  { id: 7, left: 27, size: 4, duration: 13.5, delay: -13, opacity: 0.38, drift: 16, icy: true },
  { id: 8, left: 31, size: 2.5, duration: 18, delay: -1, opacity: 0.3, drift: -8, icy: false },
  { id: 9, left: 35, size: 3, duration: 16.5, delay: -8, opacity: 0.32, drift: 15, icy: true },
  { id: 10, left: 39, size: 2, duration: 23, delay: -17, opacity: 0.22, drift: -11, icy: false },
  { id: 11, left: 43, size: 3.5, duration: 15.5, delay: -5, opacity: 0.38, drift: 13, icy: false },
  { id: 12, left: 47, size: 2.5, duration: 20, delay: -12, opacity: 0.26, drift: -15, icy: true },
  { id: 13, left: 51, size: 4, duration: 14.5, delay: -3, opacity: 0.4, drift: 11, icy: false },
  { id: 14, left: 55, size: 2, duration: 21.5, delay: -14, opacity: 0.24, drift: -9, icy: true },
  { id: 15, left: 59, size: 3, duration: 17, delay: -7, opacity: 0.34, drift: 16, icy: false },
  { id: 16, left: 63, size: 3.5, duration: 16, delay: -10, opacity: 0.35, drift: -13, icy: true },
  { id: 17, left: 67, size: 2, duration: 22.5, delay: -19, opacity: 0.22, drift: 10, icy: false },
  { id: 18, left: 71, size: 4, duration: 14, delay: -4.5, opacity: 0.38, drift: -16, icy: false },
  { id: 19, left: 75, size: 2.5, duration: 19.5, delay: -12.5, opacity: 0.28, drift: 12, icy: true },
  { id: 20, left: 79, size: 3, duration: 17.5, delay: -6.5, opacity: 0.32, drift: -10, icy: false },
  { id: 21, left: 83, size: 3.5, duration: 15, delay: -16, opacity: 0.36, drift: 14, icy: true },
  { id: 22, left: 87, size: 2, duration: 20.5, delay: -2.5, opacity: 0.24, drift: -12, icy: false },
  { id: 23, left: 91, size: 4, duration: 13.8, delay: -9.5, opacity: 0.4, drift: 15, icy: true },
  { id: 24, left: 95, size: 2.5, duration: 18.5, delay: -14.5, opacity: 0.28, drift: -14, icy: false },
  { id: 25, left: 13, size: 3, duration: 24, delay: -18, opacity: 0.26, drift: 9, icy: true },
  { id: 26, left: 29, size: 3.5, duration: 18.2, delay: -7.5, opacity: 0.33, drift: -13, icy: false },
  { id: 27, left: 49, size: 2.5, duration: 20.8, delay: -15.5, opacity: 0.27, drift: 11, icy: true },
  { id: 28, left: 69, size: 3, duration: 16.8, delay: -3.5, opacity: 0.34, drift: -11, icy: false },
  { id: 29, left: 85, size: 2.5, duration: 21.2, delay: -8.5, opacity: 0.25, drift: 13, icy: true },
  { id: 30, left: 97, size: 3, duration: 17.8, delay: -11.5, opacity: 0.31, drift: -9, icy: false },
];

export default function WinterSnow() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden motion-reduce:hidden"
    >
      {SNOWFLAKES.map((flake) => {
        const backgroundColor = isDark
          ? flake.icy
            ? "#BAE6FD"
            : "#FFFFFF"
          : flake.icy
            ? "#38BDF8"
            : "#94A3B8";

        const style: SnowStyle = {
          left: `${flake.left}%`,
          width: `${flake.size}px`,
          height: `${flake.size}px`,
          opacity: isDark ? flake.opacity : flake.opacity * 0.85,
          backgroundColor,
          boxShadow:
            isDark && flake.size >= 3.5
              ? `0 0 ${flake.size * 2}px ${flake.icy ? "rgba(186, 230, 253, 0.45)" : "rgba(255, 255, 255, 0.35)"}`
              : undefined,
          animation: `winter-snow-fall ${flake.duration}s linear ${flake.delay}s infinite`,
          "--snow-drift": `${flake.drift}px`,
        };

        return (
          <span
            key={flake.id}
            style={style}
            className="absolute top-0 rounded-full will-change-transform"
          />
        );
      })}
    </div>
  );
}
