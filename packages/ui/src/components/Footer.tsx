'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { 
  Linkedin, 
  Twitter, 
  Instagram, 
  Mail, 
  Phone, 
  ExternalLink,
  Github,
  ChevronRight
} from 'lucide-react';
import { useAppConfig, PLATFORMS } from '@platform/config';
import type { NavLink, PlatformLink } from '@platform/config';
import { cn } from '../utils';

export function Footer() {
  const { name, logo, email, navLinks, domain, slug } = useAppConfig();
  const currentYear = new Date().getFullYear();

  const footerStyles: Record<string, { bg: string; orb1: string; orb2: string; border: string }> = {
    '10xgrowth': {
      bg: 'bg-gradient-to-b from-[#0A1628] to-[#050B14]',
      orb1: 'bg-blue-500/10',
      orb2: 'bg-green-500/5',
      border: 'border-blue-500/10'
    },
    'sasarjan': {
      bg: 'bg-gradient-to-b from-[#0F172A] to-[#080C14]',
      orb1: 'bg-purple-500/10',
      orb2: 'bg-blue-500/5',
      border: 'border-purple-500/10'
    },
    'sevapremi': {
      bg: 'bg-gradient-to-b from-[#0D2626] to-[#051111]',
      orb1: 'bg-teal-500/10',
      orb2: 'bg-orange-500/5',
      border: 'border-teal-500/10'
    }
  };

  const style = footerStyles[slug] || footerStyles['10xgrowth'];

  return (
    <footer className={cn("relative text-white pt-20 pb-10 overflow-hidden border-t", style.bg, style.border)}>
      {/* Background Orbs */}
      <div className={cn("absolute top-0 left-1/4 w-96 h-96 rounded-full blur-[100px] pointer-events-none", style.orb1)} />
      <div className={cn("absolute bottom-0 right-1/4 w-96 h-96 rounded-full blur-[100px] pointer-events-none", style.orb2)} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-6">
            <Link href="/" className="inline-block group">
              <div className="flex items-center gap-3">
                {logo ? (
                  <Image 
                    src={logo} 
                    alt={name} 
                    height={40} 
                    className="h-10 w-auto brightness-0 invert transition-transform group-hover:scale-105" 
                  />
                ) : (
                  <span className="text-2xl font-bold tracking-tight">{name}</span>
                )}
              </div>
            </Link>
            <p className="text-white/40 text-sm leading-relaxed max-w-sm">
              Building the future of collective prosperity through innovation, 
              community, and selfless service. Join our ecosystem of platforms.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors text-white/40 hover:text-white">
                <Twitter size={18} />
              </a>
              <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors text-white/40 hover:text-white">
                <Linkedin size={18} />
              </a>
              <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors text-white/40 hover:text-white">
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Links Columns */}
          <div className="md:col-span-8 grid grid-cols-2 md:grid-cols-3 gap-8">
            {/* Explore App */}
            <div className="space-y-6">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-white/20">Explore</h4>
              <ul className="space-y-3">
                {navLinks.filter(link => !link.children).slice(0, 5).map((link: NavLink) => (
                  <li key={link.href}>
                    <Link 
                      href={link.href}
                      className="text-white/50 hover:text-white transition-colors text-sm flex items-center gap-1 group"
                    >
                      <ChevronRight size={14} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Our Platforms (Cross-linking) */}
            <div className="space-y-6">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-white/20">Our Platforms</h4>
              <ul className="space-y-3">
                {PLATFORMS.map((platform: PlatformLink) => (
                  <li key={platform.slug}>
                    <a 
                      href={`https://${platform.domain}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        "text-sm flex items-center gap-2 transition-colors",
                        domain === platform.domain 
                          ? "text-white font-medium cursor-default" 
                          : "text-white/50 hover:text-white"
                      )}
                    >
                      {platform.name}
                      {domain !== platform.domain && <ExternalLink size={12} className="opacity-50" />}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact & Support */}
            <div className="space-y-6">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-white/20">Contact</h4>
              <ul className="space-y-4">
                <li>
                  <a href={`mailto:${email}`} className="text-white/50 hover:text-white transition-colors text-sm flex items-center gap-2">
                    <Mail size={16} className="text-white/20" />
                    {email}
                  </a>
                </li>
                <li>
                  <div className="text-white/50 text-sm flex items-center gap-2">
                    <Phone size={16} className="text-white/20" />
                    +91 982 002 0753
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className={cn("pt-10 border-t flex flex-col md:flex-row justify-between items-center gap-6", style.border)}>
          <p className="text-white/20 text-xs">
            &copy; {currentYear} {name}. Part of the global Prosperity Ecosystem.
          </p>
          <div className="flex items-center gap-8">
            <Link href="/privacy" className="text-white/20 hover:text-white transition-colors text-xs">Privacy Policy</Link>
            <Link href="/terms" className="text-white/20 hover:text-white transition-colors text-xs">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
