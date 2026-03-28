'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@platform/auth';
import { useAppConfig } from '@platform/config';
import { getPostTypeConfig } from '@platform/community';
import { updateResponseStatusAction } from '@platform/community/server';
import { useToast } from '@platform/ui';
import { formatDistanceToNow } from 'date-fns';
import { Badge } from '@platform/ui/components/badge';
import { Button } from '@platform/ui/components/button';
import { Check, X, Download, Inbox } from 'lucide-react';
import Link from 'next/link';

const STATUS_COLORS: Record<string, string> = {
  pending: 'bg-yellow-500/10 text-yellow-600',
  confirmed: 'bg-green-500/10 text-green-600',
  cancelled: 'bg-red-500/10 text-red-600',
};

interface ResponseRow {
  id: string;
  post_id: string;
  name: string;
  email: string;
  phone: string | null;
  message: string | null;
  status: string;
  created_at: string;
  posts: {
    title: string | null;
    post_type: string;
  };
}

export function AdminResponsesTable() {
  const { slug } = useAppConfig();
  const { toast } = useToast();
  const [responses, setResponses] = useState<ResponseRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');

  const fetchResponses = async () => {
    setLoading(true);
    const { data: appData } = await supabase
      .from('apps')
      .select('id')
      .eq('slug', slug)
      .single();

    if (!appData) { setLoading(false); return; }

    let query = supabase
      .from('post_responses')
      .select(`
        *,
        posts!inner (title, post_type)
      `)
      .eq('app_id', appData.id)
      .order('created_at', { ascending: false })
      .limit(100);

    if (statusFilter !== 'all') {
      query = query.eq('status', statusFilter);
    }

    const { data } = await query;
    setResponses((data as any) ?? []);
    setLoading(false);
  };

  useEffect(() => {
    fetchResponses();
  }, [statusFilter, slug]);

  const handleStatusUpdate = async (responseId: string, status: 'confirmed' | 'cancelled') => {
    const result = await updateResponseStatusAction(responseId, status);
    if (result.success) {
      setResponses((prev) =>
        prev.map((r) => (r.id === responseId ? { ...r, status } : r))
      );
      toast({ title: `Response ${status}` });
    } else {
      toast({ title: 'Error', description: result.error, variant: 'destructive' });
    }
  };

  const handleExportAll = () => {
    const header = 'Post,Type,Name,Email,Phone,Message,Status,Date';
    const rows = responses.map((r) =>
      [
        `"${(r.posts?.title ?? 'Untitled').replace(/"/g, '""')}"`,
        r.posts?.post_type ?? '',
        `"${r.name}"`,
        `"${r.email}"`,
        `"${r.phone ?? ''}"`,
        `"${(r.message ?? '').replace(/"/g, '""')}"`,
        r.status,
        r.created_at ?? '',
      ].join(',')
    );
    const csv = [header, ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `all-responses-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <Inbox className="h-6 w-6" />
            All Responses
          </h1>
          <p className="text-sm text-muted-foreground mt-1">{responses.length} responses</p>
        </div>
        <Button variant="outline" size="sm" onClick={handleExportAll}>
          <Download className="h-4 w-4 mr-1" />
          Export CSV
        </Button>
      </div>

      {/* Filters */}
      <div className="flex gap-2">
        {['all', 'pending', 'confirmed', 'cancelled'].map((s) => (
          <button
            key={s}
            onClick={() => setStatusFilter(s)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors border capitalize ${
              statusFilter === s
                ? 'bg-primary text-primary-foreground border-primary'
                : 'bg-muted text-muted-foreground border-border hover:bg-muted/80'
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary" />
        </div>
      ) : responses.length === 0 ? (
        <div className="text-center py-16 rounded-2xl border border-dashed border-border">
          <Inbox className="h-8 w-8 mx-auto text-muted-foreground mb-3" />
          <p className="text-muted-foreground text-sm">No responses found.</p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-muted/50 text-left text-muted-foreground">
                <th className="py-3 px-4 font-medium">Post</th>
                <th className="py-3 px-4 font-medium">Type</th>
                <th className="py-3 px-4 font-medium">Name</th>
                <th className="py-3 px-4 font-medium">Email</th>
                <th className="py-3 px-4 font-medium hidden lg:table-cell">Phone</th>
                <th className="py-3 px-4 font-medium hidden xl:table-cell">Message</th>
                <th className="py-3 px-4 font-medium">Status</th>
                <th className="py-3 px-4 font-medium">Date</th>
                <th className="py-3 px-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {responses.map((r) => {
                const typeConfig = getPostTypeConfig(r.posts?.post_type ?? 'story');
                return (
                  <tr key={r.id} className="border-b last:border-0 hover:bg-muted/30">
                    <td className="py-3 px-4 max-w-[150px] truncate">
                      <Link href={`/community/${r.post_id}`} className="text-primary hover:underline">
                        {r.posts?.title ?? 'Untitled'}
                      </Link>
                    </td>
                    <td className="py-3 px-4">
                      <Badge variant="outline" className={`text-[10px] capitalize ${typeConfig.bgColor} ${typeConfig.color}`}>
                        {typeConfig.label}
                      </Badge>
                    </td>
                    <td className="py-3 px-4">{r.name}</td>
                    <td className="py-3 px-4">{r.email}</td>
                    <td className="py-3 px-4 hidden lg:table-cell">{r.phone ?? '—'}</td>
                    <td className="py-3 px-4 hidden xl:table-cell max-w-[200px] truncate">{r.message ?? '—'}</td>
                    <td className="py-3 px-4">
                      <Badge variant="outline" className={`text-[10px] capitalize ${STATUS_COLORS[r.status] ?? ''}`}>
                        {r.status}
                      </Badge>
                    </td>
                    <td className="py-3 px-4 text-muted-foreground text-xs">
                      {r.created_at ? formatDistanceToNow(new Date(r.created_at), { addSuffix: true }) : '—'}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex gap-1">
                        {r.status !== 'confirmed' && (
                          <button
                            onClick={() => handleStatusUpdate(r.id, 'confirmed')}
                            className="p-1 rounded hover:bg-green-500/10 text-green-600"
                            title="Confirm"
                          >
                            <Check className="h-3.5 w-3.5" />
                          </button>
                        )}
                        {r.status !== 'cancelled' && (
                          <button
                            onClick={() => handleStatusUpdate(r.id, 'cancelled')}
                            className="p-1 rounded hover:bg-red-500/10 text-red-600"
                            title="Cancel"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
