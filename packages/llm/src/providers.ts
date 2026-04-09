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
    url: process.env.NEXT_PUBLIC_GEMINI_URL || "https://generativelanguage.googleapis.com/v1/openai/chat/completions",
    model: process.env.NEXT_PUBLIC_GEMINI_MODEL || "gemini-1.5-flash",
  },
  embedding: {
    url: "https://generativelanguage.googleapis.com/v1/models/text-embedding-004:embedContent",
    model: "models/text-embedding-004",
  }
};

export function getProvider(name: string): ProviderConfig | null {
  return PROVIDERS[name] ?? null;
}
