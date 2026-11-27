/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: { extend: {
    colors: { ink: "#080c14", panel: "#111927", card: "#151f30", line: "#263449", accent: "#2878ff" },
    fontFamily: { sans: ["Arial", "sans-serif"] }
  }},
  plugins: []
};
