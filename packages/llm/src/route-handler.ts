import { NextRequest, NextResponse } from "next/server";
import { getProvider } from "./providers";
import { stripMarkdown } from "./strip-markdown";
import type { ChatRouteConfig } from "./types";
import { searchKnowledgeAction } from "./rag-service";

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

      const baseSystem = "INTERACTIVE MODE: Before providing a full solution for any vague, broad, or early-stage queries, you must first ask 1-2 clarifying sub-questions to understand the user's goals better. ADVISOR MODE: When answering, first provide expert, personalized advice based on your LLM intelligence. ONLY AFTER giving the core advice, should you mention how to use specific features or sections of the current website to implement that advice. Avoid being purely promotional; be a helpful advisor first. IMPORTANT: Return your response in plain text without any markdown or special formatting. " + config.systemPrompt;
      let personalizedSystem = userName
        ? `${baseSystem}\n\nThe user's name is ${userName}. Address them by name and personalize your advice to their context.`
        : baseSystem;

      const currentAppSlug = appSlug || "sasarjan"; 

      // RAG Logic: Only if using Gemini
      if (aiProvider === "gemini") {
        const lastUserMessage = messages.slice().reverse().find((m: any) => m.role === "user");
        if (lastUserMessage) {
          try {
            const searchRes = await searchKnowledgeAction(lastUserMessage.content, aiApiKey, currentAppSlug);
            if (searchRes.success && searchRes.data && searchRes.data.length > 0) {
              const contextStr = searchRes.data.map((r: any) => r.content).join("\n\n---\n\n");
              personalizedSystem += `\n\n=== VERIFIED KNOWLEDGE ===\nUse this information from the platform to answer accurately:\n${contextStr}`;
            }
          } catch(e) {
            console.error("RAG search failed, proceeding without context", e);
          }
        }
      }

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
        const err = await res.text();
        return NextResponse.json(
          { error: `API error: ${err}` },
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
      console.error("Chat API error:", err);
      return NextResponse.json(
        { error: "Internal server error" },
        { status: 500 }
      );
    }
  };
}
