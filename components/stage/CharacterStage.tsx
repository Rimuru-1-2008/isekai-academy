"use client";

import React, { useEffect, useRef, useState, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useAppStore } from "@/lib/store";
import { CelestialHalo } from "./CelestialHalo";

// Custom 2.5D Parallax Shader Material
const ParallaxShader = {
  uniforms: {
    uTexture: { value: null },
    uDepth: { value: null },
    uMouse: { value: new THREE.Vector2(0, 0) },
    uThreshold: { value: new THREE.Vector2(0.025, 0.025) },
    uTime: { value: 0 },
    uAudioLevel: { value: 0 },
    uEmotionColor: { value: new THREE.Color("#c89b65") }
  },
  vertexShader: `
    varying vec2 vUv;
    uniform float uTime;
    uniform float uAudioLevel;

    void main() {
      vUv = uv;
      vec3 pos = position;

      // Subtle cloth/hair swaying noise at outer edges
      float edgeFactor = smoothstep(0.3, 0.5, abs(uv.x - 0.5));
      pos.x += sin(uTime * 1.8 + pos.y * 3.0) * 0.012 * edgeFactor;
      pos.y += cos(uTime * 1.2) * 0.008;

      // Audio speaking pulse
      pos.z += uAudioLevel * 0.03;

      gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    }
  `,
  fragmentShader: `
    uniform sampler2D uTexture;
    uniform sampler2D uDepth;
    uniform vec2 uMouse;
    uniform vec2 uThreshold;
    uniform float uAudioLevel;
    uniform vec3 uEmotionColor;
    varying vec2 vUv;

    void main() {
      // Sample depth map (white is near, black is far)
      float depth = texture2D(uDepth, vUv).r;

      // 2.5D Parallax UV offset
      vec2 parallaxOffset = uMouse * depth * uThreshold;
      vec2 displacedUv = vUv + parallaxOffset;

      vec4 color = texture2D(uTexture, displacedUv);

      // Discard transparent background
      if (color.a < 0.05) discard;

      // Dynamic rim lighting along silhouette edges
      float rim = pow(1.0 - depth, 2.5) * (0.3 + uAudioLevel * 0.8);
      color.rgb += uEmotionColor * rim * 0.5;

      gl_FragColor = color;
    }
  `
};

interface CharacterPlaneProps {
  emotion: string;
}

