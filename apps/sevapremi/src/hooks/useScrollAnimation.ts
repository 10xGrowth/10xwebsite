'use client';

import { useRef } from 'react';
import { useInView } from 'framer-motion';

export function useScrollAnimation(margin: `${number}px` = '-100px') {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin });
  return { ref, isInView };
}
