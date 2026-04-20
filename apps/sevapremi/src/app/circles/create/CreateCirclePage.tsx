'use client';

import { useSearchParams } from 'next/navigation';
import { CreateCircle } from '@platform/circles';
import { useCircleDetail } from '@platform/circles';
import { CIRCLE_TEMPLATES } from '@/lib/templates';
import { Suspense } from 'react';

function CreateCircleForm() {
  const searchParams = useSearchParams();
  const templateId = searchParams.get('template');
  const renewId = searchParams.get('renew');
  const causeSlug = searchParams.get('cause');

  const template = CIRCLE_TEMPLATES.find(t => t.id === templateId);

  // Fetch parent circle for renewal pre-population
  const { data: parentCircle } = useCircleDetail(renewId);

  if (renewId && !parentCircle) {
    // Still loading parent circle data
    return <div className="h-96 w-full animate-pulse bg-slate-50 rounded-3xl" />;
  }

  const initialData = parentCircle
    ? {
        title: parentCircle.title,
        description: parentCircle.description,
        category: parentCircle.category,
        imageUrl: parentCircle.imageUrl ?? undefined,
        parentCircleId: parentCircle.id,
        parentCircleTitle: parentCircle.title,
      }
    : template
      ? {
          title: template.title,
          description: template.description,
          category: causeSlug ?? template.category,
        }
      : causeSlug
        ? { category: causeSlug }
        : undefined;

  return <CreateCircle initialData={initialData} />;
}

export function CreateCirclePage() {
  return (
    <Suspense fallback={<div className="h-96 w-full animate-pulse bg-slate-50 rounded-3xl" />}>
      <CreateCircleForm />
    </Suspense>
  );
}
