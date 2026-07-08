/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#1B2A4A",
          light: "#2E4270",
          dark: "#101A30",
        },
        paper: "#F6F3EC",
        board: "#EDE7D9",
        urgent: "#C0392B",
        exam: "#6C4AB6",
        event: "#127A6B",
        general: "#1B2A4A",
      },
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      boxShadow: {
        pin: "0 2px 6px rgba(27, 42, 74, 0.15)",
        card: "0 1px 2px rgba(27,42,74,0.06), 0 6px 16px rgba(27,42,74,0.08)",
      },
    },
  },
  plugins: [],
};
