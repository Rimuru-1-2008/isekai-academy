"use client";

import React, { useState } from "react";
import { useAppStore } from "@/lib/store";
import { X, Upload, FileText, Sparkles, Wand2 } from "lucide-react";
import { soundEngine } from "@/lib/sound";

const SAMPLE_NOTES = `TITAN BIOLOGY & THE SURVEY CORPS STRATEGY

1. Titan Anatomy: Titans are giant humanoid entities with extremely high body temperatures. They lack digestive tracts and regenerate rapidly unless the 1-meter tall, 10-centimeter wide nape of their neck is severed.
2. The Omni-Directional Mobility (ODM) Gear: A gas-powered spatial maneuvering harness developed by the Scout Regiment. It utilizes high-pressure gas cylinders, wire grappling winches, and dual snap-blade swords made of ultra-hard steel.
3. The Long-Distance Enemy Scouting Formation: Devised by Commander Erwin Smith to minimize casualties beyond Wall Rose. It spans several kilometers using red (titan spotted), green (clear path), and black (aberrant titan) smoke signal flares.
4. Titan Shifters: Humans who possess the power of the Nine Titans. They can trigger transformations through self-injury combined with a clear mental objective.
5. The Founding Titan: The apex entity capable of manipulating Eldian memories and commanding pure titans via the Path network.`;

