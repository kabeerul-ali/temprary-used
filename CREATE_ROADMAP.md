# Animated Canva by Kabeer — Create Roadmap

Status: planning only. Every checkbox is pending until implementation and evidence exist. Execute phases in order; do not skip gates. Keep inherited canva-video prototype intact until replacement passes parity. See README.md for the JSON and runtime contract.

## Phase 0 — Audit and baseline
- [ ] Inventory inherited index.html, recorder.html, server.cjs; reproduce black-screen and conversion-stall cases with logs.
- [ ] Audit existing 2d-animation local-media-engine routes, pages, voice aliases, job states, storage and OAuth/publishing interfaces; document reuse versus replacement.
- [ ] Verify Windows CPU-only environment, supported Node LTS, FFmpeg/ffprobe, Chromium, disk and memory.
- [ ] Record baseline 20-second vertical and landscape render times and peak RAM.
Gate: reproducible baseline and migration inventory; no credentials committed.

## Phase 1 — Foundation
- [ ] Scaffold React/Vite/TypeScript, Express, shared Zod schema, SQLite migrations and local artifact storage.
- [ ] Implement dashboard shell, navigation, settings, doctor, .env.example, gitignore and structured redacted logging.
- [ ] Add unit/integration test scripts and CI; document Windows setup.
Gate: clean install, dev startup, build, tests and doctor succeed; API binds loopback.

## Phase 2 — JSON Import and safe preview
- [ ] Implement exact v1 fields: title, visibility, description, tags, video, duration, html_canva, voices[].character_voice/speech/start_time.
- [ ] File upload and paste, field-path validation, unknown alias and bounds checks, metadata display, code editor.
- [ ] Sandbox preview on isolated origin, block network/privileged APIs, handshake, timeout, error reporting, play/pause/seek.
- [ ] Import only validated revision; persist hash and immutable source; no paid TTS or upload on validation.
Gate: valid fixture previews; malformed JSON, infinite loop, external fetch, missing canvas and unknown voice fail safely.

## Phase 3 — Reusable asset runtime
- [ ] Implement versioned character registry: name, drawing code, actions, emotions, default voice alias.
- [ ] Implement BGM and SFX registries with original procedural Web Audio generators (suspense, comedy, calm, dramatic; knock, footsteps, impact, whoosh, laugh-like effect).
- [ ] Provide deterministic renderFrame(t), seeded RNG, ready signal, audio scheduling contract, dialogue intervals and examples.
- [ ] Build library pages with CRUD, preview, version pinning and safe execution; no raw voice IDs exposed to HTML.
Gate: two characters can share a scene and retain their appearance/voice binding; same seed and time produce same frame; generated audio fixture is audible.

## Phase 4 — Fish Audio voice engine
- [ ] Backend alias mapping and credential validation; real API adapter, mock adapter for tests.
- [ ] Bounded parallel synthesis, timeouts, rate-limit backoff, cache and usage logging; no Ollama fallback.
- [ ] Decode and measure actual speech duration; validate timeline overflow and overlaps, expose actual speech intervals to canvas.
- [ ] Voice Library test action and Create Center dialogue timeline editor.
Gate: two configured voices generate distinct playable clips, start at requested times, cache hit avoids repeat API call; API failure is explicit and retryable.

## Phase 5 — Rendering engine
- [ ] Playwright isolated worker with fixed viewport, readiness check, per-frame clock and watchdog.
- [ ] Stream frames with backpressure to FFmpeg; 30 fps, short 1080x1920 and long 1920x1080, draft preset.
- [ ] Capture procedural audio using OfflineAudioContext; support real-time legacy mode only when clearly labeled and tested.
- [ ] Mix delayed speech, BGM and SFX, duck music under dialogue, limit clipping; encode H.264/AAC MP4.
- [ ] Probe output, detect unexpected black frames/silence, check duration and resolution, atomic output and cleanup.
- [ ] Chunk long deterministic renders with checkpoints and sample-accurate audio timeline; merge without boundary drift.
Gate: 20-second fixtures in both ratios contain visible animation, two timed voices, BGM and SFX; audio onset within 100 ms of requested start, duration within one frame plus codec padding; verify with ffprobe and listening. Unsupported HTML fails clearly.

## Phase 6 — Create Center and persistent jobs
- [ ] Project CRUD, immutable revisions, edit/duplicate, render presets, preview, render submission.
- [ ] Persist job state, attempt count, stage checkpoints, cancellation and retry rules.
- [ ] Default one render worker, two TTS requests, one upload worker; disk preflight, process cleanup and bounded logs.
- [ ] Recover interrupted jobs on restart; reuse valid cached stages; prevent duplicate render submission.
Gate: queue multiple jobs, cancel one, restart during another and recover without corrupt output or orphan processes.

## Phase 7 — Live Job Monitor and Video Library
- [ ] SSE events with sequence IDs, reconnect and polling fallback; stage progress based on measured frames/tasks, not fabricated percentages.
- [ ] Throttled live frame thumbnails, current dialogue, elapsed time, estimated remaining time when measurable, error logs, retry/cancel.
- [ ] Video Library playback, download, metadata, artifact integrity and safe deletion.
Gate: UI reconnects after network interruption, reflects actual job state, and plays/downloads verified MP4.

## Phase 8 — Upload Center
- [ ] Port audited YouTube OAuth and Instagram publishing adapters; verify current platform eligibility, scopes, account types and redirect URI.
- [ ] Account selection, metadata review, visibility, upload progress, independent queue and remote IDs.
- [ ] Manual approval by default; optional per-account automatic publishing only after explicit enablement.
- [ ] Reconcile uncertain remote results and account changes before retry; do not duplicate uploads. Instagram may require externally accessible media or other supported upload flow; validate before promising support.
Gate: mock integration passes; user-approved test upload succeeds on each configured eligible platform, remote ID recorded; no accidental public upload.

## Phase 9 — Quality, performance and release
- [ ] Regression tests for JSON, runtime, voice, audio sync, rendering, queues, restart, security and publishing.
- [ ] Benchmark 20s, 60s and 600s workloads on target 8 GB RAM Windows machine; record time, peak RAM and disk usage. Tune limits rather than promise speed.
- [ ] Test malformed/hostile HTML, missing FFmpeg, API timeout, full disk, browser crash, invalid token, upload uncertainty.
- [ ] Verify responsive UI, accessible controls, secret redaction, cleanup and original asset rights.
- [ ] Provide sample JSON files for comedy, horror, educational short and long explainer; setup/troubleshooting docs.
Gate: clean install, build, tests, doctor, end-to-end render and documented platform tests; release only with known limitations disclosed.

## Phase execution rule
For each phase: inspect existing code, implement only scoped tasks, run tests, report exact commands/results, commit with descriptive message, update completed checkboxes with evidence. Never mark a phase complete based on code alone. Do not auto-publish test content.

## Priority and decisions
P0: safe import, deterministic rendering, three-source audio mix, verified MP4. P1: durable jobs and live monitor. P2: publishing and asset UX. SQLite, TypeScript, 30 fps, 600s initial cap and worker limits are proposed defaults; adjust with evidence. Arbitrary HTML compatibility, long-video performance, exact old UI parity and Instagram publishing are open validation risks. No guarantee of views or monetization.
