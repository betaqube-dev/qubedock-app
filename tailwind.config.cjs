/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        surface: {
          50: '#0b0d12',
          100: '#0f1218',
          200: '#131826',
          300: '#192037',
          400: '#1f2a4a',
        },
        accent: {
          400: '#58b8ff',
          500: '#3fa5ff',
          600: '#238fe6',
        },
      },
      boxShadow: {
        card: '0 20px 60px rgba(0,0,0,0.25)',
      },
      borderRadius: {
        xl: '1rem',
      },
    },
  },
  plugins: [],
};