export const StudyForgeScroll: React.FC = () => {
  const studyPhase = useAppStore((s) => s.studyPhase);
  const setStudyPhase = useAppStore((s) => s.setStudyPhase);
  const setQuestData = useAppStore((s) => s.setQuestData);
  const setEmotion = useAppStore((s) => s.setEmotion);
  const addMessage = useAppStore((s) => s.addMessage);

  const [notes, setNotes] = useState("");
  const [isForging, setIsForging] = useState(false);

  if (studyPhase !== "forge") return null;

  const handleStartForge = async (notesText: string) => {
    if (!notesText.trim() || isForging) return;
    setIsForging(true);
    soundEngine.playIntroRiser();
    setEmotion("thinking");

    addMessage({
      role: "assistant",
      content: "Analyzing your notes. Transmuting key concepts into tactical trial questions...",
      emotion: "thinking"
    });

    try {
      const res = await fetch("/api/quest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ notes: notesText.trim() })
      });

      if (res.ok) {
        const quest = await res.json();
        soundEngine.playCorrectChime();
        setQuestData(quest);
        addMessage({
          role: "assistant",
          content: `Notes transmuted. 5 strategic objectives extracted. Prepare yourself.`,
          emotion: "smug"
        });
      } else {
        throw new Error("Quest generation failed");
      }
    } catch {
      // Fallback default quest based on sample notes
      const fallbackQuest = {
        title: "Titan Anatomy & Tactical Formations",
        summary: [
          "Titans regenerate rapidly unless the 1m x 10cm nape of the neck is severed.",
          "ODM gear utilizes high-pressure gas and wire winches for 3D combat.",
          "Smoke flares guide the Scouting Formation: Red = titan, Green = route, Black = aberrant.",
          "Titan Shifter transformations require self-injury and clear purpose.",
          "The Founding Titan commands pure titans and alters memories via Paths."
        ],
        questions: [
          {
            question: "What is the exact fatal vulnerability of a standard Titan?",
            options: [
              "Severing the spinal cord in the lower back",
              "Slicing 1m tall by 10cm wide section of the nape",
              "Piercing the frontal heart cavity",
              "Decapitation of the frontal skull"
            ],
            correctIndex: 1,
            explanation: "The Titan nape contains the nervous connection necessary for regeneration."
          },
          {
            question: "What does a BLACK smoke signal flare signify in Erwin's Scouting Formation?",
            options: [
              "Titan eliminated",
              "Route completely blocked",
              "Aberrant Titan spotted",
              "Low gas supply"
            ],
            correctIndex: 2,
            explanation: "Black smoke denotes an aberrant titan whose unpredictable movement threatens the formation."
          },
          {
            question: "What two conditions are required for a Titan Shifter to transform?",
            options: [
              "Full adrenaline and adrenaline surge",
              "Physical injury and a clear mental objective",
              "Consuming titan spinal fluid under moonlight",
              "Verbal trigger command and sunlight"
            ],
            correctIndex: 1,
            explanation: "Transformation requires bodily pain/blood draw coupled with concentrated mental purpose."
          },
          {
            question: "What alloy is utilized for the blades of the ODM gear?",
            options: [
              "Titanium carbide",
              "Ultra-hard steel forged in industrial furnaces",
              "Iron-sand Damascus weave",
              "Tungsten core cobalt"
            ],
            correctIndex: 1,
            explanation: "Ultra-hard steel blades are specifically formulated to slice hardened titan flesh."
          },
          {
            question: "How does the Founding Titan communicate with and command Subjects of Ymir?",
            options: [
              "Through airborne chemical pheromones",
              "Through high-frequency vocal shrieks only",
              "Through the non-physical Path network spanning space and time",
              "Through optical hypnosis"
            ],
            correctIndex: 2,
            explanation: "The Paths connect all Eldians directly to the Founder at coordinate zero."
          }
        ],
        keyTerms: [
          { term: "ODM Gear", meaning: "Omni-Directional Mobility spatial maneuvering equipment." },
          { term: "Titan Nape", meaning: "1m x 10cm fatal biological target point on titan neck." },
          { term: "Aberrant", meaning: "Titan displaying non-standard aggressive or erratic movement." }
        ]
      };
      soundEngine.playCorrectChime();
      setQuestData(fallbackQuest);
    } finally {
      setIsForging(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/80 backdrop-blur-2xl select-none">
      {/* Ancient Parchment Scroll Container */}
      <div className="relative w-full max-w-3xl rounded-3xl bg-zinc-950/95 border border-gold/40 shadow-[0_25px_70px_rgba(0,0,0,0.95)] overflow-hidden flex flex-col">
        {/* Header Bar */}
        <div className="flex items-center justify-between px-8 py-5 border-b border-white/10 bg-zinc-900/40">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-gold/15 border border-gold/30 text-gold">
              <FileText className="w-5 h-5 text-gold-light" />
            </div>
            <div>
              <h2 className="text-xl font-bold font-display text-white tracking-wider flex items-center gap-2">
                STUDY FORGE SCROLL
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-gold/20 text-gold-light border border-gold/30">
                  RITUAL TABLET
                </span>
              </h2>
              <p className="text-xs text-zinc-400">
                Deposit your study notes or syllabus text to initiate the tactical study duel.
              </p>
            </div>
          </div>
          <button
            onClick={() => setStudyPhase("idle")}
            className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Forge Body */}
        <div className="p-8 space-y-6">
          {/* Text Area */}
          <div className="relative">
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Paste your study notes, textbook chapters, or formulas here..."
              rows={8}
              className="w-full bg-black/50 border border-white/10 focus:border-gold/50 rounded-2xl p-5 text-sm text-zinc-200 placeholder-zinc-500 font-sans leading-relaxed focus:outline-none transition-colors"
            />
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              onClick={() => {
                soundEngine.playTick();
                setNotes(SAMPLE_NOTES);
              }}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-zinc-300 hover:text-white transition-all"
            >
              <Wand2 className="w-3.5 h-3.5 text-gold-light" />
              <span>Try Sample Notes (Titan Biology)</span>
            </button>

            <button
              onClick={() => handleStartForge(notes)}
              disabled={isForging || !notes.trim()}
              className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-amber-500 to-gold hover:from-amber-400 hover:to-gold-light text-zinc-950 font-bold text-xs uppercase tracking-widest transition-all duration-300 shadow-[0_0_25px_rgba(255,160,40,0.4)] disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <Sparkles className="w-4 h-4" />
              <span>{isForging ? "Transmuting Ritual..." : "Begin Study Ritual"}</span>
            </button>
          </div>

          {/* Ritual Alchemical Circle Animation when forging */}
          {isForging && (
            <div className="p-6 rounded-2xl bg-gold/10 border border-gold/30 flex items-center justify-center gap-4 text-gold-light font-mono text-sm animate-pulse">
              <span className="w-3 h-3 rounded-full bg-gold animate-ping" />
              <span>Transmuting knowledge into tactical combat duel...</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
