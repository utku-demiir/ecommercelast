/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "#23A6F0",
        secondary: "#23856D",
        darkblue: "#252B42",
        muted: "#737373",
        "background-light": "#FFFFFF",
        "background-dark": "#1f2937",
        "card-light": "#FAFAFA",
        "card-dark": "#111827",
        "topbar-dark": "#252B42",
      },
      fontFamily: {
        display: ["Montserrat", "sans-serif"],
        sans: ["Montserrat", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "5px",
      },
    },
  },
  plugins: [],
}
