# HMM — Quick Cheatsheet
## Hidden Markov Model | PEC-CS-D-701

<small>PYQ frequency: appeared in all 4 supplied papers (Dec 2023, Dec 2024, Dec 2025, July 2025). High priority, not a guarantee.</small>

---

## 1. One-line definition

**HMM is a probabilistic model that estimates hidden states from observable outputs.**

Speech example:
- Hidden = phonemes /K/ /AE/ /T/
- Observable = acoustic feature vectors from recorded speech

## 2. Super mnemonic: “S-O-I-T-E”

Remember HMM components with **S O I T E**:

| Letter | Component | Meaning |
|---|---|---|
| S | States | Hidden phonetic states |
| O | Observations | Acoustic feature vectors |
| I | Initial probability (π) | Starting state chance |
| T | Transition probability (A) | State-to-state movement |
| E | Emission probability (B) | Observation produced by a state |

**Formula memory trick:** **π = Start, A = Advance, B = Sound/output**

HMM notation: **λ = (A, B, π)**

## 3. Working trick: “R-P-F-H-D-W”

Write these six steps in the exam:

1. **R** — Record speech
2. **P** — Preprocess signal
3. **F** — Feature extraction
4. **H** — HMM calculates state/observation probabilities
5. **D** — Decode best path (e.g. Viterbi)
6. **W** — Word/text output

### Block diagram to remember

```text
Speech → Preprocessing → Feature Extraction
      → HMM (π, A, B) → Viterbi → Text
```

## 4. Example trick: CAT

**CAT = K → AE → T**

- K, AE, T = hidden phonetic states
- Extracted sound features = observable observations
- HMM selects the most likely hidden sequence.

## 5. Hidden vs Observable — exam table

| Hidden | Observable |
|---|---|
| Phonemes / phonetic states | Acoustic features |
| Not directly seen in raw audio | Extracted from recorded audio |
| /K/, /AE/, /T/ | Feature vectors for those sounds |

## 6. Difference: A vs B

- **A = Transition:** current state se next state par jaane ki probability.
- **B = Emission:** current hidden state se observation milne ki probability.
- **π = Initial:** sequence kis state se start ho sakti hai.

**Quick hook:** A = Another state; B = output/observation; π = pehla state.

## 7. Markov property

First-order HMM mein **next state ki probability current state par depend karti hai**.

## 8. Viterbi

**Viterbi = best hidden-state path find karne ka decoding algorithm.**
HMM nahi; HMM ke saath use hone wala algorithm hai.

## 9. 10-mark answer order

**D → H/O → C → W → E → C**

1. Definition
2. Hidden vs observable
3. Components (π, A, B)
4. Working + block diagram
5. CAT example
6. Conclusion / role

## 10. 15-mark answer mein extra kya likhna hai?

10-mark answer ke saath ye add karo:
- Markov property
- λ = (A, B, π)
- Transition vs emission probability explanation
- Advantages / importance
- Full block diagram + example

## 11. Last-minute 5-line answer

HMM is a probabilistic model used in speech recognition. The hidden states represent phonemes or phonetic states, while observations are acoustic features extracted from speech. Its main parameters are initial probability (π), transition probability (A), and emission probability (B). The system extracts speech features and uses HMM probabilities to estimate the most likely hidden-state sequence. A decoding algorithm such as Viterbi finds the best path, which is mapped to recognized text.

## 12. Common traps

- Hidden state ≠ raw audio waveform.
- Hidden state in this example = phoneme/phonetic state.
- A = transition; B = emission.
- Viterbi = decoding algorithm, not HMM.
- Add CAT example and block diagram in long answers.

**Memory in one line:** “CAT ke sounds hidden, features visible; π starts, A moves, B emits, Viterbi selects.”

---

# POS Tagging — Quick Cheatsheet
## PEC-CS-D-701 | Last-minute revision

> **PYQ frequency:** POS tagging was asked in all four supplied papers (Dec 2023, Dec 2024, Dec 2025, July 2025). Prepare both 5-mark and 8-mark structures; frequency is not a guarantee.

## 1. One-line definition

**POS tagging = assigning grammatical labels (noun, verb, adjective, etc.) to each word according to its role and context.**

