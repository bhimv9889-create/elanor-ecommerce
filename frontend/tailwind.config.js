/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#F8F4EC",
        beige: "#ECE3D1",
        sage: {
          DEFAULT: "#7C8B74",
          deep: "#3C4838",
          soft: "#A9B5A0",
        },
        gold: {
          DEFAULT: "#B39359",
          soft: "#D8C69C",
        },
        ink: "#1B1A16",
        chai: {
          black: "#191813",
          gold: "#C2A15C",
        },
      },
      fontFamily: {
        display: ["Cormorant Garamond", "Georgia", "serif"],
        sans: ["Outfit", "Helvetica", "Arial", "sans-serif"],
      },
      borderRadius: {
        card: "22px",
      },
      transitionTimingFunction: {
        elanor: "cubic-bezier(0.22, 0.8, 0.24, 1)",
      },
    },
  },
  plugins: [],
};
