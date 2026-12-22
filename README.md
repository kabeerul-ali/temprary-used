# Animated Canva by Kabeer

> Local-first automated HTML5 Canvas video production studio. Planning specification; features below are targets, not implemented claims.

## Goal
Import one JSON document containing a complete HTML/CSS/JavaScript animation, publishing metadata and timed Fish Audio dialogues. Validate, preview, import, render MP4 with procedural background music and sound effects, review and publish. No Ollama, image-generation service or downloaded music library required. This is HTML5 Canvas, not the Canva service.

## Reference and migration
The inherited canva-video/index.html is a single-character presenter prototype; recorder.html captures HTML canvas and Web Audio in real time to WebM; server.cjs converts to MP4 with FFmpeg. Existing conversion chooses narration OR recorded audio; replace with explicit mixing of all tracks. Preserve these files as reference until parity tests pass. Existing 2d-animation application is the reference for dashboard, queues, Fish Audio aliases and publishing UX; audit its actual interfaces before porting, never copy credentials.

## JSON v1
```json
{
  "title": "The mysterious door",
  "visibility": "public",
  "description": "A short animated story",
  "tags": ["animation", "mystery"],
  "video": "short",
  "duration": 20,
  "html_canva": "<!doctype html><html><body><canvas id=\"stage\"></canvas><script>const c=document.getElementById('stage');c.width=1080;c.height=1920;const x=c.getContext('2d');window.renderFrame=(t)=>{x.fillStyle='#182030';x.fillRect(0,0,c.width,c.height);x.fillStyle='white';x.fillRect(100+t*20,900,100,100)};window.renderFrame(0);</script></body></html>",
  "voices": [
    {"character_voice":"HORROR_VOICE","speech":"Something is behind the door.","start_time":2},
    {"character_voice":"GIRL_VOICE","speech":"Who is there?","start_time":7}
  ]
}
```
All fields required; voices and tags may be empty. duration and start_time are seconds. video short maps to 1080x1920, long to 1920x1080; default 30 fps, configurable lower-resolution draft previews. Initial duration limit 600 seconds, configurable after benchmarks; longer content can be rendered in chunks. Visibility public/private/unlisted is desired YouTube visibility, not an upload instruction. Instagram capabilities differ. Strict schema, no unknown fields, nonempty title/HTML/speech, finite positive duration, start_time >=0 and < duration, aliases must exist, configurable input size and voice count limits. JSON text must escape HTML string quotes and newlines. No per-scene JSON required: HTML owns all scenes and transitions. Example is a minimal visual fixture, not a full story or music demo; aliases must be configured.

## Runtime contract
HTML owns visuals and procedural audio. Require one designated canvas and deterministic window.renderFrame(tSeconds) for production; initialize assets before ready signal. Preview drives same function using playback clock. Provide versioned runtime with seeded randomness, reusable character drawing functions, BGM and SFX generators by name, and read-only dialogue intervals. Backend resolves character voice aliases to Fish Audio reference IDs; raw IDs and API keys never enter imported HTML. Character registry stores ID, version, drawing code, actions, emotions and default voice alias. Audio registry stores original synthesis code and parameters, not downloaded tracks. Trusted registry code is versioned and pinned per job. HTML can define its own procedural audio or call approved runtime generators. Production audio contract schedules nodes on a supplied OfflineAudioContext with explicit start times; render to PCM/WAV. Arbitrary HTML using wall-clock timers or unsupported audio APIs may preview but must fail production validation or use a separately labeled real-time compatibility mode. Never silently export black or silent video.

## Pipeline
1. Upload .json or paste text; parse and show field-level errors.
2. Isolated HTML smoke test, canvas readiness, visual preview; no paid TTS during validation.
3. Import immutable revision into Create Center; edit creates a new revision.
4. Queue render; snapshot metadata, registry versions and output settings.
5. Generate Fish Audio speech with bounded parallelism, cache by voice/model/text/settings, measure actual decoded duration. Reject overflow or unintended overlap; show exact dialogue error, allow user to edit timing. No silent truncation.
6. Expose actual speech intervals to animation for mouth/action sync; no phoneme-perfect lip sync promise.
7. Playwright worker renders frames at t=frameIndex/fps, streams to FFmpeg with backpressure; render procedural BGM/SFX separately on same timeline. Use chunk checkpoints for long jobs.
8. Mix dialogue at start_time, BGM and SFX with gain/ducking/limiting, pad to exact duration. Encode H.264 yuv420p + AAC MP4, faststart. Probe dimensions, duration, audio and video streams; detect blank frames and unexpected silence with warnings.
9. Save final artifact atomically; preview/download; send to Upload Center only after render success.
10. Publish only on explicit approval or enabled per-account automation; record remote ID, status and account identity.

