const withMT = require("@material-tailwind/react/utils/withMT");

module.exports = withMT({
  darkMode: "class",

  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@material-tailwind/react/components/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@material-tailwind/react/theme/components/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    extend: {
      colors: {
        // Brand Colors
        brand: {
          DEFAULT: "#1769C2",
          dark: "#124E91",
          50: "#EEF2FF",
          100: "#E0E7FF",
          500: "#6366F1",
          600: "#4F46E5",
          700: "#4338CA",
        },

        // Light Mode Colors
        light: {
          bg: "#F1F5F9",
          surface: "#FFFFFF",
          elevated: "#F8FAFC",
          border: "#E2E8F0",

          text: "#0F172A",
          muted: "#475569",
          faint: "#64748B",

          hover: "#F1F5F9",
          input: "#FFFFFF",
        },

        // Dark Mode Colors
        dark: {
          bg: "#181818",
          surface: "#1F1F1F",
          elevated: "#272727",
          border: "#313131",

          text: "#F9FAFB",
          muted: "#9CA3AF",
          faint: "#6B7280",

          hover: "#303030",
          input: "#242424",
        },
      },

      fontFamily: {
        sans: ["DM Sans", "sans-serif"],
        display: ["Manrope", "sans-serif"],
      },
    },
  },

  plugins: [],
});
