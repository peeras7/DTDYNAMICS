import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        dt: {
          blue: "#00ADEF",    // Bright Cyan from Logo
          red: "#ED1C24",     // Bright Red from Logo
          navy: "#0B1120",    // Deep Navy for Text (Replacing Black)
        },
      },
    },
  },
  plugins: [],
};
export default config;