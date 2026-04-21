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
  metadataBase: new URL("https://sevapremi.com"),
  title: {
    default: "SevaPremi | Collective Action Platform",
    template: "%s | SevaPremi",
  },
  description:
    "Form Circles around causes you care about. Organize volunteers, track milestones, raise funds, and create real impact in your community.",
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
    title: "SevaPremi | Collective Action Platform",
    description:
      "Form Circles around causes you care about. Organize volunteers, track milestones, raise funds, and create real impact in your community.",
    url: "https://sevapremi.com",
    siteName: "SevaPremi",
    images: [
      {
        url: "/og-placeholder.png",
        width: 1200,
        height: 630,
        alt: "SevaPremi - Collective Action Platform",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SevaPremi | Collective Action Platform",
    description:
      "Form Circles around causes you care about. Organize volunteers, track milestones, raise funds, and create real impact in your community.",
    images: ["/og-placeholder.png"],
  },
  icons: {
    icon: "/favicon.svg",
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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@100..900&family=Cormorant+Garamond:wght@600;700&family=Playfair+Display:wght@400;600;700&family=Poppins:wght@400;500;600;700;800&family=Outfit:wght@100..900&family=Noto+Sans+Devanagari:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased overflow-x-hidden" suppressHydrationWarning>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-YELYHH7M36"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-YELYHH7M36');
          `}
        </Script>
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
