'use client';

import React, { useState, useRef, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@platform/ui/components/dialog';
import { Button } from '@platform/ui/components/button';
import { Input } from '@platform/ui/components/input';
import { Textarea } from '@platform/ui/components/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@platform/ui/components/select';
import { Upload, X, Link as LinkIcon, Save } from 'lucide-react';
import { updatePostAction } from '../actions/post-actions';
import { useAuth, supabase } from '@platform/auth';
import { useToast } from '@platform/ui';
import { usePermissions } from '../hooks/use-permissions';
import { POST_TYPE_CONFIGS } from '../lib/post-types';
import { PostMetadataForm } from './PostMetadataForm';
import type { PostType } from '@platform/db';
import type { PostCardPost } from './PostCard';

interface EditPostDialogProps {
  post: PostCardPost;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function EditPostDialog({ post, open, onOpenChange }: EditPostDialogProps) {
  const { user } = useAuth();
  const { allowedPostTypes } = usePermissions();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [title, setTitle] = useState(post.title || '');
  const [description, setDescription] = useState(post.description);
  const [postType, setPostType] = useState<PostType>(post.postType as PostType);
  const [linkUrl, setLinkUrl] = useState(post.linkUrl || '');
  const [metadata, setMetadata] = useState<Record<string, any>>(post.metadata || {});

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(post.imageUrl);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Sync state if post changes or when dialog opens
  useEffect(() => {
    if (open) {
      setTitle(post.title || '');
      setDescription(post.description);
      setPostType(post.postType as PostType);
      setLinkUrl(post.linkUrl || '');
      setMetadata(post.metadata || {});
      setPreviewUrl(post.imageUrl);
      setSelectedFile(null);
    }
  }, [open, post]);

  const allowedConfigs = POST_TYPE_CONFIGS.filter((c) => allowedPostTypes.includes(c.value));

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const removeFile = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const uploadImage = async (file: File) => {
    const ext = file.name.split('.').pop();
    const path = `posts/${user?.id}/${Math.random().toString(36).slice(2)}-${Date.now()}.${ext}`;
    const { error } = await supabase.storage.from('community').upload(path, file);
    if (error) throw error;
    return supabase.storage.from('community').getPublicUrl(path).data.publicUrl;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description || !user) return;

    setIsSubmitting(true);
    try {
      let imageUrl = previewUrl;
      if (selectedFile) {
        imageUrl = await uploadImage(selectedFile);
      }

      // Convert string metadata fields if necessary (matching CreatePost logic)
      const finalMetadata: Record<string, unknown> = {};
      for (const [k, v] of Object.entries(metadata)) {
        if (k === 'tags' && typeof v === 'string') {
          finalMetadata[k] = v.split(',').map((t: string) => t.trim()).filter(Boolean);
        } else {
          finalMetadata[k] = v;
        }
      }

      const result = await updatePostAction(post.id, {
        title: title || null,
        description,
        postType,
        imageUrl,
        linkUrl: linkUrl || null,
        metadata: finalMetadata,
        updatedAt: new Date(),
      } as any);

      if (result.success) {
        toast({ title: 'Updated!', description: 'Your post has been updated.' });
        onOpenChange(false);
      } else {
        toast({ variant: 'destructive', title: 'Error', description: result.error || 'Failed to update post.' });
      }
    } catch (err: any) {
      console.error(err);
      toast({ variant: 'destructive', title: 'Error', description: err?.message || 'Something went wrong.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Post</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 py-4">
          <div className="space-y-1">
            <label className="text-xs font-medium text-muted-foreground px-1">Title (Optional)</label>
            <Input
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-muted-foreground px-1">Content*</label>
            <Textarea
              placeholder="What's on your mind?"
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="min-h-[120px]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-medium text-muted-foreground px-1">Post Type</label>
              <Select value={postType} onValueChange={(v: string) => { setPostType(v as PostType); }}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {allowedConfigs.map((c) => (
                    <SelectItem key={c.value} value={c.value}>
                      {c.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium text-muted-foreground px-1">Image</label>
              <input type="file" accept="image/*" className="hidden" ref={fileInputRef} onChange={handleFileChange} />
              <Button type="button" variant="outline" className="w-full" onClick={() => fileInputRef.current?.click()}>
                <Upload className="mr-2 h-4 w-4" />
                {previewUrl ? 'Change Image' : 'Upload Image'}
              </Button>
            </div>
          </div>

          <PostMetadataForm postType={postType} metadata={metadata} onChange={setMetadata} />

          {previewUrl && (
            <div className="relative rounded-xl overflow-hidden border border-border aspect-video mt-2">
              <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
              <button type="button" onClick={removeFile} className="absolute top-2 right-2 p-1.5 rounded-full bg-black/50 text-white">
                <X className="h-4 w-4" />
              </button>
            </div>
          )}

          <div className="space-y-1">
            <label className="text-xs font-medium text-muted-foreground px-1">Link (Optional)</label>
            <div className="relative">
              <LinkIcon className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="External link"
                value={linkUrl}
                onChange={(e) => setLinkUrl(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <DialogFooter className="pt-4">
            <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting || !description}>
              {isSubmitting ? 'Saving...' : <><Save className="mr-2 h-4 w-4" />Save Changes</>}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
