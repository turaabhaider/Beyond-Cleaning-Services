/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: "#173D32",
        sage: "#A8BDA8",
        ivory: "#F8F7F1",
        gold: "#C7AD78",
        charcoal: "#252B28",
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ['"Manrope"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 14px 36px -14px rgba(23, 61, 50, 0.14)",
        card: "0 24px 56px -20px rgba(37, 43, 40, 0.18)",
      },
    },
  },
  plugins: [],
};