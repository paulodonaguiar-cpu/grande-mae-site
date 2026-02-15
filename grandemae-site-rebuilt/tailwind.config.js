/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#4169E1', // Azul Royal (cor principal)
        secondary: '#9370DB', // Roxo médio (cor secundária)
        accent: '#FF4500', // Laranja/Vermelho (cor de destaque)
        midnight: {
          50: '#e8e9f0',
          100: '#c5c7d9',
          200: '#9ea2bf',
          300: '#777ca5',
          400: '#595f91',
          500: '#3b427d',
          600: '#353c75',
          700: '#2d336a',
          800: '#262b60',
          900: '#191970', // Azul Meia-Noite principal
        },
      },
    },
  },
  plugins: [],
}
