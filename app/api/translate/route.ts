import Anthropic from "@anthropic-ai/sdk";
import { TRANSLATOR_SYSTEM_PROMPT } from "@/lib/prompts";

const client = new Anthropic();

export async function POST(request: Request) {
  try {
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
    console.error("Translation API error:", error);
    return Response.json(
      { error: "Failed to process regulatory text. Please check your API key." },
      { status: 500 }
    );
  }
}
