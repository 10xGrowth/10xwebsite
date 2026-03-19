import type { ChatWidgetConfig } from "@platform/llm";

export const chatConfig: ChatWidgetConfig = {
  suggestedQuestions: [
    "What is 10xGrowth?",
    "How can you help my startup grow?",
    "What is the Growth Operating System?",
    "How does WhatsApp Growth Engine work?",
  ],
  greeting: (name) =>
    `Hi ${name}! I'm your 10xGrowth AI advisor. Ask me anything about growing your business or how 10xGrowth can help you.`,
  guestGreeting:
    "Hi! I'm your 10xGrowth AI advisor. Ask me anything about growth, or log in to get personalized AI advice.",
  headerTitle: "10xGrowth AI Advisor",
  placeholder: "Ask about growth, services...",
  guestPlaceholder: "Ask about growth, services...",
  getStaticResponse: (query) => {
    const q = query.toLowerCase();
    if (q.includes("what is") || q.includes("10xgrowth")) {
      return "10xGrowth helps businesses scale using AI, automation, and growth systems. We specialize in Zoho Business OS, WhatsApp engines, and performance marketing.";
    } else if (q.includes("grow") || q.includes("startup") || q.includes("help")) {
      return "We help startups and SMEs grow 10x using proven growth operating systems. To get a personalized growth roadmap, please log in and connect your AI API key.";
    } else {
      return "To get personalized AI growth advice, please log in and configure your AI API key. I am happy to help you scale your business once you are set up!";
    }
  },
};
