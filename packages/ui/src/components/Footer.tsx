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
  ExternalLink,
  ChevronRight,
} from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useAppConfig, PLATFORMS } from '@platform/config';
import type { NavLink, PlatformLink } from '@platform/config';
import { cn } from '../utils';

// ── WhatsApp SVG icon (official brand shape) ──────────────────────────────────
function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

// ── Per-app, per-page WhatsApp message ────────────────────────────────────────
function getWhatsAppMessage(slug: string, name: string, pathname: string): string {
  // Page-specific context snippets (checked in order — more specific first)
  const pageContexts: [string, string][] = [
    ['/circles/create',  "and I'm setting up a new Circle"],
    ['/circles/',        "and I'm looking at a specific Circle"],
    ['/circles',         "and I'm exploring Circles"],
    ['/community',       "and I'm on the community feed"],
    ['/dashboard',       "and I'm on the dashboard"],
    ['/login',           "and I'd like to sign in or sign up"],
    ['/signup',          "and I'm signing up"],
    ['/about',           "and I'd like to learn more about the platform"],
  ];

  const matched = pageContexts.find(([path]) => pathname.startsWith(path));
  const pageNote = matched ? ` ${matched[1]}` : '';

  const appIntros: Record<string, string> = {
    '10xgrowth': `Hi! I'm visiting 10xGrowth (10xgrowth.com)${pageNote} and would like to connect with the team.`,
    'sasarjan':  `Hi! I'm visiting SaSarjan (sasarjan.com)${pageNote} and would like to know more.`,
    'sevapremi': `Hi! I'm visiting SevaPremi — Community Circles for Change (sevapremi.com)${pageNote}. I'd love to learn more!`,
  };

  return appIntros[slug] ?? `Hi! I found ${name} online${pageNote} and would like to connect.`;
}

// ── Footer styles per app ─────────────────────────────────────────────────────
const footerStyles: Record<string, { bg: string; orb1: string; orb2: string; border: string }> = {
  '10xgrowth': {
    bg: 'bg-gradient-to-b from-[#0A1628] to-[#050B14]',
    orb1: 'bg-blue-500/10',
    orb2: 'bg-green-500/5',
    border: 'border-blue-500/10',
  },
  'sasarjan': {
    bg: 'bg-gradient-to-b from-[#0F172A] to-[#080C14]',
    orb1: 'bg-purple-500/10',
    orb2: 'bg-blue-500/5',
    border: 'border-purple-500/10',
  },
  'sevapremi': {
    bg: 'bg-gradient-to-b from-[#0D2626] to-[#051111]',
    orb1: 'bg-teal-500/10',
    orb2: 'bg-orange-500/5',
    border: 'border-teal-500/10',
  },
};

