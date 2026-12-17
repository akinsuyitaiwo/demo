import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#20251f",
        forest: "#173f35",
        cream: "#f6f3eb",
        sand: "#e5ddcf",
        gold: "#a7824c"
      },
      fontFamily: { sans: ["Manrope", "Inter", "Avenir Next", "system-ui", "sans-serif"], serif: ["Iowan Old Style", "Baskerville", "Georgia", "serif"] },
      boxShadow: { soft: "0 18px 50px rgba(26,38,31,.08)" }
    }
  },
  plugins: []
} satisfies Config;
