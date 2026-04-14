---
title: "LLM Backlog"
updated: "2026-04-05"
---

# LLM Backlog

## High Priority

### Streaming Responses
- **Priority:** high
- **Status:** not-started
- **Description:** Current LLM responses are non-streaming (wait for full response). Add SSE streaming for better UX.
- **Scope:** `packages/llm/src/route-handler.ts`, `packages/llm/src/components/ChatWidget.tsx`

## Medium Priority

### Conversation History Persistence
- **Priority:** medium
- **Status:** not-started
- **Description:** Chat history is lost on page refresh. Persist conversations to database or localStorage.
- **Scope:** `packages/llm/src/components/ChatWidget.tsx`, possibly `packages/db/src/schema.ts`

### Usage Tracking & Limits
- **Priority:** medium
- **Status:** not-started
- **Description:** Track LLM usage per user. The wallet system exists but isn't connected to LLM calls. Deduct credits per message.
- **Scope:** `packages/llm/src/route-handler.ts`, `packages/auth/src/use-wallet.ts`

### Per-App System Prompts
- **Priority:** medium
- **Status:** not-started
- **Description:** Each app defines its own system prompt in the chat route. Consider moving system prompt config to AppConfig for consistency.
- **Scope:** `packages/config/src/types.ts`, `packages/llm/`

## Low Priority

### Model Switching UI
- **Priority:** low
- **Status:** not-started
- **Description:** Allow users to switch between AI models in the chat settings panel. Currently provider selection exists but model is fixed per provider.
- **Scope:** `packages/llm/src/components/ChatWidget.tsx`
