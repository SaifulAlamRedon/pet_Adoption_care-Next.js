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
          DEFAULT: '#0f0d0b',
          50: '#f5efe8',
          100: '#e8d9c8',
          200: '#c9b49a',
          300: '#a88e6e',
          400: '#8a7d72',
          500: '#5c5048',
          600: '#3d342d',
          700: '#2d2520',
          800: '#1a1714',
          900: '#0f0d0b',
        },
        ember: {
          DEFAULT: '#e8714a',
          light: '#f4a853',
          dark: '#c4532e',
        },
      },
      fontFamily: {
        display: ['var(--font-playfair)', 'Georgia', 'serif'],
        sans: ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'warm-gradient': 'linear-gradient(135deg, #1a1714 0%, #0f0d0b 100%)',
        'ember-gradient': 'linear-gradient(135deg, #e8714a 0%, #f4a853 100%)',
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
        'ember': '0 0 24px rgba(232, 113, 74, 0.2)',
        'card': '0 4px 24px rgba(0,0,0,0.4)',
        'glow': '0 0 40px rgba(232, 113, 74, 0.15)',
      },
    },
  },
  plugins: [],
};

export default config;
