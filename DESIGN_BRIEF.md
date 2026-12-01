# ISEKAI ACADEMY — DESIGN BRIEF & VISUAL BIBLE
**Status:** Step Zero Reference Analysis & Authoritative Visual Law  
**Authority:** Overrides SPEC_V2.md and all implementation details where conflicts arise. Every screen, animation, shader, and UI component must strictly adhere to the rules established here.

---

## 1. EXECUTIVE SUMMARY & DESIGN PHILOSOPHY

This is an award-winning (Awwwards Site of the Year / FWA / Tokyo Game Show AAA UI) interactive visual-novel study companion. It is strictly **NOT** a SaaS dashboard, **NOT** an admin panel, and **NOT** a generic AI wrapper. 

The aesthetic is a synthesis of the 5 analyzed master references:
1. **Pin 1088111959986134023 (Gcore AI)**: Deep obsidian darkness, volumetric fiery/amber light leaks, floating circuit/node graphs with energy pulses, pill-shaped frosted glass interfaces with 1px luminous edge hairlines.
2. **Pin 510454939038274591 (Skvortsov.design / IRIS_AI)**: High-concept editorial typography, bracketed technical labels `(IRIS_AI)` `[ v.01b ]`, 3D waving organic golden filaments emitting floating embers, ambient bottom-surface underglow reflecting internal light onto external surfaces, and ultra-fluid physics damping.
3. **Pin 1123718544527286465 (Death Note / Light Yagami)**: High-contrast anime key art composition, 45° diagonal slash speed bands, character breaking through UI boundaries into the foreground, beveled parallelogram/trapezoid CTA buttons, node-line tech dividers (`——o——`), ribbon bookmarks, and floating narrative props (the glowing red apple).
4. **Pin 331999803805818855 (Attack on Titan / Survey Corps)**: Tactical anime HUD, corner-accent triangles, tactical triple-hash hazard marks (`///`), vertical rotated tracking labels, bone/olive split background tonal contrast, dynamic action framing.
5. **Pin 1146306911429517328 (Black Clover / Captain Yami)**: Masterclass in dark celestial anime mood: giant glowing celestial halo disc behind the character, intense razor-sharp rim lighting hugging hair/shoulders/silhouette, drifting burning ember particles, fine concentric orbital rings with node markers, squad crest glass cards, and layered dual typography (bold sans-serif overlaid with expressive golden brush calligraphy + vertical Japanese kanji ink splatters).

---

## 2. COLOR PALETTE & TONAL ARCHITECTURE

### Primary Master Palette (Hex Values & Role)

```
/* 1. Deep Void & Abyssal Backgrounds */
--bg-void:           #060709;  /* Deepest canvas baseline */
--bg-abyss:          #0b0c10;  /* Stage background floor */
--bg-surface-glass:  rgba(15, 17, 23, 0.65);  /* Frosted floating panels */
--bg-surface-elev:   rgba(24, 27, 36, 0.85);  /* Hovered/Active interactive cards */

/* 2. Celestial Halos & Rim Light */
--glow-rim-white:    #ffffff;  /* Razor-sharp outer rim light on character silhouette */
--glow-halo-gold:    #ffc857;  /* Celestial disc & halo core glow */
--glow-solar-amber:  #ff8c1a;  /* Volumetric light leaks and active energy rays */
--glow-ember-spark:  #ff5500;  /* Burning particle accents and pulse traces */

/* 3. Tactical Accents & Crest Metals */
--accent-bull-gold:  #c89b65;  /* Squad badges, crest borders, calligraphy text */
--accent-gold-hover: #dfb17b;  /* Interactive gold hover highlight */
--accent-crimson:    #e63946;  /* Rage, danger, Shinigami apple, combo streaks */
--accent-teal-blade: #4ecdc4;  /* Stoic neutral state, blade glint */

/* 4. Surface Borders & Hairlines */
--border-hairline:   rgba(255, 255, 255, 0.08); /* Universal ultra-thin 1px glass border */
--border-glow-gold:  rgba(200, 155, 101, 0.35); /* Active card accent border */
--border-glow-amber: rgba(255, 120, 30, 0.45);  /* High-energy button glow border */

/* 5. Editorial Typography Colors */
--text-primary:      #f4f5f7;  /* Pure crisp white-silver for main titles and dialogues */
--text-secondary:    #9ea3b0;  /* Muted metadata, subheads, and prompt instructions */
--text-muted:        #5a5f6e;  /* Bracketed version codes, timestamps, inactive icons */
--text-gold-brush:   #e0af68;  /* Secondary hero script accent text */
```

