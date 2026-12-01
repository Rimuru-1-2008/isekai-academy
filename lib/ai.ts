import { GoogleGenerativeAI } from "@google/generative-ai";
import { z } from "zod";
import type { Emotion, StudyQuestData, TonePreset } from "./types";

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

const QuestSchema = z.object({
  title: z.string(),
  summary: z.array(z.string()).min(4).max(6),
  questions: z
    .array(
      z.object({
        question: z.string(),
        options: z.array(z.string()).length(4),
        correctIndex: z.number().int().min(0).max(3),
        explanation: z.string()
      })
    )
    .length(5),
  keyTerms: z
    .array(
      z.object({
        term: z.string(),
        meaning: z.string()
      })
    )
    .min(3)
    .max(3)
});

function getClientGeminiKey(): string | undefined {
  if (typeof window !== "undefined") {
    const stored = window.localStorage.getItem("isekai_gemini_api_key")?.trim();
    if (stored) return stored;
  }
  return process.env.NEXT_PUBLIC_GEMINI_API_KEY?.trim() || undefined;
}

export interface ChatRequest {
  message: string;
  tone?: TonePreset | string;
  language?: string;
  sliders?: Record<string, number>;
  history?: Array<{ role: string; content: string }>;
}

export interface ChatResponse {
  reply: string;
  emotion: Emotion;
  intensity: number;
  action: "none" | "show_summary" | "start_quiz" | "give_hint" | "start_focus";
}

export async function chatWithCompanion({
  message,
  tone = "stoic",
  language = "en",
  sliders = {},
  history = []
}: ChatRequest): Promise<ChatResponse> {
  try {
    const apiKey = getClientGeminiKey();
    const modelName = process.env.NEXT_PUBLIC_GEMINI_MODEL || "gemini-1.5-flash";

    if (apiKey) {
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({
        model: modelName,
        generationConfig: { responseMimeType: "application/json" }
      });

      const systemPrompt = SYSTEM_PROMPT_TEMPLATE.replace("{TONE}", tone)
        .replace("{LANGUAGE}", language)
        .replace("{WARMTH}", String(sliders.warmth || 2))
        .replace("{SASS}", String(sliders.sass || 3))
        .replace("{STRICTNESS}", String(sliders.strictness || 4))
        .replace("{DRAMA}", String(sliders.drama || 2))
        .replace("{HUMOR}", String(sliders.humor || 2))
        .replace("{INTENSITY}", String(sliders.intensity || 4));

      const chatHistoryPrompt = history
        .map((h) => `${h.role === "user" ? "Student" : "Levi"}: ${h.content}`)
        .join("\n");

      const prompt = `${systemPrompt}\n\nRecent History:\n${chatHistoryPrompt}\n\nStudent: ${message}\nLevi response JSON:`;
      const result = await model.generateContent(prompt);
      const parsed = JSON.parse(result.response.text()) as ChatResponse;
      return parsed;
    }
  } catch (error) {
    console.error("Chat AI error:", error);
  }

  let fallbackReply = "Tch. Stop dilly-dallying. Keep your head clear and review the notes.";
  let fallbackEmotion: Emotion = "neutral";
  let fallbackAction: ChatResponse["action"] = "none";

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

  return {
    reply: fallbackReply,
    emotion: fallbackEmotion,
    intensity: 3,
    action: fallbackAction
  };
}

export async function forgeQuestFromNotes(notes: string): Promise<StudyQuestData> {
  if (!notes || !notes.trim()) {
    throw new Error("Missing notes payload");
  }

  try {
    const apiKey = getClientGeminiKey();
    const modelName = process.env.NEXT_PUBLIC_GEMINI_MODEL || "gemini-1.5-flash";

    if (apiKey) {
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({
        model: modelName,
        generationConfig: { responseMimeType: "application/json" }
      });

      const prompt = `You are the study quest synthesizer for Isekai Academy.
Analyze the following student notes and generate a structured study quest.
Use ONLY the facts in the student's notes.

JSON Schema required:
{
  "title": "Short punchy study topic title",
  "summary": ["5 to 6 concise spoken-style summary bullet points"],
  "questions": [
    {
      "question": "Question text",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctIndex": 0,
      "explanation": "Brief explanation of why this option is correct"
    }
  ],
  "keyTerms": [
    { "term": "Term name", "meaning": "One sentence concise definition" }
  ]
}

Student Notes:
${notes}`;

      const result = await model.generateContent(prompt);
      const raw = JSON.parse(result.response.text());
      return QuestSchema.parse(raw);
    }
  } catch (error) {
    console.error("Quest AI error:", error);
  }

  return {
    title: "Tactical Titan Intel & Formation Strategy",
    summary: [
      "Titans rapidly regenerate flesh unless the 1m x 10cm nape section is precisely severed.",
      "The Omni-Directional Mobility (ODM) gear provides 3D tactical agility using gas canisters and steel wire winches.",
      "Commander Erwin's Long-Distance Scouting Formation uses red, green, and black smoke flares to evade contact.",
      "Titan Shifter activation strictly requires bodily pain paired with intense mental objective.",
      "The Founding Titan commands subjects and pure titans through the non-physical Path nexus."
    ],
    questions: [
      {
        question: "What is the critical biological target to eliminate a standard Titan?",
        options: [
          "Piercing the central spinal cord near the waist",
          "Severing a 1m tall by 10cm wide section of the nape",
          "Crushing the carotid artery in the throat",
          "Slicing off both optical nerves"
        ],
        correctIndex: 1,
        explanation: "The Titan nape houses the regenerative junction core."
      },
      {
        question: "In the Scout Regiment's Long-Distance Formation, what does BLACK smoke signal?",
        options: [
          "All supplies exhausted",
          "Route blocked by terrain",
          "Aberrant Titan spotted",
          "Formation retreat command"
        ],
        correctIndex: 2,
        explanation: "Black smoke signals an aberrant titan whose unpredictable course endangers soldiers."
      },
      {
        question: "Which condition must accompany physical injury for a Shifter to transform?",
        options: [
          "A clear mental objective or purpose",
          "A vocal incantation command",
          "Direct sunlight exposure",
          "Adrenaline levels above 180 bpm"
        ],
        correctIndex: 0,
        explanation: "Bodily harm alone is insufficient; strong mental will and focus are mandatory."
      },
      {
        question: "What equipment allows Scout Regiment soldiers to achieve 3D aerial mobility?",
        options: [
          "Mag-lev gliding cloaks",
          "Omni-Directional Mobility (ODM) gear with pressurized gas",
          "Hydraulic steam exoskeletons",
          "Counter-weight catapult harnesses"
        ],
        correctIndex: 1,
        explanation: "ODM gear employs gas propulsion and cable winches for high-velocity traversal."
      },
      {
        question: "Through what conduit does the Founding Titan govern Eldians and pure titans?",
        options: [
          "High-frequency ultrasonic frequencies",
          "Airborne microscopic spore diffusion",
          "The metaphysical Paths connecting all Subjects of Ymir",
          "Direct eye contact line-of-sight"
        ],
        correctIndex: 2,
        explanation: "The Paths transcend spatial-temporal distance, connecting all Eldians to the Founder."
      }
    ],
    keyTerms: [
      { term: "ODM Gear", meaning: "Gas-powered spatial maneuvering harness with ultra-hard steel snap blades." },
      { term: "Titan Nape", meaning: "The 1m x 10cm fatal point containing the regenerative control axis." },
      { term: "Paths", meaning: "The timeless metaphysical network linking all Subjects of Ymir." }
    ]
  };
}
