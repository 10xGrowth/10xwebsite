'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-28 px-6 bg-seva-cream">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0056D6] via-[#38768B] to-[#007D4F] p-12 md:p-16 text-center"
        >
          {/* Background textures */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/8 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/15 rounded-full translate-y-1/2 -translate-x-1/4 blur-3xl pointer-events-none" />
          {/* Mandala accent */}
          <div className="absolute top-1/2 right-8 -translate-y-1/2 w-48 h-48 opacity-10 pointer-events-none">
            <svg viewBox="-120 -120 240 240" xmlns="http://www.w3.org/2000/svg">
              {[0,60,120,180,240,300].map((r) => (
                <ellipse key={r} cx="0" cy="-55" rx="28" ry="52" fill="white" opacity="0.6"
                  transform={`rotate(${r})`} style={{ transformOrigin: '0 0' }} />
              ))}
              <circle cx="0" cy="0" r="20" fill="white" opacity="0.4" />
            </svg>
          </div>

          <div className="relative z-10">
            <div className="mb-6">
              <span className="text-5xl md:text-6xl font-bold font-serif text-white/90 tracking-tight">
                Become a
              </span>
              <br />
              <span className="text-5xl md:text-6xl font-bold font-serif tracking-tight text-white">
                SevaPremi
              </span>
            </div>

            <p className="text-white/80 text-lg mb-3 max-w-xl mx-auto leading-relaxed">
              See a problem? Document it. Know a solution? Share it.
              <br />
              Ready to act? Start a Circle.
            </p>
            <p className="text-white/50 text-sm mb-10 max-w-md mx-auto">
              Every movement in history started with one person who refused to wait.
              This is your platform. This is your moment.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/circles/create"
                className="inline-flex items-center justify-center gap-2 bg-white text-[#0056D6] px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/90 transition-all shadow-2xl hover:-translate-y-0.5"
              >
                Start a Circle — free
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/circles"
                className="inline-flex items-center justify-center gap-2 border-2 border-white/40 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white/10 transition-all"
              >
                Explore Circles
              </Link>
            </div>

            <p className="text-white/30 text-xs mt-8">
              Free forever. No gatekeeping. Open to all.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