### Emotion-Driven Lighting Color Swaps (Character Stage Shader)
- **Neutral / Stoic**: Cool moonlit cyan & silver rim light (`#4ecdc4`, `#e2e8f0`).
- **Happy / Victory**: Warm radiant celestial gold & amber bloom (`#ffc857`, `#ffaa33`).
- **Angry / Rage**: Fiery crimson vignette, speed lines & ember flares (`#ff1e27`, `#ff5500`).
- **Smug / Tease**: Royal violet & rose gold rim sheen (`#b5179e`, `#dfb17b`).
- **Thinking / Focus**: Deep cobalt blue & ethereal azure converging dust (`#3a86ff`, `#00f5d4`).

---

## 3. TYPOGRAPHY SYSTEM & HIERARCHY

The typography fuses brutalist editorial gaming headers with precision military tech-brackets and fluid organic calligraphy. Monospace is banned except for tiny numerical telemetry.

### Font Pairing Spec
1. **Hero Display Headers**: `Cinzel Decorative` / `Syne` / `Clash Display` / `Bebas Neue`
   - Heavy, all-caps, letter-spacing +0.06em to +0.12em.
   - Used for: "ISEKAI ACADEMY", Character Names, Quest Duel Boss Titles, Rank Stamps (S/A/B/C).
2. **Layered Calligraphy Accent**: `Caveat` / `Playfair Display Italic` / `Alex Brush`
   - Flowing, artistic, slanted 12°, gold metallic gradient (`#dfb17b` -> `#c89b65`).
   - Overlapped directly on top of the hero block font (inspired by YAMI *Sukehiro* in Pin 1146306911429517328 and *with* in Pin 510454939038274591).
3. **Japanese Brush Calligraphy**: `Noto Serif JP` / `Kaisei Decol`
   - Vertical column text (`writing-mode: vertical-rl`), ink-splatter accents, large decorative watermark numbers and kanji glyphs (`ヤミ・スケヒロ`, `リヴァイ・アッカーマン`).
4. **Body & Dialogue UI**: `Plus Jakarta Sans` / `Inter` / `Sora`
   - Weights: Regular 400, Medium 500, Semi-Bold 600. Clean optical kerning, high legibility on dark glass.
5. **Technical Badges & HUD Telemetry**: `JetBrains Mono` / `Space Grotesk` (Strictly for telemetry brackets only)
   - Examples: `[ v.02a ]`, `( SOUL_LINK )`, `[ 001 / 005 ]`, `/// 16`, `19:02 PM`.

### Typographic Scale
- **Display XXL**: 4.5rem - 7.0rem (72px - 112px), line-height 0.95, bold condensed, letter-spacing 0.05em.
- **Title XL**: 2.25rem - 3.25rem (36px - 52px), line-height 1.1.
- **Section Heading L**: 1.5rem - 1.85rem (24px - 30px), uppercase, tracked.
- **Dialogue Text**: 1.125rem - 1.25rem (18px - 20px), line-height 1.65, crystal-clear white on glass.
- **Telemetry / Badges**: 0.75rem - 0.8125rem (12px - 13px), uppercase, tracked +0.15em.

---

## 4. LAYOUT, COMPOSITION & CHARACTER FRAMING RULES

### 1. Viewport Layer Architecture (Z-Index Hierarchy)
- **Layer 0 (Z: 0 - 5)**: Deepest void canvas, animated noise grain shader, cosmic ember particle swarm, ambient light leaks.
- **Layer 1 (Z: 10)**: Background plates (`bg-far.png`, `bg-mid.png`) with differential depth blur and camera dolly parallax.
- **Layer 2 (Z: 15)**: The Celestial Portal — illuminated glowing halo disc (Pin 1146306911429517328), concentric orbital tech rings with animated orbit nodes.
- **Layer 3 (Z: 20)**: The Character Stage (WebGL 2.5D shader plane with depth-map displacement, breathing, hair/cloth vertex wave, dynamic rim lighting, and live lip-sync aura).
- **Layer 4 (Z: 25)**: Foreground environmental atmosphere (drifting 3D embers, smoke wisps, floating dust motes passing *in front* of the character).
- **Layer 5 (Z: 30 - 45)**: Primary Glass HUD & Overlays:
  - Top Header: Date/time clock, status badges, sound master pill, Soul Link glowing launcher.
  - Left Flank: Vertical telemetry strip (`/// SURVEY CORPS`, XP level arc, bond hearts).
  - Bottom Center: Visual novel floating glass dialogue dock with character nameplate, typewriter text, action chips, and push-to-talk mic.
  - Right Flank: Dynamic quest drawer / tactical cards (Lore, Codex holographic flip cards, Duel battle HUD).

