import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

/**
 * Inter - Primary sans-serif font for body text
 * Clean, geometric, highly readable at all sizes
 */
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

/**
 * JetBrains Mono - Monospace font for code-like text
 * Technical feel, clean ligatures
 */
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
  title: "Ayush Jangid | Independent Systems Builder",
  description:
    "I build and stress-test AI systems under real-world constraints. Focused on systems, reasoning, and coordination.",
  keywords: [
    "AI systems",
    "systems engineering",
    "machine learning",
    "reasoning systems",
    "Ayush Jangid",
  ],
  authors: [{ name: "Ayush Jangid" }],
  openGraph: {
    title: "Ayush Jangid | Independent Systems Builder",
    description: "I build and stress-test AI systems under real-world constraints.",
    url: "/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ayush Jangid | Independent Systems Builder",
    description: "I build and stress-test AI systems under real-world constraints.",
    creator: "@jangidaayus",
  },
};

const themeInitScript = `try{if(localStorage.getItem("theme")==="light"){document.documentElement.dataset.theme="light"}}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
