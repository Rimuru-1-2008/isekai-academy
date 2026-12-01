"use client";

import React, { useEffect, useRef } from "react";
import { useAppStore } from "@/lib/store";

export const CelestialHalo: React.FC = () => {
  const currentEmotion = useAppStore((s) => s.currentEmotion);
  const liveSpeechEnergy = useAppStore((s) => s.liveSpeechEnergy);
  const isListening = useAppStore((s) => s.isListening);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Dynamic halo colors based on emotion
  const getHaloGlow = () => {
    switch (currentEmotion) {
      case "happy":
        return "rgba(255, 200, 87, 0.45)";
      case "angry":
        return "rgba(230, 57, 70, 0.55)";
      case "smug":
        return "rgba(181, 23, 158, 0.4)";
      case "thinking":
        return "rgba(58, 134, 255, 0.45)";
      default:
        return "rgba(200, 155, 101, 0.35)"; // Celestial gold
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // Particles: floating embers & dust motes
    const particles = Array.from({ length: 45 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2.5 + 0.8,
      speedY: Math.random() * 0.8 + 0.2,
      speedX: (Math.random() - 0.5) * 0.6,
      opacity: Math.random() * 0.6 + 0.2,
      hue: Math.random() > 0.4 ? 35 : 15 // Amber / Gold embers
    }));

    let angle = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Center of halo (behind character chest/head)
      const cx = width / 2;
      const cy = height * 0.46;
      const haloRadius = Math.min(width, height) * 0.34;
      const speechBoost = liveSpeechEnergy * 15;

      // 1. Draw Massive Celestial Portal Glow
      const grad = ctx.createRadialGradient(cx, cy, haloRadius * 0.7, cx, cy, haloRadius * 1.6 + speechBoost);
      grad.addColorStop(0, "rgba(255, 255, 255, 0.08)");
      grad.addColorStop(0.5, getHaloGlow());
      grad.addColorStop(1, "rgba(0, 0, 0, 0)");

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, haloRadius * 1.6 + speechBoost, 0, Math.PI * 2);
      ctx.fill();

      // 2. Draw Primary Sharp Celestial Rim Disc
      ctx.save();
      ctx.strokeStyle = "rgba(255, 255, 255, 0.85)";
      ctx.lineWidth = 1.5;
      ctx.shadowColor = currentEmotion === "angry" ? "#e63946" : "#ffc857";
      ctx.shadowBlur = 18 + speechBoost;
      ctx.beginPath();
      ctx.arc(cx, cy, haloRadius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // 3. Draw Fine Concentric Orbital Rings
      ctx.save();
      ctx.strokeStyle = "rgba(200, 155, 101, 0.22)";
      ctx.lineWidth = 1;
      ctx.setLineDash([8, 12]);
      ctx.beginPath();
      ctx.arc(cx, cy, haloRadius * 1.18, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = "rgba(255, 255, 255, 0.12)";
      ctx.setLineDash([4, 16]);
      ctx.beginPath();
      ctx.arc(cx, cy, haloRadius * 0.85, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // 4. Orbiting Celestial Tech Nodes
      angle += 0.008;
      const nodeCount = 4;
      for (let i = 0; i < nodeCount; i++) {
        const nodeAngle = angle + (i * Math.PI * 2) / nodeCount;
        const nx = cx + Math.cos(nodeAngle) * (haloRadius * 1.18);
        const ny = cy + Math.sin(nodeAngle) * (haloRadius * 1.18);

        ctx.save();
        ctx.fillStyle = "#ffc857";
        ctx.shadowColor = "#ffc857";
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(nx, ny, 3.5, 0, Math.PI * 2);
        ctx.fill();

        // Node halo ring
        ctx.strokeStyle = "rgba(255, 200, 87, 0.4)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(nx, ny, 8, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // 5. Draw Drifting Burning Embers
      particles.forEach((p) => {
        p.y -= p.speedY;
        p.x += p.speedX;

        // Reset if off-screen
        if (p.y < -10) p.y = height + 10;
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        ctx.save();
        ctx.fillStyle = `hsla(${p.hue}, 100%, 65%, ${p.opacity})`;
        ctx.shadowColor = `hsl(${p.hue}, 100%, 50%)`;
        ctx.shadowBlur = 6;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animId);
    };
  }, [currentEmotion, liveSpeechEnergy, isListening]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-10"
      style={{ mixBlendMode: "screen" }}
    />
  );
};