## 2. Main tags — remember “N-P-V-A-R-P-C-D-I”

| Tag family | Meaning | Example |
|---|---|---|
| N | Noun | boy, book |
| P | Pronoun | he, she |
| V | Verb | eat, run |
| A | Adjective | smart, tall |
| R | Adverb | quickly, very |
| P | Preposition | in, on |
| C | Conjunction | and, but |
| D | Determiner | the, a, an |
| I | Interjection | wow, oh |

Mnemonic phrase: **“Naughty Princes Visit Ancient Royal Palaces, Carrying Delicious Icecream.”**  
Use it to recall the category order; actual tag abbreviations vary by tagset.

## 3. POS tagging process — “T-L-C-T-O”

1. **T** — Tokenize sentence
2. **L** — Look up possible lexical tags
3. **C** — Check context / grammar
4. **T** — Tag with best choice
5. **O** — Output / resolve ambiguity

Short Hinglish: **Sentence todo → possible tags dekho → context samjho → tag choose karo → output.**

## 4. Example to memorize

Sentence: **The boy eats an apple.**

`The/DT boy/NN eats/VBZ an/DT apple/NN`

- DT = determiner
- NN = noun
- VBZ = verb (third-person singular present)

## 5. Context ambiguity — guaranteed useful example

- “I read a **book**.” → book = Noun
- “**Book** a ticket.” → book = Verb
- “He runs **fast**.” → fast = Adverb
- “A **fast** car.” → fast = Adjective

**Point:** Same word, different tag depending on sentence context.

## 6. Methods: “R-S-H-M”

- **R**ule-based — hand-written linguistic rules
- **S**tatistical — probabilities from labelled corpus
- **H**MM-based — tags are hidden states, words are observations; Viterbi can choose best sequence
- **M**achine-learning/neural — learns context patterns from annotated examples

## 7. Why important? “P-M-I-T”

- **P**arsing / syntactic analysis
- **M**achine translation
- **I**nformation extraction
- **T**ext-to-speech and grammar analysis

## 8. 5-mark answer recipe

**D → E → S → C**
- Definition
- Example with tags
- Significance (especially syntactic analysis)
- Conclusion

## 9. 8-mark answer recipe

**D → S → E → M → A → C**
- Definition
- Steps of tagging
- Example / tag table
- Methods
- Applications
- Conclusion

## 10. POS vs Tokenization vs Parsing

- **Tokenization:** sentence ko words/tokens mein split karna.
- **POS tagging:** each token ko grammatical category dena.
- **Parsing:** words ke beech structural/grammatical relationships analyse karna.

## 11. Limitations / extra points for long answer

- Word-category ambiguity
- Unknown/new words
- Domain-specific language
- Tagging errors may affect downstream NLP tasks

## 12. Last-minute answer (memorize)

POS tagging is the process of assigning grammatical tags to words according to their role and context. It first tokenizes a sentence, identifies possible tags, analyses neighbouring words and grammar, selects the most suitable tag, and resolves ambiguity. For example, “The/DT boy/NN eats/VBZ an/DT apple/NN.” POS tagging may be rule-based, statistical, HMM-based or machine-learning-based. It supports syntactic parsing, machine translation, information extraction and other NLP applications.

**Final memory line:** “Word ka role context se decide; tokenize, context, tag, verify.”


# Graph Models / Semantic Analysis — Quick Cheatsheet

**Graph:** G=(V,E); V = nodes (entities/concepts/events), E = semantic relations.

**Example:** “Ram eats an apple” → Ram—Agent→Eats—Object→Apple.

**Steps mnemonic: I-N-E-R-C-O**
- **I**nput sentence
- **N**otice entities/actions
- **E**stablish nodes
- **R**elate nodes with labeled edges
- **C**ontext/disambiguate; optimize best-fit interpretation
- **O**utput structured meaning

**Optimization:** choose the most contextually and semantically coherent candidate graph; scoring may use rules, probabilities or learned models (system-dependent).

**Uses:** semantic roles, ambiguity resolution, knowledge representation, QA, information extraction, search, MT.

**Pros:** explicit relations, structured meaning, supports reasoning.
**Cons:** ambiguity, graph complexity, needs accurate entity/relation extraction.

