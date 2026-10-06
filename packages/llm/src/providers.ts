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
    url: "https://generativelanguage.googleapis.com/v1beta",
    model: "gemini-2.0-flash",
  },
  "gemini-lite": {
    url: "https://generativelanguage.googleapis.com/v1beta",
    model: "gemini-2.0-flash-lite",
  },
  "gemini-pro": {
    url: "https://generativelanguage.googleapis.com/v1beta",
    model: "gemini-2.5-pro",
  },
  embedding: {
    url: "https://generativelanguage.googleapis.com/v1beta/models/gemini-embedding-001",
    model: "models/gemini-embedding-001",
  }
};

export function getProvider(name: string): ProviderConfig | null {
  return PROVIDERS[name] ?? null;
}
