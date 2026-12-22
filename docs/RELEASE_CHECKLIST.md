# Release checklist
Run on target Windows with Node 22+ and FFmpeg/ffprobe on PATH:
```powershell
npm install
npx playwright install chromium
npm run doctor
npm test
npm run build
npm run test:render
npm run dev
```
Smoke script renders three two-second fixtures without paid TTS or publishing. Procedural audio uses optional window.scheduleAudio(ctx,duration), offline mono WAV mixed with speech. This is not yet a memory-bounded long-video implementation; ducking and asset registry injection remain pending. Only trusted HTML. No actual smoke results recorded yet. Verify audio stream and listen, then test real voices and manually approved private YouTube upload separately. Instagram not implemented. Do not mark release complete until all roadmap gates pass.
