# Implementation status

Initial foundation and structural JSON validation added. Tests are authored but not executed in the authoring environment. Roadmap gates remain pending. Asset registry/preflight, actual rendering, audio, job monitor and export are not implemented yet.

## Local setup (Node 20+)

```powershell
npm install
Copy-Item .env.example .env
npm run typecheck
npm test
npm run build
npm start
```
Open http://127.0.0.1:4310. Health endpoint: /api/health. Install FFmpeg separately and set its paths if needed. No API keys required. Next: verify foundation locally, then implement asset registry and renderer.
