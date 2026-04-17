import { NextRequest, NextResponse } from "next/server";
import { getProvider } from "./providers";
import { searchKnowledgeAction } from "./rag-service";
import { db, apps } from "@platform/db/server";
import { eq } from "drizzle-orm";
import type { ChatRouteConfig } from "./types";

export function createChatRouteHandler(config: ChatRouteConfig) {
  return async function POST(req: NextRequest) {
    try {
      const { messages, userName, aiProvider, aiApiKey, appSlug } = await req.json();

      if (!aiProvider || !aiApiKey) {
        return NextResponse.json(
          { error: "Missing AI Provider or API Key in user profile." },
          { status: 401 }
        );
      }

      const provider = getProvider(aiProvider);
      if (!provider) {
        return NextResponse.json(
          { error: "Unsupported AI Provider." },
          { status: 400 }
        );
      }

      let contextText = "";
      if (appSlug && aiApiKey) {
        // Guard: Check if DB is initialized
        if (!db) {
          console.error("[ChatAPI] Database client is not initialized. Check your DATABASE_URL.");
          return NextResponse.json(
            { error: "Internal server error: Database connection unavailable." },
            { status: 500 }
          );
        }

        // Resolve slug to ID
        const targetApp = await db.query.apps.findFirst({ where: eq(apps.slug, appSlug) });
        if (targetApp) {
          const lastUserMsg = messages.filter((m: any) => m.role === "user").pop();
          if (lastUserMsg) {
            try {
              const searchRes = await searchKnowledgeAction(lastUserMsg.content, aiApiKey, targetApp.id);
              if (searchRes.success && searchRes.data && searchRes.data.length > 0) {
                contextText = "\n\nRELEVANT PLATFORM INFO FOUND IN YOUR DATABASE:\n" + 
                  searchRes.data.map((d: any) => `[Source: ${d.sourceType}] ${d.content}`).join("\n---\n");
              }
            } catch (searchErr) {
              console.error("[ChatAPI] RAG search failed:", searchErr);
              // Continue without RAG context rather than crashing
            }
          }
        }
      }

      const baseSystem = "INTERACTIVE MODE: Before providing a full solution for any vague, broad, or early-stage queries, you must first ask 1-2 clarifying sub-questions to understand the user's goals better. ADVISOR MODE: When answering, first provide expert, personalized advice based on your LLM intelligence. ONLY AFTER giving the core advice, should you mention how to use specific features or sections of the current website to implement that advice. Avoid being purely promotional; be a helpful advisor first. IMPORTANT: Return your response in plain text without any markdown or special formatting. " + config.systemPrompt + contextText;
      const personalizedSystem = userName
        ? `${baseSystem}\n\nThe user's name is ${userName}. Address them by name and personalize your advice to their context.`
        : baseSystem;

      console.log(`[ChatAPI] Calling ${aiProvider} for user: ${userName || 'Guest'}`);

      const res = await fetch(provider.url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${aiApiKey}`,
        },
        body: JSON.stringify({
          model: provider.model,
          max_tokens: 800,
          stream: true,
          messages: [
            { role: "system", content: personalizedSystem },
            ...messages,
          ],
        }),
      });

      if (!res.ok) {
        const errText = await res.text();
        console.error(`[ChatAPI] ${aiProvider} returned error:`, res.status, errText);
        return NextResponse.json(
          { error: `API error from ${aiProvider}: ${errText}` },
          { status: res.status }
        );
      }

      // Return the ReadableStream directly for SSE
      return new Response(res.body, {
        headers: {
          "Content-Type": "text/event-stream",
          "Cache-Control": "no-cache",
          "Connection": "keep-alive",
        },
      });
    } catch (err) {
      console.error("[ChatAPI] Panic catch:", err);
      return NextResponse.json(
        { error: "Internal server error" },
        { status: 500 }
      );
    }

  };
}
