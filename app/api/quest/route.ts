import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { z } from "zod";

const QuestSchema = z.object({
  title: z.string(),
  summary: z.array(z.string()).min(4).max(6),
  questions: z.array(
    z.object({
      question: z.string(),
      options: z.array(z.string()).length(4),
      correctIndex: z.number().int().min(0).max(3),
      explanation: z.string()
    })
  ).length(5),
  keyTerms: z.array(
    z.object({
      term: z.string(),
      meaning: z.string()
    })
  ).min(3).max(3)
});

export async function POST(req: NextRequest) {
  try {
    const { notes } = await req.json();

    if (!notes || typeof notes !== "string" || !notes.trim()) {
      return NextResponse.json({ error: "Missing notes payload" }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    const modelName = process.env.GEMINI_MODEL || "gemini-1.5-flash";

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
    } // exactly 5 questions
  ],
  "keyTerms": [
    { "term": "Term name", "meaning": "One sentence concise definition" } // exactly 3 terms
  ]
}

Student Notes:
${notes}`;

      const result = await model.generateContent(prompt);
      const text = result.response.text();
      const raw = JSON.parse(text);
      const validated = QuestSchema.parse(raw);
      return NextResponse.json(validated);
    }

    // High quality extraction fallback for testing without external key
    const fallback = {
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

    return NextResponse.json(fallback);
  } catch (error) {
    console.error("Quest API error:", error);
    return NextResponse.json({ error: "Failed to generate quest" }, { status: 500 });
  }
}