**7/8/10-mark order:** Definition → G=(V,E) → labeled example → analysis steps → optimization → applications → limitation/conclusion.

**One-line trick:** “Nodes name things; edges explain relations; context chooses meaning.”


# Parsing — Top-Down vs Bottom-Up Cheatsheet

**Parsing:** Grammar-based syntactic analysis; builds parse tree.

**Top-down:** Start symbol → words; root→leaves; leftmost derivation; LL / Recursive Descent; simple; left recursion problem; may backtrack.

**Bottom-up:** Words → Start symbol; leaves→root; reverse rightmost derivation; LR / Shift-Reduce; powerful; handles left recursion; tables/conflicts can be complex.

**Compare mnemonic:** **TOP = Tree starts at Top; BOTTOM = words build tree from Bottom.**

**Better?** Bottom-up is usually more powerful; top-down is easier. Depends on grammar.

**Left recursion:** A→Aα|β. Top-down may loop. Example E→E+T|T becomes E→TE′, E′→+TE′|ε.

**10-mark answer order:** Definition → Top-down (definition/example/types/pros-cons) → Bottom-up (same) → table → conclusion.

**1.5-mark ready line:** Top-down derives from start symbol to input; bottom-up reduces input tokens to start symbol.


# Ambiguity in NLP — Quick Cheatsheet

**Definition:** One word/phrase/sentence → multiple interpretations.

**Types mnemonic: L-S-S-P-R-M**
- **L**exical: word senses (bank)
- **S**yntactic: structure/attachment (“man with telescope”)
- **S**emantic: sentence meaning (every student read a book)
- **P**ragmatic: speaker intent (“Can you open it?”)
- **R**eferential: unclear pronoun (“Ali told Ahmed he…”)
- **M**orphological: multiple word analyses

**Resolution mnemonic: C-P-P-W-S-D-M**
Context → POS → Parsing → WSD → Semantics → Discourse/Pragmatics → ML.

**Problems:** wrong meaning, translation errors, poor ASR/chatbots/search, incorrect extraction, increased computation.

**Impact:** disambiguation boosts accuracy and relevance; multiple candidates can cost time, so scoring/pruning helps.

**7-mark answer order:** Definition → types/sources → examples → resolution → brief significance.

**15-mark answer order:** Definition/ambiguous grammar → types → challenges → methods → example → accuracy/efficiency impact → conclusion.

**1.5-mark ready:** Ambiguity means multiple possible meanings; resolve with context, parsing, WSD, semantic analysis and ML.


# RTN / ATN / Transition Networks — Quick Cheatsheet

**PYQ appearances:** Dec 2023 Q6(b) 5 marks; Dec 2024 Q6(b) 10 marks; July 2025 Q5(a) 8 marks. Dec 2025 also asks Network Transition Grammar (Q5(a), 8 marks).

## Definitions in one line
- **TN:** Grammar represented as states + labeled transitions.
- **RTN:** TN + recursive calls to phrase subnetworks (NP, VP, etc.).
- **ATN:** RTN + registers, tests, conditions and actions.

## Components mnemonic — “S-T-L-F-C”
- **S**tates
- **T**ransitions/arcs
- **L**abels (words/categories)
- **F**inal/start states
- **C**alled subnetworks

## RTN working — “Start, Match, Call, Return, Accept”
1. Start at initial state.
2. Match words with arcs.
3. Call NP/VP subnetwork.
4. Return after subnetwork succeeds.
5. Accept when input consumed and final state reached.

**Example:** “The boy eats an apple” → Sentence network calls NP (“The boy”) + VP (“eats an apple”).

## ATN extra features — “R-T-A”
- **R**egisters store grammatical features.
- **T**ests/conditions check constraints.
- **A**ctions update/process information.

Example: store singular “boy”; check agreement with “eats”.

## RTN vs ATN
- RTN: recursive subnetworks, modular grammar, simpler.
- ATN: RTN plus computational augmentations; feature/agreement checks; more powerful but complex.

## Applications
Syntactic parsing, sentence recognition, grammar representation, speech/language processing, feature checking.

## 5-mark answer order
Definition → components → working → example → applications.

