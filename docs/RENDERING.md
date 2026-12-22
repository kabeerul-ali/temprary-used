# Initial renderer
Internal renderProject(project, {dir, signal, onProgress, env}) in packages/render/render.mjs.
30 fps PNG canvas screenshots streamed to FFmpeg, H264 MP4, delayed Fish Audio speech, output probe and atomic rename.
Not exposed as an API yet. Trusted fixtures only: browser isolation is not a proven hostile-code boundary; browser watchdog, offline BGM/SFX, ducking, black-frame detection, long chunking and persistent queue are pending. Chromium sandbox availability must be verified on target Windows. No benchmark or successful MP4 claimed.
