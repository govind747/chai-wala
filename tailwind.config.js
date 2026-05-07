/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ["'Cormorant Garamond'", "Georgia", "serif"],
        sans: ["'Manrope'", "system-ui", "sans-serif"],
      },
      colors: {
        "cw-primary": "#1A3626",
        "cw-secondary": "#C25934",
        "cw-accent": "#8BA888",
        "cw-bg": "#F5F2EA",
        "cw-surface": "#FCFAF5",
        "cw-text": "#1C1917",
        "cw-muted": "#57534E",
        "cw-border": "#E5E0D8",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
