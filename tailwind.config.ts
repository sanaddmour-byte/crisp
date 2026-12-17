import type { Config } from "tailwindcss";

// Design tokens from the rebuild spec ("Crisp Yield Partners: site critique and rebuild spec").
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./content/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#14171A",
        paper: "#FAF8F5",
        stone: "#EDE8E0",
        accent: "#E8590C",
        steel: "#2C4A63",
        line: "#D9D3C9",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
        arabic: ["var(--font-arabic)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-xl": ["4.5rem", { lineHeight: "1.02", letterSpacing: "-0.02em" }],
        "display-lg": ["3.5rem", { lineHeight: "1.05", letterSpacing: "-0.015em" }],
        "display-md": ["2.5rem", { lineHeight: "1.1", letterSpacing: "-0.01em" }],
      },
      borderRadius: { DEFAULT: "2px" },
      maxWidth: { site: "80rem" },
    },
  },
  plugins: [],
};

export default config;
