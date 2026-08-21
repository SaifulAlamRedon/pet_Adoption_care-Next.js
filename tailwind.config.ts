import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        base: {
          DEFAULT: '#f8fafd',
          50: '#34415d',
          100: '#4c5c7b',
          200: '#dce3ee',
          300: '#7183a5',
          400: '#8998b3',
          500: '#a8b4c8',
          600: '#c7d0e0',
          700: '#edf1f7',
          800: '#f4f7fb',
          900: '#f8fafd',
        },
        ember: {
          DEFAULT: '#7183a5',
          light: '#8fa0bd',
          dark: '#4c5c7b',
        },
      },
      fontFamily: {
        display: ['var(--font-playfair)', 'Georgia', 'serif'],
        sans: ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'warm-gradient': 'linear-gradient(135deg, #f8fafd 0%, #edf1f7 100%)',
        'ember-gradient': 'linear-gradient(135deg, #4c5c7b 0%, #7183a5 100%)',
      },
      animation: {
        'fade-up': 'fadeUp 0.5s ease-out forwards',
        'fade-in': 'fadeIn 0.3s ease-out forwards',
        'slide-in': 'slideIn 0.4s ease-out forwards',
        'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { opacity: '0', transform: 'translateX(-16px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' },
        },
      },
      boxShadow: {
        'ember': '0 8px 22px rgba(76, 92, 123, 0.18)',
        'card': '0 8px 24px rgba(76, 92, 123, 0.08)',
        'glow': '0 12px 32px rgba(113, 131, 165, 0.16)',
      },
    },
  },
  plugins: [],
};

export default config;
