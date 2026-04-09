/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#F5F5F5",
        primary: "#1A202C", // Dark theme from screenshots
        secondary: "#FFD700", // Yellow from buttons
        accent: "#FF4D4D", // Red/Pink from greeting
      },
    },
  },
  plugins: [],
}
