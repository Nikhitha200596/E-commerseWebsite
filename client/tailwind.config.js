export default {
  darkMode: 'class',
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef2ff',
          500: '#5b7cff',
          600: '#3d5bff',
          700: '#2b44cc'
        }
      },
      boxShadow: {
        soft: "0 10px 30px -12px rgba(0,0,0,0.25)"
      }
    }
  },
  plugins: []
}
