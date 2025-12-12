/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{ts,tsx,js,jsx}",
    "./components/**/*.{ts,tsx,js,jsx}"
  ],
  theme: {
    extend: {
      // Semantic tokens for dark theme
      colors: {
        surface: {
          DEFAULT: "var(--surface)",
          muted: "var(--surface-muted)"
        },
        primary: "var(--primary)",
        accent: "var(--accent)",
        text: {
          DEFAULT: "var(--text)",
          muted: "var(--text-muted)"
        }
      },
      // subtle radius and shadows for polished look
      borderRadius: {
        lg: "0.75rem"
      },
      boxShadow: {
        card: "0 6px 18px rgba(0,0,0,0.6)"
      }
    }
  },
  plugins: []
};
