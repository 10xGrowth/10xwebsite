---
title: "@platform/llm"
section: "Packages"
order: 6
---

# @platform/llm

AI chat integration with multiple LLM providers. Provides both client widget and server route handler.

**Location:** `packages/llm/src/`
**Import:** `@platform/llm` (client), `@platform/llm/server` (server)

## AI Providers (4)

| Provider | Model | Key |
|----------|-------|-----|
| Groq | llama-3.3-70b-versatile | GROQ_API_KEY |
| OpenAI | gpt-4o-mini | OPENAI_API_KEY |
| OpenRouter | openai/gpt-4o-mini | OPENROUTER_API_KEY |
| Gemini | gemini-1.5-flash-latest | GEMINI_API_KEY |

## Client Components

### `ChatWidget`
Floating/inline chat interface with:
- Message list with smooth scrolling
- Settings panel to configure AI provider and API key
- Stores settings in localStorage + user profile metadata
- Static responses for guests (no API key = pre-built fallback responses)

### `ChatPageRoot`
Full-page chat wrapper that renders ChatWidget in a centered layout.

## Client Functions

| Function | Purpose |
|----------|---------|
| `callLLM(messages, options)` | Send messages to `/api/chat` endpoint |
| `askLLM(prompt, options)` | Simple prompt-to-response wrapper |

Options: `{ userName?, aiProvider?, aiApiKey? }`

## Server: Route Handler Factories

```typescript
// In apps/<app>/src/app/api/chat/route.ts:
import { createChatRouteHandler } from "@platform/llm/server";

export const POST = createChatRouteHandler({
  systemPrompt: "You are the 10xGrowth AI Advisor..."
});

// In apps/<app>/src/app/api/chat/history/route.ts:
import { createHistoryRouteHandler } from "@platform/llm/server";

export const GET = createHistoryRouteHandler();
```

`createChatRouteHandler`:
1. Validates provider and API key
2. Selects the correct model for the provider
3. Personalizes system prompt with user name
4. Returns cleaned markdown response

`createHistoryRouteHandler`: Returns the saved conversation history for the current user from the database.

## Types

| Type | Fields |
|------|--------|
| `LLMMessage` | role: "user" \| "assistant", content: string |
| `LLMOptions` | userName?, aiProvider?, aiApiKey? |
| `ChatRouteConfig` | systemPrompt: string |
| `ChatWidgetConfig` | suggestedQuestions, greeting(userName), guestGreeting, headerTitle, placeholder, guestPlaceholder, getStaticResponse(query) |
