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
