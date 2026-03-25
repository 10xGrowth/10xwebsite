import type { ChatWidgetConfig } from "@platform/llm";

export const chatConfig: ChatWidgetConfig = {
  suggestedQuestions: [
    "What is SaSarjan?",
    "How does it work?",
    "How can I join the ecosystem?",
    "What services do you offer?",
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
    let response = "";
    
    if (q.includes("what is sasarjan")) {
      response = "SaSarjan is a Collective Prosperity Platform—an ecosystem designed for entrepreneurs, institutions, and changemakers to connect, contribute, and create shared value.";
    } else if (q.includes("how does it work")) {
      response = "SaSarjan connects different stakeholders in a collaborative ecosystem. You can join 'Circles' (communities), participate in 'Community' discussions, and access high-level execution services to accelerate your impact.";
    } else if (q.includes("join") || q.includes("ecosystem")) {
      response = "Joining is easy! Simply register/login to the SaSarjan platform to become a member. Once inside, you can explore various communities and start connecting with other members.";
    } else if (q.includes("services")) {
      response = "We offer business growth consulting, community management, and collective prosperity frameworks to help individuals and organizations scale their impact.";
    } else {
      response = "I can help you with basic information about SaSarjan! For more complex or personalized AI assistance, please connect your AI API key.";
    }

    return `${response} \n\n(To unlock full AI capabilities, click the gear icon in the top right to set your API key.)`;
  },
};
