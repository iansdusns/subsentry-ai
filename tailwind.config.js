/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        ivory: {
          DEFAULT: '#FAF9F6',
          50: '#FDFCFA',
          100: '#FAF9F6',
          200: '#F3F1EB',
          300: '#E9E5DC',
          400: '#DCD6C8',
        },
        ink: {
          50: '#F4F4F5',
          100: '#E4E4E7',
          200: '#D4D4D8',
          300: '#A1A1AA',
          400: '#71717A',
          500: '#52525B',
          600: '#3F3F46',
          700: '#27272A',
          800: '#1C1C1F',
          900: '#18181B',
          950: '#0F0F11',
        },
        cobalt: {
          50: '#EFF4FF',
          100: '#E0EAFF',
          200: '#C7D7FE',
          300: '#A4BBFC',
          400: '#7B96F8',
          500: '#5B7CF4',
          600: '#2563EB',
          700: '#1D4FD7',
          800: '#1E40AF',
          900: '#1E3A8A',
        },
        flame: {
          50: '#FFF7ED',
          100: '#FFEDD5',
          200: '#FED7AA',
          300: '#FDBA74',
          400: '#FB923C',
          500: '#F97316',
          600: '#EA580C',
          700: '#C2410C',
        },
        mint: {
          50: '#F0FDFA',
          100: '#CCFBF1',
          200: '#99F6E4',
          500: '#14B8A6',
          600: '#0D9488',
          700: '#0F766E',
        },
      },
      backgroundImage: {
        'grid-lines':
          'linear-gradient(to right, rgba(24,24,27,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(24,24,27,0.045) 1px, transparent 1px)',
      },
      boxShadow: {
        card: '0 1px 2px rgba(24,24,27,0.05), 0 10px 28px -14px rgba(24,24,27,0.16)',
        'card-hover': '0 2px 4px rgba(24,24,27,0.06), 0 18px 44px -14px rgba(24,24,27,0.22)',
        glow: '0 0 0 1px rgba(37,99,235,0.18), 0 14px 44px -10px rgba(37,99,235,0.28)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.5s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in': 'fade-in 0.35s ease-out both',
      },
    },
  },
  plugins: [],
};
