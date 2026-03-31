'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useInView, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';
import { PlayCircle, ArrowRight, Users, Sparkles } from 'lucide-react';
import { playfair, inter } from '@/data/fonts';


// ─── Typing animation for subheadline ───────────────────────────────────────
const SUBHEADLINES = [
  'Build fast-growing ventures.',
  'Fund high-impact missions.',
  'Accelerate collective growth.',
  'Engineer global change.',
];

function TypingText() {
  const [lineIndex, setLineIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    const currentFull = SUBHEADLINES[lineIndex];

    if (!isDone) {
      if (displayed.length < currentFull.length) {
        timeout = setTimeout(() => {
          setDisplayed(currentFull.slice(0, displayed.length + 1));
        }, 60);
      } else {
        timeout = setTimeout(() => setIsDone(true), 2500);
      }
    } else {
      timeout = setTimeout(() => {
        setDisplayed('');
        setIsDone(false);
        setLineIndex((prev) => (prev + 1) % SUBHEADLINES.length);
      }, 500);
    }

    return () => clearTimeout(timeout);
  }, [displayed, isDone, lineIndex]);

  return (
    <span className="relative inline-flex items-center min-h-[2em]">
      <AnimatePresence mode="wait">
        <motion.span
          key={displayed}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="bg-clip-text text-transparent bg-gradient-to-r from-[#FF6B6B] to-[#FFB347] font-semibold tracking-wide"
        >
          {displayed}
        </motion.span>
      </AnimatePresence>
      <motion.span
        animate={{ opacity: [0, 1, 0] }}
        transition={{ repeat: Infinity, duration: 0.8 }}
        className="inline-block w-[2px] h-[1em] bg-[#FF6B6B] ml-1.5 align-middle shadow-[0_0_8px_#FF6B6B]"
      />
    </span>
  );
}

