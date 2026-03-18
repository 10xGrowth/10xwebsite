import React from 'react';
import { supabase } from '@platform/auth';
import { CreatePost } from '@/components/community/CreatePost';
import { PostCard } from '@/components/community/PostCard';
import { inter } from '@/data/fonts';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

async function getPosts() {
  console.log('Server Supabase URL:', process.env.NEXT_PUBLIC_SUPABASE_URL);
  const { data, error } = await supabase
    .from('posts')
    .select(`
      *,
      user:global_profiles!user_id (
        full_name,
        avatar_url
      ),
      likes (id),
      comments (
        id,
        comment_text,
        created_at,
        user:global_profiles!user_id (
          full_name,
          avatar_url
        )
      )
    `)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching posts FULL:', JSON.stringify(error, null, 2));
    console.error('Plain error:', error);
    return [];
  }

  return (data || []).map((post: any) => ({
    ...post,
    user: {
      fullName: post.user?.full_name || 'Anonymous User',
      avatarUrl: post.user?.avatar_url || null,
    },
    likesCount: post.likes?.length || 0,
    comments: (post.comments || []).map((c: any) => ({
      ...c,
      user: {
        fullName: c.user?.full_name || 'Anonymous',
        avatarUrl: c.user?.avatar_url || null
      }
    }))
  }));
}

export default async function CommunityPage() {
  const posts = await getPosts();

  return (
    <div className={`min-h-screen bg-[#0F172A] text-white ${inter.className}`}>
      <Navbar />
      
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-purple-600/10 blur-[120px] rounded-full" />
        <div className="absolute top-[40%] -right-[10%] w-[30%] h-[50%] bg-pink-600/10 blur-[120px] rounded-full" />
      </div>

      <main className="relative pt-32 pb-20 px-6">
        <div className="max-w-3xl mx-auto">
          <header className="mb-12 text-center">
            <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 mb-4">
              Community Feed
            </h1>
            <p className="text-white/60 text-lg max-w-xl mx-auto">
              Connect, share, and grow with the SaSarjan community. Share your stories, ideas, and opportunities.
            </p>
          </header>

          <CreatePost />

          <div className="space-y-8 mt-12">
            {posts.length > 0 ? (
              posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))
            ) : (
              <div className="text-center py-20 bg-white/5 rounded-3xl border border-white/10 border-dashed">
                <p className="text-white/40 italic">Nothing shared yet. Start the conversation!</p>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
