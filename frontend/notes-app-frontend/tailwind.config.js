/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // all JS/TS/JSX/TSX files in src
    "./public/index.html"          // your HTML file
  ],
  theme: {
    extend: {
      //Colors used in the project
      colors: {
        primary: "#2885FF",
        secondary: "#EF863E"
      }
    },
  },
  plugins: [],
}
