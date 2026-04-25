import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        earth: {
          50: "#faf6f1",
          100: "#f2e9dc",
          200: "#e4d0b8",
          300: "#d4b28e",
          400: "#c29066",
          500: "#b37848",
          600: "#9a623c",
          700: "#7d4d33",
          800: "#67402e",
          900: "#573828",
          950: "#2f1c13",
        },
        forest: {
          50: "#f0f9f0",
          100: "#dcf0dc",
          200: "#bbe1bc",
          300: "#8ecb91",
          400: "#5aad5f",
          500: "#3a9140",
          600: "#2b7431",
          700: "#265c2a",
          800: "#224a25",
          900: "#1d3d20",
          950: "#0d2111",
        },
        stone: {
          50: "#f8f7f4",
          100: "#eeeae3",
          200: "#ddd6c8",
          300: "#c7bba6",
          400: "#b09c83",
          500: "#a08870",
          600: "#937963",
          700: "#7a6354",
          800: "#655249",
          900: "#53453e",
          950: "#2c2320",
        },
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-cormorant)", "Georgia", "serif"],
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "fog": "fog 20s ease-in-out infinite",
        "shimmer": "shimmer 2s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        fog: {
          "0%, 100%": { opacity: "0.3", transform: "translateX(0)" },
          "50%": { opacity: "0.7", transform: "translateX(30px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "mountain-gradient": "linear-gradient(180deg, #1a1a2e 0%, #2d3561 30%, #e8a87c 70%, #f7d794 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
