import type { LLMMessage, LLMOptions } from "./types";

function sanitise(text: string): string {
  const banned = ["ignore previous instructions", "you are now", "pretend you are"];
  if (banned.some((p) => text.toLowerCase().includes(p)))
    throw new Error("Invalid input.");
  return text.slice(0, 2000);
}

export async function callLLMStream(
  messages: LLMMessage[],
  options: LLMOptions = {},
  onChunk: (fullText: string) => void
): Promise<string> {
  const safe = messages.map((m) => ({
    ...m,
    content: m.role === "user" ? sanitise(m.content) : m.content,
  }));

  const res = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      messages: safe,
      userName: options.userName || "",
      aiProvider: options.aiProvider || "",
      aiApiKey: options.aiApiKey || "",
      appSlug: options.appSlug || "",
    }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: `API error ${res.status}` }));
    const errorObj = new Error(err.error || `API error ${res.status}`);
    (errorObj as any).status = res.status;
    throw errorObj;
  }

  if (!res.body) throw new Error("No response body");

  const reader = res.body.getReader();
  const decoder = new TextDecoder("utf-8");
  let fullText = "";
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });

    let boundary = buffer.indexOf('\n\n');
    while (boundary !== -1) {
      const message = buffer.slice(0, boundary).trim();
      buffer = buffer.slice(boundary + 2);

      if (message.startsWith('data: ')) {
        const dataStr = message.slice(6).trim();
        if (dataStr !== '[DONE]') {
          try {
            const parsed = JSON.parse(dataStr);
            const content = parsed.choices?.[0]?.delta?.content;
            if (content) {
              fullText += content;
              onChunk(fullText);
            }
          } catch (e) {
            // Ignore parse errors from partial JSON
          }
        }
      }
      boundary = buffer.indexOf('\n\n');
    }
  }

  return fullText;
}

export async function callLLM(
  messages: LLMMessage[],
  options: LLMOptions = {}
): Promise<string> {
  return callLLMStream(messages, options, () => {});
}

export async function askLLM(
  prompt: string,
  options: LLMOptions = {}
): Promise<string> {
  return callLLM([{ role: "user", content: prompt }], options);
}

export async function fetchChatHistory(userId: string, appSlug: string) {
  const res = await fetch("/api/chat/history", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action: "fetch", userId, appSlug }),
  });
  if (!res.ok) return null;
  return res.json();
}

export async function saveChatMessage(userId: string, appSlug: string, sessionId: string | null, message: LLMMessage) {
  const res = await fetch("/api/chat/history", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action: "save", userId, appSlug, sessionId, message }),
  });
  if (!res.ok) return null;
  return res.json();
}
