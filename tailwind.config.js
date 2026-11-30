/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0F3D3A',
          light: '#165B56',
          dark: '#0A2624',
        },
        accent: '#F4B13B',
        sand: '#F2E6D6',
        surface: '#F7F8F7',
        ink: '#172322',
        muted: '#5D6E6C',
      },
      fontFamily: {
        sans: ['Poppins', 'Cairo', 'sans-serif'],
        arabic: ['Cairo', 'Poppins', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 20px 50px -15px rgba(15, 61, 58, 0.14)',
        glow: '0 24px 60px -12px rgba(244, 177, 59, 0.28)',
      },
    },
  },
  plugins: [],
};
