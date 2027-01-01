import type { Metadata, Viewport } from "next";
import { display, hand } from "./fonts";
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
  themeColor: "#121212",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${hand.variable}`}>
      <body className="site-body antialiased">{children}</body>
    </html>
  );
}
