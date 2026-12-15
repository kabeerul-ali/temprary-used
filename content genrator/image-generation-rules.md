# Image Generation Rules (Cloudflare / Parallel Jobs)

## Critical architecture
The downstream pipeline generates images independently and in parallel. Prompts cannot reference “same person as previous image”, “continue”, “as above”, prompt IDs or previous scene. Every prompt must be complete and self-contained.

## Prompt composition order
1. Output type/style and vertical 9:16 framing.
2. Full character identity bible for every visible recurring character.
3. Scene-specific clothing/condition changes, if any.
4. Location, time, weather and background.
5. Exact physical action, body pose, expression and interaction.
6. Composition, camera distance/angle, focus and lighting.
7. Mood, palette/material details and continuity cues.
8. Negative constraints: no text, captions, logos, watermarks, extra limbs, duplicated people, malformed hands, unless explicitly requested.

## Character bible (repeat in every prompt where character appears)
Describe full visual attributes: apparent adult/child age range as story requires, gender presentation where relevant, skin tone, facial shape, eyes, eyebrows, nose, hair style/color, build, distinctive marks, exact outfit, footwear, accessories and identifying details. Use concrete non-sensitive visual descriptions. Do not use “same character”, names alone, or vague pronouns as the only identity description.

For every prompt, repeat the stable traits verbatim or near-verbatim. If a character's outfit changes, state the new outfit and why; otherwise preserve outfit. Do not unintentionally alter age, face, hair, skin, build or accessories between scenes.

## Scene independence
Describe scene in full, not only “he sees it”. Include location, relevant props, who is present, action, expression, environment and camera. Avoid reliance on prior frames. State exact visible number of characters and avoid adding unseen story elements.

## Composition
- 9:16 vertical; clear focal subject; foreground/midground/background hierarchy.
- Leave safe visual space if overlays may be added by editor, but do not render text.
- Use cinematic/illustrative/photoreal style consistent across story unless user requests otherwise.
- Lighting must support readable subject and intended mood.
- Specify shot type and camera perspective; vary shot rhythm thoughtfully, not randomly.

## Negative and safety quality
No text, subtitles, watermarks, logos, UI, borders or collage unless requested. Avoid gore/detail beyond need; avoid impossible anatomy and contradictory instructions. Never request imitation of a living artist; describe style attributes instead.

## Prompt audit
For each scene ask: could this prompt generate the correct frame with zero context? Are all character traits present? Does the action match voice/caption? Are there contradictions? Is composition vertical? Correct before final JSON.
