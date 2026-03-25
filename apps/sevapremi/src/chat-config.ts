import type { ChatWidgetConfig } from "@platform/llm";

export const chatConfig: ChatWidgetConfig = {
  suggestedQuestions: [
    "What is SevaPremi?",
    "How do I create a Circle?",
    "How can I join a cause?",
    "What is collective action?",
    "How do I volunteer my skills?",
  ],
  greeting: (name) =>
    `Hi ${name}! I'm your SevaPremi action guide. How can I help you make a difference today?`,
  guestGreeting:
    "Hi! I'm your SevaPremi guide. Ask me anything about creating impact, joining Circles, or how we power collective action. Log in to get started!",
  headerTitle: "SevaPremi Action Guide",
  placeholder: "Ask about causes, circles, action...",
  guestPlaceholder: "Ask about SevaPremi...",
  getStaticResponse: (query) => {
    const q = query.toLowerCase();
    let response = "";

    if (q.includes("what is") || q.includes("sevapremi")) {
      response = "SevaPremi is a Collective Action Platform where people form Circles around causes they care about — organizing volunteers, tracking milestones, raising funds, and creating real impact.";
    } else if (q.includes("circle") || q.includes("create") || q.includes("join")) {
      response = "A Circle is a group formed around a shared cause. You can browse existing Circles on the /circles page, or create your own by clicking 'Start a Circle'. Log in to get started!";
    } else if (q.includes("volunteer") || q.includes("contribute") || q.includes("help") || q.includes("skills")) {
      response = "You can contribute to any Circle by joining as a member, volunteering your skills, or helping raise funds. Browse active Circles to find a cause that resonates with you!";
    } else if (q.includes("collective action")) {
      response = "Collective action is the heart of SevaPremi. It's about bringing together people, resources, and passion to solve problems that are too big for any one person to handle alone.";
    } else {
      response = "I'm here to help you navigate SevaPremi and find ways to take action! For more complex or personalized AI guidance on your cause, please connect your AI API key.";
    }

    return `${response} \n\n(To unlock full AI capabilities, click the gear icon in the top right to set your API key.)`;
  },
};
