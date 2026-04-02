import React from "react";
import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import { AppProviders } from "@/components/AppProviders";
import ChatWidget from "@/components/ChatWidget";
import davidImage from "@/assets/david.jpeg";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://10xgrowth.com"),
  title: {
    default: "10xGrowth | Business Growth Acceleration, Consulting & Execution Services",
    template: "%s | 10xGrowth",
  },
  description:
    "10xGrowth accelerates business growth through strategy consulting, innovation frameworks, and hands-on execution. 50+ domain experts, 200+ clients served across industries.",
  keywords: [
    "business growth consulting",
    "growth acceleration",
    "business strategy",
    "innovation consulting",
    "execution services",
    "digital transformation",
    "performance marketing",
    "business operating system",
  ],
  authors: [{ name: "10xGrowth" }],
  creator: "10xGrowth",
  openGraph: {
    siteName: "10xGrowth",
    type: "website",
    locale: "en_US",
    url: "https://10xgrowth.com",
    title: "10xGrowth | Business Growth Acceleration, Consulting & Execution Services",
    description:
      "Accelerate your business growth with strategy, innovation, and execution. 50+ domain experts, 200+ clients served.",
    images: [
      {
        url: davidImage.src,
        width: davidImage.width,
        height: davidImage.height,
        alt: "Prof. David Wittenberg at 10xGrowth",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "10xGrowth | Business Growth Acceleration, Consulting & Execution Services",
    description:
      "Accelerate your business growth with strategy, innovation, and execution. 50+ domain experts, 200+ clients served.",
    images: [davidImage.src],
  },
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
  icons: {
    icon: "/favicon.png",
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
          src="https://www.googletagmanager.com/gtag/js?id=G-LLPPZYY1SV"
          strategy="afterInteractive"
        />
        <Script id="google-analytics-10xgrowth" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-LLPPZYY1SV');
          `}
        </Script>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Architects+Daughter&family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=Fira+Code:wght@300..700&family=Geist+Mono:wght@100..900&family=Geist:wght@100..900&family=IBM+Plex+Mono:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;1,100;1,200;1,300;1,400;1,500;1,600;1,700&family=IBM+Plex+Sans:ital,wght@0,100..700;1,100..700&family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=JetBrains+Mono:ital,wght@0,100..800;1,100..800&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Lora:ital,wght@0,400..700;1,400..700&family=Merriweather:ital,opsz,wght@0,18..144,300..900;1,18..144,300..900&family=Montserrat:ital,wght@0,100..900;1,100..900&family=Open+Sans:ital,wght@0,300..800;1,300..800&family=Outfit:wght@100..900&family=Oxanium:wght@200..800&family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Plus+Jakarta+Sans:ital,wght@0,200..800;1,200..800&family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&family=Roboto+Mono:ital,wght@0,100..700;1,100..700&family=Roboto:ital,wght@0,100..900;1,100..900&family=Source+Code+Pro:ital,wght@0,200..900;1,200..900&family=Source+Serif+4:ital,opsz,wght@0,8..60,200..900;1,8..60,200..900&family=Space+Grotesk:wght@300..700&family=Space+Mono:ital,wght@0,400;0,700;1,400;1,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="overflow-x-hidden" suppressHydrationWarning>
        <AppProviders>
          {children}
          <ChatWidget />
        </AppProviders>
      </body>
    </html>
  );
}

