# LEVEL III · One-Time macOS Dream Capsule

A one-time, Inception-inspired macOS desktop experience built as a birthday
gift delivery mechanism. Built with Tauri + React + TypeScript, per the
project PRD (`level3 PRD.docx`).

The recipient opens `LEVEL III.app`, confirms their identity, reads a
birthday message, claims a virtual gift, unlocks 7 "dream artifacts" tied to
elements of a physical LEGO MOC, reads a private number-code decryption,
signs an ownership transfer, and watches a 10-second countdown close the
digital dream — leaving only the physical MOC and paper instructions behind.

## Project structure

```
src/
  screens/        One component per PRD section-8 screen (Boot, EntryGate, …)
  components/     Shared UI: Scene (background+vignette), ProtocolButton,
                   MetadataBlock, TypeLine (typing effect)
  state/store.ts  Zustand store — mirrors the state fields from PRD section 19
                   and drives which screen is shown
  data/content.ts All narrative copy from the PRD, plus the 7 artifacts and
                   6 number-decryption facts as data
  lib/dreamFiles.ts   Writes THE_DREAM_HAS_CLOSED.txt (via Tauri fs plugin
                   when packaged, or a browser download in plain web preview)
src-tauri/        Tauri v2 desktop shell (Rust). Scoped fs write permission
                   is limited to $APPLOCALDATA — the app never touches user files.
assets-source/    1024×1024 master app icon + the Pillow script that made it
```

## Content still needing your input

Two spots in `src/data/content.ts` and `src/screens/FinalHiddenLayer.tsx` are
marked `TODO(content)` — the PRD itself left them open:

- **"Final Hidden Layer"** (PRD section 13) — the doc only says this should
  reveal a private, personal meaning ("the third guest inside the dream")
  without specifying the actual text. There's a placeholder in the house tone;
  replace it with your own line before this ships.
- **"11 colors"** in the number decryption — the PRD literally asks "这个怎么
  解读一下" (how should this be read?). A draft interpretation is filled in;
  swap it if you have a better one.

Also: the PRD's asset list calls for an "LVL III plaque" close-up photo,
which wasn't in the `Level 3` folder — that artifact currently renders as a
text-only card instead of a photo card. Drop the image into
`src/assets/images/` and wire it into `ArtifactDetail.tsx`'s `IMAGES` map if
you get one.

## Development

```bash
npm install
npm run dev          # runs the React app alone in a browser, for fast iteration
npm run tauri dev    # runs it inside the actual Tauri desktop shell
```

## Building the shippable .app

```bash
npm run tauri build
```

This produces `src-tauri/target/release/bundle/macos/LEVEL III.app` (and a
`.dmg` alongside it). To assemble the actual delivery ZIP:

```bash
cd src-tauri/target/release/bundle/macos
zip -r LEVEL_III_Dream_Capsule.zip "LEVEL III.app" -x "*.DS_Store"
cp /path/to/README_FIRST.txt .   # then add it to the zip too
```

### Gatekeeper heads-up (important)

This build is **not code-signed or notarized** (PRD section 27.1 marks that
optional for MVP). Without it, macOS Gatekeeper will refuse to open the app
with "cannot verify developer" — a plain double-click will not work for the
recipient. Two options:

1. Tell the recipient to **right-click (or Control-click) → Open** the first
   time, then confirm in the dialog — this bypasses Gatekeeper for that app.
2. If you have an Apple Developer ID before delivery, sign and notarize with
   `tauri build` config additions — more reliable, no scary dialog at all.

Given this ships as a birthday surprise, option 1 is probably worth a one-line
addition to `README_FIRST.txt` or the delivery email so "Not a virus" doesn't
get undercut by a scary Gatekeeper prompt.

## State model

`src/state/store.ts` persists (via `localStorage` in dev, and inside the
packaged app's webview storage) the same flags the PRD lists in section 19 —
`hasEnteredDream`, `identityConfirmed`, `giftClaimed`, `activatedArtifacts`,
`fullReadingUnlocked`, `feedbackAccepted`, `ownershipSigned`, `dreamClosed` —
plus a `screen` field used for routing. Once `dreamClosed` is `true`, the app
always reopens straight to the Dream Closed screen, per the PRD's closing
logic, and never replays the story.

## Deferred (per PRD section 24, "MVP 可暂缓")

Not implemented, intentionally: self-deleting app bundle, code signing /
notarization, background music, particle effects, multi-language support.
