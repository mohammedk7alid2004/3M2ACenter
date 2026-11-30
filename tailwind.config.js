/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1F4D45',
          light: '#2A645A',
          dark: '#143832',
        },
        accent: '#D9663D',
        butter: '#F3E2B3',
        sage: '#DCE6D8',
        sand: '#F1E7D6',
        surface: '#FAF6EE',
        card: '#FFFDF8',
        border: '#E4DAC8',
        ink: '#1E2A27',
        muted: '#5E6A65',
      },
      fontFamily: {
        sans: ['"DM Sans"', 'Cairo', 'sans-serif'],
        serif: ['Fraunces', 'Cairo', 'Georgia', 'serif'],
        arabic: ['Cairo', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
