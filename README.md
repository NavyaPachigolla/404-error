# THE ROOM THAT REMEMBERS
> *"Even lost pages leave something behind."*

An original haunted interactive 404 experience built with Next.js App Router, TypeScript, and Canvas. Instead of a typical dead-end error page, missing URLs transport visitors to an abandoned radio transmission room where an unknown Night Operator left clues, secrets, and a trapped little ghost seeking a way home.

---

## 🎮 The Complete 8-Scene Experience

1. **Scene 1 — Signal Detected**: An old abandoned station receiving an unknown transmission. Atmospheric flickering CRT scanlines, radio static, and status indicator (`SIGNAL LOST · 404`).
2. **Scene 2 — Enter The Haunted Room**: Original SVG + CSS isometric room with an old radio, dusty desk, candle, slide-out drawer, antique pendulum wall clock, locked exit door, and a floating ghost.
3. **Scene 3 — Explore The Room**: 
   - **Vintage Radio**: Interactive frequency tuner with typed transmission log from the Night Operator.
   - **Desk Drawer**: Interactive slide-out animation revealing a secret clue and the glowing **Brass Key**.
   - **Wall Clock**: Antique clock with hands stopped at 4:04. Clicking it **4 times** reveals a hidden message: *"You found what others ignored. The way home was never hidden. You just had to notice."*
   - **Locked Exit Door**: Requires 3 souls or the brass key to unlock.
   - **Little Ghost**: Talks and reacts when clicked.
4. **Scene 4 — Play The Mini-Game (*Ghost Jump: Escape the Shadows*)**:
   - Original 2D side-scrolling canvas runner.
   - Smooth requestAnimationFrame physics, parallax dark skies, moon halo, graveyard silhouettes, and floating fog.
   - Jump over tombstones, thorny briars, and pulsating shadow creatures.
   - Collect 3 glowing signal souls.
5. **Scene 5 — Recover The Signals**: Victory fanfare with confetti burst and door unlocking mechanism.
6. **Scene 6 — The Final Letter**: Aged paper document written by The Night Operator with paced text reveal and skip button.
7. **Scene 7 — Reveal The 404**: Clean, emotional 404 error screen (*"The page you requested couldn't be found... But you are not lost anymore."*).
8. **Scene 8 — Return Home**: Guaranteed navigation back to the homepage (`/`) or option to explore the haunted room again.

---

## ⌨️ Controls & Accessibility

- **Mini-Game Controls**:
  - `Space` or `ArrowUp` = Jump
  - `Click` or `Mobile Tap` = Jump
  - `P` = Pause / Resume
  - `Esc` = Return to Room / Close Modals
- **Audio Controls**:
  - Procedural Web Audio API sound synthesizer (no external MP3/WAV files that can break or fail to load).
  - Starts **MUTED by default** with a clear toggle button at the top right.
- **Escape Hatch**:
  - Visitors who don't wish to play can click **"Skip to Exit"** or **"Return directly to homepage"** at any step.
- **Responsive**:
  - Fully tested and optimized from 360px mobile width up to 4K displays.

---

## ⚡ Critical HTTP 404 Verification

Per hackathon requirements, nonexistent routes return a genuine **HTTP 404 Not Found** status rather than a masked 200 or client-side redirect:

```bash
# 1. Build and start production server
npm run build
npm run start

# 2. In another terminal, verify HTTP headers:
# Homepage returns HTTP 200:
curl -I http://localhost:3000/

# Shallow missing URL returns HTTP 404:
curl -I http://localhost:3000/this-route-does-not-exist

# Deeply nested missing URL returns HTTP 404:
curl -I http://localhost:3000/random/missing/nested/page
```

---

## 🛠️ Tech Stack & Architecture

- **Framework**: Next.js 14 App Router
- **Language**: TypeScript
- **Styling**: Tailored Haunted Color Palette & CRT overlay in `app/globals.css`
- **Graphics**: 100% vector SVG & Canvas (zero external image URLs)
- **Audio**: Custom procedural Web Audio API synthesizer (`lib/audio.ts`)
- **Game Engine**: Custom HTML5 Canvas runner with fair inset collision boxes (`lib/gameLogic.ts`)

---

## 🚀 How to Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Open in browser:
# Test homepage: http://localhost:3000/
# Test 404 experience: http://localhost:3000/this-route-does-not-exist
```
