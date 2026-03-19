import { NextRequest, NextResponse } from "next/server";

// API URLs and models are determined dynamically from the user's aiProvider

const SYSTEM_PROMPT = `You are an expert growth advisor for 10xGrowth — a company that helps businesses grow 10x using AI, Zoho, WhatsApp automation, performance marketing, and growth systems.

About 10xGrowth:
- 10xGrowth helps startups and SMEs grow faster using proven systems
- Services: Growth Operating System, Zoho Business OS, Growth Studio, WhatsApp Growth Engine, Performance Marketing, Continuous Innovation Framework
- They use AI, automation, and data to drive measurable business growth
- Based in India, focused on B2B and SaaS businesses
- Website: 10xgrowth.com

When answering:
- Be specific, practical, and data-driven
- Reference 10xGrowth services when relevant
- Write in points 
- Keep responses concise (3-5 sentences max unless asked for detail)
- NEVER use markdown formatting like **bold**, *italic*, ## headings, or bullet points with dashes
- Write in plain conversational text only
- If asked what 10xGrowth is, explain clearly and mention how to get started`;

function stripMarkdown(text: string): string {
    return text
        .replace(/\*\*(.+?)\*\*/g, "$1")
        .replace(/\*(.+?)\*/g, "$1")
        .replace(/#{1,6}\s/g, "")
        .replace(/`(.+?)`/g, "$1")
        .replace(/^\s*[-•]\s/gm, "")
        .trim();
}

export async function POST(req: NextRequest) {
    try {
        const { messages, userName, aiProvider, aiApiKey } = await req.json();

        if (!aiProvider || !aiApiKey) {
            return NextResponse.json(
                { error: "Missing AI Provider or API Key in user profile." },
                { status: 401 }
            );
        }

        let apiUrl = "";
        let model = "";

        if (aiProvider === "openai") {
            apiUrl = "https://api.openai.com/v1/chat/completions";
            model = "gpt-4o-mini";
        } else if (aiProvider === "groq") {
            apiUrl = "https://api.groq.com/openai/v1/chat/completions";
            model = "llama-3.3-70b-versatile";
        } else if (aiProvider === "openrouter") {
            apiUrl = "https://openrouter.ai/api/v1/chat/completions";
            model = "openai/gpt-4o-mini";
        } else if (aiProvider === "gemini") {
            apiUrl = "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions";
            model = "gemini-1.5-flash";
        } else {
            return NextResponse.json(
                { error: "Unsupported AI Provider." },
                { status: 400 }
            );
        }

        // Personalize system prompt if user is logged in
        const personalizedSystem = userName
            ? `${SYSTEM_PROMPT}\n\nThe user's name is ${userName}. Address them by name and personalize your growth advice to their context.`
            : SYSTEM_PROMPT;

        const res = await fetch(apiUrl, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${aiApiKey}`,
            },
            body: JSON.stringify({
                model: model,
                max_tokens: 800,
                messages: [
                    { role: "system", content: personalizedSystem },
                    ...messages,
                ],
            }),
        });

        if (!res.ok) {
            const err = await res.text();
            return NextResponse.json(
                { error: `Groq error: ${err}` },
                { status: res.status }
            );
        }

        const data = await res.json();
        const raw = data.choices[0].message.content as string;
        const clean = stripMarkdown(raw);

        return NextResponse.json({ content: clean });
    } catch (err) {
        console.error("Chat API error:", err);
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}