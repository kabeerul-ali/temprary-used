# Phase 0 — Reference audit
Status: static audit complete; target-machine runtime gate pending.

## Sources
- https://github.com/kabeerul-ali/temprary-used/tree/canva-video/canva-video
- https://github.com/kabeerul-ali/2d-animation/tree/local-media-engine

The new branch intentionally contains documentation only. The original prototype remains on canva-video.

## Canvas prototype
index.html: single photo-faced character, actions, localStorage, 720x1280 canvas, silent WebM.
recorder.html: uploaded HTML/editor, sandbox iframe, bitmap capture, 9:16/16:9, 30/60 fps, real-time MediaRecorder, Web Audio interception.
server.cjs: local port 3000, WebM/audio split by X-Video-Length, FFmpeg H264/AAC conversion, temporary files and timeout. Existing narration selection replaces recorded audio rather than mixing both.
Replace recorder with deterministic renderFrame(t) and offline procedural audio contract. Keep legacy capture only as explicit compatibility mode.
Black-screen hypotheses: missing readiness, wrong canvas, frame transfer failure. Conversion-stall hypotheses: malformed stream, encoder failure, timeout or unreported progress. These are hypotheses, not reproduced diagnoses.

## Existing 2D studio migration inventory
| Source | Decision |
|---|---|
| apps/web/src/main.jsx, studio.jsx, styles.css | Reuse workspace navigation, short/long views, import, upload, jobs, voice and audio UI patterns; replace scene editor with HTML preview |
| apps/api/server.mjs | Adapt health/state/import/preview/queue/retry/cancel/reconcile/verify/video/thumbnail/doctor routes |
| packages/contracts/story.mjs | Replace scene schema with new HTML JSON schema |
| packages/contracts/aliases.mjs | Reuse allowlisted alias resolver; existing env keys are alias names, reference IDs validated as 32 hex characters |
| packages/voice/voice.mjs | Adapt voicePlan, preflightVoices, getVoice, generateVoices; preserve cache and bounded concurrency |
| packages/pipeline/store.mjs | Adapt enqueue, recover, heartbeat, claim, retry and unknown-upload reconciliation semantics; migrate local/Mongo storage to proposed SQLite |
| packages/pipeline/worker.mjs | Preserve audio-first preparation, account identity checks and artifact verification; replace renderProduction |
| packages/publishing/platforms.mjs | Adapt platformStatus, checkDestination, accountKey, youtube, instagram, publishPlatforms, verifyPublishingConnections; verify OAuth and platform requirements |
| packages/animation/*, storyboard/* | Replace scene compiler with Canvas runtime; reuse useful choreography concepts only |
| scripts/audio-synthesis.mjs | Inspect and adapt original procedural synthesis; no downloaded music requirement |
| scripts/doctor.mjs | Adapt Node, RAM, disk, FFmpeg, ffprobe, Fish Audio and publishing health checks; add Chromium and isolation checks |
| tests/* | Port applicable regression cases; add deterministic rendering and audio synchronization tests |

Old API includes explicit ENABLE_SOCIAL_UPLOAD gate and account reconciliation. Preserve both. No credentials copied. Old package declares Node >=20.19.0; choose supported Node LTS after dependency checks.

## Target environment (previously reported, not freshly verified)
Windows 10 Pro, Intel i7-7820HQ, 8 GB RAM, Intel HD 630, Node 25.2.1. Default one render worker, two voice requests. Use CPU encoding and streaming frames.

## Runtime baseline — pending
Run on target Windows machine in original canva-video checkout:
```powershell
node --version
ffmpeg -version
ffprobe -version
Get-CimInstance Win32_OperatingSystem | Select Caption,Version,FreePhysicalMemory
Get-PSDrive -PSProvider FileSystem
cd canva-video
node server.cjs
```
Open http://localhost:3000/recorder.html. Test a known visible canvas animation with audible Web Audio for 20 seconds in 9:16 and 16:9 at 30 fps. Record elapsed capture and conversion time, peak combined browser/Node/FFmpeg memory, output bytes and browser/server errors. Probe each output with:
```powershell
ffprobe -v error -show_format -show_streams -of json output.mp4
```
Check playback for black frames, missing audio and stalls. Repeat with narration and procedural audio to confirm the mixing limitation. Record actual results, not estimates. Chromium automation dependency check belongs to foundation setup if not installed yet.

## Gate
- [x] Reference file inventory and migration decisions.
- [x] Document known code-level limitations and diagnostic hypotheses.
- [ ] Reproduce failures on target machine.
- [ ] Verify target dependencies and hardware.
- [ ] Measure both 20-second baseline renders and peak RAM.
Phase 0 is not fully passed until these runtime checks are recorded. No application code or credentials were changed.
