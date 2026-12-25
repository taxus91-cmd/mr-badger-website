/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html"],
  theme: {
    extend: {
      colors: {
        burgundy: '#78211C',
        coffee: '#370D05',
        cream: '#E2D3BA',
        latte: '#FFF4E5',
      },
      fontFamily: {
        serif: ['Gambarino', 'Georgia', 'serif'],
        sans: ['"Be Vietnam Pro"', 'system-ui', 'sans-serif'],
        script: ['Manteman', 'Satisfy', 'cursive'],
      },
    },
  },
  plugins: [],
};
