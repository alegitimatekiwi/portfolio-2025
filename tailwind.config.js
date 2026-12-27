/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Softer charcoal in place of Tailwind's near-pure black.
        // Only the dark end changes; zinc-100 to zinc-600 stay as they were.
        zinc: {
          700: "#3f4343",
          800: "#2b2e2e",
          900: "#1c1f1f",
          950: "#121414",
        },
      },
    },
  },
  plugins: [],
}
