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
          DEFAULT: '#f8f8ff',
          50: '#111827',
          100: '#1f2937',
          200: '#dfe2f2',
          300: '#667085',
          400: '#7d8497',
          500: '#98a0b4',
          600: '#c7c9e8',
          700: '#eef1ff',
          800: '#f7f7ff',
          900: '#fbfbff',
        },
        ember: {
          DEFAULT: '#4f46e5',
          light: '#6366f1',
          dark: '#3730a3',
        },
      },
      fontFamily: {
        display: ['var(--font-playfair)', 'Georgia', 'serif'],
        sans: ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'warm-gradient': 'linear-gradient(135deg, #f0f4ff 0%, #faf5ff 100%)',
        'ember-gradient': 'linear-gradient(135deg, #4f46e5 0%, #e5448a 100%)',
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
        'ember': '0 8px 22px rgba(79, 70, 229, 0.22)',
        'card': '0 8px 24px rgba(79, 70, 229, 0.08)',
        'glow': '0 12px 32px rgba(79, 70, 229, 0.14)',
      },
    },
  },
  plugins: [],
};

export default config;
