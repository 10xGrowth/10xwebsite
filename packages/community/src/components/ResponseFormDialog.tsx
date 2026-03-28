'use client';

import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@platform/ui/components/dialog';
import { Button } from '@platform/ui/components/button';
import { Input } from '@platform/ui/components/input';
import { Textarea } from '@platform/ui/components/textarea';
import { Label } from '@platform/ui/components/label';
import { useToast } from '@platform/ui';
import { useAuth } from '@platform/auth';
import { useAppConfig } from '@platform/config';
import { submitResponseAction } from '../actions/response-actions';
import { getResponseConfig } from '../lib/post-types';
import type { PostType } from '@platform/db';

interface ResponseFormDialogProps {
  postId: string;
  postType: PostType;
  postTitle: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: () => void;
}

export function ResponseFormDialog({
  postId,
  postType,
  postTitle,
  open,
  onOpenChange,
  onSuccess,
}: ResponseFormDialogProps) {
  const { user } = useAuth();
  const { slug } = useAppConfig();
  const { toast } = useToast();
  const responseConfig = getResponseConfig(postType);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Pre-fill from user profile
  React.useEffect(() => {
    if (user) {
      setName(user.user_metadata?.full_name ?? '');
      setEmail(user.email ?? '');
    }
  }, [user]);

  if (!responseConfig) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      // Resolve appId from slug
      const { supabase: sb } = await import('@platform/auth');
      const { data: appData } = await sb
        .from('apps')
        .select('id')
        .eq('slug', slug)
        .single();

      if (!appData) {
        toast({ title: 'Error', description: 'App not found', variant: 'destructive' });
        return;
      }

      const result = await submitResponseAction({
        postId,
        userId: user?.id,
        appId: appData.id,
        name,
        email,
        phone: phone || undefined,
        message: message || undefined,
      });

      if (result.success) {
        toast({ title: 'Success', description: `${responseConfig.ctaVerb} successful!` });
        onOpenChange(false);
        onSuccess();
        setPhone('');
        setMessage('');
      } else {
        toast({ title: 'Error', description: result.error, variant: 'destructive' });
      }
    } catch (error) {
      toast({ title: 'Error', description: 'Something went wrong', variant: 'destructive' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{responseConfig.formTitle}</DialogTitle>
          {postTitle && (
            <DialogDescription className="text-sm text-muted-foreground truncate">
              {postTitle}
            </DialogDescription>
          )}
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="resp-name">Name *</Label>
            <Input
              id="resp-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              readOnly={!!user}
              className={user ? 'bg-muted' : ''}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="resp-email">Email *</Label>
            <Input
              id="resp-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              readOnly={!!user}
              className={user ? 'bg-muted' : ''}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="resp-phone">Phone</Label>
            <Input
              id="resp-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Optional"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="resp-message">Message</Label>
            <Textarea
              id="resp-message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Optional message..."
              rows={3}
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={submitting}>
              {submitting ? 'Submitting...' : responseConfig.ctaVerb}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
