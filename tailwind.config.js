/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        page: '#F0F4F7',
        surface: '#FFFFFF',
        'header-tint': 'rgba(247, 249, 251, 0.8)',
        ink: '#111827',
        muted: '#4B5563',
        line: 'rgba(169, 180, 185, 0.15)',
        brand: {
          DEFAULT: '#2563EB',
          hover: '#1D4ED8',
        },
      },
      boxShadow: {
        header: '0px 12px 40px 0px rgba(42, 52, 57, 0.06)',
        card: '0 1px 3px rgba(42, 52, 57, 0.06), 0 8px 24px rgba(42, 52, 57, 0.04)',
      },
      maxWidth: {
        frame: '1280px',
      },
      screens: {
        'xs': '475px',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
