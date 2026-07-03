import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#0f504d",
          dark: "#0b3d3b",
          deep: "#0a3533",
        },
        gold: {
          DEFAULT: "#b08d52",
          light: "#c7a878",
        },
        cream: {
          DEFAULT: "#f4efe8",
          light: "#faf7f2",
          dark: "#ece4d8",
        },
      },
      fontFamily: {
        sans: ["var(--font-tajawal)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
