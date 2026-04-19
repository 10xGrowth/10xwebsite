'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { getVisibleNavLinks, useAppConfig } from '@platform/config';
import { UserMenu, useAuth } from '@platform/auth';

const Navbar = () => {
  const appConfig = useAppConfig();
  const { user } = useAuth();
  const { name } = appConfig;
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = pathname === '/';
  const shouldShowSolid = scrolled || !isHome;

  const navLinks = [
    ...getVisibleNavLinks(appConfig).map((link) => ({ name: link.label, href: link.href })),
    ...(!user ? [{ name: 'Join', href: '/login' }] : []),
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-out
          ${shouldShowSolid
            ? 'py-3 bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-sm'
            : 'py-5 bg-white/70 backdrop-blur-md'}
        `}
      >
        <div className="w-full px-4 sm:px-8 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-1 group">
            <span
              style={{ fontFamily: "'Playfair Display', serif", fontSize: '22px', fontWeight: 700, color: '#FF9933', letterSpacing: '-0.01em', lineHeight: 1 }}
              className="transition-opacity group-hover:opacity-80"
            >
              {name}
            </span>
            <span
              style={{ fontFamily: "'Noto Sans Devanagari', sans-serif", fontSize: '17px', fontWeight: 600, color: '#138808', lineHeight: 1 }}
              className="transition-opacity group-hover:opacity-80"
            >
              सेवाप्रेमी
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = link.href === "/"
                ? pathname === "/"
                : pathname === link.href || pathname?.startsWith(link.href + "/");

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-medium transition-colors duration-300 relative py-1
                    ${link.name === 'Join'
                      ? 'bg-leaf-blue text-white px-5 py-2 rounded-xl hover:bg-[#0047B8] shadow-lg shadow-leaf-blue/20'
                      : isActive
                        ? 'text-seva-charcoal'
                        : 'text-seva-charcoal-soft hover:text-seva-charcoal'}
                  `}
                >
                  {link.name}
                  {isActive && link.name !== 'Join' && (
                    <motion.div
                      layoutId="activeNavSeva"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-leaf-blue rounded-full"
                    />
                  )}
                </Link>
              );
            })}
            {user && <UserMenu />}
          </div>

          <div className="md:hidden flex items-center gap-2">
            {user && (
              <div className="relative z-[60]">
                <UserMenu />
              </div>
            )}
            <button
              className="text-seva-charcoal-soft p-2 relative z-[60]"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-[60] bg-seva-charcoal/20 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              className="fixed top-0 right-0 z-[70] h-full w-72 bg-white border-l border-slate-200 shadow-2xl"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 250 }}
            >
              <div className="flex items-center justify-end p-6">
                <button
                  onClick={() => setMobileOpen(false)}
                  className="text-seva-charcoal-soft hover:text-seva-charcoal transition-colors"
                  aria-label="Close menu"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="flex flex-col gap-2 px-6">
                {navLinks.map((link) => {
                  const isActive = link.href === "/"
                    ? pathname === "/"
                    : pathname === link.href || pathname?.startsWith(link.href + "/");
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`text-lg font-medium rounded-xl px-4 py-3 transition-all duration-200 ${
                        isActive
                          ? 'text-seva-charcoal bg-leaf-blue/8'
                          : 'text-seva-charcoal-soft hover:text-seva-charcoal hover:bg-slate-50'
                      }`}
                    >
                      {link.name}
                    </Link>
                  );
                })}

              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
