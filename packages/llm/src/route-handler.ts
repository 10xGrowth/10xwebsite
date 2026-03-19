import { NextRequest, NextResponse } from "next/server";
import { getProvider } from "./providers";
import { stripMarkdown } from "./strip-markdown";
import type { ChatRouteConfig } from "./types";

export function createChatRouteHandler(config: ChatRouteConfig) {
  return async function POST(req: NextRequest) {
    try {
      const { messages, userName, aiProvider, aiApiKey } = await req.json();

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

      const personalizedSystem = userName
        ? `${config.systemPrompt}\n\nThe user's name is ${userName}. Address them by name and personalize your advice to their context.`
        : config.systemPrompt;

      const res = await fetch(provider.url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${aiApiKey}`,
        },
        body: JSON.stringify({
          model: provider.model,
          max_tokens: 800,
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

      const data = await res.json();
      const raw = data.choices[0].message.content as string;
      const clean = stripMarkdown(raw);

      return NextResponse.json({ content: clean });
    } catch (err) {
      console.error("Chat API error:", err);
      return NextResponse.json(
        { error: "Internal server error" },
        { status: 500 }
      );
    }
  };
}
