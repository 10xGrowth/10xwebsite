'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Cookie, X } from 'lucide-react';

type Consent = { analytics: boolean };

function readConsent(): Consent | null {
  if (typeof document === 'undefined') return null;
  const m = document.cookie.match(/(?:^|; )sp_consent=([^;]*)/);
  if (!m) return null;
  try { return JSON.parse(decodeURIComponent(m[1])); }
  catch { return null; }
}

function writeConsent(c: Consent) {
  const exp = new Date(Date.now() + 365 * 864e5).toUTCString();
  document.cookie = `sp_consent=${encodeURIComponent(JSON.stringify(c))}; expires=${exp}; path=/; SameSite=Lax`;
  window.dispatchEvent(new Event('sp:consent-updated'));
}

export function CookieConsent() {
  const [visible,      setVisible]      = useState(false);
  const [managing,     setManaging]     = useState(false);
  const [analyticsOn,  setAnalyticsOn]  = useState(true);

  useEffect(() => {
    if (!readConsent()) {
      const t = setTimeout(() => setVisible(true), 1500);
      return () => clearTimeout(t);
    }
  }, []);

  function acceptAll() {
    writeConsent({ analytics: true });
    setVisible(false);
  }

  function rejectOptional() {
    writeConsent({ analytics: false });
    setVisible(false);
  }

  function saveManage() {
    writeConsent({ analytics: analyticsOn });
    setVisible(false);
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 120, opacity: 0 }}
          transition={{ type: 'spring', damping: 26, stiffness: 220 }}
          className="fixed bottom-4 left-4 right-4 z-[200] max-w-xl mx-auto"
          role="dialog"
          aria-label="Cookie consent"
        >
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 p-5">

            {!managing ? (
              /* ── Banner view ── */
              <>
                <div className="flex items-start gap-3 mb-4">
                  <Cookie size={18} className="text-[#FF9933] mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-seva-charcoal leading-relaxed">
                    We use essential cookies for discovery and authentication, and optional
                    analytics to improve SevaPremi.{' '}
                    <Link href="/cookie-policy" className="text-[#FF9933] hover:underline font-medium">
                      Cookie policy
                    </Link>
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={acceptAll}
                    className="flex-1 min-w-[110px] bg-[#FF9933] hover:bg-[#e8891e] text-white text-sm font-semibold px-4 py-2 rounded-xl transition-colors"
                  >
                    Accept all
                  </button>
                  <button
                    onClick={() => setManaging(true)}
                    className="flex-1 min-w-[110px] border border-slate-200 hover:bg-slate-50 text-seva-charcoal text-sm font-medium px-4 py-2 rounded-xl transition-colors"
                  >
                    Manage
                  </button>
                  <button
                    onClick={rejectOptional}
                    className="flex-1 min-w-[110px] text-slate-400 hover:text-seva-charcoal text-sm px-4 py-2 rounded-xl hover:bg-slate-50 transition-colors"
                  >
                    Reject optional
                  </button>
                </div>
              </>
            ) : (
              /* ── Manage view ── */
              <>
                <div className="flex items-center justify-between mb-4">
                  <p className="text-sm font-semibold text-seva-charcoal">Manage cookies</p>
                  <button
                    onClick={() => setManaging(false)}
                    className="text-slate-400 hover:text-seva-charcoal transition-colors"
                    aria-label="Back to banner"
                  >
                    <X size={16} />
                  </button>
                </div>

                {/* Essential row */}
                <div className="flex items-start justify-between py-3 border-b border-slate-50">
                  <div>
                    <p className="text-sm font-medium text-seva-charcoal">Essential</p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Auth sessions, discovery preferences (cause & location). Required.
                    </p>
                  </div>
                  <span className="flex-shrink-0 ml-4 mt-0.5 text-xs text-slate-400 bg-slate-100 px-2.5 py-1 rounded-lg font-medium">
                    Always on
                  </span>
                </div>

                {/* Analytics row */}
                <div className="flex items-start justify-between py-3">
                  <div>
                    <p className="text-sm font-medium text-seva-charcoal">Analytics</p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Google Analytics — helps us understand how SevaPremi is used.
                    </p>
                  </div>
                  <button
                    role="switch"
                    aria-checked={analyticsOn}
                    onClick={() => setAnalyticsOn(v => !v)}
                    className={`relative flex-shrink-0 ml-4 mt-0.5 w-10 h-5 rounded-full transition-colors ${
                      analyticsOn ? 'bg-[#138808]' : 'bg-slate-200'
                    }`}
                  >
                    <span
                      className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow-sm transition-transform ${
                        analyticsOn ? 'translate-x-5' : 'translate-x-0.5'
                      }`}
                    />
                  </button>
                </div>

                <button
                  onClick={saveManage}
                  className="w-full mt-2 bg-[#FF9933] hover:bg-[#e8891e] text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors"
                >
                  Save preferences
                </button>
              </>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