## 8/10-mark answer order
TN intro → RTN definition/components/working → ATN extra features/example → comparison → applications → conclusion.

**Final memory trick:** “RTN Recurses; ATN Adds registers, tests and actions.”


# Commercial Uses of NLP — Quick Cheatsheet

**PYQs:** Dec 2023 Q7(a) short note; Dec 2024 Q7(b) commercial uses in speech recognition; Dec 2025 Q7(b) at least five examples. Appears in 3/4 supplied papers; high priority, not a guarantee.

**Definition:** NLP lets computers process, understand, interpret and generate human language.

## Commercial applications — mnemonic C-M-V-S-S-I
- **C**hatbots/customer support — automated answers.
- **M**achine translation — language-to-language translation.
- **V**oice assistants — spoken commands and responses.
- **S**pam detection — classify unwanted messages.
- **S**entiment analysis — positive/negative/neutral opinions.
- **I**nformation extraction — names, dates, facts from documents.

Extra examples: search engines/query understanding, speech-to-text, transcription, summarization, grammar checking.

## Speech-recognition commercial uses — “A-C-T-V-T”
- **A**ssistants (Siri/Alexa)
- **C**all centres / IVR
- **T**yping by voice / dictation
- **V**oice search
- **T**ranscription of meetings/interviews

## 5-mark answer recipe
**Definition → 5–8 applications + one-line use → business benefit → conclusion.**

## Ready-to-write short answer
NLP is an AI technology that enables computers to process and understand human language. Its commercial uses include chatbots for customer support, machine translation, voice assistants, spam detection, sentiment analysis, search engines, speech-to-text and information extraction. In speech-recognition systems it supports voice commands, call-centre automation, dictation, voice search and transcription. These applications improve automation, communication and customer experience.

**Memory line:** “NLP sells through chat, translate, voice, filter, opinion and extract.”


# Automatic Speech Recognition (ASR) — Quick Cheatsheet

**PYQ priority:** Dec 2023 Q4 (15 marks); Dec 2024 Q2(a) (10 marks); Dec 2025 Q1(a), Q1(b); July 2025 Q1(a), Q1(b). Also Dec 2023 Q7(b) on ASR challenges. High priority based on supplied papers, not a guarantee.

## One-line definition
**ASR = Automatic Speech Recognition; converts human Speech → Text.**

## ASR steps — “S-P-F-A-L-D-T”
1. **S**peech input — microphone records voice.
2. **P**reprocessing — prepare audio / reduce noise.
3. **F**eature extraction — extract acoustic features.
4. **A**coustic model — relate features to speech sounds/phonemes.
5. **L**anguage model — predict likely word sequence using context.
6. **D**ecoder — select most probable sequence.
7. **T**ext output — recognized words appear as text.

**Block diagram:**

```text
Speech → Preprocess → Features → Acoustic Model
       → Language Model → Decoder → Text
```

## Prosody — “P-S-I-R-P”
- **P**itch — high/low voice.
- **S**tress — emphasis on a word/syllable.
- **I**ntonation — rising/falling voice.
- **R**hythm — timing/flow.
- **P**auses — breaks in speech.

**Importance:** distinguishes questions/statements, shows emphasis and intention, helps sentence boundaries; suitable prosody makes synthesized speech natural.

Example: “You are coming.” vs “You are coming?” — intonation changes the function.

## ASR challenges — “N-A-S-F-H-O-Q”
- **N**oise/background sounds
- **A**ccents/dialects
- **S**peaker variability
- **F**ast or unclear speech
- **H**omophones (right/write)
- **O**verlapping speakers
- **Q**uality of audio / unknown vocabulary

## Applications
Voice assistants, voice typing, automatic subtitles, call centres/IVR, voice search, meeting transcription, medical dictation, smart devices.

## ASR vs TTS
- **ASR:** Speech → Text (voice typing).
- **TTS:** Text → Speech (computer reads text aloud).

## 15-mark answer order
Definition → 7 steps → block diagram → prosody definition/elements → naturalness impact → applications → conclusion.

## 10-mark answer order
Definition → steps → diagram → prosody + importance → conclusion.

