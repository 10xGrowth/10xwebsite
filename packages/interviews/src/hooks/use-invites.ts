'use client';

import { useQuery } from '@tanstack/react-query';
import { supabase, useAuth } from '@platform/auth';

export interface MyInvite {
  id: string;
  inviteeEmail: string;
  inviteeName: string | null;
  status: string;
  createdAt: string;
  acceptedAt: string | null;
  expiresAt: string | null;
}

export function useMyInvites() {
  const { user } = useAuth();
  return useQuery({
    queryKey: ['my-invites', user?.id],
    enabled: !!user?.id,
    queryFn: async (): Promise<MyInvite[]> => {
      if (!user?.id) return [];
      const { data, error } = await supabase
        .from('interview_invites')
        .select('id, invitee_email, invitee_name, status, created_at, accepted_at, expires_at')
        .eq('inviter_id', user.id)
        .order('created_at', { ascending: false });
      if (error) {
        console.error('Error fetching invites:', error);
        return [];
      }
      return (data ?? []).map((row: any) => ({
        id: row.id,
        inviteeEmail: row.invitee_email,
        inviteeName: row.invitee_name,
        status: row.status,
        createdAt: row.created_at,
        acceptedAt: row.accepted_at,
        expiresAt: row.expires_at,
      }));
    },
  });
}
