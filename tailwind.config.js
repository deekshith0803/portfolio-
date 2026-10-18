/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: "#0E1013",
          card: "#15171C",
          subtle: "#1A1D24",
        },
        text: {
          primary: "#F5F5F7",
          secondary: "#9CA0AC",
          muted: "#656872",
        },
        accent: {
          DEFAULT: "#D6C795",
          hover: "#E8DCB0",
          subtle: "rgba(214, 199, 149, 0.12)",
          border: "rgba(214, 199, 149, 0.28)",
        },
        border: {
          subtle: "rgba(255, 255, 255, 0.08)",
          hover: "rgba(255, 255, 255, 0.18)",
        },
      },
      fontFamily: {
        sans: [
          '"Inter"',
          "-apple-system",
          "BlinkMacSystemFont",
          '"Segoe UI"',
          "Roboto",
          "sans-serif",
        ],
        mono: [
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Monaco",
          "Consolas",
          "monospace",
        ],
      },
      container: {
        center: true,
        padding: "1.5rem",
      },
    },
  },
  plugins: [],
};