## 1.5-mark ready answers
- **Steps:** Speech input, preprocessing, feature extraction, acoustic model, language model, decoding, text output.
- **Applications:** Voice assistants, dictation, subtitles, call centres, voice search and transcription.
- **Issues:** Noise, accents, speaker variability, fast speech, homophones, overlapping speech and poor audio quality.

**Final memory line:** “ASR sunta hai aur text banata hai; prosody pitch-stress-intonation-rhythm-pauses batati hai.”


---

# NLP Phases / Language Processing — Quick Cheatsheet

**PYQs:** Dec 2023 Q2(a), 8 marks; Dec 2025 Q6(b), 7 marks. Asked directly in 2/4 supplied papers.

## Five phases — “M-S-S-D-P”
Mnemonic: **My Smart Sister Does Programming**

1. **M — Morphological & Lexical:** Word structure; root, prefix, suffix. Example: playing = play + ing.
2. **S — Syntactic:** Sentence grammar / structure. Example: Subject + Verb + Object.
3. **S — Semantic:** Literal meaning of words/sentence.
4. **D — Discourse:** Connects sentences and resolves references. Example: “Ram has a dog. It is black.” It = dog.
5. **P — Pragmatic:** Speaker's intended meaning using situation. Example: “Can you open the door?” = request.

## Flow diagram

```text
Input
  ↓
Morphological / Lexical
  ↓
Syntactic
  ↓
Semantic
  ↓
Discourse
  ↓
Pragmatic
  ↓
Contextual Meaning
```

## Important differences

- **Syntax:** Grammar / sentence structure.
- **Semantics:** Literal meaning.
- **Discourse:** Relationship between multiple sentences.
- **Pragmatics:** Intended meaning in real situation.

## Exact PYQ answer plan

- **Dec 2023 Q2(a), 8 marks:** Definition + five phases, each with explanation and example + conclusion.
- **Dec 2025 Q6(b), 7 marks:** Definition + five phases in 1–2 lines each + one combined example + conclusion.

## Combined example: “Can you open the window?”

- Lexical: identify words/categories.
- Syntactic: identify question structure.
- Semantic: literal ability to open the window.
- Discourse: use earlier conversation to identify which window.
- Pragmatic: understand it as a request.

**Last-minute line:** Word structure → Grammar → Meaning → Sentence context → Speaker intention.

**Common trap:** Semantic = what the sentence literally means; Pragmatic = what the speaker actually intends.


---

# LAST-MINUTE MASTER REVISION — ALL CURRENT CHEATSHEET TOPICS

> Rapid recall sheet: use mnemonics to trigger the full answer. In exam, expand each cue into definition + explanation + example + application/conclusion. These are revision aids, not guaranteed questions.

## 1) HMM — “CAT sounds hidden; features observed”
- HMM = probabilistic model for hidden state sequence from observations.
- **λ=(A,B,π):** A transition, B emission, π initial.
- Hidden = phonemes/states; observed = acoustic feature vectors.
- **Flow:** Speech → preprocessing → features → HMM → Viterbi → text.
- Viterbi finds best path; it is a decoder, not HMM itself.
- CAT example: /K/ /AE/ /T/ hidden states, audio features observed.

## 2) POS — “Tokenize → Context → Tag”
- Assign grammatical category to each token based on role/context.
- Example: The/DT boy/NN eats/VBZ an/DT apple/NN.
- Methods: rules, statistical, HMM, ML/neural.
- Ambiguous word: “book” noun in “read a book”, verb in “book a ticket”.
- Applications: parsing, MT, IE, TTS.

## 3) Graph / Semantic analysis — “Nodes name; edges relate”
- Graph G=(V,E); nodes=entities/events/concepts, edges=semantic relations.
- “Ram eats apple”: Ram—Agent→eat—Object→apple.
- Steps: identify entities/actions → nodes → labeled edges → context/disambiguation → coherent graph.
- Uses: semantic roles, QA, search, IE, MT, knowledge representation.

## 4) Parsing — “Top starts at root; Bottom builds from words”
- Parsing = grammar-based structure/parse tree.
- Top-down: start symbol→sentence; root to leaves; easy; left recursion/backtracking issue.
- Bottom-up: tokens→start symbol; leaves to root; handles left recursion; more complex tables.
- Usually bottom-up more powerful; top-down simpler—choice depends on grammar.
- Left recursion A→Aα|β can loop top-down; remove by A→βA′, A′→αA′|ε (standard form, when applicable).

