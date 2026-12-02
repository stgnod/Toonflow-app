/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: {
          ink: "#1f2a1d",
          deep: "#2d3a2a",
          hover: "#2a3827",
          body: "#4b5b47",
          heading: "#336443",
          accent: "#85AB8B",
          pine: "#3d5638",
          pineHover: "#2d4228",
          mist: "#f6f8f5",
          soft: "#eef3ec",
          line: "#e2e8e0",
        },
      },
      fontFamily: {
        display: [
          '"Neue Haas Grotesk Display Pro 55 Roman"',
          '"Neue Haas Grotesk Text Pro"',
          '"Noto Sans SC"',
          '"Helvetica Neue"',
          "Helvetica",
          "Arial",
          "sans-serif",
        ],
        sans: [
          '"Neue Haas Grotesk Text Pro"',
          '"Neue Haas Grotesk Display Pro 55 Roman"',
          '"Noto Sans SC"',
          '"Helvetica Neue"',
          "Helvetica",
          "Arial",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};
