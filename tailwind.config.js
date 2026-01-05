// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        colors: {
          'dark-bg': '#252525',
          'dark-accent': '#474744',
          'pixel-light': '#E8EBC6',
          'pixel-accent': '#babd8d',
          'pixel-highlight': '#FFFFF0',
        },
        fontFamily: {
          'pixelHeader': ['"Press Start 2P"', 'cursive'],
          'pixel': ['"VT323"', 'monospace'],
        },
        animation: {
          'pixel-pulse': 'pixel-pulse 2s ease-in-out infinite',
          'pixel-float': 'pixel-float 6s ease-in-out infinite',
        },
        keyframes: {
          'pixel-pulse': {
            '0%, 100%': { opacity: 1 },
            '50%': { opacity: 0.7 },
          },
          'pixel-float': {
            '0%, 100%': { transform: 'translateY(0)' },
            '50%': { transform: 'translateY(-10px)' },
          }
        }
      },
    },
    plugins: [],
  }