### 2. Character Framing Laws
- **Scale & Presence**: Character occupies 55% to 75% of vertical viewport height. Framed from waist or mid-chest upward.
- **Depth Breaking**: The character is **never** boxed inside a container card. The character is a living presence standing in 3D space. As in Reference Pin 1123718544527286465 (Light) and Pin 1146306911429517328 (Yami), the head, shoulders, and gestural elements (blades, floating apple/orb, cape) visually overlap and break past the UI boundary lines.
- **Eye Contact & Responsive Lean**: Character's gaze is locked on the user. When the user speaks (mic active), character leans 15px forward via parallax spring. When user hovers interactive chips, the character's head subtly tracks cursor coordinates.

---

## 5. UI SHAPES, GLASS BORDERS & GEOMETRY

Every UI element is crafted with bespoke tactical geometry inspired by the references:

1. **Beveled & Angled Polygon CTAs (from Death Note & AoT references)**:
   - Parallelogram cuts with 45° beveled corners: `clip-path: polygon(14px 0, 100% 0, calc(100% - 14px) 100%, 0 100%)`.
   - Dual-state fill: Inactive state is translucent dark glass (`rgba(15,18,24,0.7)`) with 1px border; active/hover slams to luminous gold/amber or solid white with high-contrast inverted typography.
2. **Pill Capsules (from Gcore & IRIS_AI references)**:
   - Fully rounded pill capsules (`border-radius: 9999px`) for Soul Link presets, language segmented switches, audio toggles, and status tags.
   - Glowing perimeter border using a subtle linear-gradient from top-left accent (`#ffc857`) to bottom-right transparent (`rgba(255,255,255,0.05)`).
3. **Glassmorphism Spec**:
   - `background: rgba(12, 14, 20, 0.68)`
   - `backdrop-filter: blur(24px) saturate(140%)`
   - `border: 1px solid rgba(255, 255, 255, 0.08)`
   - `box-shadow: 0 12px 40px -8px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.1)`
4. **Tactical Tech Ornaments**:
   - Corner bracket triangles at container vertices (`width: 6px; height: 6px`).
   - Hash marks (`/// 01`) and node-circle dividers (`——o——`).
   - 4-point sparkle star glints (`✦`) and celestial orbit dots.

---

## 6. MOTION LANGUAGE & FRAME-BY-FRAME MOTION ANALYSIS

From the detailed analysis of `references/pin_1088111959986134023.mp4` (46.5s) and `references/pin_510454939038274591.mp4` (8.0s), the motion physics are defined:

### Video 1: Gcore Edge AI Motion Analysis (pin_1088111959986134023.mp4)
- **00.0s - 04.5s (Hero Entrance & Light Leak)**:
  - Deep black canvas suddenly warmed by a sweeping diagonal orange volumetric light beam entering from top-right (angle ~35°).
  - Light intensity breathes on a continuous 4.2-second sinusoidal cycle (opacity oscillating between 0.35 and 0.65).
  - Hero text "Inference at the Edge" resolves from blur (12px -> 0px) and scale (1.08 -> 1.00) over 950ms with `cubic-bezier(0.16, 1, 0.3, 1)` expo-out easing.
- **04.5s - 14.0s (Interactive Circuit Pulse Waves)**:
  - Luminous amber pulses (`#ff7a1a`) launch from the central `AI` node along 6 circuit paths to peripheral service nodes (`A`, `S.`, database).
  - Pulse speed: 700ms travel time, followed by a soft 12px node expansion bloom on arrival.
  - Hover on node triggers a 1.08x spring scale (`stiffness: 320, damping: 24`) and an outward radial shockwave ring.
