/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class", // ✅ required for dark mode toggle
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
