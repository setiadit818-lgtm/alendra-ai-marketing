import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        midnight: "#090d18",
        panel: "#111827",
        gold: "#c9a86a",
      },
    },
  },
  plugins: [],
};

export default config;