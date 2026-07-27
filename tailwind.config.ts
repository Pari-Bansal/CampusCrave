import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f4f0ff",
          100: "#e9e2ff",
          200: "#d1c2ff",
          300: "#b399ff",
          400: "#9466ff",
          500: "#7c3aed", // primary purple
          600: "#6d28d9",
          700: "#5b21b6",
          800: "#4c1d95",
          900: "#3b1578",
          950: "#240a4d",
        },
        surface: {
          DEFAULT: "#0b0b0f",
          50: "#17171d",
          100: "#1c1c24",
          200: "#24242e",
          300: "#2e2e3a",
          400: "#3a3a48",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(124,58,237,0.25), 0 8px 24px -4px rgba(124,58,237,0.35)",
        card: "0 2px 8px rgba(0,0,0,0.35)",
      },
      borderRadius: {
        xl: "0.875rem",
        "2xl": "1.25rem",
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(4px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.25s ease-out",
      },
    },
  },
  plugins: [],
};

export default config;