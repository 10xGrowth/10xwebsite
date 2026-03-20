'use client';

import Link from 'next/link';
import { Heart, ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-24 px-6 bg-gradient-to-br from-seva-primary to-seva-primary-hover text-white">
      <div className="max-w-3xl mx-auto text-center">
        <Heart className="h-10 w-10 mx-auto mb-6 text-white/80" fill="currentColor" />
        <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
          Ready to Make a Difference?
        </h2>
        <p className="text-white/70 text-lg mb-10 max-w-xl mx-auto">
          Whether you want to volunteer, organize, or donate — there is a Circle waiting for you.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/circles"
            className="inline-flex items-center justify-center gap-2 bg-white text-seva-primary px-8 py-4 rounded-full font-medium text-lg hover:bg-white/90 transition-colors"
          >
            Browse Circles
            <ArrowRight className="h-5 w-5" />
          </Link>
          <Link
            href="/signup"
            className="inline-flex items-center justify-center gap-2 border-2 border-white/30 text-white px-8 py-4 rounded-full font-medium text-lg hover:bg-white/10 transition-colors"
          >
            Create Account
          </Link>
        </div>
      </div>
    </section>
  );
}
