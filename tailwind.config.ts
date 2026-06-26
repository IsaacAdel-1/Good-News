import type { Config } from "tailwindcss";

/**
 * Good News — Design System
 * Direction: "Warm Editorial" — off-white canvas, serif headings,
 * large imagery, magazine feel. Earthy & premium, never SaaS-generic.
 *
 * All tokens below are the single source of truth. Components should
 * reference these semantic names (bg-background, text-primary, etc.)
 * rather than raw hex values.
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        /* ---- Semantic surfaces ---------------------------------- */
        // background  → the warm off-white page canvas (the "paper")
        // surface     → raised cards/panels, a touch lighter than bg
        background: "#FAF6EF",
        surface: "#FFFDF9",

        /* ---- Primary: warm espresso ink -------------------------- */
        // Used for headings, body text, and dark UI blocks. A warm
        // near-black that reads softer & more editorial than pure #000.
        primary: {
          DEFAULT: "#2A2521",
          50: "#F4F1ED",
          100: "#E4DDD4",
          200: "#C8BCAD",
          300: "#A38F79",
          400: "#74604C",
          500: "#4A3D31",
          600: "#3A2F26",
          700: "#2A2521", // DEFAULT
          800: "#1F1B18",
          900: "#15120F",
        },

        /* ---- Accent: terracotta ---------------------------------- */
        // The signature brand color — CTAs, links, highlights.
        // Earthy clay tone that nods to materials & finishing.
        accent: {
          DEFAULT: "#C0613B",
          50: "#FBEDE6",
          100: "#F4D4C5",
          200: "#E8AC8E",
          300: "#DB8460",
          400: "#CB6E47",
          500: "#C0613B", // DEFAULT
          600: "#A4502F",
          700: "#823F25",
          800: "#5F2E1B",
          900: "#3D1E12",
        },

        /* ---- Secondary: muted olive ------------------------------ */
        // Supporting tone for tags, subtle backgrounds, secondary
        // accents. Grounded and calm to balance the warm terracotta.
        secondary: {
          DEFAULT: "#6B6A4B",
          50: "#F2F2EC",
          100: "#DFDECF",
          200: "#C2C0A4",
          300: "#A4A17C",
          400: "#85825C",
          500: "#6B6A4B", // DEFAULT
          600: "#54533B",
          700: "#3E3D2C",
          800: "#28281D",
          900: "#16160F",
        },

        /* ---- Neutral: warm stone gray ---------------------------- */
        // Borders, dividers, muted text, disabled states. Warm-biased
        // grays so nothing feels cold against the off-white paper.
        neutral: {
          50: "#FAF8F4",
          100: "#F1EDE6",
          200: "#E2DBD0",
          300: "#CDC3B4",
          400: "#AFA493",
          500: "#8C8273",
          600: "#6E6557",
          700: "#534C41",
          800: "#37322B",
          900: "#211D18",
        },
      },

      /* ---- Typography ------------------------------------------- */
      // Fonts are loaded with next/font in app/layout.tsx and exposed
      // as CSS variables, referenced here. Arabic fallback keeps RTL
      // ready: IBM Plex Sans Arabic sits at the end of each stack.
      fontFamily: {
        // Headings — Fraunces: a warm, high-contrast editorial serif.
        serif: ["var(--font-fraunces)", "var(--font-arabic)", "Georgia", "serif"],
        // Body — Inter: clean, neutral, highly legible.
        sans: ["var(--font-inter)", "var(--font-arabic)", "system-ui", "sans-serif"],
        // Explicit Arabic-first stack for RTL content blocks.
        arabic: ["var(--font-arabic)", "var(--font-inter)", "sans-serif"],
      },

      // Type scale — editorial rhythm. Each size pairs a font-size with
      // a tuned line-height (and letter-spacing for large display).
      fontSize: {
        small: ["0.8125rem", { lineHeight: "1.5" }],           // 13px — captions, labels
        body: ["1.0625rem", { lineHeight: "1.7" }],            // 17px — base reading size
        "body-lg": ["1.1875rem", { lineHeight: "1.7" }],       // 19px — lead paragraphs
        h6: ["1.125rem", { lineHeight: "1.4", fontWeight: "600" }],   // 18px
        h5: ["1.375rem", { lineHeight: "1.35", fontWeight: "600" }],  // 22px
        h4: ["1.75rem", { lineHeight: "1.3", fontWeight: "600" }],    // 28px
        h3: ["2.25rem", { lineHeight: "1.2", letterSpacing: "-0.01em" }],   // 36px
        h2: ["3rem", { lineHeight: "1.12", letterSpacing: "-0.015em" }],    // 48px
        h1: ["3.75rem", { lineHeight: "1.05", letterSpacing: "-0.02em" }],  // 60px
        display: ["5rem", { lineHeight: "1.0", letterSpacing: "-0.025em" }], // 80px — hero
      },

      /* ---- Spacing --------------------------------------------- */
      // Extends Tailwind's default scale with generous editorial gaps
      // for section padding and large layout whitespace.
      spacing: {
        "18": "4.5rem",   // 72px
        "22": "5.5rem",   // 88px
        "26": "6.5rem",   // 104px
        "30": "7.5rem",   // 120px
        "38": "9.5rem",   // 152px
        section: "7rem",  // 112px — default vertical section rhythm
      },

      /* ---- Border radius --------------------------------------- */
      // Soft but restrained — editorial, not bubbly.
      borderRadius: {
        sm: "0.25rem",   // 4px  — inputs, tags
        DEFAULT: "0.5rem", // 8px
        md: "0.75rem",   // 12px — buttons, small cards
        lg: "1rem",      // 16px — cards
        xl: "1.5rem",    // 24px — feature panels
        "2xl": "2rem",   // 32px — large media frames
      },

      /* ---- Shadows --------------------------------------------- */
      // Warm-tinted, low-contrast shadows so elevation feels soft on
      // the paper background instead of harsh gray drop-shadows.
      boxShadow: {
        soft: "0 2px 8px -2px rgba(42, 37, 33, 0.10), 0 4px 16px -4px rgba(42, 37, 33, 0.06)",
        lifted: "0 12px 32px -8px rgba(42, 37, 33, 0.16), 0 4px 12px -4px rgba(42, 37, 33, 0.08)",
      },

      maxWidth: {
        container: "80rem", // 1280px — main content max width
        prose: "44rem",     // 704px  — comfortable reading measure
      },

      /* ---- Motion ---------------------------------------------- */
      // Tasteful, short entrance transitions used by interactive
      // sections (gallery cards, modal). Kept subtle and quick.
      keyframes: {
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(10px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "scale-in": {
          from: { opacity: "0", transform: "scale(0.97)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.3s ease-out both",
        "fade-up": "fade-up 0.45s ease-out both",
        "scale-in": "scale-in 0.25s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
