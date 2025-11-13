/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'youth-orange': '#ff7a00',
        'youth-blue': '#007bff',
        'youth-green': '#28a745',
      },
    },
  },
  plugins: [],
}
