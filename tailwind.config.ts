import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#0e0e0e",
        "bg-2": "#141414",
        "bg-3": "#1a1a1a",
        "bg-4": "#212121",
        "bg-5": "#2a2a2a",
        border: "#2e2e2e",
        "border-soft": "#242424",
        text: "#ededed",
        "text-dim": "#a1a1a1",
        "text-muted": "#525252",
        accent: "#D6A1D6",
        "accent-hover": "#e0b8e0",
        danger: "#f87171",
        "level-easy": "#86D99A",
        "level-medium": "#E8A552",
        "level-hard": "#C56BC2",
      },
      fontSize: {
        "2xs": ["12px", "20px"],
        xs: ["14px", "20px"],
        sm: ["16px", "24px"],
        base: ["20px", "32px"],
        lg: ["24px", "24px"],
        xl: ["32px", "32px"],
        "2xl": ["40px", "40px"],
      },
      spacing: {
        1: "4px",
        2: "8px",
        3: "12px",
        4: "16px",
        5: "20px",
        6: "24px",
        8: "32px",
      },
      borderRadius: {
        xs: "4px",
        sm: "8px",
        DEFAULT: "12px",
        lg: "16px",
        xl: "20px",
        full: "9999px",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)"],
        mono: ["var(--font-geist-mono)"],
      },
    },
  },
  plugins: [],
};

export default config;
