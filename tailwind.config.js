/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html"],
  theme: {
    extend: {
      colors: {
        one: "#eeeff1",
        two: "#34547a",
        three: "#eeeff187",
        title: "#000000",
        text: "#727272",
      },
      fontFamily: {
        sans: ["Roboto", "system-ui", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [
    require("postcss-import"),
    require("tailwindcss"),
    require("postcss-nested"), // or require('postcss-nesting')
    require("autoprefixer"),
  ],
};
