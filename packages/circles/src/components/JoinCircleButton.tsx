'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@platform/auth';
import { useQueryClient } from '@tanstack/react-query';
import { Button } from '@platform/ui/components/button';
import { joinCircleAction } from '../actions/membership-actions';
import { UserPlus, Check, Loader2 } from 'lucide-react';

interface JoinCircleButtonProps {
  circleId: string;
  isMember: boolean;
}

export function JoinCircleButton({ circleId, isMember }: JoinCircleButtonProps) {
  const { user } = useAuth();
  const router = useRouter();
  const queryClient = useQueryClient();
  const [isJoining, setIsJoining] = useState(false);

  const handleJoin = async () => {
    if (!user) {
      router.push('/login');
      return;
    }

    setIsJoining(true);
    try {
      const result = await joinCircleAction(circleId, user.id);
      if (result.success) {
        queryClient.invalidateQueries({ queryKey: ['circle', circleId] });
        queryClient.invalidateQueries({ queryKey: ['my-circles'] });
      }
    } finally {
      setIsJoining(false);
    }
  };

  if (isMember) {
    return (
      <Button variant="outline" disabled className="gap-2">
        <Check className="h-4 w-4" />
        Joined
      </Button>
    );
  }

  return (
    <Button onClick={handleJoin} disabled={isJoining} className="gap-2">
      {isJoining ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <UserPlus className="h-4 w-4" />
      )}
      Join Circle
    </Button>
  );
}
