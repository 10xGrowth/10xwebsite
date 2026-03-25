'use client';

import { ChatWidget as SharedChatWidget } from "@platform/llm";
import { chatConfig } from "@/chat-config";
import { Navigation } from "@/components/Navigation";

export default function ChatPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navigation />
      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center bg-background min-h-[70vh]">
        <div className="max-w-md space-y-4">
          <h1 className="text-3xl font-bold text-foreground font-display">AI Assistant</h1>
          <p className="text-muted-foreground">
            Our AI assistant is here to help you navigate {chatConfig.headerTitle} and answer your questions.
          </p>
          <div className="p-4 bg-muted/30 rounded-2xl border border-border mt-8">
            <p className="text-sm font-medium">To start chatting, click the floating icon at the bottom right corner of your screen.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