- **14.0s - 28.0s (Section Transitions & Mesh Globe)**:
  - Dark glass cards slide into view from bottom with staggered delay (60ms per card).
  - Background 3D point-cloud globe rotates continuously at 0.05 rad/s with glowing orange latency hotspots.
  - Top pill navbar retains fixed position with backdrop-filter glass blur and a 1px border gradient sweep.

### Video 2: IRIS_AI Tendril Physics & Morph Analysis (pin_510454939038274591.mp4)
- **00.0s - 02.4s (Organic Idle Undulation)**:
  - Central 3D golden fiber filaments sway with multi-frequency procedural noise. Main body sways at 0.35Hz; filament tips oscillate at 1.2Hz with natural physics lag.
  - Embers/sparks: 18-24 luminous motes (`#ffc857`) slowly detach from glowing filament tips, rising upward with Brownian horizontal jitter (velocity: y = -25px/s, x = ±6px/s).
  - Bottom ambient underglow pulses in direct synchronization with the overall filament luminance.
- **02.4s - 04.8s (State Morph & Counter Advance)**:
  - As user triggers transition, filament bundle undergoes a radial burst expansion: tightly wound center splays outward into a magnificent 180° golden crown / fan formation.
  - Duration: 1.4s, initial fast burst (0 - 400ms) followed by long, elastic settle (400 - 1400ms).
  - Telemetry badge `[ 001 /004 ]` undergoes a vertical rolling number slot-machine tumble into `[ 002 /004 ]` (duration: 320ms, ease-out).
  - Soft light bloom flashes at the inflection point of the morph (intensity 1.4x for 120ms).
- **04.8s - 08.0s (New Stable Idle Equilibrium)**:
  - Fan filaments maintain a gentle breathing sway, micro-particles continue drift, and card surface maintains subtle specular reflection.

### Master Animation Curve Constants
- **Entrances / Slams**: `cubic-bezier(0.16, 1, 0.3, 1)` (Expo-Out) — ultra-fast snap into view with luxurious smooth settle.
- **Exits / Shatters**: `cubic-bezier(0.7, 0, 0.84, 0)` (Expo-In) — instantaneous acceleration out of frame.
- **Spring Interactions (Buttons, Cards, Sliders)**: `stiffness: 320, damping: 25, mass: 0.8`.
- **Character Breathing**: Pure 4.0s ping-pong sine wave (`scale: 1.000` -> `1.012`, `y: 0px` -> `-4px`).
- **Lip-Sync Reactive Aura**: Driven by live `AnalyserNode` audio energy with 40ms attack and 180ms decay.

---

## 7. CHARACTER SELECTION: LEVI ACKERMAN (CAPTAIN OF THE SURVEY CORPS)

### Justification & Reference Alignment
Per SPEC_V2.md Section 2: *"Default: use the character shown in `/references` if one is clear; otherwise Levi Ackerman."*
The references showcase:
- Reference 4 is Attack on Titan (Survey Corps aesthetic, WIT Studio, tactical ODM gear, Eren & Titans).
- Reference 5 is Captain Yami (the ultimate stoic, blade-wielding, bad-attitude captain who demands greatness from his squad).
- Reference 3 is Light Yagami (hyper-intelligent analytical presence with razor-sharp gaze).

**Levi Ackerman** (Captain of the Special Operations Squad, Survey Corps) is the absolute apex fusion of these references:
- **Visuals**: Raven undercut hair, dark Survey Corps cloak with the Wings of Freedom crest, cravat, twin ultra-hard steel blades, intense piercing stoic gaze, lit by the dramatic celestial halo and rim light of Pin 1146306911429517328.
- **Personality Range**: Master of the Cold Stoic Mentor, Drill Sergeant, Tsundere, and Rage-Bait Rival tones in Soul Link.
- **Roster Screen**: Levi unlocked as Phase 1 Champion, accompanied by 5 locked silhouette slots ("Coming Soon": Captain Yami, Light Yagami, Gojo Satoru, Makima, Frieren) to fulfill the master spec layout requirement.

