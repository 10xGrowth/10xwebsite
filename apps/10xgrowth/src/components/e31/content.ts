// Shared copy for the Element 31 landing page — used by the view and by the
// page's JSON-LD so the FAQ shown to people matches what search engines read.

export const E31_PATH = "/e31-czar-secure-ai-appliance";
export const E31_URL = `https://10xgrowth.com${E31_PATH}`;
export const E31_APPLIANCE_IMAGE = "/e31/e31-czar-sovereign-ai-appliance.jpg";
export const E31_LOGO = "/e31/e31-element-31-logo.svg";

export const KARAN_WHATSAPP = "917988483308";
export const KARAN_WHATSAPP_DISPLAY = "+91 79884 83308";
export const KARAN_WHATSAPP_HREF = `https://wa.me/${KARAN_WHATSAPP}?text=${encodeURIComponent(
    "Hi Karan, I came across the Element 31 page on 10xGrowth and would love to learn more about running AI on our own premises."
)}`;

export const e31Faqs = [
    {
        q: "Do our teams need to change how they use AI?",
        a: "Usually not. In the financial services case study, the appliance slotted into existing workflows, so people kept working the way they already did. What changed was where the work ran and what it cost.",
    },
    {
        q: "Can it run completely offline?",
        a: "Yes. Czar can run fully air-gapped with no path to the internet, or connect only to the internal systems you already secure. You can choose differently for each site.",
    },
    {
        q: "Which AI models can we run on it?",
        a: "Open-weight models of your choice, served locally behind a stable API. You can also fine-tune them on your own data, entirely on your premises, and keep the result.",
    },
    {
        q: "How is it priced?",
        a: "Instead of paying per token or per request, you pay for infrastructure you own, so the cost stays predictable as usage grows. Karan can take you through the purchase and subscription options.",
    },
    {
        q: "Is this only for banks and insurers?",
        a: "No. BFSI is where the need is sharpest, but the same appliance suits any large enterprise with sensitive data or a growing AI bill: healthcare, legal, manufacturing, government and critical infrastructure.",
    },
    {
        q: "How do we get started?",
        a: "With a relaxed conversation. We'll look at how you use AI today and what it costs, and give you an honest view on whether an appliance makes sense. If it doesn't, we'll say so.",
    },
];
