'use client';

import React from 'react';
import Link from 'next/link';
import { Heart } from 'lucide-react';
import { useAppConfig } from '@platform/config';

const footerLinks = {
  ecosystem: [
    { name: 'Problems', href: '/community?type=problem' },
    { name: 'Solutions', href: '/community?type=solution' },
    { name: 'Circles', href: '/circles' },
    { name: 'Community', href: '/community' },
  ],
  getInvolved: [
    { name: 'Start a Circle', href: '/circles/create' },
    { name: 'Join as Volunteer', href: '/signup' },
    { name: 'Browse Changemakers', href: '/community' },
    { name: 'About SevaPremi', href: '/#about' },
  ],
};

const Footer = () => {
  const { name } = useAppConfig();

  return (
    <footer className="relative bg-[#060608] text-white pt-16 pb-8 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="flex items-center gap-2 group">
              <Heart className="w-6 h-6 text-seva-primary group-hover:scale-110 transition-transform" fill="currentColor" />
              <span className="text-xl font-bold font-heading">{name}</span>
            </Link>
            <p className="text-white/30 leading-relaxed max-w-sm text-sm">
              See problems. Share solutions. Form Circles. Become the change.
              A collective action platform connecting people who care with
              the structure to act.
            </p>
            <p className="text-white/15 text-xs italic">
              Seva = Selfless Service &middot; Premi = One who loves
            </p>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 gap-8">
            <div className="space-y-4">
              <h4 className="font-semibold text-sm uppercase tracking-wider text-white/25">
                Ecosystem
              </h4>
              <ul className="space-y-3">
                {footerLinks.ecosystem.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-white/40 hover:text-seva-accent transition-colors text-sm"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-sm uppercase tracking-wider text-white/25">
                Get Involved
              </h4>
              <ul className="space-y-3">
                {footerLinks.getInvolved.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-white/40 hover:text-seva-accent transition-colors text-sm"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/[0.06] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/20 text-xs">
            &copy; <span suppressHydrationWarning>{new Date().getFullYear()}</span> {name}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-white/20 hover:text-white/40 text-xs transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="text-white/20 hover:text-white/40 text-xs transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
