# Implementation status
Foundation, structural JSON validation, procedural Three.js village, placeholder characters, asset ID preflight, camera interpolation, simple limb motion and preview controls added. Tests and browser rendering have not been executed here. Real GLB rigs, AnimationMixer, audio, job monitor and MP4 export remain pending. Roadmap gates remain open.

## Local setup (Node 20+)
```powershell
npm install
Copy-Item .env.example .env
npm run typecheck
npm test
npm run build
npm start
```
Open http://127.0.0.1:4310 and click Validate & Preview. Health endpoint: /api/health. No API keys required.
