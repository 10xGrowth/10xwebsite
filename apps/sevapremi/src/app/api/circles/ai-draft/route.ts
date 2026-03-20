import { NextRequest, NextResponse } from "next/server";
import { getProvider } from "@platform/llm/server";

const SYSTEM_PROMPT = `You are an AI assistant that helps people structure social impact initiatives into Circles on SevaPremi.

Given a user's description of what they want to do, return a JSON object with this exact structure:
{
  "title": "Short compelling title (max 60 chars)",
  "description": "2-3 sentence description of the Circle's mission and activities",
  "category": "one of: environment, education, health, sanitation, womens_empowerment, rural_development",
  "milestones": [
    { "title": "Milestone 1 title", "description": "Brief description" },
    { "title": "Milestone 2 title", "description": "Brief description" },
    { "title": "Milestone 3 title", "description": "Brief description" },
    { "title": "Milestone 4 title", "description": "Brief description" }
  ],
  "suggestedTargetMembers": 50
}

Rules:
- Return ONLY valid JSON, no markdown, no explanation, no code fences.
- Choose the most appropriate category from the list.
- Create 3-5 realistic, achievable milestones ordered from first to last.
- suggestedTargetMembers should be realistic for the described initiative.
- If the description is vague, make reasonable assumptions.`;

export async function POST(req: NextRequest) {
  try {
    const { prompt, aiProvider, aiApiKey } = await req.json();

    if (!prompt) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
    }

    // Use provided credentials or fall back to env vars
    const providerName = aiProvider || process.env.AI_PROVIDER || "groq";
    const apiKey = aiApiKey || process.env.AI_API_KEY;

    if (!apiKey) {
      // Return a sensible default if no AI is configured
      return NextResponse.json({
        title: "",
        description: prompt,
        category: "environment",
        milestones: [{ title: "First milestone", description: "" }],
        suggestedTargetMembers: 50,
      });
    }

    const provider = getProvider(providerName);
    if (!provider) {
      return NextResponse.json({ error: "Unsupported AI provider" }, { status: 400 });
    }

    const res = await fetch(provider.url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: provider.model,
        max_tokens: 600,
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: prompt },
        ],
      }),
    });

    if (!res.ok) {
      const err = await res.text();
      console.error("AI draft API error:", err);
      return NextResponse.json({ error: "AI service error" }, { status: 502 });
    }

    const data = await res.json();
    const raw = data.choices[0].message.content as string;

    // Parse JSON from response (handle potential markdown code fences)
    const jsonStr = raw.replace(/```json?\n?/g, "").replace(/```/g, "").trim();
    const draft = JSON.parse(jsonStr);

    return NextResponse.json(draft);
  } catch (err) {
    console.error("AI draft error:", err);
    return NextResponse.json({ error: "Failed to generate draft" }, { status: 500 });
  }
}
