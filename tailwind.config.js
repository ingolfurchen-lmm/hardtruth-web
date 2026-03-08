/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: 'var(--bg-primary)', 
          900: '#0f172a',
        },
        primary: 'var(--text-primary)',
        secondary: 'var(--text-secondary)',
        'power-red': {
          DEFAULT: '#E31B23',
          hover: '#C41219',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}