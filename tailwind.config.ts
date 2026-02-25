import type { Config } from 'tailwindcss'
export default {
  content: ['./app/**/*.{vue,ts}'],
  theme: {
    extend: {
      colors: {
        graphite: { 900: '#1C1C1C', 800: '#2A2A2A' },
        mccoy: { 400: '#FFB800', 500: '#E6A600' },
      },
      fontFamily: {
        heading: ['Montserrat', 'sans-serif'],
        body: ['Rubik', 'sans-serif'],
      },
    },
  },
} satisfies Config
