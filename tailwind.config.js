/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(215 25% 8%)',
        surface: 'hsl(215 25% 12%)',
        border: 'hsl(215 20% 20%)',
        primary: 'hsl(220 80% 50%)',
        accent: 'hsl(160 70% 45%)',
        error: 'hsl(0 80% 50%)',
        textPrimary: 'hsl(215 20% 95%)',
        textSecondary: 'hsl(215 20% 70%)',
      },
      borderRadius: {
        'xs': '4px',
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(0 0% 0% / 0.3)',
        'modal': '0 8px 24px hsla(0 0% 0% / 0.4)',
      },
    },
  },
  plugins: [],
}