import type { Config } from "tailwindcss";

const config: Config = {
  safelist: [
    "border-l-amber-500",
    "border-l-emerald-500",
    "border-l-sky-400",
    "border-l-rose-400",
    "border-l-orange-400",
    "bg-amber-500",
    "bg-emerald-500",
    "bg-sky-400",
    "bg-rose-400",
    "bg-orange-400",
  ],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Light, paper-toned palette
        paper: {
          DEFAULT: "#F6F2EA",
          deep: "#EDE7DA",
        },
        surface: "#FFFFFF",
        line: "#D9D2C5",
        ink: {
          DEFAULT: "#1A1F2E",
          muted: "#4A5266",
        },
        bronze: {
          DEFAULT: "#7A5A12",
          dark: "#5E4409",
        },
        // Navy bands and the colours that sit on them
        navy: "#0D1322",
        sand: "#F2EFE8",
        brass: {
          DEFAULT: "#D4AF5F",
          dark: "#C4A24D",
        },
      },
      fontFamily: {
        inter: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        newsreader: ["var(--font-newsreader)", "Georgia", "serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "fade-in-up": "fadeInUp 0.6s ease-out forwards",
        "fade-in-delay": "fadeIn 0.6s ease-out 0.2s forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
