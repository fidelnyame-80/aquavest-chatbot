import fs from "fs";
import path from "path";
import { convertToModelMessages, createUIMessageStreamResponse, streamText, toUIMessageStream } from "ai";
import { createOpenAICompatible } from "@ai-sdk/openai-compatible";

export const maxDuration = 60;

const provider = createOpenAICompatible({
  name: "nvidia",
  apiKey: process.env.NVIDIA_API_KEY,
  baseURL: "https://integrate.api.nvidia.com/v1",
});

const model = provider(process.env.NVIDIA_MODEL ?? "meta/llama-3.1-70b-instruct");

export async function POST(req) {
  const { messages } = await req.json();

  if (!messages || !Array.isArray(messages) || messages.length === 0) {
    return Response.json({ error: "Messages are required" }, { status: 400 });
  }

  const skill = fs.readFileSync(path.join(process.cwd(), "SKILL.md"), "utf-8");

  const result = streamText({
    model,
    instructions: skill,
    messages: await convertToModelMessages(messages),
  });

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({ stream: result.stream }),
  });
}