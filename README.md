# 3D Video Engine

Status: planning only. See [create-roadmap.md](create-roadmap.md).

## Objective
Build a local, deterministic, JSON-driven 3D video production engine for original cinematic stories, including Hindi horror. Reference: https://www.youtube.com/watch?v=I0JH2yrgrI4 (visual inspiration only; exact production tools are unverified). Target stylized CGI, expressive characters, fog, cinematic lighting, camera cuts, dialogue, music and effects. Do not copy protected assets or voices.

## Non-negotiable rules
- User supplies JSON; no AI, LLM, generative image/video, neural TTS or AI API in the engine.
- Use reusable, manually authored or licensed local assets. No network dependency during rendering.
- New dialogue requires supplied recordings or optional conventional offline non-neural TTS; natural acting depends on recordings.
- JSON is declarative data, never executable JavaScript or shell commands.
- No automatic publishing. Export locally.

## Proposed stack
TypeScript, Node.js, React/Vite for studio UI, Three.js/WebGL for 3D, AnimationMixer for skeletal clips, GSAP paused/seekable timelines for camera and object motion, Blender for offline asset authoring, Zod for validation, Playwright/Chromium for frame rendering, FFmpeg/ffprobe for audio and MP4. Remotion is optional for compositing, not required for MVP.

## Architecture
JSON import -> schema validation -> asset preflight -> timeline compilation -> preview -> frame rendering -> audio mix -> MP4 verification -> download.
Use integer frame indices and a fixed FPS, seeded randomness and absolute timeline evaluation. Preview and export share scene evaluation. Never depend on wall-clock animation or real-time screen recording.

## Modules
- Asset registry: GLB/GLTF characters, skeletons, facial morph targets, motion clips, environments, props, textures, local voice/BGM/SFX, licenses.
- Scene engine: transforms, cameras, fog, shadows, particles, lights, environment, collision-aware authored paths.
- Character engine: idle, walk, run, gestures, facial expressions, blink, look-at, animation blending and optional manually timed visemes. Audio amplitude fallback is approximate, not phoneme-accurate.
- Timeline: shots, cuts, transitions, keyframes, dialogue, captions, effects, music and sound cues.
- Audio: recorded WAV/MP3, per-track gain, fades, loops, ducking, stereo mix; use FFmpeg offline.
- Studio: Create Center (JSON editor/upload, validation, preview), Asset Library, Job Monitor (queued/running/completed/failed/cancelled, progress, timestamps, errors, retry), Export Center (download).
- Render worker: fixed-frame capture, bounded memory, scene chunks, temporary files, cancellation and recovery.

## Proposed JSON contract (illustrative, not implemented)
```json
{
  "schemaVersion": 1,
  "title": "Foggy Village",
  "output": {"width": 1280, "height": 720, "fps": 24},
  "seed": 42,
  "scenes": [{
    "id": "s1", "durationFrames": 120, "environment": "village_night",
    "characters": [{"id": "traveler", "asset": "traveler_glb", "position": [0,0,0]}],
    "camera": [{"frame": 0, "position": [0,2,5], "target": [0,1,0]}],
    "actions": [{"character": "traveler", "clip": "idle", "startFrame": 0, "endFrame": 120}],
    "dialogues": [{"speaker": "traveler", "audio": "line_001", "startFrame": 12, "caption": "यह कौन सा गाँव है?"}],
    "audio": [{"asset": "horror_drone", "startFrame": 0, "endFrame": 120, "gain": 0.15}]
  }]
}
```
Frame ranges are start-inclusive/end-exclusive; all references resolve to local registered assets. Dialogue duration is measured by ffprobe and must fit its scene. Reject missing assets, invalid ranges and unsupported formats before rendering.

## Output and quality
Support 16:9 and 9:16; MVP 720p/24fps, later 1080p/30fps subject to benchmarks. H.264 MP4, yuv420p, AAC audio, faststart. Hindi captions require local Devanagari font and shaping support. Verify duration, audio presence when requested, resolution and frame count. Start with a 10–30 second test; scale to multi-minute videos using chunks. High-end CGI acting is not guaranteed; model quality, rigging and authored animation are critical. Low-memory machines should use low-poly assets, reduced shadows and one render worker.

## Proposed future layout
apps/studio, apps/server, packages/schema, packages/engine, packages/timeline, packages/audio, packages/render, assets, examples, tests, docs. None exist yet.
