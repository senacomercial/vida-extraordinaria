/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Custom dark mode palette
        dark: {
          950: '#050505',
          900: '#0A0A0A',
          800: '#0F0F0F',
          700: '#1A1A1A',
        },
        // Accent colors
        cyan: {
          '400': '#22D3EE',
          '500': '#06B6D4',
        },
        indigo: {
          '600': '#4F46E5',
        },
      },
      backgroundColor: {
        'glass': 'rgba(255, 255, 255, 0.03)',
      },
      backdropBlur: {
        'xl': '32px',
        '2xl': '40px',
      },
      borderColor: {
        'glass': 'rgba(255, 255, 255, 0.06)',
      },
      boxShadow: {
        'glow': '0 0 40px rgba(34, 211, 238, 0.3)',
        'glow-indigo': '0 0 40px rgba(79, 70, 229, 0.2)',
        'glass': '0 8px 32px rgba(0, 0, 0, 0.4)',
        'inner-glow': 'inset 0 0 20px rgba(34, 211, 238, 0.1)',
      },
      borderRadius: {
        'premium': '2rem',
        'large': '2.5rem',
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 3s ease-in-out infinite',
        'bounce-in': 'bounce-in 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 40px rgba(34, 211, 238, 0.3)' },
          '50%': { boxShadow: '0 0 60px rgba(34, 211, 238, 0.5)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'bounce-in': {
          '0%': { transform: 'scale(0.3)', opacity: '0' },
          '50%': { opacity: '1' },
          '70%': { transform: 'scale(1.05)' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
        'display': ['Montserrat', 'sans-serif'],
        'mono': ['Fira Code', 'monospace'],
      },
    },
  },
  plugins: [],
  darkMode: 'selector',
}
