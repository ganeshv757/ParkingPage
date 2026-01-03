/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./main.js"
  ],
  theme: {
    screens: {
      xs: "480px",   // small mobiles
      sm: "640px",   // mobiles / tablets
      md: "768px",   // tablets
      lg: "1024px",  // laptops
      xl: "1280px",  // desktops
      "2xl": "1536px" // large desktops
    },
    extend: {},
  },
  plugins: [],
}

