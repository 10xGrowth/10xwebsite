'use client';

import { notFound } from "next/navigation";
import { ChatPageRoot } from "@platform/llm";
import { chatConfig } from "@/chat-config";
import { appConfig } from "@/config";

export default function ChatPage() {
  if (!appConfig.features?.chat?.enabled) notFound();

  return (
    <ChatPageRoot
      config={chatConfig}
      className="flex-1 max-w-2xl w-full mx-auto px-4 py-6 flex flex-col"
    />
  );
}
