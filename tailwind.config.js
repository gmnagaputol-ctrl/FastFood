/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#14100E',
          900: '#14100E',
          800: '#1E1815',
          700: '#2A221E',
          600: '#3A2F29',
        },
        flame: {
          50: '#FFF3E6',
          100: '#FFE4C7',
          200: '#FFC890',
          300: '#FFA85C',
          400: '#FF8A3D',
          500: '#F56A20',
          600: '#E8500F',
          700: '#C13D08',
        },
        cream: '#FFF8F0',
        border: '#2A221E',
        muted: '#9A8D80',
        surface: '#1E1815',
      },
      fontFamily: {
        display: ['Outfit', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 12px 40px -12px rgba(0,0,0,0.5)',
        glow: '0 0 60px -12px rgba(245,106,32,0.45)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        steam: {
          '0%': { opacity: 0, transform: 'translateY(0) scale(1)' },
          '30%': { opacity: 0.7 },
          '100%': { opacity: 0, transform: 'translateY(-46px) scale(1.4)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        floatSlow: 'float 9s ease-in-out infinite',
        marquee: 'marquee 28s linear infinite',
      },
    },
  },
  plugins: [],
}
