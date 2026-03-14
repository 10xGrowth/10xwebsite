"use client";

import { useState, useRef, useEffect } from "react";
import { callLLM, LLMMessage } from "@/lib/llm";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

const SUGGESTED = [
    "What is 10xGrowth?",
    "How can you help my startup grow?",
    "What is the Growth Operating System?",
    "How does WhatsApp Growth Engine work?",
];

export default function ChatWidget() {
    const [open, setOpen] = useState(false);
    const [msgs, setMsgs] = useState<LLMMessage[]>([]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const [userName, setUserName] = useState("");
    const endRef = useRef<HTMLDivElement>(null);

    // Get logged-in user from Supabase for personalization
    useEffect(() => {
        supabase.auth.getSession().then(({ data: { session } }) => {
            if (session?.user) {
                const name =
                    session.user.user_metadata?.full_name ||
                    session.user.email?.split("@")[0] ||
                    "";
                setUserName(name);
            }
        });
    }, []);

    useEffect(() => {
        endRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [msgs]);

    async function send(text?: string) {
        const message = (text || input).trim();
        if (!message || loading) return;

        const next: LLMMessage[] = [...msgs, { role: "user", content: message }];
        setMsgs(next);
        setInput("");
        setLoading(true);

        try {
            const reply = await callLLM(next, { userName });
            setMsgs([...next, { role: "assistant", content: reply }]);
        } catch {
            setMsgs([
                ...next,
                { role: "assistant", content: "Something went wrong. Please try again." },
            ]);
        } finally {
            setLoading(false);
        }
    }

    const greeting = userName
        ? `Hi ${userName}! I'm your 10xGrowth AI advisor. Ask me anything about growing your business or how 10xGrowth can help you.`
        : `Hi! I'm your 10xGrowth AI advisor. Ask me anything about growing your business or how 10xGrowth works.`;

    return (
        <>
            {/* Floating button */}
            <button
                onClick={() => setOpen(!open)}
                aria-label="Open AI Chat"
                className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-blue-600 text-white rounded-full shadow-xl text-xs font-bold hover:bg-blue-700 active:scale-95 transition-all duration-200 flex items-center justify-center"
            >
                {open ? (
                    <span className="text-lg">✕</span>
                ) : (
                    <span className="text-xs font-bold leading-tight text-center">
                        10x<br />AI
                    </span>
                )}
            </button>

            {/* Chat panel */}
            {open && (
                <div className="fixed bottom-24 right-6 z-50 w-80 h-[460px] bg-white rounded-2xl shadow-2xl flex flex-col border border-gray-200 overflow-hidden">

                    {/* Header */}
                    <div className="bg-blue-600 text-white px-4 py-3 flex-shrink-0">
                        <p className="text-sm font-semibold">10xGrowth AI Advisor</p>
                        <p className="text-xs opacity-75">Powered by Groq · Always online</p>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto p-3 space-y-2">

                        {/* Greeting bubble */}
                        <div className="bg-gray-100 text-gray-800 px-3 py-2 rounded-xl rounded-tl-none max-w-[88%] text-xs leading-relaxed">
                            {greeting}
                        </div>

                        {/* Suggested questions — only before first message */}
                        {msgs.length === 0 && (
                            <div className="space-y-1 pt-1">
                                {SUGGESTED.map((q) => (
                                    <button
                                        key={q}
                                        onClick={() => send(q)}
                                        className="w-full text-left text-xs text-blue-700 bg-blue-50 hover:bg-blue-100 px-3 py-2 rounded-lg border border-blue-100 transition-colors"
                                    >
                                        {q}
                                    </button>
                                ))}
                            </div>
                        )}

                        {/* Conversation */}
                        {msgs.map((m, i) => (
                            <div
                                key={i}
                                className={`px-3 py-2 rounded-xl max-w-[88%] text-xs leading-relaxed ${m.role === "user"
                                        ? "bg-blue-600 text-white ml-auto rounded-tr-none"
                                        : "bg-gray-100 text-gray-800 rounded-tl-none"
                                    }`}
                            >
                                {m.content}
                            </div>
                        ))}

                        {/* Loading indicator */}
                        {loading && (
                            <div className="bg-gray-100 px-3 py-2 rounded-xl rounded-tl-none max-w-[88%]">
                                <div className="flex gap-1 items-center">
                                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0ms]" />
                                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:150ms]" />
                                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:300ms]" />
                                </div>
                            </div>
                        )}

                        <div ref={endRef} />
                    </div>

                    {/* Input */}
                    <div className="p-2 border-t border-gray-100 flex gap-2 flex-shrink-0 bg-white">
                        <input
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && send()}
                            placeholder="Ask about growth, services..."
                            disabled={loading}
                            className="flex-1 text-xs border border-gray-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
                        />
                        <button
                            onClick={() => send()}
                            disabled={loading || !input.trim()}
                            className="bg-blue-600 text-white px-3 py-2 rounded-xl text-xs font-medium disabled:opacity-40 hover:bg-blue-700 transition-colors"
                        >
                            ↑
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}