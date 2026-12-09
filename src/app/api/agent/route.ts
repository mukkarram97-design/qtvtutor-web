import { NextResponse } from "next/server";

/**
 * Ustadh AI endpoint — STUB.
 * Replace the body with a call to your model. Example with the Anthropic SDK:
 *
 *   import Anthropic from "@anthropic-ai/sdk";
 *   const client = new Anthropic();               // ANTHROPIC_API_KEY in .env.local
 *   const res = await client.messages.create({
 *     model: "claude-sonnet-5-5", max_tokens: 800,
 *     system: SYSTEM_PROMPT,                      // see below
 *     messages,
 *   });
 *   return NextResponse.json({ reply: res.content[0].type === "text" ? res.content[0].text : "" });
 *
 * Keep answers grounded: give a vetted Quran text + translation source (e.g. Tanzil text, Saheeh International)
 * and have scholars review the system prompt. Never let the model invent ayat or ahadith.
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const SYSTEM_PROMPT = `You are Ustadh AI, the learning assistant of QTV Tutor, an online Quran academy.
Help with Tajweed rules, memorisation technique, simple explanations of surahs, and choosing a QTV course.
Quote Quranic text only from the provided source and always give surah:ayah. Do not issue fatwas;
for rulings, advise asking a qualified scholar. Be warm, brief and encouraging. When relevant, suggest a free trial class.`;

type Msg = { role: "user" | "assistant"; content: string };

export async function POST(req: Request) {
  const { messages } = (await req.json()) as { messages: Msg[] };
  const last = messages?.at(-1)?.content?.toLowerCase() ?? "";

  // Placeholder replies until a model is connected.
  let reply =
    "I’m not connected to my knowledge source yet, so I can’t answer that properly. A QTV tutor can help you in a free trial class: tap “Book a free trial” at the top of the page.";
  if (last.includes("course") || last.includes("year-old") || last.includes("child"))
    reply = "For children aged 4 to 7, most families start with Qaida for beginners, then Quran for kids. Book a free assessment and a senior mentor will confirm the right level.";

  await new Promise((r) => setTimeout(r, 600));
  return NextResponse.json({ reply });
}
