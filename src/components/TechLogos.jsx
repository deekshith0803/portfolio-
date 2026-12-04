import React from "react";

export const Html5Logo = ({ className = "w-full h-full" }) => (
  <svg viewBox="0 0 128 128" className={className} aria-label="HTML5">
    <path fill="#E34F26" d="M19 114L9 10h110l-10 104-45 12z" />
    <path fill="#EF652A" d="M64 117l36-10 8-88H64z" />
    <path
      fill="#EBEBEB"
      d="M64 52H45l-1-13h20V26H30l3 39h31zm0 33h-1l-14-4-1-10H35l2 20 27 8z"
    />
    <path
      fill="#FFF"
      d="M64 52v13h17l-2 16-15 4v14l27-8 4-39zm0-26v13h32l1-13z"
    />
  </svg>
);

export const Css3Logo = ({ className = "w-full h-full" }) => (
  <svg viewBox="0 0 128 128" className={className} aria-label="CSS3">
    <path fill="#1572B6" d="M19 114L9 10h110l-10 104-45 12z" />
    <path fill="#33A9DC" d="M64 117l36-10 8-88H64z" />
    <path
      fill="#FFF"
      d="M64 52H47l-1-13h18V26H32l3 39h29zm0 33h-1l-14-4-1-10H35l2 20 27 8z"
    />
    <path
      fill="#EBEBEB"
      d="M64 52v13h16l-2 16-14 4v14l27-8 4-39zm0-26v13h31l1-13z"
    />
  </svg>
);

export const JsLogo = ({ className = "w-full h-full" }) => (
  <svg viewBox="0 0 128 128" className={className} aria-label="JavaScript">
    <rect width="112" height="112" x="8" y="8" rx="10" fill="#F7DF1E" />
    <path
      fill="#111"
      d="M52 96c0 9-5 14-14 14-7 0-12-3-14-9l8-5c2 3 3 5 6 5 3 0 5-2 5-6V60h9v36zm38-1c0 10-7 15-17 15-9 0-15-4-18-10l8-5c2 4 5 6 10 6 4 0 7-2 7-5 0-4-3-5-8-7l-3-1c-8-3-13-8-13-16 0-8 6-14 16-14 7 0 12 2 16 9l-8 5c-2-3-4-5-8-5-3 0-6 2-6 5 0 3 2 5 7 7l3 1c9 4 14 8 14 17z"
    />
  </svg>
);

export const TsLogo = ({ className = "w-full h-full" }) => (
  <svg viewBox="0 0 128 128" className={className} aria-label="TypeScript">
    <rect width="112" height="112" x="8" y="8" rx="10" fill="#3178C6" />
    <path
      fill="#FFF"
      d="M36 62H22V53h39v9H47v41H36V62zm29 33c3 5 9 8 16 8 10 0 17-5 17-13 0-7-4-11-13-15l-4-2c-5-2-7-4-7-7 0-3 3-5 7-5 4 0 7 2 9 5l8-5c-3-6-9-9-17-9-9 0-16 6-16 14 0 7 4 11 13 15l4 2c5 2 7 4 7 7 0 3-3 6-8 6-5 0-9-2-12-7l-4 8z"
    />
  </svg>
);

export const ReactLogo = ({ className = "w-full h-full" }) => (
  <svg viewBox="0 0 128 128" className={className} aria-label="React">
    <circle cx="64" cy="64" r="10.5" fill="#61DAFB" />
    <g fill="none" stroke="#61DAFB" strokeWidth="5.5">
      <ellipse cx="64" cy="64" rx="50" ry="20" />
      <ellipse cx="64" cy="64" rx="50" ry="20" transform="rotate(60 64 64)" />
      <ellipse cx="64" cy="64" rx="50" ry="20" transform="rotate(120 64 64)" />
    </g>
  </svg>
);

export const TailwindLogo = ({ className = "w-full h-full" }) => (
  <svg viewBox="0 0 128 128" className={className} aria-label="Tailwind CSS">
    <path
      fill="#38BDF8"
      d="M64 34c-16 0-26 8-30 24 6-8 13-11 21-9 5 1 8 5 11 9 6 6 13 12 28 12 16 0 26-8 30-24-6 8-13 11-21 9-5-1-8-5-11-9-6-6-13-12-28-12zM34 70c-16 0-26 8-30 24 6-8 13-11 21-9 5 1 8 5 11 9 6 6 13 12 28 12 16 0 26-8 30-24-6 8-13 11-21 9-5-1-8-5-11-9-6-6-13-12-28-12z"
    />
  </svg>
);

export const NodeLogo = ({ className = "w-full h-full" }) => (
  <svg viewBox="0 0 128 128" className={className} aria-label="Node.js">
    <path
      fill="#5FA04E"
      d="M64 8l48 28v56L64 120 16 92V36L64 8z"
    />
    <path
      fill="#43853D"
      d="M64 8v112l48-28V36L64 8z"
    />
    <text
      x="64"
      y="72"
      textAnchor="middle"
      fill="#FFF"
      fontFamily="Inter, sans-serif"
      fontWeight="700"
      fontSize="28"
    >
      node
    </text>
  </svg>
);

export const ExpressLogo = ({ className = "w-full h-full" }) => (
  <svg viewBox="0 0 128 128" className={className} aria-label="Express.js">
    <path
      fill="#F5F5F7"
      d="M64 8l48 28v56L64 120 16 92V36L64 8z"
    />
    <path
      fill="#15171F"
      d="M64 17l40 23v48L64 111 24 88V40L64 17z"
    />
    <text
      x="64"
      y="71"
      textAnchor="middle"
      fill="#F5F5F7"
      fontFamily="Inter, sans-serif"
      fontWeight="600"
      fontSize="22"
    >
      express
    </text>
  </svg>
);