### Character Asset Specification
Transparent high-resolution layered PNGs in `/public/characters/levi/`:
- `neutral.png`: Cold stoic focus, arms crossed or blades held low, piercing direct gaze.
- `happy.png`: Rare slight approving nod, subtle softening of eyes.
- `smug.png`: Confident half-smirk, head tilted, evaluating user's answers.
- `angry.png`: Blade raised, furrowed brow, dark shadow over eyes, speed-line aura.
- `thinking.png`: Finger on chin, eyes narrowed, analyzing user's notes.
- `shocked.png`: Eyes wide, subtle pupil shrink, freeze-frame punch-in.
- `sad.png`: Looking down with solemn stoicism.
- `flustered.png`: Look turned away, faint blush, irritated Tsundere expression.
- `depth.png`: Grayscale 2.5D depth map (white = face/blades/chest near; black = hair edges/cape far) for WebGL parallax shader.
- `bg-far.png`, `bg-mid.png`: Layered Wall Maria / Survey Corps headquarters plates with volumetric fog.

---

## 8. THE 5-PHASE STUDY PIPELINE SPECIFICATION

Delivered as full-viewport interactive ceremonies on top of the stage (NO tabs, NO generic dashboards):

1. **Step 1: The Forge Ritual (Notes & PDF Ingestion)**
   - Unrolls a floating ancient parchment/tactical scroll overlay with anime.js spring physics.
   - Drag-and-drop zone with glowing dashed gold border, PDF parser (pdfjs-dist), and "Try sample notes" one-click button.
   - On submission, anime.js `createDrawable` traces a glowing alchemical Survey Corps transmutation circle around Levi; Levi adopts the `thinking` expression as particles converge toward his silhouette.
2. **Step 2: Lore (Summary Delivery)**
   - Levi speaks the 5-6 core summary points sentence-by-sentence with live TTS and lip-sync.
   - Key words slam into place with kinetic typography (anime.js splitText: scale 1.5 -> 1.0, blur 16 -> 0).
   - Floating bullet cards fly into the left/right flanks with 60ms stagger.
3. **Step 3: Codex (Holographic Flip Cards)**
   - 3 interactive holographic codex cards float in front of Levi.
   - 3D mouse tilt with dynamic foil shine shader (reflects cursor angle).
   - Clicking a card executes a 3D Y-axis flip (180°) revealing deep term breakdown and Levi's commentary.
4. **Step 4: Duel (Cinematic MCQ Battle)**
   - 5-question boss battle against the study material.
   - Titan Boss HP bar segmented into 5 blocks vs User's 3 Survey Corps hearts.
   - Keyboard 1-4 or click input.
   - Correct Answer: Screen slash effect + 1-frame hit-stop + floating damage numbers (`CRITICAL! -200 HP`) + Levi approving voice line + combo meter + XP count-up.
   - Wrong Answer: Red vignette flash + screen shake + heart crack animation + Levi scolding line in chosen tone.
   - Question 5 triggers "ENRAGE PHASE" with red aura and intense background music riser.
5. **Step 5: Quest Report (Screenshot-Ready Victory Screen)**
   - Cinematic victory screen with S/A/B/C rank stamp slam.
   - Complete breakdown: summary, 5 MCQs with explanations, key terms, total XP earned, bond increase.
   - One-click "Download Revision Pack (.txt)" and "Copy All" buttons.

---

## 9. STEP ZERO QA CHECKLIST (REFERENCE GAP MATRIX)

Before declaring any screen complete, it must be benchmarked against this 10-point checklist:
1. [ ] **No Monospace UI**: Only telemetry bracket labels are monospace; all titles use high-fashion editorial display type.
2. [ ] **No Static Character**: Levi's idle breathing, vertical float, cloth wave, and micro head-tilt never freeze.
3. [ ] **Depth & Parallax**: Mouse movement causes 2.5D depth displacement between character, halo, particles, and background plates.
4. [ ] **Celestial Halo & Rim Light**: Character has a luminous celestial backplate (Pin 1146306911429517328) with sharp rim lighting.
5. [ ] **Floating Glass & 1px Borders**: All UI panels use frosted glass with 1px luminous edge hairlines.
6. [ ] **Tactical Beveled Geometry**: CTAs feature angled 45° cuts (Pin 1123718544527286465) or glowing pill capsules (Pin 1088111959986134023).
7. [ ] **Kinetic Typography**: Text reveals with typewriter sync or scale-in slam, never plain static fades.
8. [ ] **Soul Link Hot-Swap**: Selecting any of the 11 tones immediately updates Levi's voice, expression, and dialogue without page reload.
9. [ ] **Synthesized Web Audio**: UI clicks, whooshes, chimes, and combat slashes synthesize on-the-fly without broken audio asset 404s.
10. [ ] **Zero Console Errors**: Clean Next.js App Router build with zero warnings or hydration mismatches.
