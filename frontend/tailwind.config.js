/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        academy: {
          indigo: '#1E1656',
          indigoDeep: '#120C38',
          indigoSoft: '#2E237A',
          gold: '#F5B700',
          goldLight: '#FFE066',
          crimson: '#C81E2B',
          emerald: '#0E8A46',
          sand: '#F5C79D',
          parchment: '#FBF7F0',
          slate: '#47505E',
          slateLight: '#EAECEF',
          ink: '#171A24',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glass: '0 12px 40px -12px rgba(18, 12, 56, 0.14)',
        crest: '0 24px 60px -15px rgba(30, 22, 86, 0.34)',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        marqueeLtr: {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
      },
      animation: {
        'float-slow': 'floatSlow 5s ease-in-out infinite',
        'marquee-ltr': 'marqueeLtr 32s linear infinite',
      },
    },
  },
  plugins: [],
};