export const MongoLogo = ({ className = "w-full h-full" }) => (
  <svg viewBox="0 0 128 128" className={className} aria-label="MongoDB">
    <path
      fill="#47A248"
      d="M64 10c14 20 34 39 34 65 0 22-14 37-31 41l-3 6-3-6C44 112 30 97 30 75c0-26 20-45 34-65z"
    />
    <path
      fill="#599636"
      d="M64 10v106c17-4 34-19 34-41 0-26-20-45-34-65z"
    />
    <path fill="#C2BFBF" d="M62 84h4v36h-4z" />
  </svg>
);

export const JwtLogo = ({ className = "w-full h-full" }) => (
  <svg viewBox="0 0 128 128" className={className} aria-label="JWT">
    <g transform="translate(64,64)">
      <path fill="#FFF" d="M-5-46h10v28H-5z" />
      <path fill="#00F2E6" d="M-5 18h10v28H-5z" />
      <path fill="#D63AFF" d="M-5-46h10v28H-5z" transform="rotate(60)" />
      <path fill="#FB015B" d="M-5-46h10v28H-5z" transform="rotate(120)" />
      <path fill="#00B9F1" d="M-5-46h10v28H-5z" transform="rotate(240)" />
      <path fill="#D6C795" d="M-5-46h10v28H-5z" transform="rotate(300)" />
    </g>
  </svg>
);

export const ViteLogo = ({ className = "w-full h-full" }) => (
  <svg viewBox="0 0 128 128" className={className} aria-label="Vite">
    <defs>
      <linearGradient id="viteA" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#41D1FF" />
        <stop offset="100%" stopColor="#BD34FE" />
      </linearGradient>
      <linearGradient id="viteB" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFEA83" />
        <stop offset="100%" stopColor="#FFA800" />
      </linearGradient>
    </defs>
    <path
      fill="url(#viteA)"
      d="M116 26L67 114c-1.5 2.7-5.5 2.7-7 0L12 26c-1.7-3 .9-6.6 4.3-6l47.6 8.5c.7.1 1.4.1 2.1 0L111.7 20c3.4-.6 6 3 4.3 6z"
    />
    <path
      fill="url(#viteB)"
      d="M84 14L49 21l-4 36 16-3-3 22 14-4-5 24 27-44-16 3 6-41z"
    />
  </svg>
);

export const PostmanLogo = ({ className = "w-full h-full" }) => (
  <svg viewBox="0 0 128 128" className={className} aria-label="Postman">
    <circle cx="64" cy="64" r="52" fill="#FF6C37" />
    <path
      fill="#FFF"
      d="M82 40L44 70l15 6 23-36zm-12 42l22-30-16 34-6-4z"
    />
    <circle cx="80" cy="44" r="5" fill="#FFF" />
  </svg>
);

export const GitLogo = ({ className = "w-full h-full" }) => (
  <svg viewBox="0 0 128 128" className={className} aria-label="Git">
    <path
      fill="#F05032"
      d="M118 59L69 10c-2.8-2.8-7.3-2.8-10 0L48 21l13 13c3-1 6.4-.3 8.8 2 2.4 2.4 3 5.9 2 9l12 12c3-1 6.5-.4 8.9 2 3.3 3.3 3.3 8.7 0 12-3.3 3.3-8.7 3.3-12 0-2.5-2.5-3.1-6.2-1.9-9.3L67 50v31c.8.4 1.6.9 2.3 1.6 3.3 3.3 3.3 8.7 0 12-3.3 3.3-8.7 3.3-12 0-3.3-3.3-3.3-8.7 0-12 .9-.9 2-1.6 3.1-2V49c-1.1-.4-2.2-1.1-3.1-2-2.6-2.6-3.2-6.3-1.8-9.5L42 24 10 59c-2.8 2.8-2.8 7.3 0 10l49 49c2.8 2.8 7.3 2.8 10 0l49-49c2.8-2.8 2.8-7.3 0-10z"
    />
  </svg>
);

export const GitHubLogo = ({ className = "w-full h-full" }) => (
  <svg viewBox="0 0 128 128" className={className} aria-label="GitHub">
    <path
      fill="#F5F5F7"
      fillRule="evenodd"
      clipRule="evenodd"
      d="M64 12C35.3 12 12 35.3 12 64c0 23 14.9 42.5 35.6 49.4 2.6.5 3.6-1.1 3.6-2.5v-8.8c-14.5 3.2-17.5-7-17.5-7-2.4-6-5.8-7.6-5.8-7.6-4.7-3.2.4-3.2.4-3.2 5.2.4 8 5.4 8 5.4 4.6 8 12.2 5.7 15.2 4.3.5-3.4 1.8-5.7 3.3-7-11.6-1.3-23.7-5.8-23.7-25.8 0-5.7 2-10.3 5.4-14-.5-1.3-2.3-6.6.5-13.8 0 0 4.4-1.4 14.3 5.3 4.2-1.2 8.6-1.7 13-1.8 4.4 0 8.9.6 13 1.8 9.9-6.7 14.3-5.3 14.3-5.3 2.8 7.2 1 12.5.5 13.8 3.4 3.7 5.4 8.3 5.4 14 0 20-12.2 24.4-23.8 25.7 1.9 1.6 3.5 4.8 3.5 9.7v14.3c0 1.4.9 3 3.6 2.5C101.1 106.5 116 87 116 64c0-28.7-23.3-52-52-52z"
    />
  </svg>
);
