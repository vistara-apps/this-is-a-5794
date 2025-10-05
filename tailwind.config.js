/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(270, 85%, 60%)',
        accent: 'hsl(330, 100%, 65%)',
        bg: 'hsl(240, 12%, 8%)',
        surface: 'hsl(240, 10%, 12%)',
        text: 'hsl(0, 0%, 98%)',
        textMuted: 'hsl(0, 0%, 65%)',
        success: 'hsl(142, 76%, 45%)',
        border: 'hsl(240, 8%, 20%)',
      },
      borderRadius: {
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '40px',
      },
      boxShadow: {
        'card': '0 8px 32px hsla(270, 85%, 10%, 0.4)',
        'glow': '0 0 24px hsla(330, 100%, 65%, 0.3)',
      },
      animation: {
        'pulse-glow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in': 'fadeIn 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
        'slide-up': 'slideUp 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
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
      },
    },
  },
  plugins: [],
}