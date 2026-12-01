# ISEKAI ACADEMY, MASTER SPEC v2
**This file replaces SPEC.md. Ignore SPEC.md completely.**

You are a principal creative technologist with 30 years of experience shipping award-level interactive sites (Awwwards / FWA level) and game UI. Build a flagship portfolio product, not a template and not a dashboard. If a screen could be mistaken for a generic SaaS admin panel, it is wrong and must be redone.

## 0. THE PRODUCT IN ONE SENTENCE
A cinematic visual-novel-style study companion: the student faces a living, talking anime character full-screen, chooses HOW that character talks (tone), speaks or types to them, and studies with them. Notes become a quest the character delivers in their own personality.

## 1. STEP ZERO: STUDY THE REFERENCES BEFORE WRITING CODE (mandatory)
The folder `/references` contains images and screen-recorded clips chosen by the owner. They are the visual and motion law of this project.
1. Open EVERY file in `/references`. If the folder is empty, STOP and tell the owner to add references. Do not invent a style.
2. Write `DESIGN_BRIEF.md` containing: dominant palette (hex), type style and hierarchy, layout and composition rules, lighting/glow/grain treatment, how the character is framed, UI shapes (borders, glass, corners), and a frame-by-frame description of every motion seen in the clips (what moves, how fast, easing feel, what triggers it).
3. Every design decision below defers to DESIGN_BRIEF.md where they conflict.
4. Before declaring any screen done, screenshot it with the browser tool, put it next to the references, list the gaps, fix them, and repeat at least 3 rounds. "Looks fine" is not acceptable; it must feel like the references.

### Reference links (the owner's Pinterest pins)
Use the browser tool to open each of these and study them (image, colors, composition, any animation/video):
- https://www.pinterest.com/pin/1088111959986134023/
- https://www.pinterest.com/pin/510454939038274591/
- https://www.pinterest.com/pin/1123718544527286465/
- https://www.pinterest.com/pin/331999803805818855/
- https://www.pinterest.com/pin/1146306911429517328/
Pinterest may show a login wall or block automation. If a pin does not load, do NOT guess its content: use the matching files in `/references` instead. If neither the link nor a local file is available for a pin, say so in DESIGN_BRIEF.md and ask the owner. Local files in `/references` always win over links.

## 2. SCOPE: ONE CHARACTER, FULLY ALIVE (Phase 1 is a complete vertical slice)
Only ONE playable character in this build. Default: use the character shown in `/references` if one is clear; otherwise Levi Ackerman. A character select screen exists, showing the one unlocked character plus 5-6 locked silhouette slots ("Coming soon") so the layout is ready for the roster later.
But that one character must be COMPLETE and impressive. Phase 1 includes ALL of:
- Cinematic intro
- Tone selector (Soul Link) with live voice preview
- Talking: text chat AND voice in AND voice out, with lip-sync and emotion-driven expressions
- The study pipeline (notes -> summary, 5 MCQ, 3 key terms), delivered by the character
- Quiz duel, XP/level/bond, quest report
There are no "basic" or "placeholder" screens in this build.

## 3. HARD BANS (these made the previous attempt look bad)
- NO boxed dashboard layout, no card-in-card grids, no stepper/tab bar of "Notes -> Lore -> Codex" across the top.
- NO monospace font for UI text (tiny stat numbers only). NO jargon labels like "tactical protocol", "scout study protocol", "deploy".
- NO character drawn with SVG/CSS shapes. NO emoji or generic icon-pack icons as art.
- NO static character. The character must never stop moving.
- NO lorem ipsum, no placeholder copy, no dead buttons, no console errors.
- NO flat black backgrounds. Every screen has depth: layered backgrounds, fog, light, grain.

## 4. CHARACTER ART PIPELINE (the character must look like real anime art)
Real illustrated art is required. Procedural drawing cannot achieve this.
- Asset convention: `/public/characters/<id>/` containing transparent PNGs, about 2000px tall, SAME canvas size and alignment for every file: `neutral.png, happy.png, smug.png, angry.png, flustered.png, thinking.png, shocked.png, sad.png`, plus `depth.png` (grayscale depth map, white = near) and `bg-far.png, bg-mid.png, bg-near.png` (background plates for the series).
- If these files exist in `/references` or `/public/characters`, use them as is. If assets are missing, use the available image-generation tool to create them: original anime-illustrated character art in the style of `/references`, consistent face/outfit/colors across all expressions (generate the neutral first, then edit it for each expression), cleanly cut out on transparent background. Generate depth maps from the images. If generation is unavailable, STOP and tell the owner exactly which files to add and where. Never fall back to vector faces.
- Optional upgrade: if a Live2D Cubism model is present in `/public/characters/<id>/live2d`, render it with pixi-live2d-display instead (idle motions, blink, eye tracking, lip-sync parameter driven by audio).

