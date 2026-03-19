/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'upflow-bg': '#1D1D1D',
        'upflow-card': '#111114',
        'upflow-blue': '#0062B8',
      },
      fontFamily: {
        'lilita': ['"Lilita One"', 'sans-serif'],
        'marge': ['"Marge One"', 'sans-serif'],
      }
    },
  },
  plugins: [],
}