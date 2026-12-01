/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/index.html', './src/app.js'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        obsidian: '#070709',
        charcoal: '#121318',
        gold: {
          DEFAULT: '#F5B731',
          light: '#FFD166',
          bright: '#FFC947',
          dark: '#C98A12',
        },
      },
      animation: {
        'blob-slow': 'blobFloat 16s ease-in-out infinite',
        'blob-reverse': 'blobFloatReverse 20s ease-in-out infinite',
        marquee: 'marquee 26s linear infinite',
        'pulse-gold': 'pulseGold 3s ease-in-out infinite',
      },
      keyframes: {
        blobFloat: {
          '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(40px, -50px) scale(1.12)' },
          '66%': { transform: 'translate(-30px, 35px) scale(0.92)' },
        },
        blobFloatReverse: {
          '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(-45px, 40px) scale(1.08)' },
          '66%': { transform: 'translate(35px, -35px) scale(0.95)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        pulseGold: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(245, 183, 49, 0.35)' },
          '50%': { boxShadow: '0 0 28px 4px rgba(245, 183, 49, 0.25)' },
        },
      },
    },
  },
  plugins: [],
};
