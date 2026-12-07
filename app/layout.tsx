import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500"], style: ["normal", "italic"], variable: "--font-serif", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

const description =
  "Vishal Fulsundar, Forward Deployed Engineer at Snowflake. Enterprise AI integration, LangGraph agents with human approval, FastAPI services and production ML.";

export const metadata: Metadata = {
  title: "Vishal Fulsundar | Forward Deployed Engineer",
  description,
  metadataBase: new URL("https://vishalgwu.github.io"),
  openGraph: { title: "Vishal Fulsundar | Forward Deployed Engineer", description, type: "website", url: "/vishal-portfolio/" },
};

export const viewport: Viewport = {
  themeColor: "#090a0c",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} ${mono.variable}`}>
      <body className="grain min-h-screen bg-bg font-sans text-ink antialiased">{children}</body>
    </html>
  );
}
