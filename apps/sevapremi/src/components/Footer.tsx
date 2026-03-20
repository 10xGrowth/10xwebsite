'use client';

import React from 'react';
import Link from 'next/link';
import { Heart } from 'lucide-react';
import { useAppConfig } from '@platform/config';

const footerLinks = {
  platform: [
    { name: 'Browse Circles', href: '/circles' },
    { name: 'Community', href: '/community' },
    { name: 'About', href: '/#about' },
  ],
  getInvolved: [
    { name: 'Start a Circle', href: '/circles/create' },
    { name: 'Join as Volunteer', href: '/signup' },
    { name: 'Donate', href: '/circles' },
  ],
};

const Footer = () => {
  const { name } = useAppConfig();

  return (
    <footer className="relative bg-seva-dark text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <Heart className="w-6 h-6 text-seva-primary" fill="currentColor" />
              <span className="text-xl font-bold font-heading">{name}</span>
            </Link>
            <p className="text-white/60 leading-relaxed max-w-sm text-sm">
              A collective action platform where communities form Circles around
              causes they care about — to organize, fund, and create lasting impact.
            </p>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 gap-8">
            <div className="space-y-4">
              <h4 className="font-semibold text-sm uppercase tracking-wider text-white/40">
                Platform
              </h4>
              <ul className="space-y-3">
                {footerLinks.platform.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-white/60 hover:text-seva-accent transition-colors text-sm"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-sm uppercase tracking-wider text-white/40">
                Get Involved
              </h4>
              <ul className="space-y-3">
                {footerLinks.getInvolved.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-white/60 hover:text-seva-accent transition-colors text-sm"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/30 text-xs">
            &copy; <span suppressHydrationWarning>{new Date().getFullYear()}</span> {name}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-white/30 hover:text-white/60 text-xs transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="text-white/30 hover:text-white/60 text-xs transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
