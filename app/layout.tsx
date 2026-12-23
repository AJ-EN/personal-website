import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Newsreader } from "next/font/google";
import "./globals.css";

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Ayush Jangid",
  description:
    "Self-taught AI systems developer in Jaipur. Building EvoSell Automation Services and applied field software.",
  keywords: [
    "Ayush Jangid",
    "EvoSell Automation Services",
    "AI systems",
    "field software",
    "Jaipur",
  ],
  authors: [{ name: "Ayush Jangid" }],
  openGraph: {
    title: "Ayush Jangid",
    description:
      "Self-taught AI systems developer in Jaipur. Building EvoSell Automation Services and applied field software.",
    url: "/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ayush Jangid",
    description:
      "Self-taught AI systems developer in Jaipur. Building EvoSell Automation Services and applied field software.",
    creator: "@jangidaayus",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${newsreader.variable} ${inter.variable} ${jetbrainsMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
