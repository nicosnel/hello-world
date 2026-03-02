import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Warm earth tones per design spec
        terracotta: {
          50: '#fdf4f0',
          100: '#fbe5d9',
          200: '#f6c8b1',
          300: '#efa482',
          400: '#e67a51',
          500: '#d95a2e',
          600: '#c04422',
          700: '#9e361d',
          800: '#832e1d',
          900: '#6d281b',
        },
        sand: {
          50: '#fdfbf5',
          100: '#f9f3e3',
          200: '#f2e5c5',
          300: '#e8d09e',
          400: '#dbb671',
          500: '#ce9d4d',
          600: '#b8833a',
          700: '#986830',
          800: '#7c542c',
          900: '#664628',
        },
        garden: {
          50: '#f2f7f2',
          100: '#e1ede1',
          200: '#c3dbc3',
          300: '#97c097',
          400: '#659e65',
          500: '#477f47',
          600: '#366336',
          700: '#2c502c',
          800: '#254025',
          900: '#1e341e',
        },
        warm: {
          white: '#faf9f6',
          cream: '#f5f0e8',
        },
      },
      fontFamily: {
        serif: ['var(--font-fraunces)', 'Georgia', 'serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config
