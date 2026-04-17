'use client';

import { useState, useTransition } from 'react';
import { Button } from '@platform/ui/components/button';
import { Input } from '@platform/ui/components/input';
import { Textarea } from '@platform/ui/components/textarea';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@platform/ui/components/dialog';
import { useAuth } from '@platform/auth';
import { useAppConfig } from '@platform/config';
import { supabase } from '@platform/auth';
import { createInviteAction } from '../../actions/invite-actions';

export function InviteModal() {
  const { user } = useAuth();
  const { slug } = useAppConfig();
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [note, setNote] = useState('');
  const [pending, startTransition] = useTransition();
  const [status, setStatus] = useState<{ ok: boolean; msg: string } | null>(null);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>Invite a changemaker</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Invite a changemaker</DialogTitle>
        </DialogHeader>

        <div className="space-y-3">
          <div>
            <label className="text-sm font-medium text-foreground">Their email</label>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="them@example.com"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground">Their name (optional)</label>
            <Input value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground">Personal note (optional)</label>
            <Textarea rows={3} value={note} onChange={(e) => setNote(e.target.value)} />
          </div>

          <Button
            className="w-full"
            disabled={pending || !user?.id || !email.trim()}
            onClick={() =>
              startTransition(async () => {
                if (!user?.id) return;
                setStatus(null);
                const { data: app } = await supabase
                  .from('apps')
                  .select('id')
                  .eq('slug', slug)
                  .single();
                if (!app) {
                  setStatus({ ok: false, msg: 'App not found' });
                  return;
                }
                const res = await createInviteAction({
                  inviterId: user.id,
                  appId: app.id,
                  inviteeEmail: email.trim(),
                  inviteeName: name.trim() || null,
                  personalNote: note.trim() || null,
                });
                if (!res.success || !res.data) {
                  setStatus({ ok: false, msg: res.error ?? 'Failed' });
                  return;
                }

                // Fire-and-forget email send.
                try {
                  await fetch('/api/interviews/invites/send', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                      token: res.data.token,
                      toEmail: res.data.inviteeEmail,
                      toName: res.data.inviteeName,
                      personalNote: res.data.personalNote,
                      inviterName: user.email ?? 'A changemaker',
                    }),
                  });
                } catch (e) {
                  console.warn('invite email failed', e);
                }

                setStatus({ ok: true, msg: 'Invite sent.' });
                setEmail('');
                setName('');
                setNote('');
              })
            }
          >
            {pending ? 'Sending…' : 'Send invite'}
          </Button>
          {status && (
            <p className={status.ok ? 'text-sm text-emerald-600' : 'text-sm text-destructive'}>
              {status.msg}
            </p>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
