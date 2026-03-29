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

// 6-leaf mandala SVG — each petal uses the brand leaf color at low opacity
function MandalaSVG() {
  const leaves = [
    { color: '#0056D6', rotation: 0 },     // leaf-blue — top
    { color: '#007D4F', rotation: 60 },    // leaf-green — top-right
    { color: '#D87E8C', rotation: 120 },   // leaf-crimson — mid-right
    { color: '#ECEC2B', rotation: 180 },   // leaf-yellow — bottom
    { color: '#B97E9C', rotation: 240 },   // leaf-purple — bottom-left
    { color: '#38768B', rotation: 300 },   // leaf-teal — mid-left
  ];

  return (
    <svg
      viewBox="-120 -120 240 240"
      className="w-full h-full"
      xmlns="http://www.w3.org/2000/svg"
    >
      {leaves.map(({ color, rotation }) => (
        <ellipse
          key={rotation}
          cx="0"
          cy="-55"
          rx="28"
          ry="52"
          fill={color}
          opacity="0.22"
          transform={`rotate(${rotation})`}
          style={{ transformOrigin: '0 0' }}
        />
      ))}
      {/* Central mandala circle */}
      <circle cx="0" cy="0" r="20" fill="#D87E8C" opacity="0.32" />
      <circle cx="0" cy="0" r="12" fill="#D87E8C" opacity="0.18" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-seva-cream">
      {/* Mandala watermark — centered, large, behind content */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[640px] h-[640px] pointer-events-none select-none">
        <MandalaSVG />
      </div>

      {/* Subtle radial bloom to soften edges */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 70% 60% at 50% 50%, transparent 40%, #FAFAF8 100%)' }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-32 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Brand name */}
          <div className="mb-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-3"
            >
              <h1 className="text-7xl sm:text-8xl md:text-9xl font-bold font-serif tracking-tight text-seva-charcoal leading-none">
                SevaPremi
              </h1>
            </motion.div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55, duration: 0.5 }}
              className="text-seva-charcoal-soft text-sm md:text-base tracking-[0.25em] uppercase font-medium"
            >
              Community Circles for Change
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.4 }}
              className="text-seva-charcoal/40 text-xs tracking-[0.2em] uppercase mt-1"
            >
              Seva = Selfless Service &nbsp;&middot;&nbsp; Premi = One who loves
            </motion.p>
          </div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.5 }}
            className="text-xl sm:text-2xl md:text-3xl text-seva-charcoal font-heading leading-relaxed mb-4 max-w-3xl mx-auto"
          >
            See the problem. Share the solution.
            <br />
            Form the Circle. Become the change.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.5 }}
            className="text-base md:text-lg text-seva-charcoal-soft max-w-2xl mx-auto mb-12 leading-relaxed"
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
              href="/circles/create"
              className="inline-flex items-center justify-center gap-2 bg-leaf-blue text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-[#0047B8] transition-all shadow-lg shadow-leaf-blue/20 hover:shadow-leaf-blue/30 hover:-translate-y-0.5"
            >
              Create a Circle
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/circles"
              className="inline-flex items-center justify-center gap-2 bg-[#D4A017] text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-[#B88A14] transition-all shadow-lg shadow-[#D4A017]/20 hover:-translate-y-0.5"
            >
              Support Leaders
            </Link>
          </motion.div>

          {/* Four pillars */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl mx-auto"
          >
            {[
              { label: 'Problems', desc: 'Document', color: 'text-[#A0404A]', dot: 'bg-[#D87E8C]' },
              { label: 'Solutions', desc: 'Share', color: 'text-[#007D4F]', dot: 'bg-[#007D4F]' },
              { label: 'Circles', desc: 'Act', color: 'text-[#0056D6]', dot: 'bg-[#0056D6]' },
              { label: 'Changemakers', desc: 'People', color: 'text-[#7A4E7A]', dot: 'bg-[#B97E9C]' },
            ].map((p) => (
              <div key={p.label} className="bg-white border border-slate-200 rounded-xl px-4 py-3 text-center shadow-sm">
                <div className="flex items-center justify-center gap-1.5 mb-1">
                  <div className={`w-1.5 h-1.5 rounded-full ${p.dot}`} />
                  <span className={`text-xs font-semibold uppercase tracking-wider ${p.color}`}>{p.desc}</span>
                </div>
                <span className="text-seva-charcoal-soft text-sm font-medium">{p.label}</span>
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
        <div className="w-5 h-8 rounded-full border border-seva-charcoal/20 flex items-start justify-center pt-1.5">
          <div className="w-1 h-2 rounded-full bg-seva-charcoal/30" />
        </div>
      </motion.div>
    </section>
  );
}
