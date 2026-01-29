import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { Toaster } from "@/components/ui/toaster";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AdLab - AI Ad Creative Generator",
  description:
    "Generate Facebook ad creatives with AI. Transform your brand and product into professional advertising assets in minutes.",
  keywords: ["AI", "ad creative", "Facebook ads", "marketing", "advertising", "generator"],
  authors: [{ name: "AdLab" }],
  creator: "AdLab",
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "AdLab",
    title: "AdLab - AI Ad Creative Generator",
    description:
      "Generate Facebook ad creatives with AI. Transform your brand and product into professional advertising assets in minutes.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "AdLab - AI Ad Creative Generator",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AdLab - AI Ad Creative Generator",
    description:
      "Generate Facebook ad creatives with AI. Transform your brand and product into professional advertising assets.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
        <Toaster />
        <Analytics />
      </body>
    </html>
  );
}
