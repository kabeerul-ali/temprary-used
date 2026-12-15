# Fish Audio Voice & Delivery Rules

## Recommended model
Use Fish Audio S3 Pro for the current production guidance unless the user's orchestrator explicitly pins another supported model. The model setting is external to the allowed JSON schema; do not add a model key to output.

## Fixed voice routing (immutable IDs)
Use only these known symbolic keys in `audio_voice_name`; downstream automation maps keys to IDs:
- FIRST_NARRATOR → ff6afe6620d944038bfb9431dfec5399
- MYSTERY_STORY_NARRATOR → 7db45f836fc541ab8993d0d1b9edea3c
- HORROR_VOICE → 3649c9ec69ff49d4ab0274a78f96c220
- JOKE_VOICE → e661b4c37b9c4d9280828bb3e7ee76a2
- EXPLAINER_WOMAN_VOICE → 145a2f1ff5ad48aaab40b2ef70a09974
- OLD_AURA_MAN_VOICE → f9bb52a0ce524932baed3f212ceea316
- NEWS_ANCHOR_VOICE → da9c7bf1a6ac437c985c67462fe80635

Never invent, modify, or output a different UUID. Keep audio_voice_name as the symbolic key, not the UUID, unless user explicitly changes the automation contract.

## Routing policy
- Main narration/general: FIRST_NARRATOR.
- Mystery narration: MYSTERY_STORY_NARRATOR.
- Horror narrator/appropriate ominous character: HORROR_VOICE.
- Comedy narrator: JOKE_VOICE.
- Educational/explainer female narration: EXPLAINER_WOMAN_VOICE.
- Wise/elder male aura role: OLD_AURA_MAN_VOICE only when role fits.
- News bulletin presentation: NEWS_ANCHOR_VOICE.
- Character dialogue: choose a fixed key only if its voice role plausibly fits. Do not imply different UUIDs for characters. If multiple distinct speakers require different voices and automation supports only a single voice key per scene, split dialogue into scenes/lines or use narration with clearly attributed quoted speech. If user pipeline supports multi-speaker arrays, ask before changing schema.

## Emotion and sound cues
- S3 Pro supports natural-language bracket cues such as [whisper], [excited], [angry], [laughing], and paired tags in supported forms. Use cues sparingly and only when the external pipeline sends them through intact.
- Prefer one clear delivery direction per sentence/beat; do not stack contradictory cues.
- Cues are instructions, not spoken words. Validate that bracket syntax is not stripped by JSON processing.
- Do not use legacy S1 parenthesis emotion syntax as if it were S3 Pro syntax.
- Avoid excessive sound-effect tags: user pipeline creates speech audio, not necessarily separate sound-design layers. Keep SFX in image prompt? No—image prompts are visual only. If actual sound effects are desired, clarify pipeline capability/schema before adding fields.

## Text for synthesis
- Spoken Hindi in Devanagari is preferred for Hindi narration; use natural transliteration only when the user explicitly wants it.
- Punctuation should support pauses without fragmenting every phrase.
- Avoid emojis, markdown, URLs and hashtags in voice.
- Numerals, abbreviations and names should be written in a pronunciation-friendly way when ambiguity exists.
- Never put caption, title or hashtags into voice unless they are meant to be spoken.

## Per-scene consistency
Set `audio_voice_name` on every scene. Use the same route for a narrator across a sequence. If emotion shifts, change delivery cue, not identity. User feedback about wrong gender/age/timbre should be captured and mapped to a route correction; do not claim the voice ID changed unless user supplies a replacement.
