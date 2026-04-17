'use client';

import { formatDistanceToNow } from 'date-fns';
import { InviteModal, useMyInvites } from '@platform/interviews';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';

export function MyInvitesPage() {
  const { data: invites, isLoading } = useMyInvites();

  return (
    <div className="p-6">
      <DashboardHeader
        title="Invites"
        subtitle="Grow the Changemaker Network"
        description="Invite someone doing meaningful work to share their story. They'll land on their own draft interview, ready to write."
      >
        <InviteModal />
      </DashboardHeader>

      {isLoading ? (
        <div className="text-muted-foreground text-sm py-6">Loading…</div>
      ) : !invites || invites.length === 0 ? (
        <div className="text-center py-12 bg-card rounded-2xl border border-border">
          <p className="text-muted-foreground">You haven't invited anyone yet.</p>
        </div>
      ) : (
        <ul className="space-y-2">
          {invites.map((inv) => (
            <li
              key={inv.id}
              className="flex items-center justify-between gap-3 bg-card rounded-xl border border-border px-4 py-3 text-sm"
            >
              <div className="min-w-0">
                <div className="font-medium text-foreground truncate">
                  {inv.inviteeName ?? inv.inviteeEmail}
                </div>
                {inv.inviteeName && (
                  <div className="text-xs text-muted-foreground truncate">{inv.inviteeEmail}</div>
                )}
              </div>
              <div className="flex items-center gap-3 text-xs text-muted-foreground whitespace-nowrap">
                <span className="capitalize">{inv.status}</span>
                <span>· {formatDistanceToNow(new Date(inv.createdAt), { addSuffix: true })}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
