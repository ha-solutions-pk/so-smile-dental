import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Deep pine green — the clinic's primary colour (fresh, calm,
        // clinical; deliberately NOT Ghani's teal, The Dental Home's
        // plum, Next Care's navy or Asad's surgical blue). Honey-amber
        // accent, warm cream base.
        pine: {
          50: "#eef7f0",
          100: "#d9ecdf",
          200: "#b5d9c2",
          300: "#86bf9c",
          400: "#56a276",
          500: "#37855c",
          600: "#276a49",
          700: "#1f553c",
          800: "#1a4532",
          900: "#123524",
        },
        // Honey — the accent (buttons, highlights). Warm amber against
        // deep pine; echoes a bright, sunny smile.
        honey: {
          DEFAULT: "#e9a319",
          dark: "#b97e0e",
          light: "#fdf3dd",
        },
        ice: "#f7faf7",
        mist: "#e9f2ea",
        mint: "#d5f0e4",
        gold: "#e8a317",
        ink: "#10231a",
        muted: "#4d5f54",
      },
      fontFamily: {
        display: ['"Fraunces"', '"Inter"', "serif"],
        sans: ['"Inter"', "-apple-system", "BlinkMacSystemFont", '"Segoe UI"', "Roboto", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
