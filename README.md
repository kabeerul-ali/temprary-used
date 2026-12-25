# 3D Video Engine — MVP
Local JSON-driven Three.js video studio. Initial implementation exists; release acceptance tests are pending. No AI, neural TTS, external media API or automatic publishing.

## Windows setup
Requires Node.js 20+, FFmpeg and ffprobe on PATH, and Chromium.
```powershell
git clone -b 3d-video --single-branch https://github.com/kabeerul-ali/temprary-used.git
cd temprary-used
npm install
Copy-Item .env.example .env
npx playwright install chromium
npm run typecheck
npm test
npm run build
npm start
```
Open http://127.0.0.1:4310. Validate & Preview, Generate MP4, then download from Export Center. Start with the default five-second project. For a longer silent horror sequence import examples/horror-60s.json.

## Verification
In a second terminal with server running, execute npm run smoke. This submits two one-second projects (landscape and portrait), waits for completion, downloads each output and checks its streams and frame count using ffprobe. It does not establish cinematic quality, long-video reliability or audio sync. Use a separate test server/history if desired; smoke jobs remain in history.

## Configuration
HOST=127.0.0.1, PORT=4310, FFMPEG_PATH=ffmpeg, FFPROBE_PATH=ffprobe, CHROMIUM_PATH optional, ASSETS_DIR=./assets, OUTPUT_DIR=./outputs, TEMP_DIR=./temp, RENDER_QUALITY=low, MAX_CONCURRENT_JOBS=1. Quality affects encoder settings only. Keep one worker on 8 GB RAM.

## Documentation
- [JSON reference](JSON-REFERENCE.md)
- [Troubleshooting](TROUBLESHOOTING.md)
- [Rendering](RENDERING.md)
- [Reliability](RELIABILITY.md)
- [Local audio](assets/audio/README.md)
- [Cinematic assets](assets/CINEMATIC.md)
- [Roadmap and acceptance gates](create-roadmap.md)

## Current limitations
Procedural characters, not actual GLB rigs; timing-based mouth movement; local audio files must be supplied. No chunk resume, professional skeletal animation, full audio ducking/fades, or automatic upload. Offline network restriction is implemented for capture page requests but independent offline testing and dependency/license audit are pending. No performance or cinematic quality guarantees.