## 5. THE CHARACTER STAGE (how it moves)
The stage is the full-viewport hero layer behind all UI (not a card). Build it in react-three-fiber with one custom shader plane:
- Depth-parallax: the character PNG + depth.png displaced by mouse/touch/gyro (3D "2.5D" look, strength about 0.02-0.04, spring-smoothed, max tilt around 6 deg).
- Expression swap: crossfade between two textures in the shader (uMix, 180-260ms) with a 1-frame white flash on strong emotions.
- Idle life (always running): breathing (scale 1.000 to 1.012 over 4s, sine), slow vertical float (3-6px, 6s), subtle sway, automatic blink cycle (briefly swap to a half-closed frame if available, else a quick eyelid-line overlay), occasional micro head-tilt every 5-9s, hair/cloth sway as vertex displacement in the shader (noise-driven, strongest at edges and upper silhouette).
- Camera director: continuous slow dolly (zoom 1.00 -> 1.04 over 20s, ping-pong), animated focus blur on bg layers, drifting light leaks, floating dust and ember particles in 3 depth layers with parallax.
- Lighting: animated rim light that changes per emotion (cool teal neutral, warm gold happy, crimson angry, violet smug), bloom, film grain, chromatic aberration on impacts, vignette.
- Speaking state: aura and rim light pulse with the live audio level (AnalyserNode), a slight forward push-in (scale +0.015), head bob locked to speech energy, expression changes at emotion tags from the AI.
- Listening state: character leans toward the user (parallax offset), eyes-forward expression, mic waveform ring on the stage.
- Thinking state: thinking expression, particles converge toward the head, soft pulsing glow.
- Emotion FX: angry = shake + red vignette + speed lines; happy = sparkles + warm bloom; smug = slow zoom + glint sweep across the character; shocked = freeze-frame punch-in + shockwave ring; savage (rage-bait hit) = screen slash + hit-stop.
- Fallback if WebGL fails: Motion-driven layered 2D version with the same behaviors, minus shader effects.

## 6. TONE SELECTOR ("SOUL LINK"), a major feature, must be unmissable
Shown during onboarding AND always reachable from a persistent glowing "Soul Link" button on the study screen (opens a full overlay, character stays visible behind it).
- 11 big visual preset cards, each with an animated icon, name, one-line description and a "Hear it" button. Selecting a card makes the CHARACTER instantly react: expression change + effect + speaks a sample line in that tone (pre-generated and cached per character+tone+language).
  1. Hype Cheerleader: explosive encouragement, praise every small win.
  2. Gentle Big-Sibling: warm, patient, protective, soft humor.
  3. Cold Stoic Mentor: few words, sharp precision, rare approval that lands hard.
  4. Tsundere: scolds and denies caring while obviously helping, flustered when praised.
  5. Drill Sergeant (Rude): barks orders, blunt, no sugar, demands effort.
  6. Rage-Bait Rival: smug trash talk about the student's answers to provoke them into proving the character wrong.
  7. Flirty Tease (adult characters only): playful banter and light compliments, wholesome, nothing explicit.
  8. Demon Overlord: grandiose monologues, treats studying as conquering the world.
  9. Lazy Genius: bored, effortless, drops brilliant shortcuts.
  10. Chuunibyou Dramatist: dramatic fantasy language for everything.
  11. Wise Sage: calm, uses metaphors and stories to explain.
- Fine tuning sliders (1-5) with spring-animated thumbs: Warmth, Sass, Strictness, Drama, Humor, Intensity. A live preview bubble updates as they move.
- Language selector (animated segmented control): English, Hindi, Hinglish, Malayalam, Manglish, Tamil, Telugu, Japanese (romaji toggle), Spanish, French, German, Korean.
- Voice: choose voice, speed, pitch; mic mode: Push-to-talk (hold Space) or Hands-free.
- A "Be nice" panic button that instantly switches to supportive mode.
All settings persist and hot-swap mid-conversation without a reload; the character acknowledges the change in the new tone.

