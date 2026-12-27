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
        paper: "#F5F2EC",
        stone: "#EAE5DC",
        ink: "#161513",
        muted: "#6B665E",
        line: "#DDD7CC",
        accent: "#8A6238",
      },
      fontFamily: {
        sans: [
          "var(--font-sans-kr)",
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "Apple SD Gothic Neo",
          "Malgun Gothic",
          "sans-serif",
        ],
        serif: [
          "Georgia",
          "var(--font-serif-kr)",
          "Iowan Old Style",
          "serif",
        ],
      },
    },
  },
  plugins: [],
};

export default config;
