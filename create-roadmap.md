# Create Roadmap — 3D Video Engine

Implementation is in progress. Follow phases in order; do not mark complete without passing acceptance tests. Update this file after each verified milestone. No AI or AI APIs at any phase.

## Verified progress — 2026-12-25
- [x] User confirmed local TypeScript typecheck passed at commit b84ffc1.
- [x] User confirmed all 6 unit tests passed.
- [x] User confirmed Vite production build and server startup on port 4310.
- [x] Implemented structural JSON validation, integer-frame timeline, procedural village and character preview, movement paths, camera keyframes, gestures and blinking.
- [ ] Browser visual smoke test, real GLB rigs, full asset preflight and remaining phase gates.
- Build warning: JS bundle 762.67 kB (205.16 kB gzip); optimize in Phase 8.

## Phase 0 — Foundation
- [ ] Initialize TypeScript workspace, React/Vite studio, Node server, lint/typecheck/test scripts, dependency lockfile and gitignore.
- [ ] Detect FFmpeg, ffprobe, Chromium/WebGL and hardware capabilities; document Windows setup.
- [ ] Define local storage paths, asset licensing manifest and sample project.
- Gate: clean install, build and tests pass; diagnostics report missing tools clearly.

## Phase 1 — JSON contract and preflight
- [ ] Implement versioned Zod schema for output, scenes, assets, characters, cameras, lights, actions, dialogue, captions, audio and transitions.
- [ ] Compile integer-frame timeline; validate unique IDs, references, durations, bounds, finite numbers, audio lengths and supported aspect ratios.
- [ ] Reject path traversal, arbitrary URLs, executable code and unsafe file names; impose resource limits.
- Gate: valid fixture compiles; invalid/missing asset fixtures fail with actionable paths.

## Phase 2 — Local 3D renderer and assets
- [ ] Build Three.js renderer, asset registry, GLB loader, scene lifecycle and disposal.
- [ ] Create original test village, traveler, props, rigged character and licensed asset manifest.
- [ ] Add fog, warm/cool lights, shadows, seeded particles and quality presets.
- Gate: deterministic static scene renders with no network access; repeated scene loads release resources.

## Phase 3 — Motion and camera
- [ ] Implement AnimationMixer clips, looping, blending, authored paths, gestures, facial morphs, blinking and look-at.
- [ ] Implement seekable camera/object keyframes, easing, cuts, zoom, tracking and transitions.
- [ ] Make frame evaluation independent of playback history; test seeking backwards and repeated frames.
- Gate: 10-second walking/camera sequence produces matching frames when independently sought.

## Phase 4 — Audio and lip sync
- Implementation added: local manifest, ffprobe duration checks, preview audio/captions, timing-based mouth motion and offline mixing helper. User confirmed done after this milestone; detailed audio playback/mixing evidence not supplied. Full gate remains pending.
- [ ] Import local recorded voices, BGM and SFX; inspect durations with ffprobe.
- [ ] Add gain, fades, loops, dialogue ducking, silence padding and offline mixing.
- [ ] Support manual viseme tracks and optional amplitude-based jaw fallback; no AI voice generation.
- [ ] Add timestamped Hindi/English captions with local fonts and safe areas.
- Gate: two-character dialogue fixture has audible, synchronized speech, captions and effects without clipping.

## Phase 5 — Studio UI
- Added tabbed studio, local asset listing, audio mix queue, status polling, queued cancellation, retry and WAV downloads. User confirmed done; detailed test evidence pending. MP4 export, persistent history and running cancellation remain pending.
- [ ] Create Center: JSON paste/upload, errors, asset preflight, aspect ratio selection, preview and timeline scrub.
- [ ] Asset Library: import, preview, metadata and licenses.
- [ ] Job Monitor: queued/running/completed/failed/cancelled, stage, frame progress, start/end, elapsed time, logs, retry/cancel.
- [ ] Export Center: output metadata and local MP4 download.
- Gate: user imports valid JSON and previews it; invalid input cannot start a job.

## Phase 6 — Offline rendering and export
- Added Playwright fixed-frame capture, streaming PNG encoding, audio mux, basic ffprobe verification and MP4 downloads. Next requested by user; MP4 smoke test evidence not supplied. Chunk resume, black-frame checks and running cancellation pending.
- [ ] Implement Chromium fixed-frame capture and FFmpeg encoding; avoid wall-clock recording.
- [ ] Render in bounded chunks, mix audio on global timeline, concatenate compatible segments, mux AAC/H.264 MP4.
- [ ] Use safe subprocess argument arrays, cancellation, temporary cleanup and atomic output rename.
- [ ] Verify with ffprobe: resolution, frame rate, frame count, duration and audio streams; fail on black-frame fixture or missing expected audio.
- Gate: export a playable 30-second 720p video in both 16:9 and 9:16; audio sync within one frame on test fixture.

## Phase 7 — Cinematic quality
- Added procedural ghost, guard and old man variants, forest, haunted house and graveyard environments, deterministic flicker/particles, creep/chase/collapse and a 60-second silent visual fixture. User confirmed done; visual review evidence pending. Real skeletal rigs and recorded Hindi dialogue remain pending.
- [ ] Expand original reusable character rigs, facial poses, walk/run/chase clips, environments and props.
- [ ] Add cinematic camera presets, fog, flickering lights, embers, steam and layered sound cues.
- [ ] Produce original 60-second Hindi horror demo with multiple shots, dialogue, captions, BGM and SFX.
- Gate: manual review of consistency, lighting, motion, readability, audio and continuity; document quality gaps.

## Phase 8 — Reliability and scaling
- Added persistent job history, interrupted-job recovery by retry, running cancellation, minimum temporary disk check and encoder quality presets. User confirmed done; runtime evidence pending. Chunk resume, benchmarks and comprehensive failure tests remain pending.
- [ ] Benchmark low-memory hardware; default to one worker, low-poly models and configurable render quality.
- [ ] Add persistent job state, chunk resume, disk-space checks, timeouts, asset caching and error recovery.
- [ ] Test multi-minute project, missing assets, corrupt audio, cancellation, renderer crash and repeated exports.
- Gate: successful multi-minute export within measured resource limits; no unbounded memory or orphan processes.

## Phase 9 — Release
- Added current README, JSON reference, troubleshooting and two-orientation smoke script. Initial implementation milestone reached; release gate remains pending.
- [x] Document current install/run/export commands, JSON reference, local audio registration, troubleshooting and sample projects.
- [ ] Verify offline rendering with network disabled; audit dependency and asset licenses.
- [ ] Publish reproducible demo and benchmark results; no automatic social upload.
- Gate: fresh setup can reproduce sample MP4 using documented instructions.

## Definition of done
Every phase requires implementation, automated tests where practical, a real smoke test, documented results and updated checklist. Never claim reference-video quality or performance until measured. Next: run acceptance tests and resolve outstanding gates.

## Dual rendering modes
- Added Fast Mode (real-time composited canvas MediaRecorder, streamed WebM chunks, MP4 conversion) and Quality Mode (existing fixed-frame PNG pipeline). Same JSON; UI defaults fast, legacy API defaults quality. Runtime and speed benchmarks pending. Fast mode can drop frames under load; quality mode remains preferred for exact motion timing.
