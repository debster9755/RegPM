import Anthropic from "@anthropic-ai/sdk";
import { CHAT_SYSTEM_PROMPT } from "@/lib/prompts";

const client = new Anthropic();

export async function POST(request: Request) {
  try {
    const { text } = await request.json();

    if (!text || typeof text !== "string") {
      return Response.json({ error: "Text is required" }, { status: 400 });
    }

    const message = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 500,
      system: CHAT_SYSTEM_PROMPT,
      messages: [
        {
          role: "user",
          content: text,
        },
      ],
    });

    const content = message.content[0];
    const translation = content.type === "text" ? content.text : "";

    return Response.json({ translation });
  } catch (error) {
    console.error("Chat API error:", error);
    return Response.json(
      { error: "Failed to translate message. Please check your API key." },
      { status: 500 }
    );
  }
}