## Pages
| Page | Responsibility |
|---|---|
| Dashboard | Counts, health, recent jobs, storage |
| JSON Import | File/text, validation, isolated preview, import |
| Create Center | Projects, revisions, metadata, voice timeline, render |
| Job Monitor | Live stage, actual progress, throttled preview frames, logs, cancel/retry |
| Upload Center | Account selection, review, queue, status, remote links |
| Video Library | MP4 playback/download, metadata, deletion |
| Character Library | Versioned Canvas drawing code and voice binding |
| Voice Library | Backend aliases, Fish Audio IDs, test speech |
| BGM / SFX Libraries | Versioned JS synthesis code, preview |
| Settings | Local paths, concurrency, credentials, publishing controls |

Preserve other existing 2D studio pages after inventory. Responsive React UI, clear empty/error/loading states. Live preview in Job Monitor is sampled worker output, not a second render.

## Architecture (proposed)
React + Vite + TypeScript frontend; Node.js + Express API; Zod shared schema; SQLite local persistence with migrations; filesystem artifacts; Playwright Chromium worker; FFmpeg/ffprobe; Fish Audio adapter; YouTube/Instagram adapters; SSE job events with reconnect and polling fallback. Use supported Node LTS after dependency checks. Windows-first, CPU-only operation.
```
animated-canva/
  apps/web/
  apps/api/
  packages/schema/
  packages/canvas-runtime/
  packages/audio-runtime/
  packages/publishing/
  workers/render/
  workers/voice/
  workers/upload/
  examples/
  tests/
  data/          # ignored
```
Entities: projects, revisions, asset_versions, voice_aliases, jobs, job_events, artifacts, publishing_accounts, upload_attempts. Jobs: queued, validating, generating_voice, rendering, mixing, encoding, verifying, completed, failed, cancelled, interrupted. Upload queue independent; uncertain remote result requires reconciliation before retry. Persistent stage checkpoints and artifact hashes support restart. API: POST /api/import/validate, POST /api/projects, POST /api/projects/:id/render, GET /api/jobs/:id, GET /api/jobs/:id/events, POST /api/jobs/:id/cancel or retry, GET /api/artifacts/:id, POST /api/uploads, GET /api/uploads/:id. Mutations validate inputs and enforce local access.

## Security and resource constraints
Treat imported HTML as untrusted executable code. Separate origin sandbox preview without same-origin privilege; production isolated low-privilege browser process, no secrets, no host filesystem, network deny by default, restrict navigation/downloads, no disabling Chromium sandbox, enforce timeout and resource limits. Do not use eval in Node or expose privileged bridges. Bind API to loopback, validate Origin/Host and use local session protection; safe paths and argument-array FFmpeg spawn. Keep .env and generated artifacts out of Git; redact logs. If isolation cannot be established, refuse untrusted rendering. Default one render worker on 8 GB RAM, two bounded TTS requests, one upload worker; stream frames rather than retaining all in RAM, check free disk, clean temporary files after success/cancel, retain bounded failure diagnostics. No guaranteed real-time render speed.

## Planned setup
Install Node LTS, FFmpeg/ffprobe, Chromium dependencies; npm ci; npx playwright install chromium; copy .env.example to .env; npm run doctor; npm run dev. These commands are planned, not available until implementation. Environment names proposed: FISH_AUDIO_API_KEY, FISH_AUDIO_VOICE_* aliases, FFMPEG_PATH, FFPROBE_PATH, DATA_DIR, RENDER_CONCURRENCY, YOUTUBE_CLIENT_ID, YOUTUBE_CLIENT_SECRET, YOUTUBE_REDIRECT_URI, INSTAGRAM_ACCESS_TOKEN, INSTAGRAM_ACCOUNT_ID. Tokens stored locally and never passed to HTML. OAuth and platform eligibility must be verified during integration.

## Definition of done
Valid JSON produces a playable MP4 with visible animation, all three audio sources synchronized, correct aspect ratio, restart-safe jobs and no unintended upload. Invalid inputs fail with actionable messages. See [CREATE_ROADMAP.md](CREATE_ROADMAP.md) for implementation gates.
