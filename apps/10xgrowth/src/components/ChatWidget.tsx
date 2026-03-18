"use client";

import { useState, useRef, useEffect } from "react";
import { callLLM, LLMMessage } from "@/lib/llm";
import { useAuth, useUserProfiles } from "@platform/auth";

const SUGGESTED = [
    "What is 10xGrowth?",
    "How can you help my startup grow?",
    "What is the Growth Operating System?",
    "How does WhatsApp Growth Engine work?",
];

export default function ChatWidget() {
    const { user } = useAuth();
    const { profiles, updateProfile, refetch } = useUserProfiles();

    const profile = profiles?.find((p) => p.isPrimary) || profiles?.[0];
    const _dbProvider = profile?.metadata?.aiProvider as string | undefined;
    const _dbKey = profile?.metadata?.aiApiKey as string | undefined;

    const [localProvider, setLocalProvider] = useState<string | null>(null);
    const [localKey, setLocalKey] = useState<string | null>(null);

    useEffect(() => {
        setLocalProvider(localStorage.getItem("10xgrowth_aiProvider"));
        setLocalKey(localStorage.getItem("10xgrowth_aiApiKey"));
    }, []);

    const aiProvider = _dbProvider || localProvider;
    const aiApiKey = _dbKey || localKey;

    const [open, setOpen] = useState(false);
    const [msgs, setMsgs] = useState<LLMMessage[]>([]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const endRef = useRef<HTMLDivElement>(null);

    // Settings form state
    const [showSettings, setShowSettings] = useState(false);
    const [tempProvider, setTempProvider] = useState("groq");
    const [tempKey, setTempKey] = useState("");
    const [saving, setSaving] = useState(false);

    // If chat is opened and no API key exists, show settings instantly
    useEffect(() => {
        if (open && (!aiProvider || !aiApiKey)) {
            setShowSettings(true);
        } else if (open && aiProvider && aiApiKey) {
            setShowSettings(false);
        }
    }, [open, aiProvider, aiApiKey]);

    useEffect(() => {
        endRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [msgs]);

    const userName = user
        ? user.user_metadata?.full_name || user.email?.split("@")[0] || ""
        : "";

    // Generate static response based on user input
    function getStaticResponse(query: string): string {
        const q = query.toLowerCase();
        if (q.includes("what is") || q.includes("10xgrowth")) {
            return "10xGrowth helps businesses scale using AI, automation, and growth systems. We specialize in Zoho Business OS, WhatsApp engines, and performance marketing.";
        } else if (q.includes("grow") || q.includes("startup") || q.includes("help")) {
            return "We help startups and SMEs grow 10x using proven growth operating systems. To get a personalized growth roadmap, please log in and connect your AI API key.";
        } else {
            return "To get personalized AI growth advice, please log in and configure your AI API key. I am happy to help you scale your business once you are set up!";
        }
    }

    async function send(text?: string) {
        const message = (text || input).trim();
        if (!message || loading) return;

        // If not logged in, provide a static response
        if (!user) {
            const next: LLMMessage[] = [...msgs, { role: "user", content: message }];
            setMsgs(next);
            setInput("");
            setLoading(true);

            setTimeout(() => {
                const reply = getStaticResponse(message);
                setMsgs([...next, { role: "assistant", content: reply }]);
                setLoading(false);
            }, 600); // Simulate typing delay
            return;
        }

        if (!aiProvider || !aiApiKey) {
            setShowSettings(true);
            return;
        }

        const next: LLMMessage[] = [...msgs, { role: "user", content: message }];
        setMsgs(next);
        setInput("");
        setLoading(true);

        try {
            const reply = await callLLM(next, {
                userName,
                aiProvider,
                aiApiKey,
            });
            setMsgs([...next, { role: "assistant", content: reply }]);
        } catch (err: any) {
            // Check if it's an auth/quota error from the API
            const errorMsg = err.message || "";
            if (errorMsg.includes("401") || errorMsg.includes("429") || errorMsg.includes("Unauthorized") || errorMsg.includes("Missing AI Provider")) {
                setMsgs([
                    ...next,
                    { role: "assistant", content: "Your AI API key is invalid or has exceeded its quota. Please update your API key." },
                ]);
                setShowSettings(true);
            } else {
                setMsgs([
                    ...next,
                    { role: "assistant", content: "Something went wrong. Please try again." },
                ]);
            }
        } finally {
            setLoading(false);
        }
    }

    async function saveSettings(e: React.FormEvent) {
        e.preventDefault();
        setSaving(true);
        
        try {
            if (profile) {
                await updateProfile(profile.id, {
                    metadata: {
                        ...((profile.metadata as Record<string, unknown>) || {}),
                        aiProvider: tempProvider,
                        aiApiKey: tempKey,
                    },
                });
                await refetch();
            } else {
                // Fallback for users missing an app profile
                localStorage.setItem("10xgrowth_aiProvider", tempProvider);
                localStorage.setItem("10xgrowth_aiApiKey", tempKey);
                setLocalProvider(tempProvider);
                setLocalKey(tempKey);
            }
        } catch (err) {
            console.error("Failed to save settings", err);
        } finally {
            setSaving(false);
            setShowSettings(false);
        }
        
        
        // Add a system welcome message if first time
        if (msgs.length === 0) {
           // Do nothing, the normal greeting will show
        }
    }

    const greeting = user && userName
        ? `Hi ${userName}! I'm your 10xGrowth AI advisor. Ask me anything about growing your business or how 10xGrowth can help you.`
        : `Hi! I'm your 10xGrowth AI advisor. Ask me anything about growth, or log in to get personalized AI advice.`;

    return (
        <>
            {/* Floating button */}
            <button
                onClick={() => setOpen(!open)}
                aria-label="Open AI Chat"
                className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#68A6D2] text-white rounded-full shadow-xl text-xs font-bold hover:bg-[#5893BD] active:scale-95 transition-all duration-200 flex items-center justify-center"
            >
                {open ? (
                    <span className="text-lg">✕</span>
                ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>
                        <path d="M8 12h.01"/>
                        <path d="M12 12h.01"/>
                        <path d="M16 12h.01"/>
                    </svg>
                )}
            </button>

            {/* Chat panel */}
            {open && (
                <div className="fixed bottom-24 right-6 z-50 w-80 h-[460px] bg-white rounded-2xl shadow-2xl flex flex-col border border-gray-200 overflow-hidden">
                    
                    {/* Header */}
                    <div className="bg-blue-600 text-white px-4 py-3 flex-shrink-0 flex justify-between items-center">
                        <div>
                            <p className="text-sm font-semibold">10xGrowth AI Advisor</p>
                            <p className="text-xs opacity-75">
                                {!user ? "Log in for AI" : (aiProvider ? "Always online" : "Setup Required")}
                            </p>
                        </div>
                        {user && aiProvider && aiApiKey && (
                            <button 
                                onClick={() => setShowSettings(!showSettings)}
                                className="text-xs hover:bg-white/20 px-2 py-1 rounded transition-colors"
                            >
                                ⚙️
                            </button>
                        )}
                    </div>

                    {showSettings && user ? (
                        /* Settings Screen */
                        <form onSubmit={saveSettings} className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
                            <div>
                                <h3 className="text-sm font-semibold text-gray-800">Configure AI Provider</h3>
                                <p className="text-xs text-gray-500 mt-1">
                                    Bring your own API key to use the 10xGrowth chatbot. We don't store it on our servers, it remains in your profile.
                                </p>
                            </div>

                            <div className="space-y-3">
                                <label className="block">
                                    <span className="text-xs font-medium text-gray-700">AI Provider</span>
                                    <select 
                                        value={tempProvider} 
                                        onChange={(e) => setTempProvider(e.target.value)}
                                        className="mt-1 block w-full text-xs border border-gray-200 rounded-lg px-3 py-2 bg-white"
                                    >
                                        <option value="groq">Groq (Recommended)</option>
                                        <option value="gemini">Google Gemini</option>
                                        <option value="openai">OpenAI</option>
                                        <option value="openrouter">OpenRouter</option>
                                    </select>
                                </label>

                                <label className="block">
                                    <span className="text-xs font-medium text-gray-700">API Key</span>
                                    <input 
                                        type="password"
                                        required
                                        value={tempKey}
                                        onChange={(e) => setTempKey(e.target.value)}
                                        placeholder={`Enter your ${tempProvider} API Key`}
                                        className="mt-1 block w-full text-xs border border-gray-200 rounded-lg px-3 py-2"
                                    />
                                    <p className="mt-1 text-[10px] text-gray-500">
                                        {tempProvider === "groq" && "Get a free key from console.groq.com"}
                                        {tempProvider === "gemini" && "Get a free key from aistudio.google.com"}
                                        {tempProvider === "openai" && "Get an API key from platform.openai.com"}
                                        {tempProvider === "openrouter" && "Get an API key from openrouter.ai"}
                                    </p>
                                </label>
                            </div>

                            <div className="mt-auto">
                                <button 
                                    type="submit" 
                                    disabled={saving || !tempKey}
                                    className="w-full bg-blue-600 text-white px-3 py-2 rounded-lg text-xs font-medium disabled:opacity-50"
                                >
                                    {saving ? "Saving..." : "Save API Key"}
                                </button>
                                {aiProvider && aiApiKey && (
                                    <button 
                                        type="button"
                                        onClick={() => setShowSettings(false)}
                                        className="w-full mt-2 bg-gray-100 text-gray-700 px-3 py-2 rounded-lg text-xs font-medium"
                                    >
                                        Cancel
                                    </button>
                                )}
                            </div>
                        </form>
                    ) : (
                        /* Chat Screen */
                        <>
                            <div className="flex-1 overflow-y-auto p-3 space-y-2">
                                <div className="bg-gray-100 text-gray-800 px-3 py-2 rounded-xl rounded-tl-none max-w-[88%] text-xs leading-relaxed">
                                    {greeting}
                                </div>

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

                                {msgs.map((m, i) => (
                                    <div
                                        key={i}
                                        className={`px-3 py-2 rounded-xl max-w-[88%] text-xs leading-relaxed ${m.role === "user"
                                                ? "bg-[#68A6D2] text-white ml-auto rounded-tr-none"
                                                : "bg-gray-100 text-gray-800 rounded-tl-none"
                                            }`}
                                    >
                                        {m.content}
                                    </div>
                                ))}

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
                                    className="bg-[#68A6D2] text-white px-3 py-2 rounded-xl text-xs font-medium disabled:opacity-40 hover:bg-[#5893BD] transition-colors"
                                >
                                    ↑
                                </button>
                            </div>
                        </>
                    )}
                </div>
            )}
        </>
    );
}