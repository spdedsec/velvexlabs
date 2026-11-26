import type { Config } from "tailwindcss";

/**
 * Design tokens for Velvex Labs.
 * Every color, type role, and spacing step used across the site
 * traces back to this file and app/globals.css.
 */
const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "rgb(var(--color-paper) / <alpha-value>)",
        surface: "rgb(var(--color-surface) / <alpha-value>)",
        ink: {
          DEFAULT: "rgb(var(--color-ink) / <alpha-value>)",
          muted: "rgb(var(--color-ink-muted) / <alpha-value>)",
        },
        rule: "rgb(var(--color-rule) / <alpha-value>)",
        walnut: {
          DEFAULT: "rgb(var(--color-walnut) / <alpha-value>)",
          light: "rgb(var(--color-walnut-light) / <alpha-value>)",
          dark: "rgb(var(--color-walnut-dark) / <alpha-value>)",
        },
        sage: "rgb(var(--color-sage) / <alpha-value>)",
        "sage-muted": "rgb(var(--color-sage-muted) / <alpha-value>)",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        body: ["var(--font-instrument)", "system-ui", "sans-serif"],
        mono: ["var(--font-plex-mono)", "ui-monospace", "monospace"],
      },
      fontSize: {
        "display-xl": [
          "clamp(3rem, 6.2vw, 6.25rem)",
          { lineHeight: "0.98", letterSpacing: "-0.025em" },
        ],
        "display-lg": [
          "clamp(2.35rem, 4.4vw, 4.5rem)",
          { lineHeight: "1.04", letterSpacing: "-0.02em" },
        ],
        "display-md": [
          "clamp(1.75rem, 2.8vw, 2.75rem)",
          { lineHeight: "1.1", letterSpacing: "-0.015em" },
        ],
        "body-lg": ["1.1875rem", { lineHeight: "1.65" }],
        body: ["1.03125rem", { lineHeight: "1.68" }],
        caption: ["0.8125rem", { lineHeight: "1.5", letterSpacing: "0.02em" }],
      },
      maxWidth: {
        prose: "42rem",
        container: "84rem",
        rail: "15rem",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
