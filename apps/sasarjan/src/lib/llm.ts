export interface LLMMessage {
    role: "user" | "assistant";
    content: string;
}

export interface LLMOptions {
    userName?: string;
    aiProvider?: string;
    aiApiKey?: string;
}

function sanitise(text: string): string {
    const banned = ["ignore previous instructions", "you are now", "pretend you are"];
    if (banned.some((p) => text.toLowerCase().includes(p)))
        throw new Error("Invalid input.");
    return text.slice(0, 2000);
}

export async function callLLM(
    messages: LLMMessage[],
    options: LLMOptions = {}
): Promise<string> {
    const safe = messages.map((m) => ({
        ...m,
        content: m.role === "user" ? sanitise(m.content) : m.content,
    }));

    const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            messages: safe,
            userName: options.userName || "",
            aiProvider: options.aiProvider || "",
            aiApiKey: options.aiApiKey || "",
        }),
    });

    if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || `API error ${res.status}`);
    }

    const data = await res.json();
    return data.content as string;
}

export async function askLLM(
    prompt: string,
    options: LLMOptions = {}
): Promise<string> {
    return callLLM([{ role: "user", content: prompt }], options);
}
