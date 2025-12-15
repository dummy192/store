import { NextResponse } from "next/server";

type ChatMessage = {
  role: "user" | "assistant";
  text: string;
};

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      // new format (recommended)
      messages?: ChatMessage[];
      // old format (backwards compatible)
      message?: string;
    };

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Server misconfigured: GEMINI_API_KEY is not set" },
        { status: 500 }
      );
    }

    // Accept either:
    // - { messages: [{role,text}, ...] }
    // - { message: "..." }
    const incomingMessages: ChatMessage[] = Array.isArray(body?.messages)
      ? body.messages
      : typeof body?.message === "string"
        ? [{ role: "user", text: body.message }]
        : [];

    const hasAnyText = incomingMessages.some((m) => m?.text?.trim());
    if (!hasAnyText) {
      return NextResponse.json(
        { error: "Missing 'messages' (or 'message') in request body" },
        { status: 400 }
      );
    }

    // Beginner-friendly “persona” to keep replies consistent in tone.
    // This is added server-side so your UI stays simple.
    const persona: ChatMessage = {
      role: "user",
      text: "You are Smart Food Finder's Food Assistant. Be friendly, concise, and helpful. Ask a clarifying question when needed. If the user says they don't want to eat, gently suggest light options or ask what they're feeling.",
    };

    const contents = [persona, ...incomingMessages]
      .filter((m) => m?.text?.trim())
      .map((m) => ({
        // Gemini expects roles: "user" and "model"
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.text }],
      }));

    // Plain fetch (no SDK)
    // Per Gemini REST docs, send the API key via the x-goog-api-key header.
    // (Some setups reject ?key=... in the URL.)
    const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;

    const geminiRes = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({ contents }),
    });

    const data = (await geminiRes.json()) as any;

    if (!geminiRes.ok) {
      // Bubble up enough detail to debug quickly in the browser/network tab.
      return NextResponse.json(
        {
          error: "Gemini request failed",
          status: geminiRes.status,
          statusText: geminiRes.statusText,
          details: data,
          model,
        },
        { status: 502 }
      );
    }

    const replyParts: unknown[] | undefined = data?.candidates?.[0]?.content?.parts;

    const reply = Array.isArray(replyParts)
      ? replyParts
          .map((p: any) => (typeof p?.text === "string" ? p.text : ""))
          .join("")
          .trim()
      : "";

    return NextResponse.json({ reply });
  } catch {
    return NextResponse.json({ error: "Unexpected server error" }, { status: 500 });
  }
}
