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
        surface: '#F8F8F8',
        card: '#FFFFFF',
        border: '#D6D6D6',
        ink: '#212121',
        muted: '#666666',
      },
      fontFamily: {
        sans: ['Poppins', 'Cairo', 'sans-serif'],
        arabic: ['Cairo', 'Poppins', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 2px 10px -2px rgba(15, 61, 58, 0.08)',
        glow: '0 8px 24px -8px rgba(15, 61, 58, 0.16)',
      },
    },
  },
  plugins: [],
};
