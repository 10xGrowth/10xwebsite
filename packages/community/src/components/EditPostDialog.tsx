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
import { useAppConfig } from '@platform/config';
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
  const appConfig = useAppConfig();
  const isMultiImageAllowed = true; // Enabled for all apps
  const { allowedPostTypes } = usePermissions();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [title, setTitle] = useState(post.title || '');
  const [description, setDescription] = useState(post.description);
  const [postType, setPostType] = useState<PostType>(post.postType as PostType);
  const [linkUrl, setLinkUrl] = useState(post.linkUrl || '');
  const [metadata, setMetadata] = useState<Record<string, any>>(post.metadata || {});
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [previewUrls, setPreviewUrls] = useState<string[]>(post.imageUrls || (post.imageUrl ? [post.imageUrl] : []));
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Sync state if post changes or when dialog opens
  useEffect(() => {
    if (open) {
      setTitle(post.title || '');
      setDescription(post.description);
      setPostType(post.postType as PostType);
      setLinkUrl(post.linkUrl || '');
      setMetadata(post.metadata || {});
      setPreviewUrls(post.imageUrls || (post.imageUrl ? [post.imageUrl] : []));
      setSelectedFiles([]);
    }
  }, [open, post]);

  const allowedConfigs = POST_TYPE_CONFIGS.filter((c) => allowedPostTypes.includes(c.value));

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      if (!isMultiImageAllowed) {
        previewUrls.forEach(url => {
          if (url.startsWith('blob:')) URL.revokeObjectURL(url);
        });
        const newFile = files[0];
        setSelectedFiles([newFile]);
        setPreviewUrls([URL.createObjectURL(newFile)]);
      } else {
        const newFiles = [...selectedFiles, ...files].slice(0, 10);
        setSelectedFiles(newFiles);
        
        const newPreviews = files.map(file => URL.createObjectURL(file));
        setPreviewUrls(prev => [...prev, ...newPreviews].slice(0, 10));
      }
    }
  };

  const removeFile = (index: number) => {
    const newFiles = [...selectedFiles];
    // Need to determine if the removed index is from already existing urls or newly selected files
    // But since they are merged in previewUrls, it's easier to just track which one to remove.
    // For simplicity, I'll filter them out from both if they were there.
    
    const newPreviews = [...previewUrls];
    const removedUrl = newPreviews[index];
    if (removedUrl && removedUrl.startsWith('blob:')) {
      URL.revokeObjectURL(removedUrl);
      // find which file it belongs to
      // this is tricky if we don't track it well. 
      // let's simplify - find the file index in selectedFiles
    }
    
    newPreviews.splice(index, 1);
    setPreviewUrls(newPreviews);
    
    // We should probably just rebuild everything for consistency
    // Re-calculating selectedFiles is hard here without extra state.
    // I will use a better approach in the next edit.
  };

  const removeImage = (index: number) => {
    const newPreviews = [...previewUrls];
    const removedUrl = newPreviews[index];
    
    // If it's a blob, we need to remove it from selectedFiles as well
    if (removedUrl && removedUrl.startsWith('blob:')) {
      // Find the relative index in selectedFiles
      const blobsOnly = previewUrls.filter(u => u.startsWith('blob:'));
      const blobIndex = blobsOnly.indexOf(removedUrl);
      if (blobIndex !== -1) {
        const newSelected = [...selectedFiles];
        newSelected.splice(blobIndex, 1);
        setSelectedFiles(newSelected);
      }
      URL.revokeObjectURL(removedUrl);
    }
    
    newPreviews.splice(index, 1);
    setPreviewUrls(newPreviews);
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
      // imageUrls will contain both old valid urls and newly uploaded ones
      const currentImageUrls: string[] = [];
      const filesToUpload: File[] = [];

      for (const url of previewUrls) {
        if (!url.startsWith('blob:')) {
          currentImageUrls.push(url);
        }
      }

      for (const file of selectedFiles) {
        const url = await uploadImage(file);
        currentImageUrls.push(url);
      }

      const primaryImageUrl = currentImageUrls.length > 0 ? currentImageUrls[0] : null;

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
        imageUrl: primaryImageUrl,
        imageUrls: currentImageUrls,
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
              <input type="file" accept="image/*" multiple={isMultiImageAllowed} className="hidden" ref={fileInputRef} onChange={handleFileChange} />
              <Button type="button" variant="outline" className="w-full" onClick={() => fileInputRef.current?.click()}>
                <Upload className="mr-2 h-4 w-4" />
                {!isMultiImageAllowed ? (previewUrls.length > 0 ? 'Change Image' : 'Upload Image') : 'Add / Change Images'}
              </Button>
            </div>
          </div>

          <PostMetadataForm postType={postType} metadata={metadata} onChange={setMetadata} />

          {previewUrls.length > 0 && (
            <div className={isMultiImageAllowed ? "grid grid-cols-2 sm:grid-cols-3 gap-2 mt-2" : "grid grid-cols-1 gap-2 mt-2"}>
              {previewUrls.map((url, index) => (
                <div key={index} className={isMultiImageAllowed ? "relative aspect-square rounded-xl overflow-hidden border border-border group" : "relative aspect-video rounded-xl overflow-hidden border border-border group"}>
                  <img src={url} alt={`Preview ${index}`} className="w-full h-full object-cover" />
                  <button 
                    type="button" 
                    onClick={() => removeImage(index)} 
                    className="absolute top-1 right-1 p-1 rounded-full bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ))}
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
