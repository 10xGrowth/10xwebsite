'use client';

import { CircleDetail } from '@platform/circles';

export function CircleDetailPage({ idOrSlug }: { idOrSlug: string }) {
  return <CircleDetail idOrSlug={idOrSlug} />;
}
