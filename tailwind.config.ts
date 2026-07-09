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
        primary: "#1B2A1E",
        secondary: "#2F4735",
        accent: "#C8A96A",
        background: "#1B2A1E", // User wanted forest green background throughout
        textPrimary: "#FFFFFF",
        textSecondary: "#D6D6D6",
      },
      fontFamily: {
        heading: ["var(--font-cormorant)"],
        body: ["var(--font-poppins)"],
      },
    },
  },
  plugins: [],
};
export default config;
