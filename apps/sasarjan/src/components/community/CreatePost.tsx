'use client';

import React, { useState, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@platform/ui/components/card';
import { Button } from '@platform/ui/components/button';
import { Input } from '@platform/ui/components/input';
import { Textarea } from '@platform/ui/components/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@platform/ui/components/select';
import { Image as ImageIcon, Link as LinkIcon, Send, Upload, X, Camera } from 'lucide-react';
import { createPostAction } from '@/app/community/actions';
import { useAuth } from '@platform/auth';
import { appConfig } from '@/config';
import { supabase } from '@platform/auth';

export function CreatePost() {
  const { user } = useAuth();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [isExpanded, setIsExpanded] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [postType, setPostType] = useState('story');
  const [linkUrl, setLinkUrl] = useState('');
  
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  const removeFile = () => {
    setSelectedFile(null);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const uploadImage = async (file: File) => {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`;
    const filePath = `posts/${user?.id}/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from('community')
      .upload(filePath, file);

    if (uploadError) throw uploadError;

    const { data } = supabase.storage.from('community').getPublicUrl(filePath);
    return data.publicUrl;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description || !user) return;

    setIsSubmitting(true);
    try {
      let finalImageUrl = null;

      if (selectedFile) {
        finalImageUrl = await uploadImage(selectedFile);
      }

      // Get appId from slug
      const { data: appData } = await supabase
        .from('apps')
        .select('id')
        .eq('slug', appConfig.slug)
        .single();

      if (!appData) throw new Error('App not found');

      const result = await createPostAction({
        userId: user.id,
        appId: appData.id,
        title: title || null,
        description,
        postType,
        imageUrl: finalImageUrl,
        linkUrl: linkUrl || null,
      } as any);

      if (result.success) {
        setTitle('');
        setDescription('');
        setLinkUrl('');
        removeFile();
        setIsExpanded(false);
      } else {
        alert('Failed to create post: ' + result.error);
      }
    } catch (err) {
      console.error(err);
      alert('An error occurred during upload or post creation');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="mb-8 overflow-hidden transition-all duration-300 border-[#1A4D6F]/20 bg-[#0F172A]/50 backdrop-blur-sm text-white">
      <CardHeader className="pb-2">
        <CardTitle className="text-xl font-semibold">Share with the Community</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {!isExpanded ? (
            <div 
              onClick={() => setIsExpanded(true)}
              className="p-4 rounded-xl bg-white/5 border border-white/10 text-white/50 cursor-pointer hover:bg-white/10 transition-colors"
            >
              What's on your mind? Share an idea, story, or opportunity...
            </div>
          ) : (
            <>
              <Input
                placeholder="Title (Optional)"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="bg-white/5 border-white/10 text-white placeholder:text-white/30"
              />
              <Textarea
                placeholder="What's on your mind?*"
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="min-h-[120px] bg-white/5 border-white/10 text-white placeholder:text-white/30"
              />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-medium text-white/50 px-1">Post Type</label>
                  <Select value={postType} onValueChange={setPostType}>
                    <SelectTrigger className="bg-white/5 border-white/10">
                      <SelectValue placeholder="Story" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="story">Story</SelectItem>
                      <SelectItem value="idea">Idea</SelectItem>
                      <SelectItem value="event">Event</SelectItem>
                      <SelectItem value="opportunity">Opportunity</SelectItem>
                      <SelectItem value="learning">Learning</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <label className="text-xs font-medium text-white/50 px-1">Attachment</label>
                  <div className="flex gap-2">
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      ref={fileInputRef}
                      onChange={handleFileChange}
                    />
                    <Button
                      type="button"
                      variant="outline"
                      className="w-full bg-white/5 border-white/10 hover:bg-white/10 text-white"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <Upload className="mr-2 h-4 w-4" />
                      Upload Image
                    </Button>
                  </div>
                </div>
              </div>

              {previewUrl && (
                <div className="relative mt-2 rounded-xl overflow-hidden border border-white/10 aspect-video w-full group">
                  <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={removeFile}
                    className="absolute top-2 right-2 p-1.5 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              )}

              <div className="space-y-2">
                <label className="text-xs font-medium text-white/50 px-1">External Link (Optional)</label>
                <div className="relative">
                  <LinkIcon className="absolute left-3 top-2.5 h-4 w-4 text-white/30" />
                  <Input
                    placeholder="https://..."
                    value={linkUrl}
                    onChange={(e) => setLinkUrl(e.target.value)}
                    className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-white/30"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <Button 
                  type="button" 
                  variant="ghost" 
                  onClick={() => {
                    setIsExpanded(false);
                    removeFile();
                  }}
                  className="text-white/70 hover:text-white hover:bg-white/10"
                >
                  Cancel
                </Button>
                <Button 
                  type="submit"
                  disabled={isSubmitting || !description}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white border-0"
                >
                  {isSubmitting ? (
                    'Posting...'
                  ) : (
                    <>
                      <Send className="mr-2 h-4 w-4" />
                      Post
                    </>
                  )}
                </Button>
              </div>
            </>
          )}
        </form>
      </CardContent>
    </Card>
  );
}
