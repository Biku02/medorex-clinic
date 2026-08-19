/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#10A8A8",
          50: "#E6F7F7",
          100: "#CCF0EF",
          200: "#99E0DF",
          300: "#66D1CF",
          400: "#33C1BF",
          500: "#10A8A8",
          600: "#0D8686",
          700: "#0A6565",
          800: "#064343",
          900: "#032222",
        },
        navy: {
          DEFAULT: "#142B6F",
          50: "#E7EAF3",
          100: "#C2CAE4",
          200: "#8E9DCB",
          300: "#5A70B2",
          400: "#324D98",
          500: "#142B6F",
          600: "#112459",
          700: "#0D1C44",
          800: "#08132E",
          900: "#040917",
        },
        accent: "#4DD0E1",
        surface: "#F7FAFC",
        danger: "#EF4444",
        success: "#22C55E",
      },
      fontFamily: {
        display: ["Plus Jakarta Sans", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      boxShadow: {
        soft: "0 4px 24px -4px rgba(20, 43, 111, 0.08)",
        card: "0 2px 12px -2px rgba(20, 43, 111, 0.10)",
        lift: "0 12px 32px -8px rgba(16, 168, 168, 0.25)",
        glass: "0 8px 32px 0 rgba(20, 43, 111, 0.12)",
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #10A8A8 0%, #142B6F 100%)",
        "brand-gradient-soft": "linear-gradient(135deg, #E6F7F7 0%, #EEF1FA 100%)",
        "wave-gradient": "linear-gradient(120deg, #4DD0E1 0%, #10A8A8 45%, #142B6F 100%)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out",
        "slide-up": "slideUp 0.5s ease-out",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: { "0%": { opacity: 0 }, "100%": { opacity: 1 } },
        slideUp: { "0%": { opacity: 0, transform: "translateY(20px)" }, "100%": { opacity: 1, transform: "translateY(0)" } },
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-12px)" } },
      },
    },
  },
  plugins: [],
};
