'use client';

import { POST_TYPE_CONFIGS } from '../lib/post-types';
import type { PostType } from '@platform/db';

interface PostTypeFilterProps {
  selected: PostType | 'all';
  onChange: (type: PostType | 'all') => void;
  available?: PostType[];
}

export function PostTypeFilter({ selected, onChange, available }: PostTypeFilterProps) {
  const configs = available
    ? POST_TYPE_CONFIGS.filter((c) => available.includes(c.value))
    : POST_TYPE_CONFIGS;

  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onChange('all')}
        className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
          selected === 'all'
            ? 'bg-primary text-primary-foreground'
            : 'bg-muted text-muted-foreground hover:bg-muted/80'
        }`}
      >
        All
      </button>
      {configs.map((c) => (
        <button
          key={c.value}
          onClick={() => onChange(c.value)}
          className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
            selected === c.value
              ? `${c.bgColor} ${c.color} ring-1 ring-current`
              : 'bg-muted text-muted-foreground hover:bg-muted/80'
          }`}
        >
          {c.label}
        </button>
      ))}
    </div>
  );
}
