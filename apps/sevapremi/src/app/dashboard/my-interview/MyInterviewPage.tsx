'use client';

import Link from 'next/link';
import { Button } from '@platform/ui/components/button';
import { Mail } from 'lucide-react';
import { InterviewEditor } from '@platform/interviews';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';

export function MyInterviewPage() {
  return (
    <div className="p-6">
      <DashboardHeader
        title="My Interview"
        subtitle="Your Changemaker Story"
        description="Tell your story through Past, Present, and Future. Share what support you need — and what you can offer."
      >
        <Link href="/dashboard/my-interview/invites">
          <Button size="sm" variant="outline" className="gap-1.5">
            <Mail className="h-4 w-4" /> Invites
          </Button>
        </Link>
      </DashboardHeader>

      <InterviewEditor />
    </div>
  );
}
