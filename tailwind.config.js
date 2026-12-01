/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#00C9C3",
          bright: "#00E5DF",
          light: "#45E5DF",
          glow: "#5EFFF9",
          tint: "#36DCD5",
          muted: "#A6DAD2",
          dark: "#006A67",
          deep: "#004F4C",
          abyss: "#050707",
        },
      },
    },
  },
  plugins: [],
}

