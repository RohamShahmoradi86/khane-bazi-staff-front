import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "پنل پذیرش پلی‌سنتر",
    short_name: "پذیرش پلی‌سنتر",
    description: "پذیرش کودک، تایمر بازی و صندوق خانه‌بازی",
    start_url: "/",
    display: "standalone",
    background_color: "#f8f7fb",
    theme_color: "#7657d6",
    lang: "fa",
    dir: "rtl",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" }],
  };
}
