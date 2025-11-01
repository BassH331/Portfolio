/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Mature Professional Palette
        primary: '#BFA181',      // Muted Gold - sophisticated and warm
        secondary: '#8B7355',    // Deeper Bronze - elegant accent
        dark: '#1C1C1C',         // Soft Black - refined background
        darker: '#0D0D0D',       // Deep Charcoal - contrast areas
        
        // Sophisticated Color Palette
        'mature-gold': '#BFA181',
        'mature-bronze': '#8B7355',
        'mature-sage': '#7D8471',
        'mature-slate': '#5A5D6B',
        'mature-charcoal': '#2C2C2C',
        'mature-cream': '#F4F1EB',
        'mature-stone': '#A69B8C',
        'mature-forest': '#4A5D23',
        'mature-burgundy': '#6B2737',
        'mature-navy': '#2C3E50',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['Fira Code', 'monospace'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'bounce-slow': 'bounce 3s ease-in-out infinite',
        'wiggle': 'wiggle 1s ease-in-out infinite',
        'rainbow': 'rainbow 3s linear infinite',
        'pulse-color': 'pulse-color 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(99, 102, 241, 0.3)' },
          '100%': { boxShadow: '0 0 40px rgba(139, 92, 246, 0.6)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        rainbow: {
          '0%': { filter: 'hue-rotate(0deg)' },
          '100%': { filter: 'hue-rotate(360deg)' },
        },
        'pulse-color': {
          '0%, 100%': { transform: 'scale(1)', filter: 'brightness(1)' },
          '50%': { transform: 'scale(1.05)', filter: 'brightness(1.2)' },
        },
      },
    },
  },
  plugins: [],
}
