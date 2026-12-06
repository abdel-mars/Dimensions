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
        background: "var(--bg)",
        foreground: "var(--text)",
        muted: {
          DEFAULT: "var(--muted)",
          strong: "var(--muted-strong)",
        },
        border: "var(--border)",
        dim: {
          "0d": "var(--dim-0d)",
          "1d": "var(--dim-1d)",
          "2d": "var(--dim-2d)",
          "3d": "var(--dim-3d)",
          "4d": "var(--dim-4d)",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "var(--font-noto-arabic)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
