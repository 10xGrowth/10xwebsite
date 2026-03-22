'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';
import { PlayCircle } from 'lucide-react';
import { playfair, inter } from '@/data/fonts';

// ─── Typing animation for subheadline ───────────────────────────────────────
const SUBHEADLINES = [
  'Connect with purpose-driven people.',
  'Launch ideas that create real impact.',
  'Build ventures. Fund missions. Grow together.',
];

function TypingText() {
  const [lineIndex, setLineIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const full = SUBHEADLINES[lineIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && displayed.length < full.length) {
      timeout = setTimeout(() => setDisplayed(full.slice(0, displayed.length + 1)), 40);
    } else if (!deleting && displayed.length === full.length) {
      timeout = setTimeout(() => setDeleting(true), 2200);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 22);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setLineIndex((i) => (i + 1) % SUBHEADLINES.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, deleting, lineIndex]);

  return (
    <span>
      {displayed}
      <span className="inline-block w-[2px] h-[1.1em] bg-[#5FA3D0] ml-0.5 align-middle animate-pulse" />
    </span>
  );
}

// ─── Animated count-up number ────────────────────────────────────────────────
function CountUp({ target, suffix = '' }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const motionVal = useMotionValue(0);
  const spring = useSpring(motionVal, { stiffness: 60, damping: 20 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (inView) motionVal.set(target);
  }, [inView, target, motionVal]);

  useEffect(() => {
    const unsub = spring.on('change', (v) => setDisplay(Math.round(v)));
    return unsub;
  }, [spring]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

// ─── Hero ────────────────────────────────────────────────────────────────────
const Hero = () => {
  const trustRef = useRef<HTMLDivElement>(null);
  const trustInView = useInView(trustRef, { once: true, margin: '-80px' });

  const trustItems = [
    { value: 500, suffix: '+', label: 'Members' },
    { value: 12, suffix: '', label: 'Active Initiatives' },
    { value: 10, suffix: '', label: 'Countries' },
  ];

  return (
    <section className={`relative w-full min-h-screen overflow-hidden ${inter.className}`}>
      {/* ── Background video + fallback image ── */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        poster="/hero-bg.png"
        className="absolute inset-0 w-full h-full object-cover z-0"
        aria-hidden="true"
      >
        <source src="/hero-video.mp4" type="video/mp4" />
      </video>

      {/* ── Gradient overlay — dark bottom → transparent top ── */}
      <div className="absolute inset-0 z-[1] pointer-events-none bg-gradient-to-t from-[#0F172A] via-[#0F172A]/60 to-transparent" />

      {/* ── Animated glow orbs ── */}
      <div className="absolute top-[20%] right-[-5%] w-[30rem] h-[30rem] bg-pink-500/15 rounded-full blur-[120px] pointer-events-none animate-[slow-glow_18s_ease-in-out_infinite]" />
      <div className="absolute top-[-10%] left-[-5%] w-[40rem] h-[40rem] bg-[#5FA3D0]/10 rounded-full blur-[120px] pointer-events-none animate-[slow-glow_20s_ease-in-out_infinite]" />
      <div className="absolute bottom-[5%] right-[0%] w-[35rem] h-[35rem] bg-[#D4A373]/10 rounded-full blur-[100px] pointer-events-none animate-[slow-glow_15s_ease-in-out_infinite]" />
      <div className="absolute bottom-[-10%] left-[10%] w-[30rem] h-[30rem] bg-[#7AC19E]/10 rounded-full blur-[100px] pointer-events-none animate-[slow-glow_25s_ease-in-out_infinite]" />

      {/* ── Main content ── */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 pb-36 pt-24 text-center">
        {/* Headline */}
        <motion.h1
          className={`${playfair.className} text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight text-white drop-shadow-lg max-w-5xl mx-auto mb-6`}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          Where{' '}
          <span className="text-[#5FA3D0]">Entrepreneurs</span>,{' '}
          Professionals, Students,{' '}
          <span className="text-[#7AC19E]">Investors</span>, &amp;{' '}
          Changemakers{' '}
          <span className="italic text-white/90">Build Together</span>
        </motion.h1>

        {/* Subheadline — typing animation */}
        <motion.p
          className="max-w-xl text-lg md:text-xl text-white/80 font-normal mb-10 leading-relaxed drop-shadow-md min-h-[2.5rem]"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <TypingText />
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 items-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
        >
          <Link href="/signup">
            <button className="px-8 py-4 bg-[#1A4D6F] text-white rounded-full font-semibold text-base sm:text-lg shadow-lg shadow-[#1A4D6F]/40 hover:bg-[#153e5a] hover:shadow-[#1A4D6F]/60 hover:-translate-y-1 transition-all duration-300">
              Join the Ecosystem
            </button>
          </Link>
          <Link href="/how-it-works">
            <button className="flex items-center gap-2 px-8 py-4 border-2 border-white/40 text-white font-semibold text-base sm:text-lg rounded-full bg-white/5 backdrop-blur-sm hover:bg-white/15 transition-all duration-300 shadow-md hover:shadow-lg">
              <PlayCircle className="w-5 h-5 shrink-0" />
              Watch How It Works
            </button>
          </Link>
        </motion.div>
      </div>

      {/* ── Trust strip ── */}
      <motion.div
        ref={trustRef}
        className="absolute bottom-0 left-0 right-0 z-10 bg-[#0F172A]/80 backdrop-blur-md border-t border-white/10"
        initial={{ opacity: 0, y: 20 }}
        animate={trustInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.1 }}
      >
        <div className="max-w-4xl mx-auto px-4 py-5 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-0 divide-y sm:divide-y-0 sm:divide-x divide-white/15">
          {trustItems.map((item, i) => (
            <div
              key={item.label}
              className="flex flex-col items-center sm:px-10 py-1 sm:py-0 w-full sm:w-auto"
            >
              <span className="text-2xl md:text-3xl font-bold text-white tabular-nums">
                {trustInView ? (
                  <CountUp target={item.value} suffix={item.suffix} />
                ) : (
                  `0${item.suffix}`
                )}
              </span>
              <span className="text-sm text-white/60 mt-0.5 tracking-wide uppercase">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
