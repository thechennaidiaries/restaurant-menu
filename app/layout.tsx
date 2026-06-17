import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "The Grand Bites — Restaurant Menu",
  description:
    "Discover the finest dining experience at The Grand Bites. Browse our curated Must Try selections and full menu, crafted for every palate.",
  keywords: ["restaurant", "menu", "food", "dining", "The Grand Bites"],
  authors: [{ name: "The Grand Bites" }],
  openGraph: {
    title: "The Grand Bites — Restaurant Menu",
    description: "Discover our curated menu — swipe through must-try dishes or explore the full menu.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
