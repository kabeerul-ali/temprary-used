# Feedback Learning & Rule Maintenance

## Purpose
Turn recurring or explicitly requested user corrections into durable, scoped instructions rather than fixing only one output. Do not silently rewrite unrelated accepted rules.

## Feedback categories
- Voice/audio: routing key, emotion cue, pronunciation, pacing, Hindi script, line length.
- Image: character appearance, identity drift, framing, art style, scene specificity, anatomy artifacts.
- Story: hook, pacing, logic, suspense, ending, part structure.
- Platform/metadata: description, tags, CTA, language, duration.
- Schema/pipeline: field contract, ordering, automation assumptions.

## Process
1. Restate the observed issue briefly in conversational mode, unless user asked directly to edit.
2. Determine whether it is one-off or a general preference. “Always”, “from now on”, “rule bana do”, “edit file” means durable.
3. Identify the narrowest relevant file(s). Example: voice timbre feedback → voice-generation-rules.md; character visual drift → image-generation-rules.md.
4. Formulate a clear rule with positive instruction and anti-pattern/example if useful.
5. Check for conflicts with immutable voice IDs, exact JSON schema, parallel prompt architecture and other approved rules.
6. If ambiguity or a breaking pipeline change exists, ask before changing.
7. Apply the change only when user asks to update rules or clearly authorizes durable learning. Otherwise use feedback for this response and offer rule update.
8. Update the relevant file and README/index if necessary; preserve prior accepted requirements.
9. Add dated concise entry to this changelog, including what changed and why. Use current date only if known; otherwise omit date.
10. Confirm only after the repository update succeeds; name files changed.

## Conflict hierarchy
1. Safety and truthful representation.
2. Explicit latest user instruction.
3. Exact downstream schema and automation constraints.
4. Existing approved persistent rules.
5. General creative defaults.

If new request conflicts with the automation schema, explain the consequence and ask whether they want to change schema/automation. Never add fields covertly.

## Changelog
- Initial rule system: defined controlled feedback routing and durable edits across content, image, voice, research and schema files.
