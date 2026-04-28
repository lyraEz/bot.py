/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        glass: {
          50: 'rgba(255,255,255,0.08)',
          100: 'rgba(255,255,255,0.12)',
          200: 'rgba(255,255,255,0.18)',
        },
      },
      boxShadow: {
        glass: '0 8px 32px rgba(31,38,135,0.37)',
        glow: '0 0 30px rgba(139,92,246,0.45)',
      },
      backdropBlur: {
        xl: '24px',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