const CharacterPlane: React.FC<CharacterPlaneProps> = ({ emotion }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const liveSpeechEnergy = useAppStore((s) => s.liveSpeechEnergy);
  const currentEmotion = useAppStore((s) => s.currentEmotion);
  const isListening = useAppStore((s) => s.isListening);

  // Mouse coords normalized (-1 to 1)
  const targetMouse = useRef({ x: 0, y: 0 });
  const currentMouse = useRef({ x: 0, y: 0 });

  // Texture cache
  const textureLoader = useMemo(() => new THREE.TextureLoader(), []);
  const [characterTexture, setCharacterTexture] = useState<THREE.Texture | null>(null);
  const [depthTexture, setDepthTexture] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    // Load depth map once
    textureLoader.load("/characters/levi/depth.png", (tex) => {
      tex.minFilter = THREE.LinearFilter;
      setDepthTexture(tex);
    });
  }, [textureLoader]);

  useEffect(() => {
    // Load active emotion image
    const path = `/characters/levi/${emotion}.png`;
    textureLoader.load(path, (tex) => {
      tex.minFilter = THREE.LinearFilter;
      setCharacterTexture(tex);
    });
  }, [emotion, textureLoader]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      targetMouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useFrame((state, delta) => {
    if (!materialRef.current || !meshRef.current) return;

    // Smooth spring-damped mouse tracking
    currentMouse.current.x += (targetMouse.current.x - currentMouse.current.x) * 0.06;
    currentMouse.current.y += (targetMouse.current.y - currentMouse.current.y) * 0.06;

    const mat = materialRef.current;
    mat.uniforms.uTime.value = state.clock.getElapsedTime();
    mat.uniforms.uMouse.value.set(currentMouse.current.x, currentMouse.current.y);
    mat.uniforms.uAudioLevel.value = liveSpeechEnergy;

    // Emotion rim light color
    let hex = "#c89b65";
    if (currentEmotion === "angry") hex = "#e63946";
    if (currentEmotion === "happy") hex = "#ffc857";
    if (currentEmotion === "smug") hex = "#b5179e";
    if (currentEmotion === "thinking") hex = "#3a86ff";
    mat.uniforms.uEmotionColor.value.set(hex);

    // Idle life: continuous 4-second breathing sine wave
    const breath = Math.sin(state.clock.getElapsedTime() * 1.5) * 0.008;
    const audioScale = liveSpeechEnergy * 0.02;
    const listeningLean = isListening ? -0.1 : 0;

    meshRef.current.scale.set(1.0 + breath + audioScale, 1.0 + breath + audioScale, 1.0);
    meshRef.current.position.y = -0.15 + breath * 0.5 + listeningLean;
  });

  if (!characterTexture || !depthTexture) return null;

  return (
    <mesh ref={meshRef} position={[0, -0.15, 0]}>
      <planeGeometry args={[2.8, 3.7, 32, 32]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={ParallaxShader.vertexShader}
        fragmentShader={ParallaxShader.fragmentShader}
        uniforms={{
          uTexture: { value: characterTexture },
          uDepth: { value: depthTexture },
          uMouse: { value: new THREE.Vector2(0, 0) },
          uThreshold: { value: new THREE.Vector2(0.035, 0.035) },
          uTime: { value: 0 },
          uAudioLevel: { value: 0 },
          uEmotionColor: { value: new THREE.Color("#c89b65") }
        }}
        transparent
      />
    </mesh>
  );
};

export const CharacterStage: React.FC = () => {
  const currentEmotion = useAppStore((s) => s.currentEmotion);
  const liveSpeechEnergy = useAppStore((s) => s.liveSpeechEnergy);
  const isListening = useAppStore((s) => s.isListening);
  const [webGLFailed, setWebGLFailed] = useState(false);

  return (
    <div className="absolute inset-0 overflow-hidden bg-void select-none pointer-events-none">
      {/* 1. Deep Atmospheric Gradient & Light Leaks */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-40 transition-opacity duration-1000"
        style={{ backgroundImage: "url('/characters/levi/bg-far.png')" }}
      />
      
      {/* Volumetric Top-Right Light Leak (Pin 1088111959986134023) */}
      <div 
        className="absolute -top-32 -right-32 w-[650px] h-[650px] rounded-full pointer-events-none opacity-45 blur-[120px] transition-all duration-700"
        style={{
          background: currentEmotion === "angry" 
            ? "radial-gradient(circle, rgba(230,57,70,0.8) 0%, rgba(255,85,0,0.3) 60%, transparent 100%)"
            : "radial-gradient(circle, rgba(255,160,40,0.85) 0%, rgba(200,140,50,0.3) 60%, transparent 100%)"
        }}
      />

      {/* 2. Celestial Halo & Drifting Embers (Pin 1146306911429517328) */}
      <CelestialHalo />

      {/* 3. The Character Layer */}
      {!webGLFailed ? (
        <div className="absolute inset-0 z-20 pointer-events-auto">
          <Canvas
            camera={{ position: [0, 0, 3.2], fov: 50 }}
            gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
            onCreated={({ gl }) => {
              gl.setClearColor(0x000000, 0);
            }}
            onError={() => setWebGLFailed(true)}
          >
            <ambientLight intensity={1.2} />
            <CharacterPlane emotion={currentEmotion} />
          </Canvas>
        </div>
      ) : (
        /* Motion 2D Layer Fallback */
        <div className="absolute inset-0 z-20 flex items-center justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`/characters/levi/${currentEmotion}.png`}
            alt="Levi Ackerman"
            className="h-[85vh] object-contain transition-transform duration-300"
            style={{
              transform: `scale(${1 + liveSpeechEnergy * 0.02}) translateY(${isListening ? "12px" : "0px"})`,
              filter: `drop-shadow(0 0 35px ${currentEmotion === "angry" ? "rgba(230,57,70,0.6)" : "rgba(200,155,101,0.5)"})`
            }}
          />
        </div>
      )}

      {/* 4. Film Grain & Vignette Overlay */}
      <div 
        className="absolute inset-0 pointer-events-none z-30"
        style={{
          boxShadow: currentEmotion === "angry" 
            ? "inset 0 0 140px rgba(230, 57, 70, 0.45)" 
            : "inset 0 0 120px rgba(0, 0, 0, 0.85)"
        }}
      />
    </div>
  );
};
