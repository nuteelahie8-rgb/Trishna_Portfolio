import type { Config } from "tailwindcss";
const v = (n: string) => `rgb(var(--${n}) / <alpha-value>)`;
const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { bg: v("bg"), fg: v("fg"), muted: v("muted"), card: v("card"), line: v("line"), accent: v("accent"), accent2: v("accent2") },
    },
  },
  plugins: [],
};
export default config;
