// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'lato': ['Lato', 'sans-serif'],
        'playfair-display': ['Playfair Display', 'serif'],
        'dancing-script': ['Dancing Script', 'cursive'],
      }
    },
  },
  plugins: [],
}