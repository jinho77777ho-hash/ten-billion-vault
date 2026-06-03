import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#101820",
        slatewood: "#24333d",
        line: "#d9e0df",
        mint: "#8fd6bd",
        coral: "#f08a7e",
        lemon: "#f3c95f",
        cloud: "#f7f4ee"
      },
      boxShadow: {
        soft: "0 10px 28px rgba(16, 24, 32, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
