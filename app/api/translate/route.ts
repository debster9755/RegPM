import Anthropic from "@anthropic-ai/sdk";
import { TRANSLATOR_SYSTEM_PROMPT } from "@/lib/prompts";

export async function POST(request: Request) {
  try {
    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      return Response.json(
        { error: "ANTHROPIC_API_KEY is not configured. Add it in Vercel > Settings > Environment Variables, then redeploy." },
        { status: 500 }
      );
    }

    const client = new Anthropic({ apiKey });

    const { text } = await request.json();

    if (!text || typeof text !== "string") {
      return Response.json({ error: "Text is required" }, { status: 400 });
    }

    const wordCount = text.trim().split(/\s+/).length;
    if (wordCount > 5000) {
      return Response.json(
        { error: "Text exceeds 5,000 word limit" },
        { status: 400 }
      );
    }

    const message = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 2000,
      system: TRANSLATOR_SYSTEM_PROMPT,
      messages: [
        {
          role: "user",
          content: `Translate the following regulatory text into structured Agile requirements:\n\n${text}`,
        },
      ],
    });

    const content = message.content[0];
    const output = content.type === "text" ? content.text : "";

    return Response.json({ output });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unknown error occurred";
    console.error("Translation API error:", message);
    return Response.json({ error: message }, { status: 500 });
  }
}
