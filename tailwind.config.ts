import type { Config } from "tailwindcss";

// White paper and ink type, as on the main site. The accent is the school's
// own colour, set per deploy as CSS variables on <html> (see root.tsx), so the
// same classes render ProDirt red or Drift-R blue.
export default {
  content: ["./app/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0d0c0b",
        bone: "#f2eee8",
        dust: "#a39d94",
        gravel: "#6b665f",
        accent: "rgb(var(--accent) / <alpha-value>)",
        "on-accent": "rgb(var(--on-accent) / <alpha-value>)",
      },
      fontFamily: {
        sans: ["Barlow", "Barlow Fallback", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Barlow Condensed", "Barlow Condensed Fallback", "Arial Narrow", "sans-serif"],
      },
      maxWidth: {
        page: "1400px",
      },
    },
  },
  plugins: [],
} satisfies Config;
