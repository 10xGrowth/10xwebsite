"use client";

import { ChatWidget as SharedChatWidget } from "@platform/llm";
import { chatConfig } from "@/chat-config";

export default function ChatWidget() {
  return <SharedChatWidget config={chatConfig} />;
}
