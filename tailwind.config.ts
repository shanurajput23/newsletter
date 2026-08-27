import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1c1b19",
        paper: "#faf8f5",
        saffron: "#b8653a",
        slate: "#6b6560",
        line: "#e5e0d8",
        verified: "#3d6b52",
        contested: "#9c4a3a",
        govclaim: "#8a7348",
        muted: "#9a948c",
        accent: {
          DEFAULT: "#b8653a",
          soft: "#f5ebe3",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        content: "72rem",
      },
    },
  },
  plugins: [],
};

export default config;
