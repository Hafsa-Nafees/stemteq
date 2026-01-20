import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import WhatsAppFloat from "./components/WhatsAppFloat";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://stemteq.net";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title:
    "STEMTEQ | Professional & Affordable Web Design & Development Services for Businesses",
  description:
    "Modern, mobile-friendly websites for schools, institutes, shops & small businesses in Sri Lanka. Easy admin panel, fast delivery & support.",

  icons: {
    icon: "/favicon.ico",
  },

  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "STEMTEQ",
    title:
      "STEMTEQ | Professional & Affordable Web Design & Development Services for Businesses",
    description:
      "Modern, mobile-friendly websites for schools, institutes, shops & small businesses in Sri Lanka. Easy admin panel, fast delivery & support.",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "STEMTEQ Web Design and development",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "STEMTEQ | Professional & Affordable Web Design & Development Services for Businesses",
    description:
      "Modern, mobile-friendly websites for schools, institutes, shops & small businesses in Sri Lanka. Easy admin panel, fast delivery & support.",
    images: ["/og.jpg"],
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <WhatsAppFloat />
      </body>
    </html>
  );
}
