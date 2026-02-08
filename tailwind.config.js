/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class", // 👈 enables manual dark mode toggle
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}", // 👈 all React files
  ],
  theme: {
    extend: {
      fontFamily:{
        sans:['Roboto','sans-serif']
      },
      gridTemplateColumns:{
        '70/30':'70% 28%'
      }
    },
  },
  plugins: [],
  corePlugins: {
    preflight: false,
  },
};
