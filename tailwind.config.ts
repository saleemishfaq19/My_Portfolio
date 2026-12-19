import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#07060d",
        card: "#0f0d1a",
        line: "#231f38",
        muted: "#8b88a3",
        brand: { DEFAULT: "#8b5cf6", light: "#a78bfa", dark: "#7c3aed" },
        accent: { cyan: "#22d3ee", green: "#34d399" },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      boxShadow: { glow: "0 0 60px rgba(139,92,246,.3)" },
    },
  },
  plugins: [],
};
export default config;
