'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { inter } from '@/data/fonts';
import { X } from 'lucide-react';
import { UserMenu, useAuth } from '@platform/auth';
import { getVisibleNavLinks, useAppConfig } from '@platform/config';
import { useNotifications } from '@platform/community';

const Navbar = () => {
  const appConfig = useAppConfig();
  const { user } = useAuth();
  const pathname = usePathname();
  const { unreadCount } = useNotifications();
  
  const navLinks = [
    ...getVisibleNavLinks(appConfig).map((link) => ({ name: link.label, href: link.href })),
    ...(!user ? [{ name: 'Login', href: '/login' }] : []),
  ];

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (navRef.current) {
      const rect = navRef.current.getBoundingClientRect();
      setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    }
  };

  return (
    <>
      <nav
        ref={navRef}
        onMouseMove={handleMouseMove}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out
          ${scrolled 
            ? 'py-4 bg-[#0F0A2A]/40 backdrop-blur-[20px] shadow-2xl border-b border-white/5' 
            : 'py-6 bg-transparent'}
          text-white ${inter.className}
        `}
      >
        {/* Background gradient overlay - subtle energetic pulse */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#FF6B6B]/5 via-transparent to-[#00D4AA]/5 pointer-events-none" />

        {/* Mouse glow - using brand coral/teal */}
        <div
          className="absolute inset-0 pointer-events-none opacity-0 transition-opacity duration-500 hover:opacity-100"
          style={{
            background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255, 107, 107, 0.08), rgba(0, 212, 170, 0.08), transparent 40%)`,
          }}
        />

        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between relative z-10">
          {/* Logo */}
          <Link href="/" className="flex flex-col group cursor-pointer">
            <div className="relative w-52 h-16 transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/logo.png"
                alt="SaSarjan Logo"
                fill
                className="object-contain object-left"
                priority
              />
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-6 md:gap-10">
            {navLinks.filter(link => !user || link.name !== 'Join').map((link) => {
              const isActive = link.href === '/' 
                ? pathname === '/' 
                : pathname === link.href || pathname?.startsWith(link.href + '/');
              
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative text-sm font-semibold tracking-wide transition-colors duration-300 group py-2 
                    ${isActive ? 'text-[#FF6B6B]' : 'text-white/80 hover:text-white'}`}
                >
                  {link.name}
                  {/* Subtle background glow on hover */}
                  <span className={`absolute inset-0 blur-xl bg-[#FF6B6B]/10 rounded-full transition-all duration-500 -z-10 scale-150 ${isActive ? 'opacity-100' : 'opacity-0 scale-0 group-hover:scale-150 group-hover:opacity-100'}`} />
                  
                  {isActive && (
                    <motion.div 
                      layoutId="activeNavSasarjan"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#FF6B6B] rounded-full shadow-[0_0_12px_rgba(255,107,107,0.6)]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
            {user && (
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-[#FF6B6B] to-[#E8507A] rounded-full opacity-0 group-hover:opacity-50 blur transition duration-300"></div>
                <div className="relative border-2 border-[#FF6B6B]/30 rounded-full p-0.5 transition-all duration-300 group-hover:border-[#FF6B6B]">
                  <UserMenu 
                    unreadCount={unreadCount} 
                    showNotifications={true} 
                  />
                </div>
              </div>
            )}
          </div>

          {/* Mobile Controls */}
          <div className="md:hidden flex items-center gap-3">
            {user && (
              <div className="relative z-[60]">
                <UserMenu 
                  unreadCount={unreadCount} 
                  showNotifications={true} 
                />
              </div>
            )}
            <button
              className="text-white/90 p-2 relative z-[60]"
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

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Overlay */}
            <motion.div
              className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />

            {/* Drawer */}
            <motion.div
              className={`fixed top-0 right-0 z-[70] h-full w-72 bg-[#0F172A] shadow-2xl ${inter.className}`}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 250 }}
            >
              <div className="flex items-center justify-end p-6">
                <button
                  onClick={() => setMobileOpen(false)}
                  className="text-white/70 hover:text-white transition-colors"
                  aria-label="Close menu"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex flex-col gap-2 px-6">
                {navLinks.filter(link => !user || link.name !== 'Join').map((link) => {
                  const isActive = link.href === '/' 
                    ? pathname === '/' 
                    : pathname === link.href || pathname?.startsWith(link.href + '/');
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`text-lg font-medium rounded-xl px-4 py-3 transition-all duration-200 ${
                        isActive ? 'text-white bg-white/10' : 'text-white/80 hover:text-white hover:bg-white/5'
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
