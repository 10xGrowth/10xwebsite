import type { Metadata } from 'next';
import { CauseDetailRoot } from '@platform/circles';

export const metadata: Metadata = {
  title: 'Cause Details',
};

export default async function CauseDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <CauseDetailRoot slug={slug} />;
}
