export interface LLMMessage {
  role: "user" | "assistant";
  content: string;
}

export interface LLMOptions {
  userName?: string;
  aiProvider?: string;
  aiApiKey?: string;
  appSlug?: string;
}

export interface ChatWidgetConfig {
  suggestedQuestions: string[];
  greeting: (userName: string) => string;
  guestGreeting: string;
  headerTitle: string;
  placeholder: string;
  guestPlaceholder: string;
  getStaticResponse: (query: string) => string;
}

export interface ChatRouteConfig {
  systemPrompt: string;
}
