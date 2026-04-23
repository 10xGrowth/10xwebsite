import { NextRequest, NextResponse } from "next/server";
import { getProvider } from "./providers";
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

      const baseSystem = "INTERACTIVE MODE: Before providing a full solution for any vague, broad, or early-stage queries, you must first ask 1-2 clarifying sub-questions to understand the user's goals better. ADVISOR MODE: When answering, first provide expert, personalized advice based on your LLM intelligence. ONLY AFTER giving the core advice, should you mention how to use specific features or sections of the current website to implement that advice. Avoid being purely promotional; be a helpful advisor first. IMPORTANT: Return your response in plain text without any markdown or special formatting. " + config.systemPrompt;
      const personalizedSystem = userName
        ? `${baseSystem}\n\nThe user's name is ${userName}. Address them by name and personalize your advice to their context.`
        : baseSystem;

      console.log(`[ChatAPI] Calling ${aiProvider} for user: ${userName || 'Guest'}`);

      const isGemini = aiProvider.startsWith('gemini') || provider.url.includes("generativelanguage.googleapis.com");
      
      let fetchUrl = provider.url;
      let fetchHeaders: Record<string, string> = { "Content-Type": "application/json" };
      let fetchBody: any = {};

      if (isGemini) {
        // Use Native Gemini API structure for better stability
        // We convert the OpenAI-style URL to the native streaming URL if needed
        const model = provider.model;
        fetchUrl = `https://generativelanguage.googleapis.com/v1beta/models/${model}:streamGenerateContent?alt=sse&key=${aiApiKey}`;
        
        // Map messages to Gemini format
        const contents = messages.map((m: any, idx: number) => {
          let text = m.content;
          // If it's the first message, prepend the system prompt since v1 doesn't support systemInstruction well
          if (idx === 0) {
            text = `SYSTEM INSTRUCTIONS:\n${personalizedSystem}\n\nUSER MESSAGE:\n${m.content}`;
          }
          
          return {
            role: m.role === "assistant" ? "model" : "user",
            parts: [{ text }]
          };
        });

        fetchBody = {
          contents,
          generationConfig: {
            maxOutputTokens: 800,
            temperature: 0.7,
          }
        };
      } else {
        // Standard OpenAI-compatible format
        fetchHeaders["Authorization"] = `Bearer ${aiApiKey}`;
        fetchBody = {
          model: provider.model,
          max_tokens: 800,
          stream: true,
          messages: [
            { role: "system", content: personalizedSystem },
            ...messages,
          ],
        };
      }

      console.log(`[ChatAPI] Calling ${aiProvider} (${isGemini ? 'Native' : 'OpenAI'}) for user: ${userName || 'Guest'}`);

      const res = await fetch(fetchUrl, {
        method: "POST",
        headers: fetchHeaders,
        body: JSON.stringify(fetchBody),
      });

      if (!res.ok) {
        const errText = await res.text();
        let errorMessage = errText;
        try {
          const errJson = JSON.parse(errText);
          errorMessage = errJson.error?.message || errJson.message || errText;
          if (errJson.error?.details) {
            errorMessage += " (Details: " + JSON.stringify(errJson.error.details) + ")";
          }
        } catch (e) {
          // Keep raw text if not JSON
        }
        
        console.error(`[ChatAPI] ${aiProvider} returned error:`, res.status, errorMessage);
        return NextResponse.json(
          { error: `API error from ${aiProvider}: ${errorMessage}` },
          { status: res.status }
        );
      }

      // Handle streaming transformation for Gemini native to OpenAI format
      if (isGemini) {
        const encoder = new TextEncoder();
        const decoder = new TextDecoder();
        
        const transformStream = new TransformStream({
          transform(chunk, controller) {
            const text = decoder.decode(chunk);
            const lines = text.split('\n');
            
            for (const line of lines) {
              if (line.trim().startsWith('data: ')) {
                try {
                  const jsonStr = line.replace('data: ', '').trim();
                  if (!jsonStr) continue;
                  
                  const geminiJson = JSON.parse(jsonStr);
                  const content = geminiJson.candidates?.[0]?.content?.parts?.[0]?.text || "";
                  
                  if (content) {
                    const openaiChunk = {
                      choices: [{ delta: { content } }]
                    };
                    controller.enqueue(encoder.encode(`data: ${JSON.stringify(openaiChunk)}\n\n`));
                  }
                } catch (e) {
                  // Skip invalid JSON or fragments
                }
              }
            }
          }
        });

        const transformedStream = res.body?.pipeThrough(transformStream);
        return new Response(transformedStream, {
          headers: {
            "Content-Type": "text/event-stream",
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
          },
        });
      }

      // Return the ReadableStream directly for standard OpenAI providers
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
