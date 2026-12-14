/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./views/**/*.hbs",
    "./data/**/*.json",
    "./public/**/*.html",
    "./server.js"
  ],
  safelist: [
    "hidden",
    "open",
    "active",
    "cursor-hover",
    "cursor-click",
    "nav-active"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#16A34A",
        cream: "#FAF8F2",
        dark: "#0D0D0D",
        footerbg: "#080C14"
      },
      fontFamily: {
        sans: ["DM Sans", "sans-serif"],
        heading: ["Inter", "sans-serif"],
        josefin: ["Josefin Sans", "sans-serif"]
      }
    }
  },
  plugins: []
};