## 7. TALKING SYSTEM (it must feel like talking to a person, not a chatbot)
- POST /api/chat (server only, key in env): input = persona + settings + study context + last 12 turns; output JSON { reply, emotion, intensity 1-5, effect, action ("none"|"show_summary"|"start_quiz"|"give_hint"|"start_focus"), romaji? }. Fast Flash-class model from env GEMINI_MODEL. Replies are SHORT (1-3 sentences by default), spoken-style, never paragraph walls, with natural fillers and reactions in character.
- Voice OUT: POST /api/tts using Gemini TTS (env GEMINI_TTS_MODEL), prebuilt voice per character, style prompt derived from tone ("say this sternly and flatly"). Pipeline sentence-by-sentence so audio starts within about 1 second (decode PCM into AudioBuffer, queue playback). Fallback: browser speechSynthesis with the best voice for the locale. Interrupt: if the user starts talking or typing, the character stops mid-sentence, reacts, and listens.
- Voice IN: Web Speech API SpeechRecognition (locales en-US, hi-IN, ml-IN, ta-IN, te-IN, ja-JP, etc.), push-to-talk on Space + on-screen mic with live waveform and pulsing ring; interim transcript shown live.
- Visual-novel dialogue UI: floating glass dialogue plate near the bottom, name plate with a glowing underline, typewriter reveal synced to the voice (anime.js splitText), small emotion glyph, "history" drawer. Quick action chips: Explain this, Quiz me, Roast my answer, Hype me up, Explain like I'm 5, I'll teach you, Focus 25 min.
- Idle behavior: after 20s of silence the character does something in tone (nags, teases, hums, checks on the student).
- First load: the character greets the student in the chosen tone and language, referencing the time of day.

PERSONA SYSTEM PROMPT RULES (baked into every call)
- Stay in character and in the selected language. Imitate manner, never quote copyrighted dialogue at length. Teach accurately; facts must come from the student's notes or be clearly correct.
- Rude / Rage-bait / Drill: playful trash talk aimed ONLY at the student's answers and study habits, built to provoke them into proving the character wrong. Never attack identity, family, body, appearance, religion, caste, language, gender, or intelligence as a person. No slurs. Ease off automatically if the student seems upset.
- Flirty Tease: adult characters only; light, wholesome, playful banter; nothing sexual or explicit; no possessive or controlling dynamics; deflect gracefully if pushed.
- If the student shows real distress or self-harm signals, drop the persona gently, respond with care and suggest talking to someone they trust or a professional.

## 8. THE STUDY PIPELINE (assignment-critical, must always work)
Student pastes notes or uploads a PDF (pdfjs-dist). POST /api/quest returns zod-validated JSON { summary[5-6], questions[5]{question, options[4], correctIndex, explanation}, keyTerms[3]{term, meaning} } via Gemini structured output, retry once on malformed JSON, "Use ONLY the student's notes".
Delivered in the character's voice and tone, NOT as separate tab pages:
- Notes entry is a floating "scroll" overlay on top of the stage that unrolls with a physical animation, with drag-and-drop PDF zone and a "Try sample notes" button. Forge ritual: rune circle drawn with anime.js createDrawable, character reacts "reading" with thinking expression.
- Lore: summary bullets spoken one by one, key words highlighted, floating bullet cards that fly in beside the character.
- Codex: 3 holographic flip cards with foil shine following the cursor.
- Duel: 5 MCQs as a cinematic battle; boss HP segments vs 3 hearts; answers via click or keys 1-4; correct = slash + hit-stop + damage number + combo and the character reacts in tone; wrong = red vignette + shake + heart crack + the character reacts in tone; final question enrage phase; victory/defeat with S/A/B/C rank stamp and XP count-up.
- Quest Report: ONE beautiful screenshot-ready screen with title, summary, all MCQs with answers and explanations, key terms, score, rank, character quote. Buttons: Download revision pack (.txt), copy.

