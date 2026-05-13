import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Syne'", "sans-serif"],
        body: ["'DM Sans'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      colors: {
        bg: {
          primary: "#050508",
          secondary: "#0c0c14",
          card: "#10101a",
        },
        accent: {
          violet: "#7c3aed",
          purple: "#a855f7",
          cyan: "#06b6d4",
          pink: "#ec4899",
        },
        border: {
          DEFAULT: "rgba(255,255,255,0.08)",
          bright: "rgba(255,255,255,0.18)",
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "hero-gradient": "linear-gradient(135deg, #7c3aed22 0%, #a855f711 50%, #06b6d422 100%)",
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "spin-slow": "spin 8s linear infinite",
        "shimmer": "shimmer 2s linear infinite",
        "glow": "glow 2s ease-in-out infinite alternate",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-1000px 0" },
          "100%": { backgroundPosition: "1000px 0" },
        },
        glow: {
          "from": { boxShadow: "0 0 20px #7c3aed44, 0 0 40px #7c3aed22" },
          "to": { boxShadow: "0 0 40px #a855f766, 0 0 80px #a855f733" },
        },
      },
      boxShadow: {
        "glow-violet": "0 0 40px rgba(124,58,237,0.3), 0 0 80px rgba(124,58,237,0.1)",
        "glow-cyan": "0 0 40px rgba(6,182,212,0.3), 0 0 80px rgba(6,182,212,0.1)",
        "card": "0 0 0 1px rgba(255,255,255,0.08), 0 4px 40px rgba(0,0,0,0.4)",
      },
    },
  },
  plugins: [],
};

export default config;
