'use server';

import { revalidatePath } from 'next/cache';
import { supabase } from '@platform/auth';
import type { InsertPost, InsertComment, InsertLike } from '@platform/db';

export async function createPostAction(postData: InsertPost) {
  try {
    const { data, error } = await supabase
      .from('posts')
      .insert([postData])
      .select();

    if (error) throw error;
    
    revalidatePath('/community');
    return { success: true, data };
  } catch (error) {
    console.error('Error creating post:', error);
    return { success: false, error: (error as Error).message };
  }
}

export async function addCommentAction(commentData: InsertComment) {
  try {
    const { data, error } = await supabase
      .from('comments')
      .insert([commentData])
      .select();

    if (error) throw error;

    revalidatePath('/community');
    return { success: true, data };
  } catch (error) {
    console.error('Error adding comment:', error);
    return { success: false, error: (error as Error).message };
  }
}

export async function toggleLikeAction(postId: string, userId: string) {
  try {
    // Check if like exists
    const { data: existingLike, error: checkError } = await supabase
      .from('likes')
      .select('id')
      .eq('post_id', postId)
      .eq('user_id', userId)
      .single();

    if (checkError && checkError.code !== 'PGRST116') throw checkError;

    if (existingLike) {
      // Remove like
      const { error: deleteError } = await supabase
        .from('likes')
        .delete()
        .eq('id', existingLike.id);

      if (deleteError) throw deleteError;
    } else {
      // Add like
      const { error: insertError } = await supabase
        .from('likes')
        .insert([{ post_id: postId, user_id: userId }]);

      if (insertError) throw insertError;
    }

    revalidatePath('/community');
    return { success: true };
  } catch (error) {
    console.error('Error toggling like:', error);
    return { success: false, error: (error as Error).message };
  }
}
