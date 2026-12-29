/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#F7F5EF',
        sand: '#EDE7DC',
        espresso: '#493326',
        gold: '#A58445',
        terracotta: '#C58C72',
        charcoal: '#292824',
      },
      fontFamily: {
        serif: ['DM Serif Display', 'serif'],
        sans: ['Manrope', 'Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
