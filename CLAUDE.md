# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this project is

**Vessel** — a focus companion product. **v0.1** is the current version. The Pomodoro timer in this repo is **one feature of Vessel, not the whole product** — more is coming in later versions.

The full product vision lives in the user's private notes, not in this repo. Don't speculate about future features in code, comments, or the README beyond what's already documented. Read [README.md](README.md) at the start of each session for current context.

## Working rules

- **Stack**: plain HTML, CSS, vanilla JS. No frameworks, no build step, no package manager — unless the user explicitly asks for one.
- **Audience for code**: the user is a CS student learning. Keep code beginner-readable with clear, helpful comments. (This is one of the few projects where comments explaining *what* are welcome, not just *why*.)
- **Separation of concerns**: HTML for structure, CSS for style, JS for behavior. No inline styles or inline event handlers in HTML.
- **When asked to add a feature**, also update [README.md](README.md) to reflect it.

## Naming conventions

- **Files**: lowercase-hyphens — `mascot.js`, `pixel-art.css`. Never `Mascot.js`.
- **JS variables**: `camelCase`
- **JS constants**: `ALL_CAPS`
- **Commit messages**: lowercase, present tense, descriptive — e.g. `add quote fade animation`, not `Added animation` or `WIP`.

## Run

No build. Open directly:

```bash
open index.html
```

Or serve locally when debugging fetch/CORS:

```bash
python3 -m http.server 8000
```

## v0.1 architecture

Three files, tightly coupled by DOM IDs:

- [index.html](index.html) defines element IDs (`timer-display`, `start-btn`, `mode-label`, `session-counter`, `quote-box`, `quote-text`, `quote-author`) that [script.js](script.js) grabs at load time. Renaming an ID requires updating both files.
- [script.js](script.js) holds the entire app: module-scoped mutable state (`timeLeft`, `isRunning`, `isFocusMode`, `currentSession`, `timerInterval`) driven by a 1-second `setInterval` tick. The state machine lives in `switchMode()` — it flips focus↔break, advances the session, and on the final break stops the timer and swaps the start button to "Restart".
- [style.css](style.css) drives mode theming via a single `.break-mode` class toggled on `.container`. Focus mode is purple (`#7c3aed`); break mode is teal (`#0f766e`). Adding new visual modes means adding another class + transitions, not new elements.

### Quote fetching

`fetchQuote()` ([script.js:33-48](script.js#L33-L48)) batches ~50 quotes from `zenquotes.io/api/quotes` through the `corsproxy.io` CORS proxy, shuffles them, and pops one per break. ZenQuotes blocks browser-origin requests directly, so the proxy is **load-bearing** — removing it breaks quotes in the browser. On fetch failure a hard-coded fallback quote is shown rather than throwing.

### Timer control flow gotcha

`toggleTimer()` ([script.js:110-121](script.js#L110-L121)) branches on `startBtn.textContent` (`Start` / `Pause` / `Resume` / `Restart`). Changing button labels in HTML/CSS will silently break control flow — refactor to a state variable before renaming labels.

## Configuration

Durations and session count are constants at the top of [script.js:2-4](script.js#L2-L4) — no settings UI exists yet.

## Known constraints (v0.1)

- No persistence — page refresh resets all state.
- No audio cue at session boundaries.
- Quote availability depends on both ZenQuotes and the public CORS proxy being up.
