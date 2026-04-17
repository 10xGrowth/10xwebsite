'use client';

import { useEffect, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@platform/ui/components/button';
import { useAuth } from '@platform/auth';
import { acceptInviteAction } from '../../actions/invite-actions';

interface AcceptInviteViewProps {
  token: string;
}

export function AcceptInviteView({ token }: AcceptInviteViewProps) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && !user) {
      router.replace(`/login?redirect=/invite/${token}`);
    }
  }, [user, loading, router, token]);

  if (loading || !user) {
    return <div className="text-center py-24 text-muted-foreground">Loading…</div>;
  }

  return (
    <div className="max-w-lg mx-auto py-24 text-center space-y-5">
      <h1 className="text-3xl font-bold text-foreground">You've been invited</h1>
      <p className="text-muted-foreground">
        Accept this invite to start your Changemaker interview. A draft will be created and you can fill it in from your dashboard.
      </p>
      <Button
        disabled={pending}
        onClick={() =>
          startTransition(async () => {
            const res = await acceptInviteAction(token, user.id);
            if (res.success) {
              router.push('/dashboard/my-interview');
            } else {
              setError(res.error ?? 'Could not accept invite');
            }
          })
        }
      >
        {pending ? 'Accepting…' : 'Accept invite'}
      </Button>
      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
}
