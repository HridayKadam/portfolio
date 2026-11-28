import { Caveat, Inter, JetBrains_Mono } from "next/font/google";

export const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
export const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });
export const chalk = Caveat({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-chalk", display: "swap" });
