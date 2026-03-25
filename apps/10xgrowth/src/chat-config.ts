import type { ChatWidgetConfig } from "@platform/llm";

export const chatConfig: ChatWidgetConfig = {
  suggestedQuestions: [
    "What is 10xGrowth?",
    "How does it work?",
    "How can you help my business?",
    "What services do you provide?",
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
    let response = "";

    if (q.includes("what is 10xgrowth")) {
      response = "10xGrowth is a growth acceleration firm that helps businesses scale using AI, automation, and proven growth frameworks. We focus on strategy, innovation, and hands-on execution.";
    } else if (q.includes("how does it work")) {
      response = "We implement growth operating systems tailored to your business. This include Zoho setup, WhatsApp marketing engines, and performance-driven sales strategies to ensure sustainable 10x growth.";
    } else if (q.includes("how can you help") || q.includes("business")) {
      response = "We help your business by optimizing your sales funnel, automating repetitive tasks, and providing strategic consulting to identify new growth opportunities. Log in to get a custom roadmap!";
    } else if (q.includes("services")) {
      response = "Our services include Strategy Consulting, Zoho Implementation, WhatsApp Growth Engines, Performance Marketing, and end-to-end Business Execution.";
    } else {
      response = "I can help you with basic growth strategies and information about 10xGrowth! For more complex or personalized AI advising, please connect your AI API key.";
    }

    return `${response} \n\n(To unlock full AI growth capabilities, click the gear icon in the top right to set your API key.)`;
  },
};
