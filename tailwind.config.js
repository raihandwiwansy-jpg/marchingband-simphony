/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}", "./lib/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#080808",
        surface: "#111111",
        secondary: "#181818",
        gold: "#C5A45B",
        "gold-light": "#E1C47A",
        ivory: "#F5F3EE"
      },
      fontFamily: {
        display: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-manrope)", "Arial", "sans-serif"]
      }
    }
  },
  plugins: []
};
