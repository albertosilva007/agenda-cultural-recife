/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        recife: {
          primary: '#E63946',    // Vermelho vibrante (frevo)
          secondary: '#F1FAEE',  // Off-white
          accent: '#A8DADC',     // Azul claro (mar)
          dark: '#1D3557',       // Azul escuro
          success: '#06D6A0',    // Verde
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
