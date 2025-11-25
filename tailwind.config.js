/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-tajawal)", "ui-sans-serif", "system-ui"]
      },
      colors: {
        brand: {
          50: "#f5fbff",
          100: "#e6f5ff",
          200: "#cceaff",
          300: "#99d5ff",
          400: "#66c0ff",
          500: "#33abff",
          600: "#0b8fe8",
          700: "#0873b6",
          800: "#065383",
          900: "#03324f"
        }
      },
      boxShadow: {
        glow: "0 0 0 3px rgba(51,171,255,0.25)"
      },
      keyframes: {
        "slide-in": {
          "0%": { transform: "translateX(10px)", opacity: "0" },
          "100%": { transform: "translateX(0)", opacity: "1" }
        }
      },
      animation: {
        "slide-in": "slide-in 300ms ease-out"
      }
    }
  },
  plugins: []
};

