'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useCircles, CircleCard } from '@platform/circles';

export default function FeaturedCircles() {
  const { data: circles, isLoading } = useCircles({ limit: 4 });

  return (
    <section className="py-24 px-6 bg-gradient-to-b from-white to-seva-warm/30">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-seva-dark mb-3">
              Active Circles
            </h2>
            <p className="text-seva-dark/60">
              Join a Circle that resonates with you.
            </p>
          </div>
          <Link
            href="/circles"
            className="hidden md:flex items-center gap-1.5 text-seva-primary font-medium hover:gap-2.5 transition-all"
          >
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {isLoading && (
          <div className="flex justify-center py-16">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-seva-primary" />
          </div>
        )}

        {circles && circles.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {circles.map((circle) => (
              <CircleCard key={circle.id} circle={circle} />
            ))}
          </div>
        )}

        {!isLoading && (!circles || circles.length === 0) && (
          <div className="text-center py-16 bg-card rounded-2xl border border-border">
            <p className="text-muted-foreground mb-3">No active circles yet.</p>
            <Link
              href="/circles/create"
              className="text-seva-primary font-medium hover:underline"
            >
              Be the first to start one
            </Link>
          </div>
        )}

        <div className="mt-8 text-center md:hidden">
          <Link
            href="/circles"
            className="inline-flex items-center gap-1.5 text-seva-primary font-medium"
          >
            View all circles <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
