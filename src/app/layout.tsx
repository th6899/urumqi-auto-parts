import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "乌鲁木齐汽配公司 | Urumqi Auto Parts - 重卡轻卡零部件出口",
  description: "中国重卡与轻卡零部件专业出口商，原厂件与售后件一站式供应，服务中亚五国及俄罗斯市场。",
  keywords: "卡车配件,重卡零部件,轻卡配件,中国汽配出口,乌鲁木齐汽配,OEM parts,truck parts export",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
