/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        primary: "#FF3399",
        dark: "#0a0a0a",
        "dark-gray": "#1a1a1a",
        "mid-gray": "#404040",
        "light-gray": "#a0a0a0",
        "electric-blue": "#00d9ff",
        "acid-green": "#ccff00",
      },
      fontFamily: {
        sans: ["system-ui", "sans-serif"],
      },
      fontSize: {
        "2xl": "1.5rem",
        "3xl": "1.875rem",
        "4xl": "2.25rem",
        "5xl": "3rem",
      },
      animation: {
        "fade-in": "fade-in 0.6s ease-in",
        "slide-up": "slide-up 0.6s ease-out",
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "number-increment": "number-increment 0.5s ease-out",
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
      },
    },
  },
  plugins: [],
};
