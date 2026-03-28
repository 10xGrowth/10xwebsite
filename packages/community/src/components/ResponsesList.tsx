'use client';

import React, { useState } from 'react';
import { Badge } from '@platform/ui/components/badge';
import { Button } from '@platform/ui/components/button';
import { useToast } from '@platform/ui';
import { formatDistanceToNow } from 'date-fns';
import { Check, X, Download, Users } from 'lucide-react';
import { updateResponseStatusAction, exportResponsesCsvAction } from '../actions/response-actions';
import { usePostResponses } from '../hooks/use-post-responses';
import { useQueryClient } from '@tanstack/react-query';

interface ResponsesListProps {
  postId: string;
  responsesLabel: string;
  isAdmin?: boolean;
}

function maskEmail(email: string): string {
  const [local, domain] = email.split('@');
  if (!domain) return '***';
  return `${local[0]}***@${domain}`;
}

const STATUS_COLORS: Record<string, string> = {
  pending: 'bg-yellow-500/10 text-yellow-600',
  confirmed: 'bg-green-500/10 text-green-600',
  cancelled: 'bg-red-500/10 text-red-600',
};

export function ResponsesList({ postId, responsesLabel, isAdmin }: ResponsesListProps) {
  const { data: responses = [], isLoading } = usePostResponses({ postId });
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filtered = statusFilter === 'all'
    ? responses
    : responses.filter((r: any) => r.status === statusFilter);

  const handleStatusUpdate = async (responseId: string, status: 'confirmed' | 'cancelled') => {
    const result = await updateResponseStatusAction(responseId, status);
    if (result.success) {
      queryClient.invalidateQueries({ queryKey: ['post-responses', postId] });
      toast({ title: `Response ${status}` });
    } else {
      toast({ title: 'Error', description: result.error, variant: 'destructive' });
    }
  };

  const handleExport = async () => {
    const result = await exportResponsesCsvAction(postId);
    if (result.success && result.csvData) {
      const blob = new Blob([result.csvData], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `responses-${postId.slice(0, 8)}.csv`;
      a.click();
      URL.revokeObjectURL(url);
    }
  };

  if (isLoading) {
    return <div className="py-4 text-center text-sm text-muted-foreground">Loading {responsesLabel.toLowerCase()}...</div>;
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Users className="h-4 w-4 text-muted-foreground" />
          <h3 className="text-sm font-semibold">
            {responsesLabel} ({responses.length})
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="text-xs border rounded-md px-2 py-1 bg-background"
          >
            <option value="all">All</option>
            <option value="pending">Pending</option>
            <option value="confirmed">Confirmed</option>
            <option value="cancelled">Cancelled</option>
          </select>
          <Button variant="outline" size="sm" onClick={handleExport} className="h-7 text-xs">
            <Download className="h-3 w-3 mr-1" />
            CSV
          </Button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="text-sm text-muted-foreground py-4 text-center">
          No {responsesLabel.toLowerCase()} yet.
        </p>
      ) : (
        <div className="space-y-2">
          {/* Desktop table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-muted-foreground">
                  <th className="py-2 pr-4 font-medium">Name</th>
                  <th className="py-2 pr-4 font-medium">Email</th>
                  <th className="py-2 pr-4 font-medium">Phone</th>
                  <th className="py-2 pr-4 font-medium">Message</th>
                  <th className="py-2 pr-4 font-medium">Status</th>
                  <th className="py-2 pr-4 font-medium">Date</th>
                  <th className="py-2 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((r: any) => (
                  <tr key={r.id} className="border-b last:border-0">
                    <td className="py-2 pr-4">{r.name}</td>
                    <td className="py-2 pr-4">{isAdmin ? r.email : maskEmail(r.email)}</td>
                    <td className="py-2 pr-4">{r.phone ?? '—'}</td>
                    <td className="py-2 pr-4 max-w-[200px] truncate">{r.message ?? '—'}</td>
                    <td className="py-2 pr-4">
                      <Badge variant="outline" className={`text-[10px] capitalize ${STATUS_COLORS[r.status] ?? ''}`}>
                        {r.status}
                      </Badge>
                    </td>
                    <td className="py-2 pr-4 text-muted-foreground">
                      {r.created_at ? formatDistanceToNow(new Date(r.created_at), { addSuffix: true }) : '—'}
                    </td>
                    <td className="py-2">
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
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="md:hidden space-y-2">
            {filtered.map((r: any) => (
              <div key={r.id} className="rounded-lg border p-3 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-sm">{r.name}</span>
                  <Badge variant="outline" className={`text-[10px] capitalize ${STATUS_COLORS[r.status] ?? ''}`}>
                    {r.status}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">{isAdmin ? r.email : maskEmail(r.email)}</p>
                {r.message && <p className="text-xs text-foreground/80">{r.message}</p>}
                <div className="flex items-center justify-between pt-1">
                  <span className="text-[10px] text-muted-foreground">
                    {r.created_at ? formatDistanceToNow(new Date(r.created_at), { addSuffix: true }) : ''}
                  </span>
                  <div className="flex gap-1">
                    {r.status !== 'confirmed' && (
                      <button
                        onClick={() => handleStatusUpdate(r.id, 'confirmed')}
                        className="p-1 rounded hover:bg-green-500/10 text-green-600"
                      >
                        <Check className="h-3.5 w-3.5" />
                      </button>
                    )}
                    {r.status !== 'cancelled' && (
                      <button
                        onClick={() => handleStatusUpdate(r.id, 'cancelled')}
                        className="p-1 rounded hover:bg-red-500/10 text-red-600"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
