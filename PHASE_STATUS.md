# Implementation status
Updated after Phase 9 initial hardening commit.

| Phase | Implementation | Verification |
|---|---|---|
| 0 Audit | Static audit done | Windows baseline pending |
| 1 Foundation | Scaffold committed | Install/build/runtime pending |
| 2 JSON import | Schema and preview committed | Browser isolation and playback pending |
| 3 Assets | CRUD and registry contract committed | Runtime injection and asset preview pending |
| 4 Fish Audio | Backend synthesis/cache/timing/preview endpoint committed | Live API, UI and tests pending |
| 5 Rendering | Initial frame-streaming MP4 renderer and delayed speech mix committed | Procedural audio, isolation hardening, queue integration, chunking and runtime tests pending |
| 6 Create Center | Persistent single-worker queue, render submission, cancellation/retry and restart requeue committed | Runtime, cancellation during TTS, crash recovery, disk preflight and revision features pending |
| 7 Job Monitor | SSE snapshots, polling fallback, latest frame, ETA and playback library committed | Reconnect, artifact integrity, deletion and runtime tests pending |
| 8 Publishing | Manual YouTube upload, refresh-token OAuth, channel check and durable upload history committed | Live OAuth/upload, Instagram, automatic publishing, byte progress and reconciliation UI pending |
| 9 Release | Preview timeout fix, runtime dependency fix, procedural audio mix and render smoke script committed | All acceptance runs, asset injection, Instagram, security and performance gates pending |

No phase is marked fully passed without acceptance evidence. Fish Audio model header s1 is an initial implementation choice requiring live compatibility verification. Voice preview incurs API usage on cache misses. No secrets committed.

Performance patch: direct Canvas JPEG extraction, configurable FPS (24 default), ultrafast encoding. Benchmark and visual quality verification pending. Voice identity remains user-configured.

Recorder replacement: browser MediaRecorder WebM, parallel Fish Audio and offline procedural audio, final MP4 conversion, WebM endpoint. Runtime verification pending; WebM is silent intermediate, MP4 contains mixed audio. Live thumbnails not implemented in replacement.

Voice catalog: all 46 supplied aliases supported via shared registry in JSON schema, asset UI and backend voice resolution. Environment template includes all aliases; actual IDs remain local. Regression tests added, execution and live voice verification pending.

Refactor initial backend: Atlas story metadata, local SQLite queue retained, direct WebM audio capture and two-step MP4 conversion/mix. Runtime tests pending.

Router UI refactor: dashboard, short/long create and upload, manage and library. YouTube single upload only; Instagram and batch upload pending. Asset library routes removed; obsolete files not yet deleted. Atlas/local queue synchronization and all runtime verification pending.
