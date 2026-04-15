export interface ProviderConfig {
  url: string;
  model: string;
}

const PROVIDERS: Record<string, ProviderConfig> = {
  openai: {
    url: "https://api.openai.com/v1/chat/completions",
    model: "gpt-4o-mini",
  },
  groq: {
    url: "https://api.groq.com/openai/v1/chat/completions",
    model: "llama-3.3-70b-versatile",
  },
  openrouter: {
    url: "https://openrouter.ai/api/v1/chat/completions",
    model: "openai/gpt-4o-mini",
  },
  gemini: {
    url: process.env.NEXT_PUBLIC_GEMINI_URL || "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions",
    model: process.env.NEXT_PUBLIC_GEMINI_MODEL || "gemini-2.0-flash",
  },
  embedding: {
    url: "https://generativelanguage.googleapis.com/v1beta/models/gemini-embedding-001",
    model: "models/gemini-embedding-001",
  }
};

export function getProvider(name: string): ProviderConfig | null {
  return PROVIDERS[name] ?? null;
}
