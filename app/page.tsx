"use client";

import React, { useEffect } from "react";
import dynamic from "next/dynamic";
import { HeaderNav } from "@/components/hud/HeaderNav";
import { LeftTelemetry } from "@/components/hud/LeftTelemetry";
import { DialoguePlate } from "@/components/dialogue/DialoguePlate";
import { SoulLinkModal } from "@/components/modals/SoulLinkModal";
import { CharacterRosterModal } from "@/components/modals/CharacterRosterModal";
import { StudyForgeScroll } from "@/components/study/StudyForgeScroll";
import { LoreSummary } from "@/components/study/LoreSummary";
import { CodexCards } from "@/components/study/CodexCards";
import { DuelBattle } from "@/components/study/DuelBattle";
import { QuestReport } from "@/components/study/QuestReport";
import { CinematicIntro } from "@/components/intro/CinematicIntro";
import { soundEngine } from "@/lib/sound";

// Dynamic import for WebGL stage with no SSR
const CharacterStage = dynamic(
  () => import("@/components/stage/CharacterStage").then((mod) => mod.CharacterStage),
  { ssr: false }
);

export default function Home() {
  useEffect(() => {
    // Unlock sound on first click
    const handleFirstClick = () => {
      soundEngine.init();
      window.removeEventListener("click", handleFirstClick);
    };
    window.addEventListener("click", handleFirstClick);
    return () => window.removeEventListener("click", handleFirstClick);
  }, []);

  return (
    <main className="relative w-screen h-screen overflow-hidden bg-void">
      {/* 1. Cinematic Intro Sequence (9s, Skippable) */}
      <CinematicIntro />

      {/* 2. Interactive Character Stage (WebGL 2.5D Shaders + Halo + Particles) */}
      <CharacterStage />

      {/* 3. Top Navigation & Header Telemetry */}
      <HeaderNav />

      {/* 4. Left Telemetry Strip (Wings of Freedom Crest, Level, Bond, Streak) */}
      <LeftTelemetry />

      {/* 5. Visual Novel Dialogue Plate & Push-To-Talk Mic */}
      <DialoguePlate />

      {/* 6. Overlays & Study Pipeline Phases */}
      <SoulLinkModal />
      <CharacterRosterModal />
      <StudyForgeScroll />
      <LoreSummary />
      <CodexCards />
      <DuelBattle />
      <QuestReport />
    </main>
  );
}
