/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./App.{js,jsx,ts,tsx}', './components/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        // Custom brand colors
        brand: {
          light: '#94a3b8', // slate-400
          dark: '#0f172a', // slate-900
          complete: '#10b981', // emerald-500
          continue: '#d97706', // amber-600
        },
      },
    },
  },
  plugins: [],
};
