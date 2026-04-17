/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"DM Sans"', "system-ui", "sans-serif"],
      },
      colors: {
        mint: {
          50: "#f0fdf8",
          100: "#d9f9ec",
          200: "#b3f0d9",
          300: "#7ee0bf",
          400: "#40c99e",
          500: "#1eb88a",
        },
        forest: {
          600: "#1d6b4f",
          700: "#185440",
          800: "#164336",
          900: "#14382e",
        },
        emerald: {
          soft: "#34d399",
          deep: "#059669",
        },
      },
      backgroundImage: {
        "mesh-mint":
          "radial-gradient(ellipse 120% 80% at 20% 0%, rgba(167, 243, 208, 0.45) 0%, transparent 50%), radial-gradient(ellipse 100% 60% at 80% 100%, rgba(110, 231, 183, 0.35) 0%, transparent 45%), linear-gradient(180deg, #f8faf9 0%, #eef7f2 100%)",
      },
      boxShadow: {
        glass: "0 8px 32px rgba(20, 56, 46, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.6)",
      },
    },
  },
  plugins: [],
};
