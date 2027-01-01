import type { Metadata, Viewport } from "next";
import { display, sans } from "./fonts";
import { siteMeta } from "@/config/content";
import "./globals.css";

export const metadata: Metadata = {
  title: siteMeta.title,
  description: siteMeta.description,
  metadataBase: new URL("https://hridaykadam.vercel.app"),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#07080d",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body className="site-body antialiased">{children}</body>
    </html>
  );
}
