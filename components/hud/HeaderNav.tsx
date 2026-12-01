"use client";

import React, { useState, useEffect } from "react";
import { useAppStore, TONE_PRESETS } from "@/lib/store";
import { Sparkles, Users, Volume2, VolumeX, BookOpen } from "lucide-react";
import { soundEngine } from "@/lib/sound";

export const HeaderNav: React.FC = () => {
  const currentTone = useAppStore((s) => s.currentTone);
  const masterMuted = useAppStore((s) => s.masterMuted);
  const setAudioVolumes = useAppStore((s) => s.setAudioVolumes);
  const musicVolume = useAppStore((s) => s.musicVolume);
  const sfxVolume = useAppStore((s) => s.sfxVolume);
  const voiceVolume = useAppStore((s) => s.voiceVolume);
  
  const setSoulLinkOpen = useAppStore((s) => s.setSoulLinkOpen);
  const setRosterOpen = useAppStore((s) => s.setRosterOpen);
  const setStudyPhase = useAppStore((s) => s.setStudyPhase);
  const studyPhase = useAppStore((s) => s.studyPhase);

  const [timeStr, setTimeStr] = useState("19:02 PM");
  const [dateStr, setDateStr] = useState("WED, 6 SEP");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }));
      setDateStr(now.toLocaleDateString("en-US", { weekday: "short", day: "numeric", month: "short" }).toUpperCase());
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const toggleSound = () => {
    const newMuted = !masterMuted;
    setAudioVolumes(newMuted, musicVolume, sfxVolume, voiceVolume);
    if (!newMuted) {
      soundEngine.playTick();
    }
  };

  const activeToneInfo = TONE_PRESETS[currentTone];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-6 py-4 flex items-center justify-between pointer-events-none select-none">
      {/* 1. Left Telemetry Branding & Clock (Reference Pin 1146306911429517328) */}
      <div className="flex items-center gap-4 pointer-events-auto">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-void/60 backdrop-blur-md border border-white/10 text-xs font-mono text-zinc-400">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>{dateStr}</span>
          <span className="text-zinc-600">|</span>
          <span className="text-zinc-200 font-semibold">{timeStr}</span>
          <span className="text-zinc-600">|</span>
          <span className="text-gold tracking-widest text-[10px]">#SURVEY_CORPS</span>
        </div>
      </div>

      {/* 2. Right Action Controls (Pill Design from Pin 1088111959986134023) */}
      <div className="flex items-center gap-3 pointer-events-auto">
        {/* Study Forge Trigger */}
        {studyPhase === "idle" && (
          <button
            onClick={() => {
              soundEngine.playWhoosh(0.3);
              setStudyPhase("forge");
            }}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-gold/15 hover:bg-gold/25 border border-gold/40 text-gold-light hover:text-white text-xs font-semibold tracking-wider uppercase transition-all duration-300 shadow-[0_0_20px_rgba(200,155,101,0.25)] hover:shadow-[0_0_30px_rgba(200,155,101,0.5)]"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Forge Notes</span>
          </button>
        )}

        {/* Persistent Glowing Soul Link Button */}
        <button
          onClick={() => setSoulLinkOpen(true)}
          className="group relative flex items-center gap-2.5 px-4 py-2 rounded-full bg-gradient-to-r from-amber-500/20 via-gold/30 to-amber-600/20 hover:from-amber-500/35 hover:to-gold/45 border border-gold/50 text-white text-xs font-semibold tracking-wider transition-all duration-300 shadow-[0_0_25px_rgba(255,160,40,0.35)] hover:shadow-[0_0_40px_rgba(255,160,40,0.65)]"
        >
          <Sparkles className="w-3.5 h-3.5 text-gold-light animate-spin-slow" />
          <span className="font-mono text-[11px] text-gold-light uppercase tracking-widest">
            Soul Link:
          </span>
          <span className="text-zinc-100 font-bold group-hover:text-gold-light">
            {activeToneInfo?.name || "Stoic"}
          </span>
          <span className="text-[10px] px-1.5 py-0.5 rounded bg-black/40 text-gold border border-gold/20 font-mono">
            {activeToneInfo?.icon}
          </span>
        </button>

        {/* Character Roster */}
        <button
          onClick={() => setRosterOpen(true)}
          className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-void/60 hover:bg-zinc-800/80 backdrop-blur-md border border-white/10 hover:border-white/25 text-xs text-zinc-300 hover:text-white transition-all duration-200"
          title="Character Roster"
        >
          <Users className="w-3.5 h-3.5 text-zinc-400" />
          <span className="font-mono text-[11px]">Roster</span>
        </button>

        {/* Sound Toggle */}
        <button
          onClick={toggleSound}
          className="p-2 rounded-full bg-void/60 hover:bg-zinc-800/80 backdrop-blur-md border border-white/10 text-zinc-300 hover:text-white transition-all duration-200"
          title={masterMuted ? "Unmute Audio" : "Mute Audio"}
        >
          {masterMuted ? (
            <VolumeX className="w-4 h-4 text-red-400" />
          ) : (
            <Volume2 className="w-4 h-4 text-gold-light" />
          )}
        </button>
      </div>
    </header>
  );
};
