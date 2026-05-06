import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://example.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "大安區策展型空間｜靜心空間與高階場地租借",
  description:
    "位於台北大安區的策展型空間，適合身心靈活動、藝術工作坊與高階場地租借。立即加入 LINE 官方帳號完成預約。",
  keywords: [
    "台北策展型空間",
    "大安區靜心空間",
    "大安區高階場地租借",
    "身心靈活動場地",
    "藝術工作坊場地"
  ],
  openGraph: {
    title: "大安區策展型空間｜靜心空間與高階場地租借",
    description:
      "大安區高質感場域，支援講座、靜心與藝術活動。LINE 一鍵預約檔期。",
    url: siteUrl,
    siteName: "Daan Curated Space",
    locale: "zh_TW",
    type: "website"
  },
  robots: {
    index: true,
    follow: true
  },
  alternates: {
    canonical: siteUrl
  }
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-Hant">
      <body>{children}</body>
    </html>
  );
}
