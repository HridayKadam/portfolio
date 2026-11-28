# HridayOS

Device-adaptive portfolio shell inspired by macOS, iOS, and iPadOS. **Design phase only** — all copy and projects are placeholders from `src/config/placeholders.ts`.

## Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion

## Run locally

```bash
npm install
npm run dev
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000).

## Blackboard (default view)

The home page is a minimal dark portfolio where the whole page is a chalkboard. Visitors can draw on it with Excalidraw-style tools (`src/components/blackboard/`):

- Chalk, rectangle, ellipse, arrow, line, text, and an eraser that either rubs out (like a real board) or removes whole strokes
- Shortcuts: `1`–`8` or `H P R O A L T E`, `Esc` to go back to browsing, `Ctrl/Cmd+Z` to undo, `Ctrl/Cmd+Shift+Z` to redo, hold `Shift` to keep shapes square or snap lines
- On touch screens, two fingers scroll while a drawing tool is active
- Drawings are saved in the visitor's `localStorage` and can be downloaded as a PNG

Copy comes from `src/config/content.ts`. The older Times-style page is still available at `?view=plain`.

## Device modes

Override for testing:

- `?device=macos` — desktop
- `?device=ios` — iPhone-style
- `?device=ipados` — iPad-style

## Content later

Edit **`src/config/placeholders.ts`** only. App UIs read from that file.

## Legacy static site

The previous HTML notebook build lives in `legacy/`.
