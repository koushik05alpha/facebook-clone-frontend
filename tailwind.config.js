/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        facebook: {
          blue: '#1877F2',
          gray: '#F0F2F5',
          'dark-gray': '#CCCDD2',
          white: '#ffffff',
          black: '#050505',
          text: '#65676B'
        }
      }
    },
  },
  plugins: [],
}
