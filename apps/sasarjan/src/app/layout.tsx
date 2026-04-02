import React from "react";
import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import { AppProviders } from "@/components/AppProviders";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://sasarjan.com"),
  title: {
    default: "SaSarjan | Collective Prosperity Platform",
    template: "%s | SaSarjan",
  },
  description:
    "An ecosystem where entrepreneurs, institutions, and changemakers connect, contribute, and create shared value for collective prosperity.",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "SaSarjan | Collective Prosperity Platform",
    description:
      "An ecosystem where entrepreneurs, institutions, and changemakers connect, contribute, and create shared value for collective prosperity.",
    url: "https://sasarjan.com",
    siteName: "SaSarjan",
    images: [
      {
        url: "/og-placeholder.png",
        width: 1200,
        height: 630,
        alt: "SaSarjan - Collective Prosperity Platform",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SaSarjan | Collective Prosperity Platform",
    description:
      "An ecosystem where entrepreneurs, institutions, and changemakers connect, contribute, and create shared value for collective prosperity.",
    images: ["/og-placeholder.png"],
  },
  icons: {
    icon: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-WQR5FRZQ1E"
          strategy="afterInteractive"
        />
        <Script id="google-analytics-sasarjan" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-WQR5FRZQ1E');
          `}
        </Script>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@100..900&family=Merriweather:ital,opsz,wght@0,18..144,300..900;1,18..144,300..900&family=Playfair+Display:ital,wght@0,400..900;1,400..900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased overflow-x-hidden" suppressHydrationWarning>
        <AppProviders>
          <Navbar />
          {children}
          <Footer />
          <ChatWidget />
        </AppProviders>
      </body>
    </html>
  );
}
