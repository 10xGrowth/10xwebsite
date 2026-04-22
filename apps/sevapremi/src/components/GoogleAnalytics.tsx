'use client';

import { useState, useEffect } from 'react';
import Script from 'next/script';

const GA_ID = 'G-YELYHH7M36';

function hasAnalyticsConsent(): boolean {
  if (typeof document === 'undefined') return false;
  const m = document.cookie.match(/(?:^|; )sp_consent=([^;]*)/);
  if (!m) return false;
  try { return JSON.parse(decodeURIComponent(m[1]))?.analytics === true; }
  catch { return false; }
}

export function GoogleAnalytics() {
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    setAllowed(hasAnalyticsConsent());
    const handler = () => setAllowed(hasAnalyticsConsent());
    window.addEventListener('sp:consent-updated', handler);
    return () => window.removeEventListener('sp:consent-updated', handler);
  }, []);

  if (!allowed) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
      </Script>
    </>
  );
}
