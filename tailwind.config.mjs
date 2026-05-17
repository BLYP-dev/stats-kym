/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        charcoal: "#0a0a0a",
        surface: "#111111",
        border: "#1f1f1f",
        lime: "#ccff00",
        cyan: "#00f0ff",
        offwhite: "#f5f5f5",
      },
      fontFamily: {
        sans: ["Inter Variable", "Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "Fira Code", "ui-monospace", "monospace"],
      },
      fontSize: {
        "2xl": "1.5rem",
        "3xl": "1.875rem",
        "4xl": "2.25rem",
        "5xl": "3rem",
        "6xl": "3.75rem",
        "7xl": "4.5rem",
        "8xl": "6rem",
      },
      animation: {
        "fade-in": "fade-in 0.6s ease-in",
        "slide-up": "slide-up 0.6s ease-out",
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "number-increment": "number-increment 0.5s ease-out",
        "glow-pulse": "glow-pulse 2s ease-in-out infinite",
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "slide-up": {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        "number-increment": {
          "0%": { opacity: "0.5" },
          "100%": { opacity: "1" },
        },
        "glow-pulse": {
          "0%, 100%": { boxShadow: "0 0 20px rgba(204, 255, 0, 0.2)" },
          "50%": { boxShadow: "0 0 40px rgba(204, 255, 0, 0.4)" },
        },
      },
      boxShadow: {
        "glow-lime": "0 0 30px rgba(204, 255, 0, 0.3)",
        "glow-cyan": "0 0 20px rgba(0, 240, 255, 0.15)",
      },
      backdropBlur: {
        md: "12px",
      },
    },
  },
  plugins: [],
};
