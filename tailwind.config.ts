import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#FDF8F3",
          100: "#FAF0E4",
          200: "#F2DCC4",
          300: "#E8C49A",
          400: "#D4A574",
          500: "#C49464",
          600: "#A87B52",
          700: "#8B6443",
          800: "#6E4F35",
          900: "#513A28",
        },
        surface: {
          0: "#FFFFFF",
          50: "#FAFAFA",
          100: "#F5F5F4",
          150: "#F0EFEE",
          200: "#E8E5E0",
          300: "#D4D1CC",
        },
        dark: {
          0: "#1C1C1C",
          50: "#222222",
          100: "#2A2A2A",
          150: "#333333",
          200: "#3D3D3D",
          300: "#4A4A4A",
        },
      },
      fontFamily: {
        display: ["Newsreader", "Georgia", "serif"],
        body: ["DM Sans", "system-ui", "sans-serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.3s ease both",
        "slide-up": "slideUp 0.2s ease both",
      },
      keyframes: {
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        slideUp: {
          from: { opacity: "0", transform: "translateY(6px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
