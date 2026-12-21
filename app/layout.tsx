import type { ReactNode } from "react";
import type { Metadata } from "next";
import PublicChrome from "@/components/PublicChrome";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "پلی‌سنتر | دنیای بازی، شادی و جشن تولد کودکان", template: "%s | پلی‌سنتر" },
  description: "فضایی برای بازی، سرگرمی و ساختن خاطره‌های شیرین خانوادگی.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="fa" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body>
        <PublicChrome>{children}</PublicChrome>
      </body>
    </html>
  );
}
