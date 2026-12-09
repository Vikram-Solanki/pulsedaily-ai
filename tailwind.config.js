/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#F8F9FA",
        surface: "#FFFFFF",
        borderHairline: "#DADCE0",
        googleBlue: {
          DEFAULT: "#1A73E8",
          hover: "#1557B0",
          tonal: "#E8F0FE",
          border: "#D2E3FC",
        },
        googleText: {
          primary: "#202124",
          secondary: "#5F6368",
          tertiary: "#80868B",
        },
        googleGreen: {
          DEFAULT: "#188038",
          bg: "#E6F4EA",
          border: "#CEEAD6",
        },
        googleRed: {
          DEFAULT: "#D93025",
          bg: "#FCE8E6",
        },
        searchBg: "#F1F3F4",
      },
      borderRadius: {
        '2xl': '16px',
      },
      fontFamily: {
        sans: [
          'Google Sans',
          'Roboto Flex',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'sans-serif'
        ],
      },
    },
  },
  plugins: [],
}
