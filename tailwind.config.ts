import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      colors: {
        ink: "#1b1a17",
        paper: "#faf6ec",
        bone: "#ebe7dc",
        sage: "#d1e0c8",
        lemon: "#f0e6a6",
        peach: "#f4cfb6",
        sky: "#c9d8e5",
        rose: "#efb7b1",
      },
    },
  },
  plugins: [],
};
export default config;
