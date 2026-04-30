import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: "#DB6923",
          grey: "#EFEEEA",
          black: "#202020",
        },
      },
      fontFamily: {
        display: ["Syne", "HK Modular", "sans-serif"],
        body: ["'Fira Code'", "monospace"],
        sub: ["Inter", "Helvetica World", "Helvetica Neue", "sans-serif"],
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "countdown-tick": "countdownTick 1s ease-in-out infinite",
      },
      keyframes: {
        countdownTick: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.7" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
