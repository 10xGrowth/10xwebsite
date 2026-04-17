'use client';

import { useEffect } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase, useAuth } from '@platform/auth';

export interface AmaQuestion {
  id: string;
  interviewId: string;
  askerId: string;
  askerName: string | null;
  askerAvatar: string | null;
  question: string;
  status: string;
  upvoteCount: number;
  hasUpvoted: boolean;
  createdAt: string;
  answer: {
    id: string;
    body: string | null;
    kind: string;
    mediaUrl: string | null;
    createdAt: string;
  } | null;
}

export function useAmaQuestions(interviewId: string | undefined) {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ['ama-questions', interviewId, user?.id],
    enabled: !!interviewId,
    queryFn: async (): Promise<AmaQuestion[]> => {
      if (!interviewId) return [];
      const { data, error } = await supabase
        .from('interview_ama_questions')
        .select(
          `
          id, interview_id, asker_id, question, status, upvote_count, created_at,
          asker:global_profiles!asker_id (full_name, avatar_url),
          answer:interview_ama_answers (id, body, kind, media_url, created_at),
          upvotes:interview_ama_upvotes (user_id)
        `,
        )
        .eq('interview_id', interviewId)
        .neq('status', 'hidden')
        .order('upvote_count', { ascending: false })
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching AMA questions:', error);
        return [];
      }

      return (data ?? []).map((row: any) => ({
        id: row.id,
        interviewId: row.interview_id,
        askerId: row.asker_id,
        askerName: row.asker?.full_name ?? null,
        askerAvatar: row.asker?.avatar_url ?? null,
        question: row.question,
        status: row.status,
        upvoteCount: row.upvote_count,
        hasUpvoted: user?.id
          ? (row.upvotes ?? []).some((u: any) => u.user_id === user.id)
          : false,
        createdAt: row.created_at,
        answer: row.answer?.[0]
          ? {
              id: row.answer[0].id,
              body: row.answer[0].body,
              kind: row.answer[0].kind,
              mediaUrl: row.answer[0].media_url,
              createdAt: row.answer[0].created_at,
            }
          : null,
      }));
    },
  });

  // Realtime: re-fetch on any change to questions/upvotes/answers for this interview.
  useEffect(() => {
    if (!interviewId) return;
    const channel = supabase
      .channel(`interview_ama:${interviewId}`)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'interview_ama_questions', filter: `interview_id=eq.${interviewId}` },
        () => queryClient.invalidateQueries({ queryKey: ['ama-questions', interviewId] }),
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'interview_ama_answers', filter: `interview_id=eq.${interviewId}` },
        () => queryClient.invalidateQueries({ queryKey: ['ama-questions', interviewId] }),
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'interview_ama_upvotes' },
        () => queryClient.invalidateQueries({ queryKey: ['ama-questions', interviewId] }),
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [interviewId, queryClient]);

  return query;
}
