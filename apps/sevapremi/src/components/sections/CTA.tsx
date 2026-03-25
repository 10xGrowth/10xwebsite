'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-28 px-6 bg-[#080810]">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-seva-primary via-seva-primary-hover to-[#8B2500] p-12 md:p-16 text-center"
        >
          {/* Background textures */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/20 rounded-full translate-y-1/2 -translate-x-1/4 blur-3xl pointer-events-none" />

          <div className="relative z-10">
            {/* Brand name as CTA */}
            <div className="mb-6">
              <span className="text-5xl md:text-6xl font-bold font-heading text-white/90 tracking-tight">
                Become a
              </span>
              <br />
              <span className="text-5xl md:text-6xl font-bold font-heading tracking-tight">
                <span className="text-white">Seva</span>
                <span className="text-seva-accent">Premi</span>
              </span>
            </div>

            <p className="text-white/70 text-lg mb-3 max-w-xl mx-auto leading-relaxed">
              See a problem? Document it. Know a solution? Share it.
              <br />
              Ready to act? Start a Circle.
            </p>
            <p className="text-white/40 text-sm mb-10 max-w-md mx-auto">
              Every movement in history started with one person who refused to wait.
              This is your platform. This is your moment.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/circles/create"
                className="inline-flex items-center justify-center gap-2 bg-white text-seva-primary px-8 py-4 rounded-full font-bold text-lg hover:bg-white/90 transition-all shadow-2xl hover:-translate-y-0.5"
              >
                Start a Circle — free
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/circles"
                className="inline-flex items-center justify-center gap-2 border-2 border-white/30 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/10 transition-all"
              >
                Explore Circles
              </Link>
            </div>

            <p className="text-white/25 text-xs mt-8">
              Free forever. No gatekeeping. Open to all.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
