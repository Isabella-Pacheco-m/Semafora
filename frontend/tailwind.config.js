/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          red:   '#D63B2F',
          amber: '#F0A823',
          green: '#1F8040',
          dark:  '#3A3A3A',
        },
        bg: {
          page: '#FFFFFF',
          card: '#F7F7F7',
        },
        ink: {
          primary: '#1A1A1A',
          muted:   '#6B6860',
          subtle:  '#A0A0A0',
        },
        line: '#E8E8E8',
      },
      fontFamily: {
        sans: ['Montserrat', 'sans-serif'],
      },
      borderRadius: {
        btn: '8px',
      },
    },
  },
  plugins: [],
}
