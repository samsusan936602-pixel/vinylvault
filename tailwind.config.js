/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Primary palette — deep, warm, premium
        walnut: '#3D2817',
        'deep-black': '#15110D',
        cream: '#F5E6D3',
        'aged-paper': '#E8D9C2',
        gold: '#C9A961',
        brass: '#A88B4A',
        espresso: '#2B1810',
        coffee: '#6B4E37',
        'cream-white': '#FAF3E7',

        // Refined neutrals
        'warm-gray': '#8A7E6D',
        'soft-black': '#1F1A14',
        'mink': '#9B8E7E',

        // Accents
        'success-green': '#4A7A4E',
        'alert-red': '#9C3528',
        'deep-gold': '#B8964E',
        'champagne': '#E8D4A8',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        bebas: ['"Bebas Neue"', 'sans-serif'],
      },
      maxWidth: {
        container: '1440px',
      },
      borderRadius: {
        'xl': '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      boxShadow: {
        'soft': '0 2px 20px rgba(21, 17, 13, 0.06)',
        'card': '0 4px 24px rgba(21, 17, 13, 0.08)',
        'card-hover': '0 12px 40px rgba(21, 17, 13, 0.12)',
        'gold': '0 4px 20px rgba(201, 169, 97, 0.15)',
        'inset-gold': 'inset 0 0 0 1px rgba(201, 169, 97, 0.2)',
      },
      animation: {
        'spin-slow': 'spin 8s linear infinite',
        'fade-in-up': 'fadeInUp 0.6s cubic-bezier(0.16,1,0.3,1) forwards',
        'fade-in': 'fadeIn 0.5s ease forwards',
        'slide-in': 'slideIn 0.4s cubic-bezier(0.16,1,0.3,1) forwards',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { opacity: '0', transform: 'translateX(40px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
      },
    },
  },
  plugins: [],
};
