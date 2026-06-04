/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        "china-red": "#C41E3A",
        "ink-black": "#2D2D2D",
        "paper-cream": "#F5F0EB",
        "china-gold": "#D4A574",
        "indigo-deep": "#1E3A5F",
        "paper-white": "#FAFAF8",
      },
      fontFamily: {
        serif: ["Noto Serif SC", "Source Han Serif SC", "STSong", "SimSun", "serif"],
        sans: ["Noto Sans SC", "Source Han Sans SC", "STHeiti", "Microsoft YaHei", "sans-serif"],
        display: ["ZCOOL XiaoWei", "STKaiti", "KaiTi", "serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "paper-texture": "url(\"data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E\")",
      },
      animation: {
        "fade-in": "fadeIn 0.8s ease-in-out",
        "slide-up": "slideUp 0.6s ease-out",
        "scroll-indicator": "scrollBounce 2s infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(30px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        scrollBounce: {
          "0%, 20%, 50%, 80%, 100%": { transform: "translateY(0)" },
          "40%": { transform: "translateY(10px)" },
          "60%": { transform: "translateY(5px)" },
        },
      },
    },
  },
  plugins: [],
};
