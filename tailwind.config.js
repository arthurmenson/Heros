/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        basic: "var(--font-basic)",      // Rethink Sans
        heading: "var(--font-heading)",  // Recoleta
      },
    },
  },
  plugins: [],
  variants: {
    extend: {
      backgroundColor: ['focus'],
    },
  },
};
