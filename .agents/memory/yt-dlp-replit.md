---
name: yt-dlp n-challenge in Replit
description: How to make yt-dlp work in Replit for YouTube audio extraction (2026+)
---

## The Rule
Always pass `--js-runtimes node:PROCESS_EXECPATH` AND `--remote-components ejs:github` to yt-dlp when calling it from Node.js server code.

**Why:** yt-dlp 2026+ requires both a JS runtime for n-challenge solving AND the EJS remote solver for PO token generation. Without `--remote-components ejs:github`, yt-dlp only returns storyboard images (no audio formats) even with valid cookies.

**How to apply:**
- In processor.ts: spread both `jsRuntimesArgs` and `remoteComponentsArgs` into every yt-dlp execFileAsync call
- `const jsRuntimesArgs = ["--js-runtimes", \`node:\${process.execPath}\`];`
- `const remoteComponentsArgs = ["--remote-components", "ejs:github"];`
- Increase timeout to 180_000ms (remote download adds ~5s on first call)

## Broken clients in yt-dlp 2026.06.09
- `tv_embedded` — "Skipping unsupported client"
- `android_embedded` — "Skipping unsupported client"
- `android` — "does not support cookies"
- `ios` — "does not support cookies" (but works without cookies for public videos)

## Working strategy
1. `web` client with cookies + `--js-runtimes node:PATH` + `--remote-components ejs:github` (primary)
2. `ios` client without cookies (fallback — no n-challenge needed)
3. `mweb` with cookies (last resort)

## Required packages
```bash
pip install "yt-dlp[default]"  # installs yt-dlp-ejs-0.8.0 (JS challenge solver)
pip install gemini-webapi       # for Gemini translation server
pip install faster-whisper edge-tts aiohttp  # transcription + TTS + server
```

## Symptom of missing --remote-components
- yt-dlp returns only storyboard images (no audio/video formats)
- Even with valid cookies and correct node runtime
- Adding `--remote-components ejs:github` immediately fixes it

Node.js binary is at `process.execPath` in the server process (~`/nix/store/.../bin/node`).
