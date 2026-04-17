'use client';

import { useSearchParams } from 'next/navigation';
import { CreateCircle } from '@platform/circles';
import { CIRCLE_TEMPLATES } from '@/lib/templates';
import { Suspense } from 'react';

function CreateCircleForm() {
  const searchParams = useSearchParams();
  const templateId = searchParams.get('template');
  const template = CIRCLE_TEMPLATES.find(t => t.id === templateId);

  const initialData = template ? {
    title: template.title,
    description: template.description,
    category: template.category,
  } : undefined;

  return <CreateCircle initialData={initialData} />;
}

export function CreateCirclePage() {
  return (
    <Suspense fallback={<div className="h-96 w-full animate-pulse bg-slate-50 rounded-3xl" />}>
      <CreateCircleForm />
    </Suspense>
  );
}

