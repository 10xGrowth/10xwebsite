'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@platform/ui/components/carousel';
import type { CarouselApi } from '@platform/ui/components/carousel';
import { cn } from '@platform/ui';

interface DiscoveryCarouselProps<T> {
  title: string;
  items: T[];
  renderCard: (item: T) => React.ReactNode;
  itemBasis?: string;
  fallback?: string;
  viewAllHref?: string;
  viewAllLabel?: string;
}

export function DiscoveryCarousel<T,>({
  title,
  items,
  renderCard,
  itemBasis = 'sm:basis-1/2 lg:basis-1/3',
  fallback,
  viewAllHref,
  viewAllLabel = 'See all',
}: DiscoveryCarouselProps<T>) {
  const [api, setApi]         = useState<CarouselApi>();
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  useEffect(() => {
    if (!api) return;
    const update = () => {
      setCanPrev(api.canScrollPrev());
      setCanNext(api.canScrollNext());
    };
    update();
    api.on('select', update);
    api.on('reInit', update);
    return () => {
      api.off('select', update);
      api.off('reInit', update);
    };
  }, [api]);

  if (items.length === 0) return null;

  return (
    <div>
      {/* ── Header row ── */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <h2
            className="text-xl font-bold text-seva-charcoal leading-tight"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            {title}
          </h2>
          {fallback && (
            <p className="text-xs text-slate-400 mt-0.5">{fallback}</p>
          )}
        </div>

        <div className="flex items-center gap-2 flex-shrink-0 ml-4">
          {viewAllHref && (
            <Link
              href={viewAllHref}
              className="hidden sm:block text-sm text-[#FF9933] hover:underline font-medium mr-1"
            >
              {viewAllLabel} →
            </Link>
          )}
          <button
            onClick={() => api?.scrollPrev()}
            disabled={!canPrev}
            aria-label="Previous"
            className={cn(
              'w-8 h-8 rounded-full border flex items-center justify-center transition-colors',
              canPrev
                ? 'border-slate-200 bg-white hover:bg-orange-50 hover:border-orange-200 text-seva-charcoal'
                : 'border-slate-100 bg-slate-50 text-slate-300 cursor-not-allowed',
            )}
          >
            <ChevronLeft size={14} />
          </button>
          <button
            onClick={() => api?.scrollNext()}
            disabled={!canNext}
            aria-label="Next"
            className={cn(
              'w-8 h-8 rounded-full border flex items-center justify-center transition-colors',
              canNext
                ? 'border-slate-200 bg-white hover:bg-orange-50 hover:border-orange-200 text-seva-charcoal'
                : 'border-slate-100 bg-slate-50 text-slate-300 cursor-not-allowed',
            )}
          >
            <ChevronRight size={14} />
          </button>
        </div>
      </div>

      {/* ── Carousel ── */}
      <Carousel opts={{ align: 'start', dragFree: true }} setApi={setApi}>
        <CarouselContent>
          {items.map((item, i) => (
            <CarouselItem
              key={i}
              className={cn('basis-full', itemBasis, 'flex flex-col')}
            >
              {renderCard(item)}
            </CarouselItem>
          ))}

          {/* Signup CTA — always last slide */}
          <CarouselItem className={cn('basis-full', itemBasis, 'flex flex-col')}>
            <Link
              href="/signup"
              className="flex flex-col items-center justify-center flex-1 min-h-[140px] rounded-2xl border-2 border-dashed border-orange-200 bg-orange-50/40 hover:bg-orange-50 hover:border-orange-300 transition-all group p-5 text-center"
            >
              <p className="text-sm font-semibold text-[#FF9933] mb-1">Join SevaPremi</p>
              <p className="text-xs text-seva-charcoal-soft">
                Sign up free to take action
              </p>
              <ArrowRight
                size={16}
                className="mt-3 text-[#FF9933] group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </CarouselItem>
        </CarouselContent>
      </Carousel>

      {/* Mobile "see all" */}
      {viewAllHref && (
        <Link
          href={viewAllHref}
          className="mt-3 block text-sm text-[#FF9933] hover:underline font-medium sm:hidden"
        >
          {viewAllLabel} →
        </Link>
      )}
    </div>
  );
}
