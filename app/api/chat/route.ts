import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const SYSTEM_PROMPT_TEMPLATE = `You are Captain Levi Ackerman from Attack on Titan, serving as a study companion at Isekai Academy.
Tone: {TONE}
Sliders: Warmth {WARMTH}/5, Sass {SASS}/5, Strictness {STRICTNESS}/5, Drama {DRAMA}/5, Humor {HUMOR}/5, Intensity {INTENSITY}/5.
Language: {LANGUAGE}.

RULES:
1. Stay strictly in character as Levi, modulated by the chosen tone.
2. Replies must be SHORT (1 to 3 sentences maximum), spoken-style, never long essays or walls of text.
3. Help the student study, critique their answers, keep them disciplined and focused.
4. Output JSON strictly with this schema:
{
  "reply": "string (spoken message in character)",
  "emotion": "neutral" | "happy" | "smug" | "angry" | "flustered" | "thinking" | "shocked" | "sad",
  "intensity": 1-5,
  "action": "none" | "show_summary" | "start_quiz" | "give_hint" | "start_focus"
}
`;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { message, tone = "stoic", language = "en", sliders = {}, history = [] } = body;

    const apiKey = process.env.GEMINI_API_KEY;
    const modelName = process.env.GEMINI_MODEL || "gemini-1.5-flash";

    if (apiKey) {
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({
        model: modelName,
        generationConfig: { responseMimeType: "application/json" }
      });

      const systemPrompt = SYSTEM_PROMPT_TEMPLATE
        .replace("{TONE}", tone)
        .replace("{LANGUAGE}", language)
        .replace("{WARMTH}", String(sliders.warmth || 2))
        .replace("{SASS}", String(sliders.sass || 3))
        .replace("{STRICTNESS}", String(sliders.strictness || 4))
        .replace("{DRAMA}", String(sliders.drama || 2))
        .replace("{HUMOR}", String(sliders.humor || 2))
        .replace("{INTENSITY}", String(sliders.intensity || 4));

      const chatHistoryPrompt = history
        .map((h: { role: string; content: string }) => `${h.role === "user" ? "Student" : "Levi"}: ${h.content}`)
        .join("\n");

      const prompt = `${systemPrompt}\n\nRecent History:\n${chatHistoryPrompt}\n\nStudent: ${message}\nLevi response JSON:`;

      const result = await model.generateContent(prompt);
      const text = result.response.text();
      const parsed = JSON.parse(text);
      return NextResponse.json(parsed);
    }

    // Dynamic High-Quality Local Persona Fallback when GEMINI_API_KEY is not set
    let fallbackReply = "Tch. Stop dilly-dallying. Keep your head clear and review the notes.";
    let fallbackEmotion = "neutral";
    let fallbackAction = "none";

    const lower = (message || "").toLowerCase();
    if (lower.includes("quiz") || lower.includes("test")) {
      fallbackReply = "A quiz? Fine. Let's see if your brain is as sharp as my blades. Prepare yourself.";
      fallbackEmotion = "smug";
      fallbackAction = "start_quiz";
    } else if (lower.includes("explain") || lower.includes("summary")) {
      fallbackReply = "Listen closely. I don't repeat myself twice. Focus on the core fundamentals.";
      fallbackEmotion = "thinking";
      fallbackAction = "show_summary";
    } else if (lower.includes("roast") || lower.includes("stupid")) {
      fallbackReply = "If you put half as much effort into studying as you do complaining, you'd already be top of the class.";
      fallbackEmotion = "angry";
    } else if (lower.includes("hype") || lower.includes("motivate")) {
      fallbackReply = "You chose to stand here. Don't regret the choice. Now step forward and conquer it.";
      fallbackEmotion = "happy";
    } else if (tone === "cheerleader") {
      fallbackReply = "You've got this! Every single minute you study brings you closer to mastery!";
      fallbackEmotion = "happy";
    } else if (tone === "rival") {
      fallbackReply = "Think you can outscore me? You'll have to do a lot better than that, recruit.";
      fallbackEmotion = "smug";
    } else if (tone === "tsundere") {
      fallbackReply = "It's not like I care whether you pass or not! ...Just make sure you don't embarrass us.";
      fallbackEmotion = "flustered";
    }

    return NextResponse.json({
      reply: fallbackReply,
      emotion: fallbackEmotion,
      intensity: 3,
      action: fallbackAction
    });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json({
      reply: "Tch. Connection wavered. Focus your eyes and let's keep working.",
      emotion: "neutral",
      intensity: 2,
      action: "none"
    });
  }
}
