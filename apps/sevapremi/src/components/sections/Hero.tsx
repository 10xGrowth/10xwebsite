'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin, Globe2, Building2 } from 'lucide-react';

const SCOPE_ITEMS = [
  { icon: MapPin,    label: 'Local',    desc: 'Your street, your mohalla', color: '#007D4F', bg: 'rgba(0,125,79,0.08)' },
  { icon: Building2, label: 'National', desc: 'Movements across India',     color: '#0056D6', bg: 'rgba(0,86,214,0.08)' },
  { icon: Globe2,    label: 'Global',   desc: 'Worldwide causes',           color: '#7B4E8E', bg: 'rgba(123,78,142,0.08)' },
];

const STATS = [
  { value: '247',     label: 'Active Circles',   color: '#0056D6' },
  { value: '12,400+', label: 'Changemakers',     color: '#007D4F' },
  { value: '6',       label: 'Cause Categories', color: '#C8A020' },
];

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
});

// Decorative 8-leaf mandala — matches the logo's colour palette
function MandalaSVG() {
  const leaves = [
    { color: '#0056D6', rotation: 0 },
    { color: '#38768B', rotation: 45 },
    { color: '#007D4F', rotation: 90 },
    { color: '#C8A020', rotation: 135 },
    { color: '#D87E8C', rotation: 180 },
    { color: '#7B4E8E', rotation: 225 },
    { color: '#38768B', rotation: 270 },
    { color: '#0056D6', rotation: 315 },
  ];

  return (
    <svg viewBox="-130 -130 260 260" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
      {leaves.map(({ color, rotation }) => (
        <ellipse
          key={rotation}
          cx="0" cy="-60" rx="26" ry="54"
          fill={color}
          opacity="0.13"
          transform={`rotate(${rotation})`}
          style={{ transformOrigin: '0 0' }}
        />
      ))}
      {/* Lotus centre */}
      <circle cx="0" cy="0" r="22" fill="#D87E8C" opacity="0.18" />
      <circle cx="0" cy="0" r="13" fill="#D87E8C" opacity="0.12" />
      <circle cx="0" cy="0" r="6"  fill="#D87E8C" opacity="0.20" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-seva-cream">

      {/* Decorative mandala — centred watermark */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] pointer-events-none select-none"
        animate={{ rotate: 360 }}
        transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
      >
        <MandalaSVG />
      </motion.div>

      {/* Radial fade so edges blend into cream */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 75% 65% at 50% 50%, transparent 35%, #FAFAF8 100%)' }}
      />

      {/* Ambient leaf-colour blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-16   left-[6%]   w-96 h-96 rounded-full blur-[130px]" style={{ background: 'rgba(0,86,214,0.05)' }} />
        <div className="absolute top-[25%]  right-[4%]  w-80 h-80 rounded-full blur-[110px]" style={{ background: 'rgba(0,125,79,0.05)' }} />
        <div className="absolute bottom-[20%] left-[10%] w-72 h-72 rounded-full blur-[100px]" style={{ background: 'rgba(123,78,142,0.05)' }} />
        <div className="absolute bottom-12  right-[12%] w-80 h-80 rounded-full blur-[90px]"  style={{ background: 'rgba(216,126,140,0.05)' }} />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-32 pb-24">

        {/* Scope badges */}
        <motion.div {...fadeUp(0.05)} className="flex items-center justify-center gap-2 mb-12 flex-wrap">
          {SCOPE_ITEMS.map(({ icon: Icon, label, desc, color, bg }) => (
            <span
              key={label}
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border"
              style={{ backgroundColor: bg, color, borderColor: `${color}30` }}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              {label}
              <span className="font-normal opacity-70">· {desc}</span>
            </span>
          ))}
        </motion.div>

        {/* Headline */}
        <motion.h1
          {...fadeUp(0.2)}
          className="text-5xl sm:text-6xl md:text-7xl font-bold font-serif text-seva-charcoal leading-[1.08] mb-6"
        >
          Where Community Circles
          <br />
          <span
            style={{
              background: 'linear-gradient(135deg, #0056D6 0%, #007D4F 45%, #C8A020 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            change our locality and the world
          </span>
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          {...fadeUp(0.38)}
          className="text-lg sm:text-xl text-seva-charcoal-soft max-w-2xl mx-auto mb-11 leading-relaxed"
        >
          Join or create communities that collectively tackle the issues that matter —
          from your neighbourhood to national movements to global causes.
          No problem is too local. No cause too large.
        </motion.p>

        {/* CTAs */}
        <motion.div
          {...fadeUp(0.52)}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-20"
        >
          <Link
            href="/circles/create"
            className="inline-flex items-center justify-center gap-2 bg-leaf-blue text-white px-8 py-4 rounded-2xl font-semibold text-base hover:bg-[#0047B8] transition-all duration-200 shadow-lg shadow-leaf-blue/25 hover:shadow-leaf-blue/35 hover:-translate-y-0.5 active:translate-y-0"
          >
            Start a Circle
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/circles"
            className="inline-flex items-center justify-center gap-2 bg-white text-seva-charcoal border border-slate-200 px-8 py-4 rounded-2xl font-semibold text-base hover:border-leaf-blue/50 hover:text-leaf-blue transition-all duration-200 shadow-sm hover:-translate-y-0.5 active:translate-y-0"
          >
            Explore Circles
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div
          {...fadeUp(0.66)}
          className="flex flex-col sm:flex-row items-center justify-center gap-10 sm:gap-16"
        >
          {STATS.map(({ value, label, color }) => (
            <div key={label} className="flex flex-col items-center">
              {/* Vertical divider between items on sm+ */}
              <div className="text-3xl font-bold font-heading leading-none mb-1" style={{ color }}>{value}</div>
              <div className="text-xs uppercase tracking-[0.18em] text-seva-charcoal/40 font-medium">{label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="w-5 h-8 rounded-full border border-seva-charcoal/20 flex items-start justify-center pt-1.5">
          <div className="w-1 h-2 rounded-full bg-seva-charcoal/30" />
        </div>
      </motion.div>
    </section>
  );
}
