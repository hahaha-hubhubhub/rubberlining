import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#1e3a5f",
          foreground: "#ffffff",
        },
        accent: {
          DEFAULT: "#fcc016",
          foreground: "#1e3a5f",
        },
        cta: {
          DEFAULT: "#e67e22",
          foreground: "#ffffff",
        },
        surface: "#f8fafc",
        muted: "#64748b",
      },
      fontFamily: {
        sans: [
          "Inter",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
      },
      maxWidth: {
        container: "1200px",
      },
      boxShadow: {
        card: "0 4px 24px rgba(30, 58, 95, 0.08)",
      },
    },
  },
  plugins: [],
};
export default config;
