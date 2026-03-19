import type { ChatWidgetConfig } from "@platform/llm";

export const chatConfig: ChatWidgetConfig = {
  suggestedQuestions: [
    "What is SaSarjan?",
    "How do I join the ecosystem?",
    "How can I contribute?",
    "What is the Collective Prosperity Platform?",
  ],
  greeting: (name) =>
    `Hi ${name}! I'm your SaSarjan AI guide. How can I help you today?`,
  guestGreeting:
    "Hi! I'm your SaSarjan guide. Ask me anything about SaSarjan, or log in to chat with our AI!",
  headerTitle: "SaSarjan Guide",
  placeholder: "Ask your guide...",
  guestPlaceholder: "Ask about SaSarjan...",
  getStaticResponse: (query) => {
    const q = query.toLowerCase();
    if (q.includes("what is") || q.includes("prosperity")) {
      return "SaSarjan is a Collective Prosperity Platform. It's an ecosystem where entrepreneurs, institutions, and changemakers connect, contribute, and create shared value.";
    } else if (q.includes("join") || q.includes("get involved") || q.includes("contribute")) {
      return "You can join the SaSarjan ecosystem by registering on our platform! Once logged in, you can connect with other changemakers and contribute to shared value.";
    } else {
      return "To get personalized AI responses, please log in and configure your AI API key. I am happy to help you with any queries once you are set up!";
    }
  },
};
