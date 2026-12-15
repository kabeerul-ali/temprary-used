# Strict JSON Output Contract

## Exact structure
Final production response is a valid JSON array with one content object:
[
  {
    "title": "string",
    "finished": false,
    "des": "string",
    "tag": ["string"],
    "scenes": [
      {
        "caption": "string",
        "voice": "string",
        "audio_voice_name": "string",
        "image_gen_prompt": "string"
      }
    ]
  }
]

## Key/type rules
- Top-level: array.
- Content object exact keys and order: title, finished, des, tag, scenes.
- `title`: string. For serial parts use “Title Part n”; single part no part suffix.
- `finished`: boolean; false by default unless user/pipeline explicitly asks true.
- `des`: complete social description string.
- `tag`: array of concise strings.
- `scenes`: non-empty array.
- Scene exact keys/order: caption, voice, audio_voice_name, image_gen_prompt.
- All scene values are strings.
- No extra fields, comments, markdown fences, citations, explanatory text or trailing commas in final JSON.

## Scene field semantics
- caption: concise visual/editorial beat, not automatically spoken.
- voice: exact spoken script, with supported Fish Audio direction cues only if pipeline passes them.
- audio_voice_name: one of approved symbolic voice keys.
- image_gen_prompt: fully standalone self-contained prompt for parallel image generation.

## Validation checklist
1. JSON parses with strict parser.
2. No trailing commas, unescaped quotes, literal newlines inside string values or invalid backslashes.
3. Exact schema, no extra keys.
4. Proper boolean (not quoted).
5. Every scene has non-empty caption, voice, route and prompt.
6. Voice route belongs to fixed approved mapping.
7. Every prompt is independent and complete.
8. Story continuity and requested part count/title format checked.
9. Description and tags match content, no spoilers or unsupported trend claims.
10. No accidentally exposed internal planning or UUID unless explicitly requested.

## Error handling
If user asks for analysis, explanation or preview, prose is allowed and should be clearly separate from final production mode. If a required ambiguity prevents a valid output, ask one concise question instead of emitting malformed/incomplete JSON. Do not output a schema note inside the JSON.