## 5) Ambiguity — “one form, many meanings”
- Lexical: bank; syntactic: attachment; semantic: interpretation; pragmatic: intention; referential: pronoun; morphological: word analysis.
- Resolve: context + POS + parsing + word-sense + semantics + discourse/pragmatics + statistical/ML evidence.
- Example: “Can you open the door?” literal ability question, pragmatically a request.

## 6) TN / RTN / ATN — “RTN Recurses; ATN Adds”
- Transition network: states and labeled arcs.
- RTN: recursively calls phrase subnetworks (NP/VP).
- ATN: RTN + registers, tests/conditions and actions.
- Sentence network may call NP then VP; final state accepts.
- Applications: grammar representation, parsing, language/speech processing.

## 7) Commercial NLP — “Chat, Translate, Voice, Filter, Opinion, Extract”
- Chatbots/customer service; MT; voice assistants; spam detection; sentiment; information extraction.
- Speech business uses: IVR/call centers, dictation, voice search, subtitles, transcription.
- Benefits: automation, speed, scale, improved customer experience.

## 8) ASR — “Speech → Text”
- Steps: input → preprocessing/noise handling → feature extraction → acoustic model → language model → decoder → text.
- Prosody: pitch, stress, intonation, rhythm, pauses; helps emphasis, question/statement and naturalness.
- Challenges: noise, accent, speaker variability, speed, homophones, overlap, poor recording, unknown words.
- Applications: voice assistants, typing, subtitles, IVR, voice search, meeting/medical transcription.
- ASR Speech→Text; TTS Text→Speech.

## 9) NLP phases — “M-S-S-D-P”
- Morphological/lexical = word/root/affix.
- Syntactic = grammar/structure.
- Semantic = literal meaning.
- Discourse = links across sentences/references.
- Pragmatic = intended meaning in situation.
- Example: “Can you open the window?” → question syntax, literal ability semantics, request pragmatics.

## 10) General NLP one-liners
- Tokenization: split text into tokens.
- Lemmatization: reduce inflected form to dictionary lemma (went→go).
- Morphology: study word structure; root + affixes (unhappiness = un + happy + ness, analysis depends on morphology).
- Lexicon: word inventory with linguistic information.
- Lexicography: compiling/editing dictionaries; morphology: analysing word formation.
- WER = (Substitutions + Deletions + Insertions) / Number of reference words × 100%.
- Natural language: human language, flexible/ambiguous; formal language: strict rules, e.g. programming language.
- Syntax = structure; semantics = literal meaning; pragmatics = intention/context.
- Semantic roles: Agent (doer), Patient/Theme (affected/object), Instrument, Experiencer, Goal/Source.

## 11) Exam answer formula
- **1–2 marks:** crisp definition + 1 example / list exactly asked.
- **5 marks:** definition → 4–6 points/steps → example → use.
- **7–10 marks:** definition → labeled diagram/table → stages/components → example → applications → conclusion.
- **15 marks:** detailed intro → architecture/diagram → every stage with purpose → example → pros/limitations/applications → conclusion.
- Underline keywords: definition, components, working, example, applications.
- If asked “compare”: use a 2-column table; if “explain working”: numbered stages and arrows.
- Never write unrelated filler; answer the verb in question (define/list/compare/explain/derive).

## 12) Ultra-fast final scan
- HMM: π start, A transition, B emission; Viterbi best path.
- POS: category from context.
- Graph: vertices/entities, edges/relations.
- Parsing: top-down root→leaves; bottom-up leaves→root.
- Ambiguity: multiple interpretations; context resolves.
- RTN recursive; ATN adds registers/tests/actions.
- ASR: speech→text; prosody P-S-I-R-P.
- NLP phases: word→grammar→meaning→discourse→intention.
- WER formula; Lexicon=word store; Lexicography=dictionary making.

**Calm exam trick:** First write the definition and diagram/flow. Then explain each label in one or two lines. A neat relevant example often earns clarity marks even when you cannot recall every detail.
