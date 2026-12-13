import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        "tertiary-fixed": "#ffdea2", background: "#fdf8ff", "secondary-fixed-dim": "#ffb3ac",
        secondary: "#a33c36", "on-primary": "#ffffff", "secondary-container": "#fe8177",
        "secondary-fixed": "#ffdad6", "surface-variant": "#e5dffa", "on-secondary-container": "#731917",
        "on-error": "#ffffff", "on-tertiary": "#ffffff", "primary-container": "#7356d8",
        outline: "#797585", "on-secondary": "#ffffff", "tertiary-container": "#8c6700",
        "primary-fixed-dim": "#ccbeff", "fresh-mint": "#63CDB0", "sky-blue": "#78C8F5",
        "on-secondary-fixed": "#410003", "outline-variant": "#cac4d6", "on-error-container": "#93000a",
        error: "#ba1a1a", "surface-dim": "#ddd6f1", "on-tertiary-container": "#ffeed3",
        "on-primary-fixed-variant": "#4c29af", "on-primary-fixed": "#1e0060", "primary-fixed": "#e7deff",
        "on-surface-variant": "#484553", "surface-tint": "#6446c8", primary: "#5a3bbe",
        "surface-white": "#FFFFFF", surface: "#fdf8ff", "on-background": "#1c192c", "on-surface": "#1c192c",
        "inverse-on-surface": "#f4eeff", "inverse-surface": "#312e42", "tertiary-fixed-dim": "#f3bf4e",
        "on-secondary-fixed-variant": "#832521", "surface-container-highest": "#e5dffa",
        "surface-container-high": "#ebe5ff", "on-primary-container": "#f4edff", "on-tertiary-fixed": "#261900",
        "inverse-primary": "#ccbeff", "surface-container": "#f1ebff", "surface-bright": "#fdf8ff",
        tertiary: "#6e5000", "surface-container-low": "#f7f1ff", "on-tertiary-fixed-variant": "#5c4200",
        "surface-container-lowest": "#ffffff", "warm-cream": "#FFFCF6", "error-container": "#ffdad6"
      },
      fontFamily: {
        "label-sm": ["Vazirmatn", "sans-serif"], "label-lg": ["Vazirmatn", "sans-serif"],
        "body-lg": ["Vazirmatn", "sans-serif"], "headline-sm": ["Vazirmatn", "sans-serif"],
        "headline-md": ["Vazirmatn", "sans-serif"], "title-md": ["Vazirmatn", "sans-serif"],
        "body-md": ["Vazirmatn", "sans-serif"], "display-lg": ["Vazirmatn", "sans-serif"],
        "display-lg-mobile": ["Vazirmatn", "sans-serif"], "title-lg": ["Vazirmatn", "sans-serif"],
        "headline-lg": ["Vazirmatn", "sans-serif"], "headline-lg-mobile": ["Vazirmatn", "sans-serif"]
      },
      fontSize: {
        "label-sm": ["12px", { lineHeight: "18px", fontWeight: "500" }],
        "label-lg": ["14px", { lineHeight: "20px", fontWeight: "500" }],
        "body-lg": ["16px", { lineHeight: "28px", fontWeight: "400" }],
        "headline-sm": ["20px", { lineHeight: "28px", fontWeight: "700" }],
        "headline-md": ["24px", { lineHeight: "34px", fontWeight: "700" }],
        "title-md": ["16px", { lineHeight: "24px", fontWeight: "500" }],
        "body-md": ["14px", { lineHeight: "24px", fontWeight: "400" }],
        "display-lg": ["40px", { lineHeight: "56px", fontWeight: "700" }],
        "display-lg-mobile": ["28px", { lineHeight: "40px", fontWeight: "700" }],
        "title-lg": ["18px", { lineHeight: "26px", fontWeight: "600" }],
        "headline-lg": ["32px", { lineHeight: "44px", fontWeight: "700" }],
        "headline-lg-mobile": ["24px", { lineHeight: "34px", fontWeight: "700" }]
      },
      spacing: { "space-xl": "2rem", gutter: "1.5rem", margin: "1.5rem", "space-sm": "0.5rem", "space-xs": "0.25rem", "space-md": "1rem", "space-lg": "1.5rem" },
      borderRadius: { DEFAULT: "0.25rem", lg: "0.5rem", xl: "0.75rem" }
    }
  },
  plugins: [require("@tailwindcss/forms")]
};
export default config;
