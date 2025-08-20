import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        geist: ["var(--font-geist-sans)"],
        pacifico: ["var(--font-pacifico)"],
      },
      colors: {
        orange: {
          500: "#f97316",
        },
      },
    },
  },
  plugins: [],
};
export default config;