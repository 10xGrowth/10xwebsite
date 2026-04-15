'use server';

import { db, aiKnowledge, posts, circles, apps } from '@platform/db/server';
import { eq, sql, cosineDistance, isNotNull } from 'drizzle-orm';
import { getProvider } from './providers';

// Use Google Gemini API for generating vectors
export async function getGeminiEmbedding(text: string, apiKey: string): Promise<number[]> {
  const config = getProvider('embedding');
  if (!config) throw new Error("Embedding configuration not found");

  const response = await fetch(
    `${config.url}:embedContent?key=${apiKey}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: config.model,
        content: {
          parts: [{ text }],
        },
        outputDimensionality: 768,
      }),
    }
  );

  if (!response.ok) {
    throw new Error(`Gemini embedding failed: ${await response.text()}`);
  }

  const data = await response.json();
  return data.embedding.values; // Returns an array of 768 numbers
}

export async function getGeminiBatchEmbeddings(texts: string[], apiKey: string): Promise<number[][]> {
  const config = getProvider('embedding');
  if (!config) throw new Error("Embedding configuration not found");

  const response = await fetch(
    `${config.url}:batchEmbedContents?key=${apiKey}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        requests: texts.map(text => ({
          model: config.model,
          content: { parts: [{ text }] },
          outputDimensionality: 768,
        }))
      }),
    }
  );

  if (!response.ok) {
    throw new Error(`Gemini batch embedding failed: ${await response.text()}`);
  }

  const data = await response.json();
  return data.embeddings.map((e: any) => e.values);
}

export async function searchKnowledgeAction(query: string, apiKey: string, appId: string, limit = 5) {
  try {
    const embedding = await getGeminiEmbedding(query, apiKey);
    
    // We convert the array into the pgvector format '[0.1, 0.2, ...]'
    const embeddingVectorStr = `[${embedding.join(',')}]`;

    // Perform cosine distance search
    const results = await db.select({
      id: aiKnowledge.id,
      sourceType: aiKnowledge.sourceType,
      content: aiKnowledge.content,
      similarity: sql<number>`1 - (${cosineDistance(aiKnowledge.embedding, embeddingVectorStr)})`
    })
    .from(aiKnowledge)
    .where(eq(aiKnowledge.appId, appId))
    // Order by exact similarity
    .orderBy(cosineDistance(aiKnowledge.embedding, embeddingVectorStr))
    .limit(limit);

    return { success: true, data: results };
  } catch (error) {
    console.error('Error during vector search:', error);
    return { success: false, error: (error as Error).message };
  }
}

export async function ingestTextAction(
  text: string, 
  apiKey: string, 
  appId: string, 
  sourceType: string, 
  sourceId: string
) {
  try {
    const embedding = await getGeminiEmbedding(text, apiKey);
    const embeddingVectorStr = `[${embedding.join(',')}]`;
    
    await db.insert(aiKnowledge).values({
      appId,
      sourceType,
      sourceId,
      content: text,
      // Pass the array directly to drizzle
      embedding,
    });

    return { success: true };
  } catch (err) {
    console.error('Error ingesting knowledge:', err);
    return { success: false, error: (err as Error).message };
  }
}

export interface SyncItem {
  sourceType: string;
  sourceId: string;
  content: string;
}

export async function syncAllKnowledgeAction(apiKey: string, appSlug: string) {
  try {
    const targetApp = await db.query.apps.findFirst({ where: eq(apps.slug, appSlug) });
    if (!targetApp) throw new Error("App context not found");
    const appId = targetApp.id;

    // 1. Clear existing knowledge for this app to avoid duplicates
    await db.delete(aiKnowledge).where(eq(aiKnowledge.appId, appId));

    const items: SyncItem[] = [];

    // 2. Fetch all circles
    const allCircles = await db.select().from(circles).where(eq(circles.appId, appId));
    for (const c of allCircles) {
      if (c.title && c.description) {
        items.push({
          sourceType: 'circle',
          sourceId: c.id,
          content: `Circle Topic: ${c.title}\nDescription: ${c.description}\nCategory: ${c.category}\nStatus: ${c.status}`
        });
      }
    }

    // 3. Fetch all posts
    const allPosts = await db.select().from(posts).where(eq(posts.appId, appId));
    for (const p of allPosts) {
      if ((p.title || p.description) && p.visibility === 'public') {
        items.push({
          sourceType: 'post',
          sourceId: p.id,
          content: `Post Topic: ${p.title || 'Update'}\nDescription: ${p.description}\nType: ${p.postType}`
        });
      }
    }

    let count = 0;
    const batchSize = 30; // Safer limit for free tier

    for (let i = 0; i < items.length; i += batchSize) {
      const batch = items.slice(i, i + batchSize);
      const texts = batch.map(item => item.content);
      
      const embeddings = await getGeminiBatchEmbeddings(texts, apiKey);
      
      const insertData = batch.map((item, index) => ({
        appId,
        sourceType: item.sourceType,
        sourceId: item.sourceId,
        content: item.content,
        embedding: embeddings[index],
      }));

      if (insertData.length > 0) {
        await db.insert(aiKnowledge).values(insertData);
      }
      
      count += batch.length;
      
      // Delay to avoid hitting rate limits across multiple batches
      if (i + batchSize < items.length) {
        await new Promise(resolve => setTimeout(resolve, 5000));
      }
    }

    return { success: true, message: `Successfully synchronized ${count} items.` };
  } catch (e: any) {
    console.error('Failed to sync knowledge:', e);
    return { success: false, error: e.message };
  }
}

