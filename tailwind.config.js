/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: {
          50: '#FDFCFA',
          100: '#F8F6F1',
          200: '#F1EDE5',
          300: '#E8E2D6',
          400: '#D9D1C0',
        },
        gold: {
          50: '#FBF7EC',
          100: '#F5EDD6',
          200: '#EADCAC',
          300: '#DCC57C',
          400: '#CDAC55',
          500: '#B8933D',
          600: '#9C7832',
          700: '#7D5E2B',
          800: '#684D28',
          900: '#584125',
        },
        charcoal: {
          DEFAULT: '#2E2A25',
          light: '#4A453E',
          muted: '#8A8377',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        neo: '6px 6px 14px rgba(180, 170, 150, 0.32), -6px -6px 14px rgba(255, 255, 255, 0.85)',
        'neo-sm': '3px 3px 8px rgba(180, 170, 150, 0.28), -3px -3px 8px rgba(255, 255, 255, 0.8)',
        'neo-lg': '10px 10px 24px rgba(180, 170, 150, 0.35), -10px -10px 24px rgba(255, 255, 255, 0.9)',
        'neo-inset': 'inset 3px 3px 7px rgba(180, 170, 150, 0.3), inset -3px -3px 7px rgba(255, 255, 255, 0.85)',
        'neo-gold': '4px 4px 12px rgba(156, 120, 50, 0.35), -2px -2px 8px rgba(255, 250, 235, 0.5)',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideInRight: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.96)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.35s ease-out both',
        'fade-in': 'fadeIn 0.25s ease-out both',
        'slide-in-right': 'slideInRight 0.3s cubic-bezier(0.22, 1, 0.36, 1) both',
        'scale-in': 'scaleIn 0.2s ease-out both',
      },
    },
  },
  plugins: [],
}
