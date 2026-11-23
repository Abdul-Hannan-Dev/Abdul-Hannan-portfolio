import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: { 950: "#04070f", 900: "#070c18", 800: "#0b1324", 700: "#111c33" },
        line: "rgba(148,170,214,0.14)",
        accent: { DEFAULT: "#5b8cff", soft: "#8fb0ff", glow: "#2f5bd6" },
        cyan2: "#5ad1e6",
      },
      fontFamily: {
        sans: ["'Inter Variable'", "system-ui", "sans-serif"],
        display: ["'Space Grotesk Variable'", "'Inter Variable'", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
