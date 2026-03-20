'use client';

import { ChatWidget as SharedChatWidget } from "@platform/llm";
import { chatConfig } from "@/chat-config";
import { Navigation } from "@/components/Navigation";

export default function ChatPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navigation />
      <div className="flex-1 max-w-2xl w-full mx-auto px-4 py-6 flex flex-col" style={{ height: 'calc(100vh - 64px)' }}>
        <SharedChatWidget config={chatConfig} variant="inline" />
      </div>
    </div>
  );
}
