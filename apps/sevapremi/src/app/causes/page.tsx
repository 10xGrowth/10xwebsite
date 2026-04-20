import type { Metadata } from 'next';
import { CausesPageRoot } from '@platform/circles';

export const metadata: Metadata = {
  title: 'Browse Causes',
  description: 'Find a cause you care about. Join an existing circle or start your own.',
};

export default function CausesPage() {
  return <CausesPageRoot />;
}
