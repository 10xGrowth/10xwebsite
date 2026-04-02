'use client';

import React, { useState, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@platform/ui/components/card';
import { Button } from '@platform/ui/components/button';
import { Input } from '@platform/ui/components/input';
import { Textarea } from '@platform/ui/components/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@platform/ui/components/select';
import { Upload, X, Link as LinkIcon, Send } from 'lucide-react';
import { useQueryClient } from '@tanstack/react-query';
import { createPostAction } from '../actions/post-actions';
import { useAuth, supabase } from '@platform/auth';
import { getFeatureConfig, useAppConfig } from '@platform/config';
import { useToast } from '@platform/ui';
import { usePermissions } from '../hooks/use-permissions';
import { POST_TYPE_CONFIGS, getResponseConfig } from '../lib/post-types';
import { PostMetadataForm } from './PostMetadataForm';
import type { PostType } from '@platform/db';

export function CreatePost() {
  const { user } = useAuth();
  const appConfig = useAppConfig();
  const communityConfig = getFeatureConfig(appConfig, 'community');
  const isMultiImageAllowed = communityConfig?.allowMultiImage ?? true;
  const { allowedPostTypes } = usePermissions();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isExpanded, setIsExpanded] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [postType, setPostType] = useState<PostType>('story');
  const [linkUrl, setLinkUrl] = useState('');
  const [metadata, setMetadata] = useState<Record<string, string>>({});
  const [isCrossApp, setIsCrossApp] = useState(false);
  const [responsesEnabled, setResponsesEnabled] = useState(false);

  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submitTypeRef = useRef<'public' | 'draft'>('public');

  const configuredPostTypes = communityConfig.allowedPostTypes as PostType[] | undefined;
  const allowedConfigs = POST_TYPE_CONFIGS.filter((c) =>
    allowedPostTypes.includes(c.value) &&
    (!configuredPostTypes || configuredPostTypes.includes(c.value))
  );

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      if (!isMultiImageAllowed) {
        previewUrls.forEach(url => URL.revokeObjectURL(url));
        const newFile = files[0];
        setSelectedFiles([newFile]);
        setPreviewUrls([URL.createObjectURL(newFile)]);
      } else {
        const newFiles = [...selectedFiles, ...files].slice(0, 10); // Limit to 10
        setSelectedFiles(newFiles);
        
        const newPreviews = files.map(file => URL.createObjectURL(file));
        setPreviewUrls(prev => [...prev, ...newPreviews].slice(0, 10));
      }
    }
  };

  const removeFile = (index: number) => {
    const newFiles = [...selectedFiles];
    newFiles.splice(index, 1);
    setSelectedFiles(newFiles);

    const newPreviews = [...previewUrls];
    if (newPreviews[index]) URL.revokeObjectURL(newPreviews[index]);
    newPreviews.splice(index, 1);
    setPreviewUrls(newPreviews);
    
    if (newFiles.length === 0 && fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const clearFiles = () => {
    previewUrls.forEach(url => URL.revokeObjectURL(url));
    setSelectedFiles([]);
    setPreviewUrls([]);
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
      const imageUrls: string[] = [];
      if (selectedFiles.length > 0) {
        for (const file of selectedFiles) {
          const url = await uploadImage(file);
          imageUrls.push(url);
        }
      }
      const primaryImageUrl = imageUrls.length > 0 ? imageUrls[0] : null;

      const { data: appData, error: appError } = await supabase
        .from('apps')
        .select('id')
        .eq('slug', appConfig.slug)
        .single();

      if (appError || !appData) {
        toast({ variant: 'destructive', title: 'Setup required', description: 'App not found in database. Run pnpm db:seed first.' });
        return;
      }

      // Ensure global_profiles row exists (handles users created directly in Supabase Auth)
      await supabase.from('global_profiles').upsert({
        id: user.id,
        full_name: user.user_metadata?.full_name || user.email?.split('@')[0] || 'Anonymous',
        email: user.email!,
      }, { onConflict: 'id', ignoreDuplicates: true });

      // Convert string metadata to the correct shape, split tags if needed
      const finalMetadata: Record<string, unknown> = {};
      for (const [k, v] of Object.entries(metadata)) {
        if (k === 'tags') {
          finalMetadata[k] = v.split(',').map((t: string) => t.trim()).filter(Boolean);
        } else {
          finalMetadata[k] = v;
        }
      }

      const result = await createPostAction({
        userId: user.id,
        appId: appData.id,
        title: title || null,
        description,
        postType,
        imageUrl: primaryImageUrl,
        imageUrls,
        linkUrl: linkUrl || null,
        metadata: finalMetadata,
        isCrossApp: communityConfig.allowCrossApp ? isCrossApp : false,
        responsesEnabled,
        visibility: submitTypeRef.current,
      } as any);

      if (result.success) {
        await queryClient.invalidateQueries({ queryKey: ['posts'] });
        await queryClient.invalidateQueries({ queryKey: ['my-posts'] });
        setTitle(''); setDescription(''); setLinkUrl('');
        setMetadata({}); setIsCrossApp(false); setResponsesEnabled(false);
        clearFiles(); setIsExpanded(false);
        toast({ 
          title: submitTypeRef.current === 'draft' ? 'Draft Saved' : 'Posted!', 
          description: submitTypeRef.current === 'draft' ? 'Your post was saved to drafts.' : 'Your post was shared with the community.' 
        });
      } else {
        toast({ variant: 'destructive', title: 'Error', description: result.error || 'Failed to create post.' });
      }
    } catch (err: any) {
      console.error(err);
      toast({ variant: 'destructive', title: 'Error', description: err?.message || 'Something went wrong.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!user) {
    return (
      <div className="p-4 rounded-2xl border border-border bg-card/50 text-center text-sm text-muted-foreground">
        <a href="/login" className="text-primary hover:underline">Log in</a> to share with the community.
      </div>
    );
  }

  return (
    <Card className="mb-6 overflow-hidden border-border bg-card">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-semibold">
          {communityConfig.composerTitle}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {!isExpanded ? (
            <div
              onClick={() => setIsExpanded(true)}
              className="p-4 rounded-xl bg-muted/50 border border-border text-muted-foreground cursor-pointer hover:bg-muted transition-colors text-sm"
            >
              {communityConfig.composerPlaceholder}
            </div>
          ) : (
            <>
              <Input
                placeholder="Title (Optional)"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
              <Textarea
                placeholder="What's on your mind?*"
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="min-h-[100px]"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-muted-foreground px-1">Post Type</label>
                  <Select value={postType} onValueChange={(v: string) => { setPostType(v as PostType); setMetadata({}); const rc = getResponseConfig(v); setResponsesEnabled(rc?.enabled ?? false); }}>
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
                  <label className="text-xs font-medium text-muted-foreground px-1">Attachment</label>
                  <input 
                    type="file" 
                    accept="image/*" 
                    multiple={isMultiImageAllowed}
                    className="hidden" 
                    ref={fileInputRef} 
                    onChange={handleFileChange} 
                  />
                  <Button type="button" variant="outline" className="w-full" onClick={() => fileInputRef.current?.click()}>
                    <Upload className="mr-2 h-4 w-4" />
                    {!isMultiImageAllowed ? (previewUrls.length > 0 ? 'Change Image' : 'Upload Image') : (selectedFiles.length > 0 ? 'Add Images' : 'Upload Images')}
                  </Button>
                </div>
              </div>

              {/* Dynamic metadata fields */}
              <PostMetadataForm postType={postType} metadata={metadata} onChange={setMetadata} />

              {previewUrls.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-2">
                  {previewUrls.map((url, index) => (
                    <div key={index} className={isMultiImageAllowed ? "relative aspect-square rounded-xl overflow-hidden border border-border group" : "relative aspect-video col-span-2 sm:col-span-3 rounded-xl overflow-hidden border border-border group"}>
                      <img src={url} alt={`Preview ${index}`} className="w-full h-full object-cover" />
                      <button 
                        type="button" 
                        onClick={() => removeFile(index)} 
                        className="absolute top-2 right-2 p-1.5 rounded-full bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                  {isMultiImageAllowed && previewUrls.length < 10 && (
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="flex flex-col items-center justify-center aspect-square rounded-xl border border-dashed border-border hover:bg-muted/50 transition-colors"
                    >
                      <Upload className="h-5 w-5 text-muted-foreground mb-1" />
                      <span className="text-[10px] text-muted-foreground">Add more</span>
                    </button>
                  )}
                </div>
              )}

              <div className="relative">
                <LinkIcon className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="External link (optional)"
                  value={linkUrl}
                  onChange={(e) => setLinkUrl(e.target.value)}
                  className="pl-10"
                />
              </div>

              {getResponseConfig(postType) && (
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="responses-enabled"
                    checked={responsesEnabled}
                    onChange={(e) => setResponsesEnabled(e.target.checked)}
                    className="rounded border-border"
                  />
                  <label htmlFor="responses-enabled" className="text-xs text-muted-foreground">
                    Enable {getResponseConfig(postType)?.responsesLabel.toLowerCase()} (collect responses from visitors)
                  </label>
                </div>
              )}

              {communityConfig.allowCrossApp && (
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="cross-app"
                    checked={isCrossApp}
                    onChange={(e) => setIsCrossApp(e.target.checked)}
                    className="rounded border-border"
                  />
                  <label htmlFor="cross-app" className="text-xs text-muted-foreground">
                    Share across all apps (visible on all platforms)
                  </label>
                </div>
              )}

              <div className="flex flex-wrap justify-end gap-3 pt-1">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => { setIsExpanded(false); clearFiles(); }}
                >
                  Cancel
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  disabled={isSubmitting || !description}
                  onClick={(e) => {
                    submitTypeRef.current = 'draft';
                    handleSubmit(e);
                  }}
                >
                  Save as Draft
                </Button>
                <Button 
                  type="submit" 
                  disabled={isSubmitting || !description}
                  onClick={() => {
                    submitTypeRef.current = 'public';
                  }}
                >
                  {isSubmitting && submitTypeRef.current === 'public' ? 'Posting...' : <><Send className="mr-2 h-4 w-4" />Post</>}
                </Button>
              </div>
            </>
          )}
        </form>
      </CardContent>
    </Card>
  );
}
