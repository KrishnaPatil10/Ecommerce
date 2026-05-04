import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    fontFamily: {
      sans: ["Inter", "system-ui", "sans-serif"],
    },
    extend: {
      colors: {
        primary: "#0F172A",
        accent: "#2563EB",
      },
    },
  },
  plugins: [],
} satisfies Config;
