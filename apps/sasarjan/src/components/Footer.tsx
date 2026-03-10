'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { playfair, inter } from '@/data/fonts';

const footerLinks = {
  main: [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/#what-is-sasarjan' },
    { name: 'Areas', href: '/#areas' },
    { name: 'How It Works', href: '/how-it-works' },
    { name: 'Contact', href: '/contact' },
  ],
  ecosystem: [
    { name: 'TalentExcel', href: '/initiatives/talent-excel' },
    { name: 'SevaPremi', href: '/initiatives/seva-premi' },
    { name: '10xGrowth', href: '/initiatives/10x-growth' },
    { name: 'NanhaSitara', href: '/initiatives/nanha-sitara' },
    { name: 'Happy247', href: '/initiatives/happy-247' },
  ],
  resources: [
    { name: 'The Collective Path of Humanity', href: '/initiatives/collective-path-of-humanity' },
    { name: 'Accident Free Auroville', href: '/initiatives/accident-free-auroville' },
  ],
};

const Footer = () => {
  return (
    <footer
      className={`relative bg-gradient-to-b from-[#FDFBF7] to-[#F1F5F9] pt-24 pb-12 border-t border-[#1A4D6F]/10 ${inter.className}`}
    >
      {/* Top gradient line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#1A4D6F]/20 to-transparent" />

      {/* Glow orbs */}
      <div className="absolute top-[10%] right-[15%] w-[30rem] h-[30rem] bg-purple-500/15 rounded-full blur-[100px] pointer-events-none animate-[slow-glow_18s_ease-in-out_infinite]" />
      <div className="absolute bottom-[20%] left-[10%] w-[25rem] h-[25rem] bg-pink-500/15 rounded-full blur-[90px] pointer-events-none animate-[slow-glow_22s_ease-in-out_infinite]" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-4 space-y-6">
            <Link
              href="/"
              className="inline-block relative w-48 h-14 opacity-90 hover:opacity-100 transition-opacity duration-300"
            >
              <Image
                src="/logo.png"
                alt="SaSarjan Logo"
                fill
                className="object-contain object-left"
              />
            </Link>
            <p
              className={`text-[#1A4D6F] font-semibold text-lg ${playfair.className}`}
            >
              Co-Creation for Collective Prosperity.
            </p>
            <p className="text-[#2D3748]/60 leading-relaxed max-w-sm text-sm">
              An ecosystem where entrepreneurs, institutions, and changemakers connect,
              contribute, and create shared value.
            </p>
          </div>

          {/* Links */}
          <div className="md:col-span-8 grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-4">
            {/* Explore */}
            <div className="space-y-4">
              <h4 className={`text-[#1A4D6F] font-semibold text-lg ${playfair.className}`}>
                Explore
              </h4>
              <ul className="space-y-3">
                {footerLinks.main.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-[#2D3748]/70 hover:text-[#1A4D6F] transition-colors duration-200 text-sm"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Ecosystem */}
            <div className="space-y-4">
              <h4 className={`text-[#1A4D6F] font-semibold text-lg ${playfair.className}`}>
                Ecosystem
              </h4>
              <ul className="space-y-3">
                {footerLinks.ecosystem.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-[#2D3748]/70 hover:text-[#1A4D6F] transition-colors duration-200 text-sm"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div className="space-y-4">
              <h4 className={`text-[#1A4D6F] font-semibold text-lg ${playfair.className}`}>
                Resources
              </h4>
              <ul className="space-y-3">
                {footerLinks.resources.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-[#2D3748]/70 hover:text-[#1A4D6F] transition-colors duration-200 text-sm"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#1A4D6F]/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[#2D3748]/50 text-xs">
            &copy; {new Date().getFullYear()} SaSarjan. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-[#2D3748]/50 hover:text-[#1A4D6F] text-xs transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="text-[#2D3748]/50 hover:text-[#1A4D6F] text-xs transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
