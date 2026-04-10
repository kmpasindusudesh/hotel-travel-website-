/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50:  '#FDFAF5',
          100: '#FFF8F0',
          200: '#F5EDD8',
          300: '#EDD9B5',
        },
        terracotta: {
          400: '#D4A574',
          500: '#C9956B',
          600: '#B8965A',
          700: '#9B7A41',
        },
        warm: {
          900: '#2D2926',
          800: '#3D3530',
          700: '#5C5047',
          600: '#7A6B61',
          400: '#AFA097',
          200: '#D6CFC9',
        },
        gold: {
          300: '#E8D5A3',
          400: '#D4B56A',
          500: '#B8965A',
          600: '#9B7A41',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'luxury': '0 4px 24px rgba(45,41,38,0.12)',
        'luxury-lg': '0 8px 48px rgba(45,41,38,0.18)',
        'gold': '0 4px 20px rgba(184,150,90,0.3)',
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, rgba(45,41,38,0.65) 0%, rgba(201,149,107,0.3) 100%)',
        'cta-gradient': 'linear-gradient(135deg, #2D2926 0%, #5C5047 100%)',
        'card-gradient': 'linear-gradient(180deg, transparent 60%, rgba(45,41,38,0.85) 100%)',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.4s ease-out forwards',
        'slide-down': 'slideDown 0.3s ease-out forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
