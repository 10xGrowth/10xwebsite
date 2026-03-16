import { NextRequest, NextResponse } from "next/server";

const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";
const MODEL = "llama-3.3-70b-versatile";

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
- NEVER use markdown formatting like **bold**, *italic*, ## headings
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
        const { messages, userName } = await req.json();

        const key = process.env.GROQ_API_KEY;
        if (!key) {
            return NextResponse.json(
                { error: "Missing GROQ_API_KEY" },
                { status: 500 }
            );
        }

        // Personalize system prompt if user is logged in
        const personalizedSystem = userName
            ? `${SYSTEM_PROMPT}\n\nThe user's name is ${userName}. Address them by name and personalize your growth advice to their context.`
            : SYSTEM_PROMPT;

        const res = await fetch(GROQ_API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${key}`,
            },
            body: JSON.stringify({
                model: MODEL,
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