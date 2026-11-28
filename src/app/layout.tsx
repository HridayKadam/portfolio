import type { Metadata, Viewport } from "next";
import { mono, sans } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hriday Kadam · Entrepreneur, builder & operator",
  description:
    "Hriday Kadam is an entrepreneur, builder and operator. Ventures, products, growth, and experiments.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b0b0b",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body className="site-body antialiased">{children}</body>
    </html>
  );
}
