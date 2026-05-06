/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#EEF2FF', // Indigo 50
          DEFAULT: '#4F46E5', // Indigo 600
          dark: '#3730A3', // Indigo 800
        },
        secondary: {
          light: '#F8FAFC', // Slate 50
          DEFAULT: '#64748B', // Slate 500
          dark: '#334155', // Slate 700
        },
        accent: {
          light: '#F0FDFA', // Teal 50
          DEFAULT: '#0D9488', // Teal 600
          dark: '#0F766E', // Teal 700
        },
        'soft-dark': '#0F172A', // Slate 900
        'ui-bg': '#F1F5F9', // Slate 100
        'card-bg': '#FFFFFF',
        'border-color': '#E2E8F0', // Slate 200
      },
      fontFamily: {
        outfit: ['Outfit', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'slide-up': 'slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'slide-in-right': 'slideInRight 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'pulse-subtle': 'pulseSubtle 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideInRight: {
          '0%': { transform: 'translateX(20px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '0.8' },
        },
      },
    },
  },
  plugins: [],
}
