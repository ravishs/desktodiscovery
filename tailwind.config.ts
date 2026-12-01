import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        atlas: {
          base: "var(--atlas-base)",
          surface: "var(--atlas-surface)",
          card: "var(--atlas-card)",
          hover: "var(--atlas-hover)",
          elevated: "var(--atlas-elevated)",
          border: "var(--atlas-border)",
          borderStrong: "var(--atlas-border-strong)",
          ink: "var(--atlas-ink)",
          muted: "var(--atlas-muted)",
        },
      },
    },
  },
  plugins: [],
};
export default config;