// ─── Animated count-up number ────────────────────────────────────────────────
function CountUp({ target, suffix = '' }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const motionVal = useMotionValue(0);
  const spring = useSpring(motionVal, { stiffness: 40, damping: 20 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (inView) motionVal.set(target);
  }, [inView, target, motionVal]);

  useEffect(() => {
    const unsub = spring.on('change', (v: number) => setDisplay(Math.round(v)));
    return unsub;
  }, [spring]);

  return (
    <span ref={ref} className="bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60">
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
    { value: 500, suffix: '+', label: 'Ecosystem Members', color: 'text-white' },
    { value: 12, suffix: '', label: 'Active Initiatives', color: 'text-[#FF6B6B]' },
    { value: 10, suffix: '', label: 'Countries Supported', color: 'text-[#00D4AA]' },
  ];

  return (
    <section className={`relative w-full min-h-screen overflow-hidden bg-[#0F0A2A] ${inter.className}`}>
      
      {/* ── Custom Ethereal Image Background ── */}
      <div className="absolute inset-0 z-[0] overflow-hidden bg-[#0F0A2A]">
        {/* Dynamic Image Layer */}
        <div 
          className="absolute inset-0 bg-[url('/images/sasarjan_hero_bg.png')] bg-cover bg-center bg-no-repeat opacity-70 mix-blend-screen scale-110 motion-safe:animate-[pulse_10s_ease-in-out_Infinity]" 
          style={{ filter: "brightness(1.5) contrast(1.1) saturate(1.3)" }} 
        />
        {/* Fade to mask the edges into the dark design system */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#0F0A2A_80%)] opacity-90" />
        <div className="absolute bottom-0 inset-x-0 h-64 bg-gradient-to-t from-[#0F0A2A] via-[#0F0A2A]/80 to-transparent z-[2]" />
      </div>

      {/* ── Main Content Centered Layout ── */}
      <div className="relative z-10 w-full min-h-screen flex flex-col items-center justify-center pt-32 pb-20">
        

        <div className="relative z-10 flex flex-col items-center text-center max-w-5xl mx-auto px-4 mt-16 md:mt-24">
           
          {/* Floating Intro Badge */}
          <motion.div
             initial={{ opacity: 0, y: -30 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
             className="mb-8 inline-flex items-center gap-3 px-6 py-2.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl overflow-hidden group hover:border-[#FF6B6B]/40 transition-colors cursor-default"
          >
             <div className="absolute inset-0 bg-gradient-to-r from-[#FF6B6B]/0 via-[#FF6B6B]/10 to-[#FF6B6B]/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
             <div className="relative flex items-center gap-2">
               <Sparkles className="w-4 h-4 text-[#FF6B6B]" />
               <span className="text-[#F5F0FF] text-xs font-semibold tracking-[0.2em] uppercase opacity-90">
                 Welcome to the Future
               </span>
             </div>
          </motion.div>

          {/* Headline */}
          <div className="relative mb-8 w-full px-4 md:px-12">
            <motion.h1
              className={`${playfair.className} relative text-4xl sm:text-5xl md:text-6xl lg:text-[4.5rem] font-bold leading-[1.1] tracking-tight text-[#F5F0FF] drop-shadow-2xl`}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              Where{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B6B] to-[#FF8E8E]">Entrepreneurs</span>,{' '}
              <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-br from-[#00D4AA] to-[#00A180]">Investors</span>
              {' '}&amp;{' '}
              <span className="relative inline-block mt-2">
                 <span className="relative z-10 italic font-normal text-white/95">Pioneers Build.</span>
                 <div className="absolute -bottom-2 left-0 right-0 h-4 bg-[#FF6B6B]/20 blur-md -z-10" />
              </span>
            </motion.h1>
          </div>

          {/* Subheadline — typing animation */}
          <motion.p
            className="text-lg md:text-2xl text-[#B8B0D8] font-medium mb-12 leading-relaxed min-h-[4rem] max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            <TypingText />
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-5 items-center justify-center z-20 w-full"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
          >
            <Link href="/signup" className="w-full sm:w-auto">
              <button className="w-full relative group px-10 py-4 md:py-5 rounded-full font-bold text-lg overflow-hidden shadow-[0_0_40px_rgba(255,107,107,0.3)] border border-[#FF6B6B]/20">
                 <div className="absolute inset-0 bg-gradient-to-r from-[#FF6B6B] to-[#E8507A] transition-transform duration-500 scale-105 group-hover:scale-100" />
                 <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-all duration-700 delay-100 ease-out" />
                 <div className="relative z-10 text-[#0F0A2A] flex items-center justify-center gap-3">
                   Join the Ecosystem
                   <span className="group-hover:translate-x-1.5 transition-transform duration-300">
                      <ArrowRight className="w-5 h-5" />
                   </span>
                 </div>
              </button>
            </Link>
            <Link href="/how-it-works" className="w-full sm:w-auto">
              <button className="w-full flex justify-center items-center gap-3 px-10 py-4 md:py-5 border border-white/10 text-[#F5F0FF] font-bold text-lg rounded-full bg-[#1A1040]/50 backdrop-blur-xl hover:bg-white/10 hover:border-white/20 hover:-translate-y-1 transition-all duration-300 shadow-xl">
                <PlayCircle className="w-6 h-6 text-[#00D4AA]" />
                Watch How
              </button>
            </Link>
          </motion.div>
        </div>

        {/* ── Asymmetric Staggered Trust Strip ── */}
        <div ref={trustRef} className="w-full max-w-[1400px] mx-auto px-4 lg:px-8 mt-32 relative z-20 pointer-events-none">
          <div className="flex flex-col md:flex-row gap-6 lg:gap-8 justify-center items-center">
            {trustItems.map((item, i) => (
              <motion.div
                key={item.label}
                className="w-full md:w-1/3 p-8 bg-gradient-to-b from-[#1A1040]/80 to-[#100A25]/90 backdrop-blur-3xl rounded-[2rem] border border-white/5 shadow-2xl relative overflow-hidden group pointer-events-auto"
                initial={{ opacity: 0, y: 50 }}
                animate={trustInView ? { opacity: 1, y: i % 2 === 0 ? 0 : -20 } : {}}
                transition={{ duration: 0.8, delay: 0.5 + i * 0.15 }}
                whileHover={{ y: (i % 2 === 0 ? 0 : -20) - 10, transition: { duration: 0.3 } }}
              >
                {/* Dynamic glass reflections */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                <div className="absolute top-0 right-0 p-4 opacity-5">
                   <Users className="w-24 h-24 text-white" />
                </div>
                
                <div className="flex flex-col relative z-10 items-center text-center">
                  <div className={`text-5xl md:text-6xl font-extrabold tracking-tighter drop-shadow-md mb-3 ${item.color}`}>
                    {trustInView && <CountUp target={item.value} suffix={item.suffix} />}
                  </div>
                  <div className="flex items-center gap-2">
                     <div className="w-8 h-[1px] bg-white/20" />
                     <span className="text-xs font-bold text-white/50 uppercase tracking-[0.2em]">
                       {item.label}
                     </span>
                     <div className="w-8 h-[1px] bg-white/20" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
