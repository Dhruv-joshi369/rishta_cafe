import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}",
    "./src/data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0A0A0A",
        card: "#141414",
        gold: "#D4AF37",
        "soft-gold": "#B8860B",
        muted: "#B3B3B3",
        border: "rgba(212,175,55,0.18)",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "serif"],
        body: ["var(--font-inter)", "sans-serif"],
        ui: ["var(--font-poppins)", "sans-serif"],
      },
      boxShadow: {
        gold: "0 0 55px rgba(212,175,55,0.18)",
        glass: "0 28px 90px rgba(0,0,0,0.45)",
      },
      backgroundImage: {
        "gold-radial": "radial-gradient(circle at 50% 0%, rgba(212,175,55,0.28), transparent 32rem)",
        "luxury-line": "linear-gradient(90deg, transparent, rgba(212,175,55,0.78), transparent)",
      },
    },
  },
  plugins: [animate],
};

export default config;
