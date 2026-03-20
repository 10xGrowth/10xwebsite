'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Heart, ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-seva-warm via-white to-orange-50">
      {/* Background decoration */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-seva-primary/5 rounded-full blur-[100px]" />
      <div className="absolute bottom-20 left-10 w-64 h-64 bg-seva-secondary/5 rounded-full blur-[100px]" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 bg-seva-primary/10 text-seva-primary text-sm font-medium px-4 py-2 rounded-full mb-8">
            <Heart className="h-4 w-4" fill="currentColor" />
            Collective Action Platform
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-heading text-seva-dark leading-tight mb-6">
            Action Begins
            <br />
            in a <span className="text-seva-primary">Circle</span>
          </h1>

          <p className="text-lg md:text-xl text-seva-dark/60 max-w-2xl mx-auto mb-10 leading-relaxed">
            Form Circles around causes you care about. Organize volunteers,
            track milestones, raise funds, and create lasting impact in your community.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/circles"
              className="inline-flex items-center justify-center gap-2 bg-seva-primary text-white px-8 py-4 rounded-full font-medium text-lg hover:bg-seva-primary-hover transition-colors shadow-lg shadow-seva-primary/20"
            >
              Browse Circles
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/circles/create"
              className="inline-flex items-center justify-center gap-2 border-2 border-seva-secondary text-seva-secondary px-8 py-4 rounded-full font-medium text-lg hover:bg-seva-secondary hover:text-white transition-colors"
            >
              Start a Circle
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
