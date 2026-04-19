import type { Metadata } from 'next';
import { LocalityPage } from '@/views/LocalityPage';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const name = slug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
  return {
    title: `${name} | Circles & Problems`,
    description: `Discover circles, problems, and changemakers in ${name}`,
  };
}

export default async function LocalityPageRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <LocalityPage slug={slug} />;
}
