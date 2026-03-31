'use client';

import { useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase, useAuth } from '@platform/auth';
import { useAppConfig } from '@platform/config';

export function useNotifications() {
  const { user } = useAuth();
  const { slug } = useAppConfig();
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ['notifications', user?.id, slug],
    queryFn: async () => {
      if (!user) return [];

      const { data: appData } = await supabase
        .from('apps')
        .select('id')
        .eq('slug', slug)
        .single();

      if (!appData) return [];

      const { data, error } = await supabase
        .from('notifications')
        .select('*')
        .eq('user_id', user.id)
        .eq('app_id', appData.id)
        .order('created_at', { ascending: false })
        .limit(20);

      if (error) throw error;
      return data ?? [];
    },
    enabled: !!user,
    refetchInterval: 30000, // poll every 30s
  });

  const unreadCount = (query.data ?? []).filter((n: any) => !n.is_read).length;

  const markAsRead = async (notificationId: string) => {
    await supabase
      .from('notifications')
      .update({ is_read: true })
      .eq('id', notificationId);
    queryClient.invalidateQueries({ queryKey: ['notifications'] });
  };

  const markAllAsRead = async () => {
    if (!user) return;
    const { data: appData } = await supabase
      .from('apps')
      .select('id')
      .eq('slug', slug)
      .single();
    if (!appData) return;

    await supabase
      .from('notifications')
      .update({ is_read: true })
      .eq('user_id', user.id)
      .eq('app_id', appData.id)
      .eq('is_read', false);
    queryClient.invalidateQueries({ queryKey: ['notifications'] });
  };

  return {
    notifications: query.data ?? [],
    unreadCount,
    isLoading: query.isLoading,
    markAsRead,
    markAllAsRead,
  };
}