export function Footer() {
  const { name, logo, email, navLinks, domain, slug } = useAppConfig();
  const pathname = usePathname();
  const currentYear = new Date().getFullYear();

  const style = footerStyles[slug] ?? footerStyles['10xgrowth'];

  const waMessage = encodeURIComponent(getWhatsAppMessage(slug, name, pathname));
  const waHref = `https://wa.me/919820020753?text=${waMessage}`;

  // String-path logos (e.g. /sevapremi-logo.jpg) have their own background —
  // render them at natural size in a small rounded chip rather than inverting.
  const logoIsString = typeof logo === 'string';

  return (
    <footer className={cn('relative text-white pt-20 pb-10 overflow-hidden border-t', style.bg, style.border)}>
      {/* Background orbs */}
      <div className={cn('absolute top-0 left-1/4 w-96 h-96 rounded-full blur-[100px] pointer-events-none', style.orb1)} />
      <div className={cn('absolute bottom-0 right-1/4 w-96 h-96 rounded-full blur-[100px] pointer-events-none', style.orb2)} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">

          {/* ── Brand column ── */}
          <div className="md:col-span-4 space-y-6">
            <Link href="/" className="inline-block group">
              {slug === 'sevapremi' ? (
                /* Bilingual text logo — no image */
                <span className="flex items-baseline gap-1 group-hover:opacity-80 transition-opacity">
                  <span
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: '28px',
                      fontWeight: 700,
                      color: '#FF9933',
                      letterSpacing: '-0.01em',
                      lineHeight: 1,
                      WebkitFontSmoothing: 'antialiased',
                    }}
                  >
                    {name}
                  </span>
                  <span
                    style={{
                      fontFamily: "'Noto Sans Devanagari', sans-serif",
                      fontSize: '20px',
                      fontWeight: 600,
                      color: '#4ade80',
                      lineHeight: 1,
                      WebkitFontSmoothing: 'antialiased',
                    }}
                  >
                    सेवाप्रेमी
                  </span>
                </span>
              ) : logo ? (
                logoIsString ? (
                  /* Public-path logo (has its own bg) — show as a small chip */
                  <div className="inline-flex items-center gap-3 bg-white/6 border border-white/8 rounded-2xl px-3 py-2 group-hover:bg-white/10 transition-colors">
                    <Image
                      src={logo as string}
                      alt={name}
                      height={44}
                      width={44}
                      className="h-11 w-auto rounded-xl"
                    />
                    <span className="text-white font-bold font-serif text-lg tracking-tight">{name}</span>
                  </div>
                ) : (
                  /* StaticImageData logo — invert to white for dark bg */
                  <Image
                    src={logo}
                    alt={name}
                    height={40}
                    className="h-10 w-auto brightness-0 invert transition-transform group-hover:scale-105"
                  />
                )
              ) : (
                <span className="text-2xl font-bold tracking-tight">{name}</span>
              )}
            </Link>

            <p className="text-white/40 text-sm leading-relaxed max-w-sm">
              Building the future of collective prosperity through innovation,
              community, and selfless service. Join our ecosystem of platforms.
            </p>

            {/* Social + WhatsApp icons */}
            <div className="flex items-center gap-3 flex-wrap">
              <a href="#" aria-label="Twitter" className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors text-white/40 hover:text-white">
                <Twitter size={18} />
              </a>
              <a href="#" aria-label="LinkedIn" className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors text-white/40 hover:text-white">
                <Linkedin size={18} />
              </a>
              <a href="#" aria-label="Instagram" className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors text-white/40 hover:text-white">
                <Instagram size={18} />
              </a>
              {/* WhatsApp — highlighted green */}
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="p-2 rounded-full bg-[#25D366]/15 hover:bg-[#25D366]/25 transition-colors text-[#25D366] hover:text-[#2EE070]"
                title="Chat with us on WhatsApp"
              >
                <WhatsAppIcon size={18} />
              </a>
            </div>
          </div>

          {/* ── Links columns ── */}
          <div className="md:col-span-8 grid grid-cols-2 md:grid-cols-3 gap-8">
            {/* Explore */}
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

            {/* Our Platforms */}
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
                        'text-sm flex items-center gap-2 transition-colors',
                        domain === platform.domain
                          ? 'text-white font-medium cursor-default'
                          : 'text-white/50 hover:text-white',
                      )}
                    >
                      {platform.name}
                      {domain !== platform.domain && <ExternalLink size={12} className="opacity-50" />}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="space-y-6">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-white/20">Contact</h4>
              <ul className="space-y-4">
                <li>
                  <a href={`mailto:${email}`} className="text-white/50 hover:text-white transition-colors text-sm flex items-center gap-2">
                    <Mail size={16} className="text-white/20 shrink-0" />
                    {email}
                  </a>
                </li>
                <li>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/50 hover:text-[#25D366] transition-colors text-sm flex items-center gap-2 group"
                  >
                    <span className="text-white/20 group-hover:text-[#25D366] transition-colors shrink-0">
                      <WhatsAppIcon size={16} />
                    </span>
                    +91 98200 20753
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div className={cn('pt-10 border-t flex flex-col md:flex-row justify-between items-center gap-6', style.border)}>
          <p className="text-white/20 text-xs">
            &copy; {currentYear} {name}. Part of the global Prosperity Ecosystem.
          </p>
          <div className="flex items-center gap-8">
            <Link href="/privacy" className="text-white/20 hover:text-white transition-colors text-xs">Privacy Policy</Link>
            <Link href="/terms"   className="text-white/20 hover:text-white transition-colors text-xs">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
