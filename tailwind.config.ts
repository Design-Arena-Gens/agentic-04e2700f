import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#1DB954",
          dark: "#169c45",
        },
        bg: {
          DEFAULT: "#121212",
          subtle: "#181818",
          hover: "#282828",
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
