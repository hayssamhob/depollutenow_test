/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter var', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        'ping-slow': {
          '0%': { transform: 'scale(1)', opacity: '0.3' },
          '50%': { transform: 'scale(1.5)', opacity: '0.1' },
          '100%': { transform: 'scale(1)', opacity: '0.3' }
        },
        'sparkle': {
          '0%': { transform: 'scale(0) rotate(0deg)', opacity: '0' },
          '50%': { transform: 'scale(1) rotate(180deg)', opacity: '0.8' },
          '100%': { transform: 'scale(0) rotate(360deg)', opacity: '0' }
        },
        'float': {
          '0%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
          '100%': { transform: 'translateY(0px)' }
        },
        'floatDiagonal': {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '25%': { transform: 'translate(5px, -5px)' },
          '50%': { transform: 'translate(10px, 0)' },
          '75%': { transform: 'translate(5px, 5px)' },
        },
        sparkle: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.3 },
        },
        floatDiagonal1: {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '25%': { transform: 'translate(8px, -5px)' },
          '50%': { transform: 'translate(15px, 2px)' },
          '75%': { transform: 'translate(6px, 8px)' },
        },
        floatDiagonal2: {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '33%': { transform: 'translate(-10px, -8px)' },
          '66%': { transform: 'translate(-5px, 5px)' },
        },
        floatDiagonal3: {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '20%': { transform: 'translate(12px, 0)' },
          '40%': { transform: 'translate(8px, -10px)' },
          '60%': { transform: 'translate(-5px, -5px)' },
          '80%': { transform: 'translate(-8px, 8px)' },
        },
        sway1: {
          '0%, 100%': { transform: 'rotate(-2deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        sway2: {
          '0%, 100%': { transform: 'rotate(1deg)' },
          '50%': { transform: 'rotate(-2deg)' },
        },
        sway3: {
          '0%, 100%': { transform: 'rotate(-1deg)' },
          '50%': { transform: 'rotate(2deg)' },
        },
      },
      animation: {
        'ping-slow': 'ping-slow 3s ease-in-out infinite',
        'sparkle': 'sparkle 2s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
        'float-diagonal': 'floatDiagonal 4s ease-in-out infinite',
        'float-diagonal-1': 'floatDiagonal1 8s ease-in-out infinite',
        'float-diagonal-2': 'floatDiagonal2 12s ease-in-out infinite',
        'float-diagonal-3': 'floatDiagonal3 15s ease-in-out infinite',
        'sway-slow-1': {
          '0%, 100%': {
            transform: 'rotate(-25deg)'
          },
          '50%': {
            transform: 'rotate(25deg)'
          }
        },
        'sway-slow-2': {
          '0%, 100%': {
            transform: 'rotate(25deg)'
          },
          '50%': {
            transform: 'rotate(-25deg)'
          }
        },
        'sway-slow-3': {
          '0%, 100%': {
            transform: 'rotate(-20deg)'
          },
          '50%': {
            transform: 'rotate(20deg)'
          }
        },
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: 'none',
            color: 'inherit',
            a: {
              color: '#059669',
              '&:hover': {
                color: '#047857',
              },
            },
          },
        },
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};