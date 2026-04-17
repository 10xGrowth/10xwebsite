'use client';

import { useEffect, useState } from 'react';
import { cn } from '@platform/ui';
import type { InterviewSectionRow } from '../hooks/use-interview';

interface TimelineNavProps {
  sections: InterviewSectionRow[];
}

export function TimelineNav({ sections }: TimelineNavProps) {
  const [active, setActive] = useState<string | null>(sections[0]?.kind ?? null);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    for (const section of sections) {
      const element = document.getElementById(`section-${section.kind}`);
      if (!element) continue;
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) setActive(section.kind);
          }
        },
        { rootMargin: '-40% 0px -55% 0px' },
      );
      observer.observe(element);
      observers.push(observer);
    }
    return () => observers.forEach((observer) => observer.disconnect());
  }, [sections]);

  if (sections.length === 0) return null;

  return (
    <nav className="sticky top-28 hidden self-start lg:block">
      <div className="rounded-[24px] border border-border/70 bg-card/80 p-5 shadow-sm backdrop-blur-sm">
        <p className="text-xs font-medium uppercase tracking-[0.24em] text-muted-foreground">
          On this page
        </p>

        <ul className="mt-4 space-y-2">
          {sections.map((section) => (
            <li key={section.id}>
              <a
                href={`#section-${section.kind}`}
                className={cn(
                  'group flex items-start gap-3 rounded-2xl px-3 py-2 text-sm transition-colors',
                  active === section.kind
                    ? 'bg-primary/10 text-primary'
                    : 'text-muted-foreground hover:bg-muted/70 hover:text-foreground',
                )}
              >
                <span
                  className={cn(
                    'mt-1 h-2.5 w-2.5 rounded-full transition-colors',
                    active === section.kind
                      ? 'bg-primary'
                      : 'bg-border group-hover:bg-primary/50',
                  )}
                />
                <span className="flex-1">{section.title}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
