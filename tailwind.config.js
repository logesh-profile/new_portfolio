/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        void: "#030306",
        graphite: "#0b0d12",
        frost: "rgba(255,255,255,0.08)",
        cyan: "#6ee7ff",
        violet: "#9b7cff",
        mint: "#7ef5c8",
        ember: "#ffb86b",
      },
      boxShadow: {
        glow: "0 0 80px rgba(110, 231, 255, 0.25)",
        violet: "0 0 90px rgba(155, 124, 255, 0.24)",
      },
      backgroundImage: {
        "radial-soft":
          "radial-gradient(circle at center, rgba(255,255,255,0.14), rgba(255,255,255,0.02) 42%, transparent 70%)",
      },
    },
  },
  plugins: [],
};
