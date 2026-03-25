"use client";

import { useState, useRef, useEffect } from "react";
import { callLLM } from "./client";
import type { LLMMessage, ChatWidgetConfig } from "./types";
import { useAuth, useUserProfiles } from "@platform/auth";
import { useAppConfig } from "@platform/config";

export function ChatWidget({ config, variant = 'floating' }: { config: ChatWidgetConfig; variant?: 'floating' | 'inline' }) {
  const inline = variant === 'inline';
  const { user } = useAuth();
  const { profiles, updateProfile, refetch } = useUserProfiles();
  const appConfig = useAppConfig();
  const storagePrefix = appConfig.slug;

  const profile = profiles?.find((p) => p.isPrimary) || profiles?.[0];
  const _dbProvider = profile?.metadata?.aiProvider as string | undefined;
  const _dbKey = profile?.metadata?.aiApiKey as string | undefined;

  const [localProvider, setLocalProvider] = useState<string | null>(null);
  const [localKey, setLocalKey] = useState<string | null>(null);

  useEffect(() => {
    setLocalProvider(localStorage.getItem(`${storagePrefix}_aiProvider`));
    setLocalKey(localStorage.getItem(`${storagePrefix}_aiApiKey`));
  }, [storagePrefix]);

  const aiProvider = _dbProvider || localProvider;
  const aiApiKey = _dbKey || localKey;

  const [open, setOpen] = useState(false);
  const isOpen = inline || open;
  const [msgs, setMsgs] = useState<LLMMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  const [showSettings, setShowSettings] = useState(false);
  const [tempProvider, setTempProvider] = useState("groq");
  const [tempKey, setTempKey] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isOpen && user && (!aiProvider || !aiApiKey)) {
      setShowSettings(true);
    } else if (isOpen && user && aiProvider && aiApiKey) {
      setShowSettings(false);
    }
  }, [isOpen, user, aiProvider, aiApiKey]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs]);

  const userName = user
    ? user.user_metadata?.full_name || user.email?.split("@")[0] || ""
    : "";

  async function send(text?: string) {
    const message = (text || input).trim();
    if (!message || loading) return;

    if (!user) {
      const next: LLMMessage[] = [...msgs, { role: "user", content: message }];
      setMsgs(next);
      setInput("");
      setLoading(true);

      setTimeout(() => {
        const reply = config.getStaticResponse(message);
        setMsgs([...next, { role: "assistant", content: reply }]);
        setLoading(false);
      }, 600);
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
      const reply = await callLLM(next, { userName, aiProvider, aiApiKey });
      setMsgs([...next, { role: "assistant", content: reply }]);
    } catch (err: any) {
      const errorMsg = err.message || "";
      if (
        errorMsg.includes("401") ||
        errorMsg.includes("429") ||
        errorMsg.includes("Unauthorized") ||
        errorMsg.includes("Missing AI Provider")
      ) {
        setMsgs([
          ...next,
          {
            role: "assistant",
            content:
              "Your AI API key is invalid or has exceeded its quota. Please update your API key.",
          },
        ]);
        setShowSettings(true);
      } else {
        setMsgs([
          ...next,
          { role: "assistant", content: `Error: ${errorMsg || "Unknown error. Check the browser console for details."}` },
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
        localStorage.setItem(`${storagePrefix}_aiProvider`, tempProvider);
        localStorage.setItem(`${storagePrefix}_aiApiKey`, tempKey);
        setLocalProvider(tempProvider);
        setLocalKey(tempKey);
      }
    } catch (err) {
      console.error("Failed to save settings", err);
    } finally {
      setSaving(false);
      setShowSettings(false);
    }
  }

  const greeting =
    user && userName
      ? config.greeting(userName)
      : config.guestGreeting;

  const chatPanel = (
    <div className={inline
      ? "flex flex-col h-full w-full bg-background"
      : "fixed bottom-24 right-6 z-50 w-80 h-[460px] bg-background rounded-2xl shadow-2xl flex flex-col border border-border overflow-hidden"
    }>
          {/* Header */}
          <div className="bg-primary text-primary-foreground px-4 py-3 flex-shrink-0 flex justify-between items-center">
            <div>
              <p className="text-sm font-semibold">{config.headerTitle}</p>
              <p className="text-xs opacity-75">
                {!user
                  ? "Log in for AI"
                  : aiProvider
                    ? "Always online"
                    : "Setup Required"}
              </p>
            </div>
            {user && aiProvider && aiApiKey && (
              <button
                onClick={() => setShowSettings(!showSettings)}
                className="text-xs hover:bg-white/20 px-2 py-1 rounded transition-colors"
              >
                &#9881;&#65039;
              </button>
            )}
          </div>

          {showSettings && user ? (
            /* Settings Screen */
            <form
              onSubmit={saveSettings}
              className="flex-1 overflow-y-auto p-4 flex flex-col gap-4"
            >
              <div>
                <h3 className="text-sm font-semibold text-foreground">
                  Configure AI Provider
                </h3>
                <p className="text-xs text-muted-foreground mt-1">
                  Bring your own API key to use the {appConfig.name} chatbot. We
                  don&apos;t store it on our servers, it remains in your profile.
                </p>
              </div>

              <div className="space-y-3">
                <label className="block">
                  <span className="text-xs font-medium text-foreground">
                    AI Provider
                  </span>
                  <select
                    value={tempProvider}
                    onChange={(e) => setTempProvider(e.target.value)}
                    className="mt-1 block w-full text-xs border border-border rounded-lg px-3 py-2 bg-background text-foreground"
                  >
                    <option value="groq">Groq (Recommended)</option>
                    <option value="gemini">Google Gemini</option>
                    <option value="openai">OpenAI</option>
                    <option value="openrouter">OpenRouter</option>
                  </select>
                </label>

                <label className="block">
                  <span className="text-xs font-medium text-foreground">
                    API Key
                  </span>
                  <input
                    type="password"
                    required
                    value={tempKey}
                    onChange={(e) => setTempKey(e.target.value)}
                    placeholder={`Enter your ${tempProvider} API Key`}
                    className="mt-1 block w-full text-xs border border-border rounded-lg px-3 py-2 bg-background text-foreground"
                  />
                  <p className="mt-1 text-[10px] text-muted-foreground">
                    {tempProvider === "groq" &&
                      "Get a free key from console.groq.com"}
                    {tempProvider === "gemini" &&
                      "Get a free key from aistudio.google.com"}
                    {tempProvider === "openai" &&
                      "Get an API key from platform.openai.com"}
                    {tempProvider === "openrouter" &&
                      "Get an API key from openrouter.ai"}
                  </p>
                </label>
              </div>

              <div className="mt-auto">
                <button
                  type="submit"
                  disabled={saving || !tempKey}
                  className="w-full bg-primary text-primary-foreground px-3 py-2 rounded-lg text-xs font-medium disabled:opacity-50"
                >
                  {saving ? "Saving..." : "Save API Key"}
                </button>
                {aiProvider && aiApiKey && (
                  <button
                    type="button"
                    onClick={() => setShowSettings(false)}
                    className="w-full mt-2 bg-muted text-muted-foreground px-3 py-2 rounded-lg text-xs font-medium"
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
                <div className="bg-muted text-foreground px-3 py-2 rounded-xl rounded-tl-none max-w-[88%] text-xs leading-relaxed">
                  {greeting}
                </div>

                {msgs.length === 0 && (
                  <div className="space-y-1 pt-1">
                    {config.suggestedQuestions.map((q) => (
                      <button
                        key={q}
                        onClick={() => send(q)}
                        className="w-full text-left text-xs text-primary bg-primary/5 hover:bg-primary/10 px-3 py-2 rounded-lg border border-primary/10 transition-colors"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                )}

                {msgs.map((m, i) => (
                  <div
                    key={i}
                    className={`px-3 py-2 rounded-xl max-w-[88%] text-xs leading-relaxed ${
                      m.role === "user"
                        ? "bg-primary text-primary-foreground ml-auto rounded-tr-none"
                        : "bg-muted text-foreground rounded-tl-none"
                    }`}
                  >
                    {m.content}
                  </div>
                ))}

                {loading && (
                  <div className="bg-muted px-3 py-2 rounded-xl rounded-tl-none max-w-[88%]">
                    <div className="flex gap-1 items-center">
                      <span className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce [animation-delay:0ms]" />
                      <span className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce [animation-delay:150ms]" />
                      <span className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce [animation-delay:300ms]" />
                    </div>
                  </div>
                )}

                <div ref={endRef} />
              </div>

              <div className="p-2 border-t border-border flex gap-2 flex-shrink-0 bg-background">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) =>
                    e.key === "Enter" && !e.shiftKey && send()
                  }
                  placeholder={!user ? config.guestPlaceholder : config.placeholder}
                  disabled={loading}
                  className="flex-1 text-xs border border-border rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50 bg-background text-foreground"
                />
                <button
                  onClick={() => send()}
                  disabled={loading || !input.trim()}
                  className="bg-primary text-primary-foreground px-3 py-2 rounded-xl text-xs font-medium disabled:opacity-40 hover:opacity-90 transition-colors"
                >
                  &uarr;
                </button>
              </div>
            </>
          )}
        </div>
  );

  if (inline) return chatPanel;

  return (
    <>
      {/* Floating button */}
      <button
        suppressHydrationWarning
        onClick={() => setOpen(!open)}
        aria-label="Open AI Chat"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-primary text-primary-foreground rounded-full shadow-xl text-xs font-bold hover:opacity-90 active:scale-95 transition-all duration-200 flex items-center justify-center"
        style={{ backgroundColor: 'var(--primary, #6366f1)', color: 'var(--primary-foreground, #fff)' }}
      >
        {open ? (
          <span className="text-lg">&times;</span>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
            <path d="M8 12h.01" /><path d="M12 12h.01" /><path d="M16 12h.01" />
          </svg>
        )}
      </button>
      {isOpen && chatPanel}
    </>
  );
}
