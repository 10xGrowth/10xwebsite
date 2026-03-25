import type { ChatWidgetConfig } from "@platform/llm";

export const chatConfig: ChatWidgetConfig = {
  suggestedQuestions: [
    "What is SevaPremi?",
    "How do I create a Circle?",
    "How can I join a cause?",
    "What is collective action?",
  ],
  greeting: (name) =>
    `Hi ${name}! I'm your SevaPremi guide. How can I help you take action today?`,
  guestGreeting:
    "Hi! I'm your SevaPremi guide. Ask me anything about Circles, causes, or collective action!",
  headerTitle: "SevaPremi Guide",
  placeholder: "Ask your guide...",
  guestPlaceholder: "Ask about SevaPremi...",
  getStaticResponse: (query) => {
    const q = query.toLowerCase();
    if (q.includes("what is") || q.includes("sevapremi")) {
      return "SevaPremi is a Collective Action Platform where people form Circles around causes they care about — organizing volunteers, tracking milestones, raising funds, and creating real impact.";
    } else if (q.includes("circle") || q.includes("create") || q.includes("join")) {
      return "A Circle is a group formed around a shared cause. You can browse existing Circles on the /circles page, or create your own by clicking 'Start a Circle'. Log in to get started!";
    } else if (q.includes("volunteer") || q.includes("contribute") || q.includes("help")) {
      return "You can contribute to any Circle by joining as a member, volunteering your skills, or helping raise funds. Browse Circles to find a cause you care about!";
    } else {
      return "To get personalized AI responses, please log in and configure your AI API key. I'm happy to help you find the right Circle or cause once you're set up!";
    }
  },
};
