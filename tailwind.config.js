/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    fontFamily: {
      display: ["Montserrat", "system-ui", "sans-serif"],
      ui: ["Inter", "sans-serif"], // for body UI
    },
    extend: {
      colors: {
        club: {
          accent: { lime: "#C7F36A" }, // bright but classy
          green: "#0B6E4F",
          pine: "#0A3A2A",
          yellow: "#F6C324",
          parchment: "#FFF8E6",
          beige: "#D4B483",
          olive: "#8B9B6B",
          mint: "#CFE7D1", // soft accent
          sand: "#F3E6C6", // light card bg
        },
      },
      boxShadow: {
        card: "0 10px 30px rgba(0,0,0,0.08)",
      },
      borderRadius: { xl: "0.875rem", "2xl": "1rem" },
    },
  },
  plugins: [],
};
