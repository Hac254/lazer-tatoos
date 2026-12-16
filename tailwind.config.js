/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        /* Semantic tokens */
        bg: 'rgb(var(--bg-rgb) / <alpha-value>)',
        surface: {
          DEFAULT: 'rgb(var(--surface-rgb) / <alpha-value>)',
          2: 'rgb(var(--surface-2-rgb) / <alpha-value>)',
        },
        border: {
          DEFAULT: 'rgb(var(--border-rgb) / 0.12)',
        },
        accent: {
          DEFAULT: 'rgb(var(--accent-rgb) / <alpha-value>)',
          hover: 'rgb(var(--accent-hover-rgb) / <alpha-value>)',
          active: 'rgb(var(--accent-active-rgb) / <alpha-value>)',
          contrast: 'rgb(var(--accent-contrast-rgb) / <alpha-value>)',
        },
        studio: {
          950: 'rgb(var(--bg-rgb) / <alpha-value>)',
          900: 'rgb(var(--surface-rgb) / <alpha-value>)',
          850: 'rgb(var(--surface-2-rgb) / <alpha-value>)',
          800: 'rgb(var(--studio-800-rgb) / <alpha-value>)',
          700: 'rgb(var(--studio-700-rgb) / <alpha-value>)',
          600: 'rgb(var(--studio-600-rgb) / <alpha-value>)',
          500: 'rgb(var(--studio-500-rgb) / <alpha-value>)',
        },
        gold: {
          light: 'rgb(var(--accent-hover-rgb) / <alpha-value>)',
          DEFAULT: 'rgb(var(--accent-rgb) / <alpha-value>)',
          dark: 'rgb(var(--accent-active-rgb) / <alpha-value>)',
          muted: 'var(--gold-muted)',
        },
        crimson: {
          light: 'rgb(var(--crimson-light-rgb) / <alpha-value>)',
          DEFAULT: 'rgb(var(--crimson-rgb) / <alpha-value>)',
          dark: 'rgb(var(--crimson-dark-rgb) / <alpha-value>)',
          glow: 'var(--crimson-glow)',
        },
        metal: {
          100: 'rgb(var(--text-rgb) / <alpha-value>)',
          200: 'rgb(var(--metal-200-rgb) / <alpha-value>)',
          300: 'rgb(var(--metal-300-rgb) / <alpha-value>)',
          400: 'rgb(var(--text-muted-rgb) / <alpha-value>)',
          500: 'rgb(var(--metal-500-rgb) / <alpha-value>)',
          600: 'rgb(var(--metal-600-rgb) / <alpha-value>)',
        }
      },
      fontFamily: {
        headline: ['"Bebas Neue"', 'sans-serif'],
        editorial: ['"Italiana"', 'serif'],
        display: ['"Syne"', 'sans-serif'],
        serif: ['"Italiana"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'metallic-card': 'linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.015) 100%)',
        'gold-sheen': 'linear-gradient(90deg, var(--accent) 0%, var(--accent-hover) 50%, var(--accent) 100%)',
      },
      boxShadow: {
        'glow-gold': '0 0 35px -5px color-mix(in srgb, var(--accent) 35%, transparent)',
        'glow-crimson': '0 0 35px -5px var(--crimson-glow)',
        'luxury': '0 20px 40px -15px rgba(0, 0, 0, 0.55)',
        'subtle-rim': 'inset 0 1px 0 0 var(--border)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      }
    },
  },
  plugins: [],
}
