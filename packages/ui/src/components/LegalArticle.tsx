'use client';

import React from 'react';
import Link from 'next/link';
import { useAppConfig } from '@platform/config';
import { cn } from '../utils';

const accentBySlug: Record<string, { heroFrom: string; heroTo: string; chip: string; link: string }> = {
  '10xgrowth': {
    heroFrom: 'from-[#0A1628]',
    heroTo: 'to-[#0F2540]',
    chip: 'bg-blue-500/10 text-blue-300 border-blue-400/20',
    link: 'text-blue-600 hover:text-blue-700',
  },
  'sasarjan': {
    heroFrom: 'from-[#0F172A]',
    heroTo: 'to-[#1E1B3A]',
    chip: 'bg-purple-500/10 text-purple-300 border-purple-400/20',
    link: 'text-purple-600 hover:text-purple-700',
  },
  'sevapremi': {
    heroFrom: 'from-[#0D2626]',
    heroTo: 'to-[#113C3C]',
    chip: 'bg-teal-500/10 text-teal-300 border-teal-400/20',
    link: 'text-teal-700 hover:text-teal-800',
  },
};

export interface LegalArticleProps {
  title: string;
  subtitle?: string;
  updatedDate: string;
  children: React.ReactNode;
}

export function LegalArticle({ title, subtitle, updatedDate, children }: LegalArticleProps) {
  const { slug, name, email } = useAppConfig();
  const accent = accentBySlug[slug] ?? accentBySlug['10xgrowth'];

  return (
    <>
      <section className={cn('relative pt-32 pb-16 px-6 bg-gradient-to-b', accent.heroFrom, accent.heroTo)}>
        <div className="max-w-4xl mx-auto">
          <span className={cn('inline-block text-xs font-semibold tracking-[0.18em] uppercase px-3 py-1 rounded-full border', accent.chip)}>
            Legal · {name}
          </span>
          <h1 className="mt-6 text-4xl md:text-5xl font-bold tracking-tight text-white">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-4 text-lg text-white/70 leading-relaxed max-w-2xl">
              {subtitle}
            </p>
          )}
          <p className="mt-6 text-sm text-white/50">
            Last updated: <span className="text-white/80">{updatedDate}</span>
          </p>
        </div>
      </section>

      <article className="px-6 py-16 bg-white">
        <div
          className={cn(
            'prose prose-slate max-w-3xl mx-auto',
            'prose-headings:font-semibold prose-headings:tracking-tight',
            'prose-h2:mt-12 prose-h2:text-2xl md:prose-h2:text-3xl',
            'prose-h3:mt-8 prose-h3:text-xl',
            'prose-p:leading-relaxed prose-li:leading-relaxed',
            'prose-a:font-medium prose-a:no-underline hover:prose-a:underline',
            accent.link,
          )}
        >
          {children}

          <hr className="my-12" />
          <h2>Contact</h2>
          <p>
            For questions about this document, email{' '}
            <a href={`mailto:${email}`}>{email}</a>.
          </p>
          <p className="text-sm text-slate-500">
            See also:{' '}
            <Link href="/privacy">Privacy Policy</Link>
            {' · '}
            <Link href="/terms">Terms of Service</Link>
          </p>
        </div>
      </article>
    </>
  );
}
