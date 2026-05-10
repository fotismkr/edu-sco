import typography from '@tailwindcss/typography'

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'edu-blue': '#0066CC',
        'edu-dark': '#003366',
        'edu-light': '#E6F2FF',
        'edu-orange': '#FF9933',
      },
      fontFamily: {
        'greek': ['Inter', 'Roboto', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [typography],
}
