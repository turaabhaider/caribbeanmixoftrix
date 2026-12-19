/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        emeraldDeep: "#123D32",
        forest: "#1B4B3B",
        cream: "#F8F3E9",
        ivory: "#FFFDF7",
        tropical: "#E68A45",
        gold: "#C5A15D",
        ink: "#25251F",
      },
      fontFamily: {
        heading: ["'Playfair Display'", "Georgia", "serif"],
        body: ["'DM Sans'", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};