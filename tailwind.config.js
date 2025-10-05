/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        // doré palette
        gold: {
          50:  '#fffaf0',
          100: '#fff2d9',
          200: '#ffe3a8',
          300: '#ffd178',
          400: '#ffc048',
          500: '#ffb020', // primary gold
          600: '#d9981a',
          700: '#a86f12',
          800: '#6f440c',
          900: '#3b2205'
        },
        ui: {
          black: '#000000',
          dark: '#0b0b0b',
          panel: '#0f0f10',
          muted: '#8b8b8b'
        }
      },
      fontFamily: {
        // optional: use system + a tasteful sans
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'Roboto', 'Helvetica', 'Arial']
      },
      boxShadow: {
        'gold-lg': '0 10px 30px rgba(255,176,32,0.12), 0 4px 8px rgba(0,0,0,0.6)'
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        subtleGlow: {
          '0%': { boxShadow: '0 0 0 rgba(255,176,32,0)' },
          '50%': { boxShadow: '0 6px 24px rgba(255,176,32,0.08)' },
          '100%': { boxShadow: '0 0 0 rgba(255,176,32,0)' }
        }
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.6s ease-out both',
        'glow-slow': 'subtleGlow 2.4s ease-in-out infinite'
      }
    }
  },
  plugins: []
}
