import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          green: "#22C55E",
          "green-2": "#4ADE80",
          mint: "#DCFCE7",
        },
        ink: "#0F172A",
        "ink-soft": "#475569",
        offwhite: "#F8FAFC",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        display: ["Manrope", "sans-serif"],
        ui: ["DM Sans", "sans-serif"],
      },
      boxShadow: {
        soft: "0 30px 60px -30px rgba(15,23,42,.25)",
        card: "0 20px 40px -20px rgba(15,23,42,.2)",
      },
      borderRadius: {
        xl2: "1.375rem",
      },
    },
  },
  plugins: [],
};

export default config;
