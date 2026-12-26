import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        botanical: {
          DEFAULT: "#1b4332",
          dark: "#0b2318",
          deep: "#143626",
          mid: "#2d6a4f",
          light: "#40916c",
          sage: "#52b788",
          mint: "#d8f3dc",
        },
        ivory: {
          warm: "#faf8f5",
          cream: "#f4efea",
          sand: "#ece4db",
        },
        gold: {
          DEFAULT: "#c59b27",
          light: "#e6be58",
        },
        earth: "#7a4e2d",
        charcoal: {
          DEFAULT: "#171c19",
          light: "#2b332e",
        },
      },
    },
  },
  plugins: [],
};

export default config;
