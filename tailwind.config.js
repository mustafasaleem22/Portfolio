/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#050505",
        panel: "#0e0e0e",
        panel2: "#131313",
        line: "#2b2b2b",
        mist: "#9a9a9a",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(255,255,255,0.14), 0 0 36px -10px rgba(255,255,255,0.18)",
      },
    },
  },
  plugins: [],
};
