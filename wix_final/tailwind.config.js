export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Barlow Condensed", "sans-serif"],
        body:    ["Barlow", "system-ui", "sans-serif"],
      },
      colors: {
        bg:      "#0A0A0A",
        surface: "#141414",
        gold:    "#C8A96E",
        ink:     "#FFFFFF",
      },
    },
  },
  plugins: [],
}