## 9. MOTION LANGUAGE (apply everywhere; DESIGN_BRIEF.md overrides specifics)
- Easing: primary cubic-bezier(0.16, 1, 0.3, 1) (expo-out) for entrances, cubic-bezier(0.7, 0, 0.84, 0) for exits, springs for interactions (stiffness 260-400, damping 22-30). Durations: micro 120-180ms, UI 300-450ms, hero reveals 800-1400ms. Stagger 40-70ms. Nothing appears instantly; nothing is linear.
- Kinetic typography: key words slam in (scale 1.5 -> 1, blur 16 -> 0, letter-spacing collapse), split by character with anime.js splitText.
- INTRO SEQUENCE (about 9s, skippable with any key): black -> film flicker + grain -> a slow rim-light sweep reveals the character silhouette -> speed lines streak -> title "ISEKAI ACADEMY" slams in with chromatic glitch -> character eyes open (expression swap) -> subtitle fades in -> "Press anywhere" pulses. Transition into the app by diagonal shatter wipe.
- Page/overlay transitions: shared-element morphs (Motion layoutId), clip-path reveals, never plain fades.
- Micro-interactions: magnetic buttons, cursor glow trail, hover tilt with foil shine, press squash, ripple, animated focus rings, number count-ups, progress bars with shine sweep.
- Ambient loops that never stop: grain flicker, dust, light leaks, aura breathing, slow dolly.
- Reduced motion: honor prefers-reduced-motion (no shake, no flashing, keep slow fades).

## 10. SOUND DESIGN
All synthesized with Web Audio (no downloads): layered UI whooshes (filtered noise sweeps), soft tick on hover, bright chime on correct, low impact thud + sub drop on wrong/hit, shimmer on sparkles, riser on the intro, ambient drone pad per series. Master mute plus separate sliders for Music, FX, Voice. First user gesture unlocks audio; default music OFF but FX and voice ON.

## 11. VISUAL DESIGN
Follow DESIGN_BRIEF.md. If the references leave gaps: dark cinematic anime-key-art mood, layered depth, glass UI with thin 1px hairlines, one strong accent per mood, editorial display type (e.g., Bebas Neue / Anton / Cinzel for titles; Sora or Inter for UI; Noto Sans JP/Devanagari/Malayalam/Tamil for multilingual), generous negative space, UI floating over art. HUD is minimal: small level/XP arc, bond hearts, streak, sound, Soul Link. Light/dark toggle optional.

## 12. GAME LAYER
XP +10 per correct (+combo), +10 lore, +5 per codex card, +50 victory, +20 focus session, +2 per voice turn. Level = 100 x level XP. Bond with the character grows by studying and talking and unlocks titles and new voice lines. Streak, daily quest, achievements (toasts with animated badges). Persist in localStorage via Zustand.

## 13. TECH STACK
Next.js App Router + TypeScript + Tailwind + shadcn/ui; Motion ("motion/react") for UI state, layout and gestures; anime.js v4 (animate, createTimeline, stagger, splitText, createDrawable, onScroll, createScope; v4 API only) for text, SVG, timelines; @react-three/fiber + drei + postprocessing (bloom, chromatic aberration, vignette, grain) for the stage; Zustand; zod; Web Audio; pdfjs-dist; canvas-confetti. Env: GEMINI_API_KEY, GEMINI_MODEL, GEMINI_TTS_MODEL (list currently available model names and wire them up). Server routes only for AI calls; rate-limit them.

## 14. PERFORMANCE, QUALITY, LEGAL
- 60fps target on a mid-range laptop; lazy-load heavy modules; auto quality tier (reduce particles/postprocessing on weak devices); responsive with a simplified mobile stage; keyboard accessible; captions for all spoken text.
- Zero console errors, graceful error states in the app's voice ("The spirits are silent... try again"), loading states that are themselves animated.
- Fan project, not affiliated with any studio; no official logos, music or voice clips; footer disclaimer and About modal. .gitignore excludes .env*, node_modules, .next. Never commit keys.
- Clean architecture, typed, commented AI routes, README with setup.

## 15. BUILD ORDER (this is ONE phase; do not stop early)
1. Study `/references`, write DESIGN_BRIEF.md.
2. Asset pipeline: gather or generate character art, depth map, bg plates.
3. Stage shader + idle life + expressions.
4. Intro sequence, layout, HUD.
5. Soul Link (tone, language, voice) with live preview.
6. /api/chat, /api/tts, STT, lip-sync, emotion FX, dialogue UI.
7. Study pipeline (notes, ritual, lore, codex, duel, report).
8. Sound design, game layer, polish.
9. Reference-match QA loop (screenshot, compare, fix, 3+ rounds), performance pass, README.
At the end, report honestly what works, what is limited, and which asset files the owner should replace for better art.
