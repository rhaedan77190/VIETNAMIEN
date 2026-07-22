/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sultanCrimson: '#881337',
        iznikGold: '#fbbf24',
        iznikBlue: '#0284c7',
        turkish: {
          red: '#E30A17',
          turquoise: '#00A896',
          gold: '#FFB703',
          dark: '#0F172A',
          card: '#1E293B',
          lightCard: '#FFFFFF',
          accent: '#0284C7',
          sultanCrimson: '#881337',
          iznikGold: '#fbbf24',
          iznikBlue: '#0284c7',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Outfit', 'Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        premium: '0 10px 30px -5px rgba(0, 0, 0, 0.08), 0 8px 10px -6px rgba(0, 0, 0, 0.02)',
        glow: '0 0 25px rgba(0, 168, 150, 0.35)',
        'sultan-glow': '0 0 30px rgba(136, 19, 55, 0.45), 0 0 15px rgba(251, 191, 36, 0.25)',
        'iznik-glow': '0 0 25px rgba(251, 191, 36, 0.35)',
      },
    },
  },
  plugins: [],
}
