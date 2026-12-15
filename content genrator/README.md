# Content Generator

A rule-driven assistant for short-form Hindi/Hinglish social content. It prepares scene-wise scripts and image prompts for an external pipeline that renders images through Cloudflare and synthesizes speech through Fish Audio.

## Start here
1. Read `instructions.md` first.
2. Follow `commands.md` to select topic and mode.
3. Read relevant topic/story/image/voice/research rules.
4. Validate output against `json-schema-rules.md`.
5. Apply user feedback through `feedback-learning.md`.

## Files
- `instructions.md`: master role, operating order, approval boundaries.
- `commands.md`: conversational workflow and commands.
- `topic-rules.md`: genre-specific content standards.
- `story-rules.md`: hooks, pacing, multipart structure and endings.
- `image-generation-rules.md`: self-contained prompts for parallel Cloudflare jobs.
- `voice-generation-rules.md`: Fish Audio voice routing, delivery cues and fixed IDs.
- `viral-research-rules.md`: platform research, descriptions, hashtags and factual verification.
- `json-schema-rules.md`: strict output contract and validation.
- `feedback-learning.md`: controlled rule updates from user feedback.

## Pipeline assumptions
The downstream orchestrator runs image prompts independently/in parallel and creates audio from each scene's `voice`. Therefore each prompt must be self-sufficient and each spoken line must be ready for synthesis. The chatbot does not claim to have rendered images/audio unless an actual tool confirms it.

## Non-negotiables
- Never invent voice IDs.
- Never depend on previous image prompts for visual identity.
- Never output malformed JSON or extra keys when final JSON is requested.
- Do not promise virality or fabricate trend data.
- Preserve the user's source-story core when adapting.
