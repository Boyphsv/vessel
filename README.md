# Vessel

**v0.1 — Focus foundation**

A focus companion for people who want to work better.

Vessel v0.1 starts as a minimal Pomodoro timer that pairs each break with an inspirational quote from the [ZenQuotes API](https://zenquotes.io/). Built with plain HTML, CSS, and vanilla JavaScript — no frameworks, no build step.

## What's in v0.1

- 25-minute focus / 5-minute break cycle
- 4 sessions per round, with an "All sessions complete!" finish state
- Start / Pause / Resume / Restart controls on a single button
- Color theme shifts between focus mode (purple) and break mode (teal)
- Random quote shown during every break, fetched and shuffled in batches
- Graceful fallback quote if the API call fails


## Project Structure

```
vessel/
├── index.html    Markup and element IDs
├── style.css     Dark theme, mode-based color transitions
├── script.js     Timer state machine + quote fetching
├── README.md
└── CLAUDE.md
```

Key files:
- [index.html](index.html) — page layout
- [style.css](style.css) — styling and `.break-mode` palette swap
- [script.js](script.js) — Pomodoro logic and ZenQuotes integration

## How It Works

The timer is driven by a 1-second `setInterval` tick ([script.js:85-92](script.js#L85-L92)). When `timeLeft` hits zero, `switchMode()` ([script.js:51-82](script.js#L51-L82)) flips between focus and break, advances the session counter, and triggers a quote fetch on each break.

Quotes are pulled in batches of ~50 from `zenquotes.io/api/quotes` via the `corsproxy.io` CORS proxy, shuffled, and pop'd one at a time until the pool empties and a new batch is fetched ([script.js:33-48](script.js#L33-L48)).

## Run It

No install needed — just open the file in a browser:

```bash
open index.html
```

Or serve it locally if you'd prefer (helps avoid any quirks with local file URLs):

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```


## Configuration

Edit the constants at the top of [script.js:2-4](script.js#L2-L4):

```js
const FOCUS_TIME = 60 * 25     // focus duration in seconds
const BREAK_TIME = 60 * 5      // break duration in seconds
const TOTAL_SESSIONS = 4       // sessions per round
```

## Known Limitations (v0.1)

- Relies on a public CORS proxy (`corsproxy.io`) — uptime not guaranteed
- No audio cue when a session ends
- No persistence: refreshing the page resets all state
- No settings UI — durations require editing `script.js`

## Credits

- Quotes via [ZenQuotes.io](https://zenquotes.io/)
- CORS via [corsproxy.io](https://corsproxy.io/)
