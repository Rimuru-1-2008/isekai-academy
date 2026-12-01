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
        void: "#060709",
        abyss: "#0b0c10",
        gold: {
          light: "#ffc857",
          DEFAULT: "#c89b65",
          dark: "#9e7441",
        },
        amber: {
          light: "#ffaa40",
          DEFAULT: "#ff7a1a",
          dark: "#e55a00",
        },
        crimson: {
          DEFAULT: "#e63946",
          dark: "#800e13",
        },
        teal: {
          blade: "#4ecdc4",
        }
      },
      fontFamily: {
        display: ["Cinzel", "serif"],
        sans: ["Plus Jakarta Sans", "Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "glow-sweep": "glowSweep 3s ease-in-out infinite",
      },
      keyframes: {
        glowSweep: {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "0.9" },
        }
      }
    },
  },
  plugins: [],
};
export default config;
