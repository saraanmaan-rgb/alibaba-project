/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#0D6EFD',
          dark: '#1C1C1C',
          gray: '#505050',
          lightgray: '#8B96A5',
          bg: '#F7FAFC',
          border: '#E3E8EE',
          red: '#FA3434',
          green: '#00B517',
          orange: '#FF9017',
          graybg: '#EFF2F4', 
        }
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
      maxWidth: {
        '1180': '1180px',
      }
    },
  },
  plugins: [],
}
