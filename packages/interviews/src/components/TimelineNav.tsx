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
    for (const s of sections) {
      const el = document.getElementById(`section-${s.kind}`);
      if (!el) continue;
      const io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) setActive(s.kind);
          }
        },
        { rootMargin: '-40% 0px -55% 0px' },
      );
      io.observe(el);
      observers.push(io);
    }
    return () => observers.forEach((o) => o.disconnect());
  }, [sections]);

  return (
    <nav className="sticky top-24 hidden lg:block">
      <ul className="space-y-1 border-l border-border pl-4">
        {sections.map((s) => (
          <li key={s.id}>
            <a
              href={`#section-${s.kind}`}
              className={cn(
                'block text-sm py-1 -ml-5 pl-5 border-l-2 transition-colors',
                active === s.kind
                  ? 'border-primary text-primary font-medium'
                  : 'border-transparent text-muted-foreground hover:text-foreground',
              )}
            >
              {s.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
