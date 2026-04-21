/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#4CAF50",
        secondary: "#F5F5DC",
        accent: "#C19A6B",
        dark: "#2F4F4F"
      }
    },
  },
  plugins: [],
}