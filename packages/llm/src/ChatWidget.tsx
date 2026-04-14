"use client";

import { useEffect, useState, useRef } from "react";
import { useAuth, useUserProfiles } from "@platform/auth";
import { useAppConfig } from "@platform/config";
import { callLLMStream, fetchChatHistory, saveChatMessage } from "./client";
import { syncAllKnowledgeAction } from "./rag-service";
import type { LLMMessage, ChatWidgetConfig } from "./types";

export function ChatWidget({ config, variant = 'floating' }: { config: ChatWidgetConfig; variant?: 'floating' | 'inline' }) {
  const inline = variant === 'inline';
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted && !inline) return null;

  return <ChatWidgetContent config={config} variant={variant} open={open} setOpen={setOpen} />;
}

function ChatWidgetContent({ 
  config, 
  variant, 
  open, 
  setOpen 
}: { 
  config: ChatWidgetConfig; 
  variant: 'floating' | 'inline';
  open: boolean;
  setOpen: (open: boolean) => void;
}) {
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
    if (typeof window !== 'undefined') {
      setLocalProvider(localStorage.getItem(`${storagePrefix}_aiProvider`));
      setLocalKey(localStorage.getItem(`${storagePrefix}_aiApiKey`));
    }
  }, [storagePrefix]);

  const aiProvider = _dbProvider || (localProvider ?? undefined);
  const aiApiKey = _dbKey || (localKey ?? undefined);

  const isOpen = inline || open;
  const [msgs, setMsgs] = useState<LLMMessage[]>([]);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  const [showSettings, setShowSettings] = useState(false);
  const [tempProvider, setTempProvider] = useState("groq");
  const [tempKey, setTempKey] = useState("");
  const [saving, setSaving] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [syncMessage, setSyncMessage] = useState("");

  // We no longer auto-show settings to avoid interrupting the user experience.
  // The user can manually click the gear icon to set their API key.

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs]);

  // Removed fetchChatHistory on mount so the chat loads fresh every time
  // to prevent UI clutter on page refresh. A new db session will be created
  // automatically when the user starts typing.

  // userName is now derived directly in the callLLM arguments where needed.
  // const userName = user
  //   ? user.user_metadata?.full_name || user.email?.split("@")[0] || ""
  //   : "";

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

    if (user && (!aiProvider || !aiApiKey)) {
      const next: LLMMessage[] = [...msgs, { role: "user", content: message }];
      setMsgs(next);
      setInput("");
      setLoading(true);

      setTimeout(() => {
        const reply = config.getStaticResponse(message);
        setMsgs([...next, { role: "assistant", content: reply }]);
        setLoading(false);
      }, 1500);
      return;
    }

    const next: LLMMessage[] = [...msgs, { role: "user", content: message }];
    setMsgs(next);
    setInput("");
    
    let currentSessionId = sessionId;
    if (user) {
      saveChatMessage(user.id, storagePrefix, currentSessionId, { role: "user", content: message })
        .then(res => {
          if (res && res.sessionId && !currentSessionId) {
            setSessionId(res.sessionId);
            currentSessionId = res.sessionId;
          }
        });
    }

    setLoading(true);
    const assistantMsgIndex = next.length;
    
    // Add an empty assistant message to be filled
    setMsgs([...next, { role: "assistant", content: "" }]);

    try {
      const reply = await callLLMStream(
        next, 
        { 
          userName: user.user_metadata?.full_name || user.email?.split("@")[0] || "", 
          aiProvider, 
          aiApiKey,
          appSlug: appConfig.slug
        },
        (chunk) => {
          setLoading(false); // stop bounce loader once streaming starts
          setMsgs(prev => {
            const nextMsgs = [...prev];
            nextMsgs[assistantMsgIndex] = { role: "assistant", content: chunk };
            return nextMsgs;
          });
        }
      );
      
      if (user) {
         saveChatMessage(user.id, storagePrefix, currentSessionId, { role: "assistant", content: reply });
      }
    } catch (err: any) {
      setLoading(false);
      let errorMsg = `Error: ${err.message || 'Failed to call LLM'}`;
      if (err.status === 401 || err.status === 429) {
         errorMsg = "It looks like your API key is invalid or has reached its limit. Please update it to continue chatting.";
         setShowSettings(true);
      }
      setMsgs(prev => {
        const nextMsgs = [...prev];
        nextMsgs[assistantMsgIndex] = { role: "assistant", content: errorMsg };
        return nextMsgs;
      });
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
      } else if (typeof window !== 'undefined') {
        localStorage.setItem(`${storagePrefix}_aiProvider`, tempProvider);
        localStorage.setItem(`${storagePrefix}_aiApiKey`, tempKey);
        setLocalProvider(tempProvider);
        setLocalKey(tempKey);
      }
      setShowSettings(false);
    } finally {
      setSaving(false);
    }
  }

  async function handleSync() {
    if (!aiApiKey || aiProvider !== 'gemini') {
       setSyncMessage("You must save a valid Gemini API key first.");
       return;
    }
    setSyncing(true);
    setSyncMessage("Syncing platform knowledge... This may take a minute.");
    try {
      // Find the app ID based on the slug. Since we are in the widget, we need the app ID, but syncAllKnowledgeAction 
      // uses the app ID, OR we can modify it to use the appSlug to find the ID.
      // Wait, we can just pass appConfig.id if it's available, otherwise we use appSlug and resolve it in action.
      // I will update rag-service to find appId by slug internally. For now pass appConfig.slug.
      const res = await syncAllKnowledgeAction(aiApiKey, appConfig.slug);
      if (res.success) {
        setSyncMessage(res.message || "Sync successful!");
      } else {
        setSyncMessage("Sync failed: " + res.error);
      }
    } catch (e: any) {
      setSyncMessage("Sync failed: " + e.message);
    } finally {
      setSyncing(false);
    }
  }

  const greeting =
    user && user.user_metadata?.full_name
      ? config.greeting(user.user_metadata?.full_name || user.email?.split("@")[0] || "")
      : config.guestGreeting;

  const chatPanel = (
    <div 
      className={inline ? "flex flex-col h-full w-full bg-background" : "fixed bottom-24 right-6 w-[400px] h-[640px] max-w-[calc(100vw-48px)] max-h-[calc(100vh-120px)] bg-background/70 backdrop-blur-xl rounded-[32px] shadow-[0_32px_80px_rgba(0,0,0,0.4)] flex flex-col border border-white/10 overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]"}
      style={!inline ? { zIndex: 100000, position: 'fixed', bottom: '100px', right: '30px', width: '400px', height: '640px' } : {}}
    >
      <div 
        className="bg-primary/80 text-primary-foreground px-8 py-5 flex-shrink-0 flex justify-between items-center shadow-2xl backdrop-blur-md border-b border-white/5 relative overflow-hidden"
        style={{ backgroundColor: 'hsl(var(--primary, 204 56% 59%) / 0.8)' }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-transparent pointer-events-none" />
        <div className="flex flex-col relative z-10">
          <span className="text-lg font-extrabold tracking-tight leading-none mb-1">{config.headerTitle}</span>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(74,222,128,0.5)]"></span>
            <span className="text-xs opacity-70 uppercase tracking-[0.2em] font-bold">
              {aiProvider === 'gemini' ? "✦ Context Aware AI" : "⚡️ Fast Chat AI"}
            </span>
          </div>
        </div>
        {user && (
          <button 
            onClick={() => setShowSettings(!showSettings)} 
            className="group relative p-2.5 hover:bg-white/10 rounded-2xl transition-all duration-300 active:scale-90"
            title="Update API Key / Settings"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:rotate-90 transition-transform duration-500"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-3 flex flex-col gap-3 min-h-0 bg-background text-foreground">
        {showSettings && user ? (
          <div className="flex flex-col">
            <form onSubmit={saveSettings} className="space-y-4 p-1">
              <h3 className="text-sm font-bold">Settings</h3>
              <select value={tempProvider} onChange={e => setTempProvider(e.target.value)} className="w-full text-xs p-2 rounded border bg-background">
                <option value="groq">Groq</option>
                <option value="gemini">Gemini</option>
                <option value="openai">OpenAI</option>
              </select>
              <input type="password" value={tempKey} onChange={e => setTempKey(e.target.value)} placeholder="API Key" className="w-full text-xs p-2 rounded border bg-background" />
              <div className="flex gap-2">
                <button type="submit" disabled={saving} className="flex-1 text-xs bg-primary text-primary-foreground p-2 rounded disabled:opacity-50">Save Keys</button>
                {aiProvider && <button type="button" onClick={() => setShowSettings(false)} className="flex-1 text-xs bg-muted p-2 rounded">Cancel</button>}
              </div>
            </form>
            
            {aiProvider === 'gemini' && aiApiKey && (
              <div className="mt-4 p-4 border-t border-border/10 space-y-3">
                <h3 className="text-sm font-bold">Vector Knowledge Sync</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  RAG requires your platform data to be vectorized. Click below to synchronize your Posts and Circles with the AI database using your Gemini key.
                </p>
                <button 
                  onClick={handleSync}
                  disabled={syncing}
                  className="w-full text-xs font-semibold px-4 py-2 bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20 border border-emerald-500/20 rounded transition-colors disabled:opacity-50"
                >
                  {syncing ? "Synchronizing Data..." : "Run Knowledge Sync Now"}
                </button>
                {syncMessage && (
                  <p className="text-[10px] text-emerald-500 mt-1">{syncMessage}</p>
                )}
              </div>
            )}
          </div>
        ) : (
          <>
            <div className="bg-muted/50 p-4 rounded-2xl rounded-tl-none text-sm leading-relaxed border border-border/50 text-foreground/90 max-w-[90%]" style={{ fontSize: '13px' }}>
              {greeting}
            </div>
            {msgs.map((m, i) => m.content && (
              <div 
                key={i} 
                className={`p-4 rounded-2xl text-sm leading-relaxed shadow-sm max-w-[90%] ${
                  m.role === 'user' 
                    ? 'bg-primary text-primary-foreground ml-auto rounded-tr-none' 
                    : 'bg-muted/50 rounded-tl-none border border-border/50 text-foreground/90'
                }`}
                style={m.role === 'user' ? { backgroundColor: 'hsl(var(--primary))', fontSize: '13px' } : { fontSize: '13px' }}
              >
                {m.content}
              </div>
            ))}
            {loading && (
              <div className="flex items-center gap-1.5 p-4 bg-muted/30 rounded-2xl rounded-tl-none border border-border/30 w-fit ml-1">
                <span className="w-1.5 h-1.5 bg-foreground/20 rounded-full animate-bounce [animation-duration:1s]"></span>
                <span className="w-1.5 h-1.5 bg-foreground/20 rounded-full animate-bounce [animation-duration:1s] [animation-delay:0.2s]"></span>
                <span className="w-1.5 h-1.5 bg-foreground/20 rounded-full animate-bounce [animation-duration:1s] [animation-delay:0.4s]"></span>
              </div>
            )}
            <div ref={endRef} />
            
            {msgs.length === 0 && config.suggestedQuestions?.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-4 px-1">
                {config.suggestedQuestions.map((q, i) => (
                  <button
                    key={i}
                    onClick={() => send(q)}
                    className="text-xs px-3 py-2 rounded-xl bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 transition-all font-medium active:scale-95 text-left"
                    style={{ color: 'hsl(var(--primary))', fontSize: '11px' }}
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      <div className="p-4 border-t border-border/30 flex gap-3 bg-background/50 backdrop-blur-sm">
        <input 
          value={input} 
          onChange={e => setInput(e.target.value)} 
          onKeyDown={e => e.key === 'Enter' && send()} 
          placeholder="Type a message..." 
          className="flex-1 text-sm px-4 py-3 rounded-2xl border border-border/50 bg-background/50 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-muted-foreground/50"
          style={{ fontSize: '13px' }}
        />
        <button 
          onClick={() => send()} 
          className="bg-primary text-primary-foreground w-12 h-12 rounded-xl flex items-center justify-center shadow-lg hover:shadow-primary/20 hover:-translate-y-0.5 active:translate-y-0 transition-all disabled:opacity-50"
          style={{ backgroundColor: 'hsl(var(--primary))' }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></svg>
        </button>
      </div>
    </div>
  );

  if (inline) return chatPanel;

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed z-[100001] w-14 h-14 rounded-full shadow-2xl flex items-center justify-center cursor-pointer border-none outline-none appearance-none"
        style={{ 
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          zIndex: 100001,
          backgroundColor: 'hsl(var(--primary, 204 56% 59%))',
          color: 'hsl(var(--primary-foreground, 210 40% 98%))',
          width: '56px',
          height: '56px'
        }}
      >
        {open ? <span className="text-2xl">&times;</span> : (
          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
            <path d="M8 12h.01" /><path d="M12 12h.01" /><path d="M16 12h.01" />
          </svg>
        )}
      </button>
      {open && chatPanel}
    </>
  );
}
