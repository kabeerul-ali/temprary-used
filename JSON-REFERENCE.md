# JSON schema v1
Source of truth: src/schema.ts and src/assets.ts. Unknown keys are rejected.
Root: schemaVersion=1, title (1–200 characters), output {width,height,fps}, seed (integer), scenes (1–200).
Supported dimensions: 1280x720, 720x1280, 1920x1080, 1080x1920. FPS 24 or 30. Total maximum 600 seconds.
Scene: id, durationFrames, environment, characters, camera, actions, dialogues, audio. All required. IDs use letters, digits, underscore, hyphen, 1–80 characters.
Environments: village, village_night, forest_night, haunted_house, graveyard.
Characters: traveler_glb (procedural placeholder), villager, ghost, guard, old_man.
Character: {id,asset,position:[x,y,z],rotationY?,path?}. Path keys {frame,position,rotationY?}. Rotation in radians.
Camera: {frame,position:[x,y,z],target:[x,y,z],fov?,ease?}. FOV 15–100 degrees. Ease linear/smooth/cut. Camera and path keys begin at frame zero, increase strictly, and stay within scene.
Actions: {character,clip,startFrame,endFrame}. Clips idle, walk, run, wave, point, nod, fear, creep, chase, collapse. First overlapping action wins. Motion clips do not automatically translate characters; author a path.
Dialogues: {speaker,audio,startFrame,caption}. Audio must be registered voice, fit scene; caption max 1000 characters.
Audio: {asset,startFrame,endFrame,gain}. Gain 0–2. BGM loops, other cues stop at source end. Preview volume capped at 1.
All ranges start inclusive/end exclusive. Frames are scene-relative. Seconds = frames / fps. Scene IDs unique per project; character IDs unique per scene. Audio manifest must reference existing local licensed files. Empty dialogues/audio arrays are valid.
Examples: examples/motion.json, examples/horror-60s.json.
