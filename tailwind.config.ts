import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/app/**/*.{ts,tsx}", "./src/components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Page background — warm off-white
        bg: "#F4F7F4",
        // Primary dark text / deepest brand tone
        ink: "#102B1B",
        // Symcio brand green — primary CTA
        accent: "#1E4D32",
        "accent-dim": "#153B27",
        "accent-soft": "#E6EEE8",
        // Body text de-emphasized
        muted: "#607368",
        "muted-dim": "#8A9A90",
        // Hairlines and dividers
        line: "#DCE5DE",
        "line-soft": "#EDF2EE",
        // Card surfaces
        surface: "#FFFFFF",
        "surface-2": "#FAFAF9",
        // Status colors
        excellent: "#2F6B50",
        good: "#527B68",
        warning: "#73866F",
        danger: "#9A5652",
        // Editorial gold — demo data, draft, advisory callouts
        gold: "#4F6658",
        "gold-soft": "#E5ECE7",
      },
      fontFamily: {
        sans: [
          "IBM Plex Sans",
          "Noto Sans TC",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
        mono: [
          "IBM Plex Mono",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "monospace",
        ],
      },
      borderRadius: {
        card: "12px",
      },
    },
  },
  plugins: [],
};
export default config;
