import type { Metadata, Viewport } from "next";
import { chalk, mono, sans } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hriday Kadam · Entrepreneur, builder & operator",
  description:
    "Hriday Kadam is an entrepreneur, builder and operator. Ventures, products, growth, and experiments. The whole page is a blackboard you can draw on.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#151a17",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable} ${chalk.variable}`}>
      <body className="board-body antialiased">{children}</body>
    </html>
  );
}
