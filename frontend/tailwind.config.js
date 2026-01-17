/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#335C67",
          foreground: "#FFFFFF",
          50: "#F0F7F8",
          100: "#D8EAEB",
          200: "#B5D6D9",
          300: "#8CBFC4",
          400: "#63A7AD",
          500: "#335C67",
          600: "#284851",
          700: "#1F373D",
          800: "#17282C",
          900: "#0F1A1D"
        },
        secondary: {
          DEFAULT: "#FFF3E0",
          foreground: "#2C3E50"
        },
        accent: {
          DEFAULT: "#E09F3E",
          foreground: "#FFFFFF"
        },
        background: "#FFFCF8",
        foreground: "#2C3E50",
        muted: {
          DEFAULT: "#F1F5F9",
          foreground: "#64748B"
        },
        card: {
          DEFAULT: "#FFFFFF",
          foreground: "#2C3E50"
        },
        border: "#E2E8F0",
        input: "#E2E8F0",
        ring: "#335C67"
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Outfit', 'sans-serif'],
        accent: ['Playfair Display', 'serif']
      },
      borderRadius: {
        lg: "1rem",
        md: "0.75rem",
        sm: "0.5rem"
      }
    }
  },
  plugins: [require("tailwindcss-animate")],
}