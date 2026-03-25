'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        let start = 0;
        const duration = 1800;
        const step = (timestamp: number) => {
          if (!start) start = timestamp;
          const progress = Math.min((timestamp - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCount(Math.floor(eased * target));
          if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }
    });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#0A0A12]" />

      {/* Subtle radial glow behind the center */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(232,93,38,0.08) 0%, transparent 70%)' }} />
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(13,115,119,0.06) 0%, transparent 70%)' }} />

      {/* Concentric rings — visual metaphor for "Circle" */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-white/[0.04] rounded-full" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] border border-white/[0.03] rounded-full" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] border border-white/[0.02] rounded-full" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-32 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Brand name, split to show meaning */}
          <div className="mb-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-baseline gap-1 mb-3"
            >
              <span className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold font-display tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-seva-primary via-seva-accent to-seva-primary">
                Seva
              </span>
              <span className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold font-display tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-seva-secondary to-teal-400">
                Premi
              </span>
            </motion.div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="text-white/30 text-sm md:text-base tracking-[0.3em] uppercase font-medium"
            >
              Seva = Selfless Service &nbsp;&middot;&nbsp; Premi = One who loves
            </motion.p>
          </div>

          {/* Core message */}
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="text-xl sm:text-2xl md:text-3xl text-white/80 font-heading leading-relaxed mb-4 max-w-3xl mx-auto"
          >
            See the problem. Share the solution.
            <br />
            Form the Circle. Become the change.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.5 }}
            className="text-base md:text-lg text-white/35 max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            A platform connecting those who see problems, those who know solutions,
            and those willing to act — through Circles of collective action.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-20"
          >
            <Link
              href="/circles"
              className="inline-flex items-center justify-center gap-2 bg-seva-primary text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-seva-primary-hover transition-all shadow-2xl shadow-seva-primary/25 hover:shadow-seva-primary/40 hover:-translate-y-0.5"
            >
              Explore Circles
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/circles/create"
              className="inline-flex items-center justify-center gap-2 bg-white/[0.07] backdrop-blur border border-white/15 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/[0.12] transition-all"
            >
              Start a Circle
            </Link>
          </motion.div>

          {/* Four pillars — first glimpse */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl mx-auto"
          >
            {[
              { label: 'Problems', desc: 'Document', color: 'text-rose-400', dot: 'bg-rose-400' },
              { label: 'Solutions', desc: 'Share', color: 'text-emerald-400', dot: 'bg-emerald-400' },
              { label: 'Circles', desc: 'Act', color: 'text-seva-primary', dot: 'bg-seva-primary' },
              { label: 'Changemakers', desc: 'People', color: 'text-violet-400', dot: 'bg-violet-400' },
            ].map((p) => (
              <div key={p.label} className="bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-center">
                <div className="flex items-center justify-center gap-1.5 mb-1">
                  <div className={`w-1.5 h-1.5 rounded-full ${p.dot}`} />
                  <span className={`text-xs font-semibold uppercase tracking-wider ${p.color}`}>{p.desc}</span>
                </div>
                <span className="text-white/60 text-sm font-medium">{p.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center pt-1.5">
          <div className="w-1 h-2 rounded-full bg-white/40" />
        </div>
      </motion.div>
    </section>
  );
}
