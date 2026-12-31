/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        parchment: {
          50: '#FDFCF9',
          100: '#F7F3EA',
          200: '#EDE5D4',
          300: '#DFD2B8',
        },
        ink: {
          900: '#0F172A',
          800: '#1E293B',
          700: '#334155',
        },
        gold: {
          500: '#C89B3C',
          600: '#A67C23',
          100: '#FBF3DF',
        },
        crimson: {
          700: '#991B1B',
          600: '#B91C1C',
          50: '#FEF2F2',
        },
      },
    },
  },
  plugins: [],
};
