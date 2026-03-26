'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { inter } from '@/data/fonts';
import { X } from 'lucide-react';
import { UserMenu, useAuth } from '@platform/auth';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Community', href: '/community' },
  { name: 'About', href: '/#what-is-sasarjan' },
  { name: 'Areas', href: '/#areas' },
  { name: 'Ecosystem', href: '/#ecosystem' },
  { name: 'Connect', href: '/contact' },
  { name: 'Login', href: '/login' },
];

const Navbar = () => {
  const { user } = useAuth();
<<<<<<< Updated upstream
=======
  const pathname = usePathname();
  
  const navLinks = [
    ...getVisibleNavLinks(appConfig).map((link) => ({ name: link.label, href: link.href })),
    ...(!user ? [{ name: 'Login', href: '/login' }] : []),
  ];
  
>>>>>>> Stashed changes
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
          ${scrolled ? 'py-4 bg-[#0F172A]/70 backdrop-blur-lg shadow-lg' : 'py-6 bg-[#0F172A]/30 backdrop-blur-sm'}
          text-white ${inter.className}
        `}
      >
        {/* Background gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/15 via-transparent to-pink-500/15 pointer-events-none" />

        {/* Mouse glow */}
        <div
          className="absolute inset-0 pointer-events-none opacity-0 transition-opacity duration-300 hover:opacity-100"
          style={{
            background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(168, 85, 247, 0.15), rgba(236, 72, 153, 0.15), transparent 40%)`,
          }}
        />

        {/* Scroll border */}
        <div
          className={`absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#1A4D6F]/20 to-transparent transition-opacity duration-500 ${scrolled ? 'opacity-100' : 'opacity-0'}`}
        />

        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between relative z-10">
          {/* Logo */}
          <Link href="/" className="flex flex-col group cursor-pointer">
            <div className="relative w-52 h-16">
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
          <div className="hidden md:flex items-center gap-8 md:gap-12">
<<<<<<< Updated upstream
            {navLinks.filter(link => !user || link.name !== 'Join').map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="relative text-sm font-medium text-white/80 hover:text-white transition-colors duration-300 group py-2"
              >
                {link.name}
                <span className="absolute inset-0 blur-md bg-white/0 group-hover:bg-white/10 rounded-full transition-all duration-300 -z-10 scale-0 group-hover:scale-150" />
              </Link>
            ))}
=======
            {navLinks.filter(link => !user || link.name !== 'Join').map((link) => {
              const isActive = link.href === '/' 
                ? pathname === '/' 
                : pathname === link.href || pathname?.startsWith(link.href + '/');
              
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative text-sm font-medium transition-colors duration-300 group py-2 
                    ${isActive ? 'text-white' : 'text-white/80 hover:text-white'}`}
                >
                  {link.name}
                  <span className={`absolute inset-0 blur-md bg-white/10 rounded-full transition-all duration-300 -z-10 scale-150 ${isActive ? 'opacity-100' : 'opacity-0 scale-0 group-hover:scale-150 group-hover:opacity-100'}`} />
                  {isActive && (
                    <motion.div 
                      layoutId="activeNavSasarjan"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full shadow-[0_0_8px_rgba(168,85,247,0.5)]"
                    />
                  )}
                </Link>
              );
            })}
>>>>>>> Stashed changes
            {user && <UserMenu />}
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden text-white/90 p-2"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </button>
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
                {navLinks.filter(link => !user || link.name !== 'Join').map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="text-lg font-medium text-white/80 hover:text-white hover:bg-white/5 rounded-xl px-4 py-3 transition-all duration-200"
                  >
                    {link.name}
                  </Link>
                ))}
                {user && (
                  <div className="mt-4 flex pb-4">
                    <UserMenu />
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
