/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./templates/**/*.html",
    "./apps/**/*.py",
    "./static/js/**/*.js",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#F4EBDD",
        vermilion: {
          DEFAULT: "#852E32",
          dark: "#6A2327",
          light: "#A43E43",
          tint: "#F7ECEC",
        },
        charcoal: {
          DEFAULT: "#292722",
          muted: "#5A554C",
          soft: "#787166",
        },
        brass: {
          DEFAULT: "#D6B98C",
          dark: "#B59461",
          tint: "#F9F3E8",
        },
        ivory: "#FFFDF8",
        softgrey: "#E6E0D7",
      },
      fontFamily: {
        sans: ["'Manrope'", "system-ui", "-apple-system", "sans-serif"],
        mono: ["'IBM Plex Mono'", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      boxShadow: {
        ledger: "0 1px 2px rgba(41, 39, 34, 0.05)",
        panel: "0 2px 8px rgba(41, 39, 34, 0.06)",
      },
    },
  },
  plugins: [],
};
