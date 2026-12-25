# Chemistry BSC-102 — Exam-ready Questions & Answers
Source PYQs: [PYQ.md](./PYQ.md). Answers are written in exam English; Hinglish notes clarify concepts.

## Topic 1 — Ellingham Diagram

### Core definition
An Ellingham diagram is a graphical representation of the standard Gibbs free-energy change (ΔG°) of formation of metal oxides as a function of temperature. It compares oxide stability and helps assess the thermodynamic feasibility of reducing metal oxides.

### Principle and equations
\[
\Delta G^\circ=\Delta H^\circ-T\Delta S^\circ
\]
ΔG°<0: forward reaction thermodynamically favourable under stated standard-state conditions; ΔG°>0: unfavourable; ΔG°=0: equilibrium. For a linear region, slope = −ΔS° and intercept is approximately ΔH°.

Axes: X = temperature (K); Y = standard Gibbs free-energy change (commonly normalized per mole of oxygen). A lower, more negative oxide-formation line indicates greater oxide stability at that temperature. Compare balanced reactions on the same oxygen basis.

For MO + R → M + RO:
ΔG°overall = ΔG°formation(RO) − ΔG°formation(MO).
If the reducing agent's oxide line is lower at the selected temperature, reduction can be thermodynamically favourable (overall ΔG°<0).

Example: FeO + CO → Fe + CO₂.
Carbon oxidation examples: C + O₂ → CO₂; 2C + O₂ → 2CO.

### Schematic diagram (not to scale)
\`\`\`text
 ΔG° ↑
     |   oxide A  \\
     |             \\       oxide B
     |              \\     /
     |               \\   /
     |                \\ /
     |                 X  (intersection)
     |                / \\
     +----------------------------→ Temperature (K)
\`\`\`
Draw and label axes; label each actual line by its balanced oxidation reaction. Intersection of normalized lines means equal ΔG° values at that temperature.

### Uses
1. Compare relative oxide stability.
2. Select suitable reducing agent (C, CO, H₂ etc.).
3. Identify temperature ranges for feasible reduction.
4. Predict thermodynamic feasibility.
5. Help plan/compare metallurgical extraction processes.

### Limitations
1. Predicts thermodynamic feasibility, not reaction rate.
2. Does not provide reaction mechanism.
3. Actual gas pressure/composition affects ΔG.
4. Kinetic barriers and mass-transfer limits are not directly shown.
5. Complex multiphase systems require additional thermodynamic data.

### PYQ — April 2022 (5 marks)
**Original:** “Using the Ellingham diagram, explain metal extraction from its oxide.”

**Answer:** An Ellingham diagram plots standard Gibbs free-energy change of oxide formation against temperature. In extraction, a metal oxide is reduced by a suitable reducing agent. Each line represents oxide formation; a lower line indicates a more stable oxide. The reducing agent is selected by comparing its oxide-formation line with that of the target oxide at the required temperature and on the same oxygen basis. If the overall reduction has negative ΔG°, it is thermodynamically feasible. Example: FeO + CO → Fe + CO₂. The diagram is used to compare oxide stability, choose reducing agents and select extraction temperatures. Thus, it guides thermodynamic process choice.
**Hinglish:** Graph se decide karte hain ki target oxide se oxygen kaun sa reducing agent remove kar sakta hai aur kis temperature par.

### PYQ — May 2024 (15 marks)
**Original:** “Explain the Ellingham diagram, what it indicates about stability of metal oxides at different temperatures, how free-energy considerations guide process choice, and its metallurgical applications.”

**Answer:**
1. **Introduction:** Ellingham diagram plots ΔG° of oxide formation against temperature and is a thermodynamic tool in metallurgy.
2. **Principle:** ΔG° = ΔH° − TΔS°. Negative ΔG° means favourable forward reaction under standard-state comparison.
3. **Construction:** Temperature on X-axis; ΔG° on Y-axis; lines represent balanced oxidation reactions. Slope in a linear region is −ΔS°; intercept approximately ΔH°.
4. **Stability:** Lower/more negative line means more stable oxide and generally more difficult reduction.
5. **Reduction:** MO + R → M + RO. ΔG°overall = ΔG°formation(RO) − ΔG°formation(MO). A reducing-agent oxide line lower than the target oxide line at selected temperature can make reduction favourable. Example: FeO + CO → Fe + CO₂.
6. **Temperature:** Because ΔG° = ΔH° − TΔS°, relative line positions can change with temperature. An intersection of normalized lines represents equal standard free-energy values.
7. **Applications:** compare oxide stability; select reducing agents; choose suitable temperature; predict thermodynamic feasibility; compare carbon/CO/H₂; assist extraction-process design.
8. **Limitations:** no rate/mechanism prediction; real gas pressure and composition matter; kinetic and transport limitations are omitted; multiphase reactions need additional data.
**Conclusion:** It guides thermodynamic selection of reducing agent and temperature, but actual process feasibility also requires kinetic and operating-condition assessment.
**Hinglish structure:** 15 marks ke liye definition, equation, labelled graph, stability, reduction example, temperature effect, uses, limitations and conclusion sab likho.

### PYQ — December 2019 (7 marks)
**Original:** “Explain Ellingham diagram, its uses and limitations.”

**Answer:** An Ellingham diagram plots ΔG° of oxide formation against temperature. It is based on ΔG°=ΔH°−TΔS°. Temperature is X-axis and ΔG° is Y-axis; each line represents oxide formation. Lower lines indicate more stable oxides. By comparing balanced oxide-formation lines, one can select a reducing agent and determine whether reduction has negative ΔG°.
**Uses:** (i) compare oxide stability, (ii) select reducing agent, (iii) select extraction temperature, (iv) assess reduction feasibility, (v) compare C, CO and H₂.
**Limitations:** (i) no reaction-rate prediction, (ii) no mechanism, (iii) gas pressure/composition affect feasibility, (iv) kinetic/mass-transfer limitations are not shown.
**Conclusion:** Useful for thermodynamic analysis of metal extraction.

### PYQ — December 2018 (1.5 marks)
**Original:** “What does an Ellingham diagram signify?”

**Answer:** It signifies the variation of standard Gibbs free energy of oxide formation with temperature. It indicates relative oxide stability and helps assess thermodynamic feasibility of oxide reduction in metal extraction.

---

## Topic 2 — Semiconductors, Intrinsic/Extrinsic and Doping

### Definitions
**Semiconductor:** A material whose electrical conductivity lies between that of a conductor and an insulator.
**Intrinsic semiconductor:** Pure semiconductor without intentionally added impurity; at thermal equilibrium electron and hole concentrations are equal (n=p=ni).
**Extrinsic semiconductor:** Semiconductor whose conductivity is modified/increased by controlled impurity addition (doping).
**Doping:** Adding a small, controlled quantity of suitable impurity to a semiconductor to alter carrier concentration and conductivity.
**N-type:** Formed by pentavalent dopant; electrons are majority carriers.
**P-type:** Formed by trivalent dopant; holes are majority carriers.

### Band theory
- Valence band (VB): band containing bonding electrons.
- Conduction band (CB): states in which electrons can contribute to conduction.
- Forbidden gap Eg: energy gap between VB and CB.
- Semiconductors have relatively small band gap; thermal energy can excite carriers across it.
- Intrinsic material: thermal generation creates electron-hole pairs; n=p=ni.
- Hole is an electron vacancy behaving as an effective positive carrier.

### Doping and types
**N-type:** Silicon/germanium doped with pentavalent P, As or Sb. Four dopant electrons form bonds; fifth is relatively easily excited. Donor level lies just below CB; Fermi level shifts toward CB. Electrons majority; holes minority. Dopant is donor.
**P-type:** Doped with trivalent B, Al, Ga or In. Incomplete bonding creates acceptor state/hole. Acceptor level lies just above VB; Fermi level shifts toward VB. Holes majority; electrons minority. Dopant is acceptor.

### Labelled energy-band sketches (schematic)
N-type:
\`\`\`text
Energy ↑
Conduction band  ─────────────
Donor level      ─────────── (just below CB)
Fermi level      - - - - -   (closer to CB)
Forbidden gap
Valence band     ─────────────
\`\`\`
P-type:
\`\`\`text
Energy ↑
Conduction band  ─────────────
Fermi level      - - - - -   (closer to VB)
Acceptor level   ─────────── (just above VB)
Forbidden gap
Valence band     ─────────────
\`\`\`
Doping introduces impurity levels and increases carrier concentration; in ordinary dilute doping it does not necessarily substantially shrink the fundamental band gap.

### Useful equations
Intrinsic: n=p=ni.
Thermal equilibrium: np=ni².
Conductivity: σ=q(nμn+pμp), where q is charge magnitude, n/p carrier concentrations, μn/μp mobilities.

### Intrinsic vs extrinsic
| Intrinsic | Extrinsic |
|---|---|
| Pure, no intentional dopant | Controlled impurity added |
| n=p=ni | Carrier concentrations generally differ |
| Lower conductivity | Higher conductivity due to doping |

### N-type vs P-type
| Feature | N-type | P-type |
|---|---|---|
| Dopant valence | Pentavalent | Trivalent |
| Examples | P, As, Sb | B, Al, Ga, In |
| Impurity level | Donor, just below CB | Acceptor, just above VB |
| Majority carrier | Electron | Hole |
| Minority carrier | Hole | Electron |
| Fermi level | Closer to CB | Closer to VB |

### Applications
Diodes, transistors, integrated circuits, solar cells, LEDs and electronic switching devices.

### PYQ — April 2022 (1.5 marks)
**Original:** “Draw an energy-level diagram for n-type and p-type semiconductors according to band theory.”

**Answer:** N-type is produced by pentavalent doping. Its donor level lies just below the conduction band; electrons are majority carriers and the Fermi level shifts toward CB. P-type is produced by trivalent doping. Its acceptor level lies just above the valence band; holes are majority carriers and Fermi level shifts toward VB. Draw two labelled diagrams showing CB, VB, donor/acceptor level and Ef.
**Diagram labels to include:** CB, VB, forbidden gap, Ed (donor), Ea (acceptor), Ef (Fermi level).

### PYQ — May 2024 (8 marks)
**Original:** “How does doping affect band structure of solids? Explain the role of dopants in altering semiconductor electronic properties.”

**Answer:**
1. Doping is controlled impurity addition to increase semiconductor conductivity.
2. It introduces impurity energy levels within the forbidden gap.
3. **N-type:** pentavalent P/As/Sb produces donor level just below CB; electrons readily enter CB; electrons are majority carriers; Ef shifts toward CB.
4. **P-type:** trivalent B/Al/Ga produces acceptor level just above VB; electrons can occupy acceptor states, leaving holes in VB; holes are majority carriers; Ef shifts toward VB.
5. Increased carrier concentration increases conductivity, described by σ=q(nμn+pμp).
6. Doping is used in diodes, transistors, ICs and solar cells.
**Conclusion:** Doping modifies electronic properties through impurity levels and carrier concentration.
**Diagram:** Draw and label both N- and P-type band diagrams.
**Hinglish:** Donor/acceptor levels aur Fermi level shift, plus conductivity increase—ye 8 marks ke core points hain.

### PYQ — December 2019 (1.5 marks)
**Original:** “What is the role of doping on band structures of solids?”

**Answer:** Doping introduces impurity energy levels in the forbidden gap and increases free-electron or hole concentration, thereby increasing conductivity. Donor levels occur near CB in N-type material; acceptor levels occur near VB in P-type material.

### PYQ — December 2018 (1.5 marks)
**Original:** “What are intrinsic and extrinsic semiconductors?”

**Answer:** An intrinsic semiconductor is pure, with no intentionally added impurity; electron and hole concentrations are equal. An extrinsic semiconductor is doped with a controlled impurity to increase/modify conductivity and is classified as N-type or P-type.

---

## Progress
- Ellingham diagram: taught; all 4 source PYQs answered; revision quiz pending.
- Semiconductors/doping: taught; all 4 source PYQs answered; revision quiz pending.


---

## Topic 3 — Spectroscopy (UV-Visible, IR, NMR, Rotational, Fluorescence)

### 1. Basic concept
**Spectroscopy** is the study of the interaction of electromagnetic radiation with matter. When radiation of suitable energy interacts with atoms or molecules, it can cause rotational, vibrational or electronic transitions, or nuclear-spin transitions.

Electromagnetic radiation travels at speed c and has wavelength λ and frequency ν:
\[
c=\nu\lambda,\qquad E=h\nu
\]
where c = speed of light, ν = frequency, λ = wavelength and h = Planck constant.

### 2. Main types
| Technique | Radiation/transition | What it tells us |
|---|---|---|
| Rotational (microwave) | Molecular rotational levels | Rotational structure, bond length/dipole information |
| IR | Molecular vibrations | Functional groups and bond vibrations |
| UV-Visible | Electronic transitions | Conjugation and electronic structure |
| NMR | Radiofrequency-induced nuclear spin transitions in a magnetic field | Chemical environments of nuclei |
| Fluorescence | Emission after excitation | Excited-state behaviour and sensitive detection |

### 3. UV-Visible spectroscopy
Absorption of UV/visible radiation promotes an electron from a lower-energy molecular orbital to a higher-energy antibonding orbital. Common transitions:
- **σ → σ***: high energy; saturated bonds.
- **n → σ***: lone pair to σ*.
- **π → π***: unsaturated/conjugated systems.
- **n → π***: lone pair to π*; often in carbonyl compounds.

Conjugation generally lowers the energy gap and shifts absorption to a longer wavelength.

**Bathochromic (red) shift:** absorption maximum moves to longer wavelength (lower energy).  
**Hypsochromic (blue) shift:** absorption maximum moves to shorter wavelength (higher energy).

**Beer-Lambert law:**
\[
A=\varepsilon cl
\]
A = absorbance (dimensionless); ε = molar absorptivity; c = concentration; l = path length. At fixed wavelength and path length, absorbance is proportional to concentration.

**Butadiene:** conjugated π system; important transition is π→π*.  
**Carbonyl compounds:** characteristic n→π* and π→π* transitions.

### 4. IR spectroscopy
IR radiation excites molecular vibrational motion. Main vibration types:
- **Stretching:** bond length changes.
- **Bending:** bond angle changes.

**IR selection rule:** a vibration is IR-active if it produces a change in the molecular dipole moment.

For a non-linear molecule with N atoms, number of normal vibrational modes = **3N−6**. For a linear molecule = **3N−5**. Thus a non-linear triatomic AB₂ molecule has 3 normal modes (symmetric stretch, asymmetric stretch and bend); a linear triatomic molecule has 4.

**Fundamental vibration:** usually transition v=0→1.  
**Overtone:** transition such as v=0→2; generally weaker than the fundamental.

An IR-active molecule must have a vibration that changes its dipole moment; a molecule need not have a permanent dipole if a particular vibration creates a changing dipole.

### 5. NMR spectroscopy
NMR studies nuclei with non-zero nuclear spin placed in a strong magnetic field. Radiofrequency absorption causes transitions between nuclear spin energy states.

- **Shielding:** surrounding electrons oppose the applied magnetic field, so the nucleus experiences a smaller effective field; signal appears upfield (lower δ).
- **Deshielding:** reduced electron density means a larger effective field; signal appears downfield (higher δ).
- **Chemical shift (δ):** position of a signal relative to a reference, usually tetramethylsilane (TMS), expressed in ppm:
\[
\delta=\frac{\nu_{sample}-\nu_{reference}}{\nu_{spectrometer}}\times10^6\;\text{ppm}
\]
- Chemically equivalent protons give the same signal. Number of signals indicates the number of distinct proton environments, not the number of split lines.

Examples: HCl has one proton environment; CH₄ has one; CH₃CH₂Cl has two (CH₃ and CH₂).

### 6. Rotational spectroscopy
A molecule absorbs microwave radiation and moves between rotational energy levels. For a rigid diatomic rotor:
\[
E_J=\frac{h^2}{8\pi^2 I}J(J+1),\quad J=0,1,2,\ldots
\]
where I is moment of inertia. For two atoms:
\[
I=\mu r^2,\quad \mu=\frac{m_1m_2}{m_1+m_2}
\]
r = bond length and μ = reduced mass. Selection rule: **ΔJ=±1** for absorption/emission (absorption normally J→J+1). A molecule must have a permanent dipole moment to show a pure rotational microwave spectrum.

Applications: determine bond lengths and moments of inertia; identify polar molecules; study molecular structure and isotopic effects.

### 7. Fluorescence and phosphorescence
After absorption, a molecule reaches an excited electronic state. It can lose energy without radiation, then emit light while returning to a lower state.

- **Fluorescence:** prompt emission, usually from excited singlet state S₁ to singlet ground state S₀ (spin-allowed); stops almost immediately when excitation is removed.
- **Phosphorescence:** delayed emission, commonly after intersystem crossing S₁→T₁, followed by T₁→S₀ (spin-forbidden); can continue after excitation stops.

**Jablonski diagram drawing:** vertical axis = energy; draw S₀ at bottom, S₁ above, T₁ below S₁; upward arrow S₀→S₁ labelled absorption; wavy downward arrow labelled vibrational relaxation/internal conversion; horizontal/diagonal crossing S₁→T₁ labelled intersystem crossing; straight downward S₁→S₀ arrow fluorescence; T₁→S₀ arrow phosphorescence.

### Exam-ready PYQs (all spectroscopy-related entries located in PYQ.md)

#### April 2022 — Part A, Q1 (1.5 marks)
**Original:** “Differentiate between fluorescence and phosphorescence.”
**Answer:** Fluorescence is prompt light emission from an excited singlet state to a singlet ground state and stops almost immediately when excitation is removed. Phosphorescence is delayed emission, usually from a triplet state to the singlet ground state after intersystem crossing, and may continue after excitation stops.
**Hinglish:** Fluorescence fast hoti hai; phosphorescence delayed hoti hai.

#### May 2024 — Part A, Q4 (1.5 marks)
**Original:** “What is electromagnetic radiation? How is it related to spectroscopy?”
**Answer:** Electromagnetic radiation consists of oscillating electric and magnetic fields that propagate through space. Spectroscopy studies its interaction with matter; absorption or emission can cause transitions between quantized molecular energy levels. Its energy is E=hν.
**Hinglish:** Light/radiation molecule se interact karti hai; energy match hone par molecule energy level change karta hai.

#### May 2024 — Part B, Q3(a) (8 marks)
**Original:** “Explain fluorescence and phosphorescence with the help of Jablonski diagram.”
**Answer:**
1. Absorption promotes a molecule from ground singlet state S₀ to an excited singlet state S₁/S₂.
2. Vibrational relaxation and internal conversion may occur before emission.
3. **Fluorescence:** radiative transition S₁→S₀; spin-allowed and prompt.
4. **Phosphorescence:** intersystem crossing S₁→T₁ occurs, followed by radiative T₁→S₀; spin-forbidden and delayed.
5. Fluorescence stops nearly immediately after excitation is removed, whereas phosphorescence may persist.
6. Draw a labelled Jablonski diagram showing S₀, S₁, T₁, absorption, intersystem crossing, fluorescence and phosphorescence.
**Conclusion:** The difference arises mainly from the spin state of the emitting transition.
**Hinglish:** Singlet-to-singlet = fast fluorescence; triplet-to-singlet = slow phosphorescence.

#### April 2022 — Part B, Q6(a) (10 marks)
**Original:** “Explain the principle and applications of rotational spectroscopy. Discuss the rigid rotator model, selection rule and transitions.”
**Answer:**
1. **Principle:** polar molecules absorb microwave radiation and undergo transitions between quantized rotational levels.
2. **Rigid rotator:** atoms are treated as fixed at a constant bond length while rotating about their centre of mass.
3. Rotational energy:
\[
E_J=\frac{h^2}{8\pi^2I}J(J+1)
\]
4. Moment of inertia for a diatomic molecule: I=μr², where μ=m₁m₂/(m₁+m₂).
5. Rotational quantum number J=0,1,2,... .
6. Selection rule: ΔJ=±1; absorption is normally J→J+1.
7. Only molecules with a permanent dipole moment show a pure rotational microwave spectrum.
8. **Applications:** bond-length determination, moment of inertia, molecular identification, isotopic studies and molecular structure.
**Diagram:** Draw equally spaced rotational levels labelled J=0,1,2,3 with upward transitions ΔJ=+1.
**Hinglish:** Microwave energy molecule ko ek rotational level se next level par le jaati hai.

#### April 2022 — Part B, Q7(c) (5 marks)
**Original:** “Explain the different electronic transitions observed in UV-Visible spectroscopy.”
**Answer:** UV-Visible absorption causes promotion of electrons from bonding or non-bonding orbitals to antibonding orbitals. Main transitions are σ→σ*, n→σ*, π→π* and n→π*. σ→σ* requires high energy; π→π* occurs in unsaturated/conjugated molecules; n→π* is common in groups such as carbonyls. The energy absorbed corresponds to the difference between the two molecular orbital energy levels.
**Hinglish:** Electron lower orbital se higher antibonding orbital mein jump karta hai.

#### December 2019 — Part B, Q3(a) (5 marks)
**Original:** “State the selection rule for IR spectroscopy and explain the vibrational modes of an AB₂ molecule.”
**Answer:** A molecular vibration is IR-active only if it causes a change in dipole moment. A non-linear triatomic AB₂ molecule has 3N−6=3 normal modes: symmetric stretching, asymmetric stretching and bending. A linear triatomic molecule has 3N−5=4 modes. The modes can be represented by labelled arrows showing bond-length or bond-angle changes.
**Hinglish:** IR tab absorb hoti hai jab vibration ke dauran dipole moment change ho.

#### December 2019 — Part B, Q3(b) (5 marks)
**Original:** “Explain shielding and deshielding in NMR spectroscopy.”
**Answer:** Shielding occurs when surrounding electrons reduce the effective magnetic field experienced by a nucleus; the signal moves upfield to lower chemical shift. Deshielding occurs when electron density is reduced, so the nucleus experiences a larger effective field; the signal moves downfield to higher chemical shift. Chemical environment therefore changes NMR signal position.
**Hinglish:** Zyada electron density = shielded = low δ; kam electron density = deshielded = high δ.

#### December 2019 — Part B, Q3(c) (5 marks)
**Original:** “Explain electronic spectroscopy of butadiene and carbonyl compounds.”
**Answer:** In conjugated butadiene, UV absorption mainly involves a π→π* transition. Conjugation reduces the π-to-π* energy gap, so absorption occurs at a longer wavelength than in an isolated double bond. Carbonyl compounds show n→π* transition due to promotion of a lone-pair electron on oxygen to π*, and also a higher-energy π→π* transition.
**Hinglish:** Butadiene mein conjugation energy gap kam karta hai; carbonyl mein lone pair se π* jump bhi hota hai.

#### December 2018 — Part B, Q3(a) (7 marks)
**Original:** “Explain the theory of UV-Visible spectroscopy and discuss the electronic transitions.”
**Answer:**
1. Molecules possess quantized electronic energy levels.
2. On absorbing UV/visible radiation of suitable energy, an electron is promoted from a lower orbital to a higher-energy orbital.
3. Energy relation: ΔE=hν=hc/λ.
4. Main transitions: σ→σ*, n→σ*, π→π* and n→π*.
5. Conjugation generally lowers the energy gap and shifts absorption to longer wavelength (bathochromic shift).
6. Applications include identification of chromophores, study of conjugation and quantitative analysis.
**Diagram:** Draw energy-level arrows for the four transitions.
**Hinglish:** UV-Vis electron ki energy jump ko study karta hai.

#### December 2018 — Part B, Q3 short note
**Original:** “Write a short note on chemical shift.”
**Answer:** Chemical shift is the displacement of an NMR signal from a reference signal, generally TMS, expressed in parts per million (ppm). It depends on the electronic environment around the nucleus. Shielded nuclei appear upfield at lower δ, while deshielded nuclei appear downfield at higher δ.
\[
\delta=\frac{\nu_{sample}-\nu_{TMS}}{\nu_{spectrometer}}\times10^6\;\text{ppm}
\]

#### December 2018 — Part B, Q3 short note
**Original:** “State and explain Beer-Lambert law.”
**Answer:** Beer-Lambert law states that, for monochromatic light passing through a homogeneous absorbing solution, absorbance is directly proportional to concentration and path length.
\[
A=\varepsilon cl
\]
where A is absorbance, ε is molar absorptivity, c is concentration and l is path length.

#### December 2018 — Part B, Q3 short note
**Original:** “Explain fundamental vibrations and overtones.”
**Answer:** A fundamental vibrational absorption usually corresponds to the transition v=0→1. An overtone is a transition to a higher vibrational level, such as v=0→2. Overtones are generally weaker than fundamental bands.

#### December 2018 — Part B, Q3 short note
**Original:** “Write a short note on fluorescence.”
**Answer:** Fluorescence is prompt emission of radiation when an excited molecule returns from an excited singlet state to a lower singlet state, usually S₁→S₀. It ceases almost immediately after the exciting radiation is removed.

#### December 2018 — Part A, Q1 (1.5 marks)
**Original:** “What is hypsochromic shift?”
**Answer:** Hypsochromic (blue) shift is the shift of an absorption band towards a shorter wavelength (higher frequency and energy).

#### December 2018 — Part A, Q1 (1.5 marks)
**Original:** “What is an IR-active molecule?”
**Answer:** A molecule is IR-active for a particular vibration if that vibration produces a change in its dipole moment.

#### May 2024 — Part A, Q6 (1.5 marks)
**Original:** “How many NMR signals are expected for HCl, CH₄ and CH₃CH₂Cl?”
**Answer:** HCl: one proton environment; CH₄: one signal because all four H atoms are equivalent; CH₃CH₂Cl: two signals, corresponding to CH₃ and CH₂ proton environments. (This counts distinct environments, not spin-spin splitting lines.)
**Source note:** The scan/OCR wording is slightly noisy; the compounds are legible as HCl, CH₄ and CH₃CH₂Cl.

### Spectroscopy — last-minute memory list
- c=νλ; E=hν; ΔE=hc/λ.
- Beer-Lambert: A=εcl.
- UV-Vis transitions: σ→σ*, n→σ*, π→π*, n→π*.
- IR active ⇔ dipole moment changes; non-linear modes 3N−6; linear 3N−5.
- NMR shielded = upfield/low δ; deshielded = downfield/high δ; TMS reference.
- Rotational: E_J=h²J(J+1)/(8π²I), I=μr², ΔJ=±1; permanent dipole required.
- Fluorescence S₁→S₀ prompt; phosphorescence T₁→S₀ delayed.
- Bathochromic = longer λ; hypsochromic = shorter λ.
- Practise: Jablonski diagram, rotational energy levels, UV-Vis transitions, IR AB₂ modes, N-type/P-type band diagrams.

## Progress
- Ellingham diagram: taught; all 4 source PYQs answered.
- Semiconductors/doping: taught; all 4 source PYQs answered.
- Spectroscopy: taught; all located related PYQ entries answered; revise diagrams and formulas.


# Organic Reactions and Mechanisms

## Basic classification
- **Substitution:** one atom/group is replaced by another. Example: CH3Br + OH− → CH3OH + Br−.
- **Addition:** atoms/groups add across a multiple bond. Example: CH2=CH2 + H2 → CH3CH3.
- **Elimination:** atoms/groups are removed, usually forming a multiple bond. Example: CH3CH2Br + KOH(alc) → CH2=CH2 + KBr + H2O.
- **Oxidation:** commonly addition of oxygen/removal of hydrogen. Example: CH3CH2OH + [O] → CH3CHO + H2O.
- **Reduction:** commonly addition of hydrogen/removal of oxygen. Example: CH3CHO + 2[H] → CH3CH2OH.
- **Cyclization:** open-chain compound forms a ring by intramolecular bond formation.
- **Ring opening:** cyclic compound converts into an open-chain compound by bond cleavage.

## Nucleophilic substitution
A nucleophile donates an electron pair to an electron-deficient carbon and replaces a leaving group.
### SN1
- Two-step mechanism: leaving group departs first, forming a carbocation; nucleophile then attacks.
- Rate law: Rate = k[RX] (first order).
- Favoured by carbocation-stabilising substrates, commonly tertiary; polar protic solvents often help.
- Planar carbocation can lead to racemization (often not perfectly 50:50).
### SN2
- One concerted step: backside nucleophilic attack and leaving-group departure occur together.
- Rate law: Rate = k[RX][Nu−] (second order).
- Favoured by methyl/primary substrates, strong nucleophiles and often polar aprotic solvents.
- Gives inversion of configuration at a chiral reaction centre: **Walden inversion**.
### SN1 vs SN2
| Feature | SN1 | SN2 |
|---|---|---|
| Steps | Two | One, concerted |
| Intermediate | Carbocation | None |
| Rate | k[RX] | k[RX][Nu−] |
| Favoured substrate | Usually 3° | Methyl/1° |
| Stereochemistry | Often racemization | Inversion |
| Solvent tendency | Polar protic | Polar aprotic |

## Elimination
- **E1:** two-step; leaving group departs to form carbocation, then base removes β-H to form alkene. Rate = k[RX].
- **E2:** one concerted step; base removes β-H as leaving group departs. Rate = k[RX][Base]. Anti-periplanar geometry is generally favoured.
- **Zaitsev/Saytzeff rule:** more substituted alkene is generally the major product; bulky bases can favour the less substituted Hofmann product.
- Substitution competes with elimination because a nucleophile/base may attack carbon (substitution) or remove β-hydrogen (elimination). Less hindered substrate and a good, less bulky nucleophile often favour substitution; strong bulky base and heat often favour elimination. Actual pathway depends on substrate, reagent, solvent and temperature.

## Other important reactions
- **Ozonolysis:** ozone cleaves C=C; after suitable work-up carbonyl compounds form. Example: CH3CH=CH2 → CH3CHO + HCHO (O3, then reductive Zn/H2O work-up).
- **Diels–Alder:** thermal [4+2] cycloaddition of a conjugated diene (4π electrons) and dienophile (2π electrons), producing a six-membered ring. Example: 1,3-butadiene + ethene → cyclohexene.
- **Cyclization example:** intramolecular ring formation from a suitable open-chain precursor; the PYQ asks for a definition and example, so draw a clear suitable ring-forming reaction if known.
- **Walden inversion:** inversion at a chiral carbon due to backside attack in an SN2 reaction.

## Drug syntheses
### Paracetamol
Acetylation of p-aminophenol with acetic anhydride:
p-H2N-C6H4-OH + (CH3CO)2O → p-HO-C6H4-NHCOCH3 + CH3COOH.
Product: paracetamol (N-(4-hydroxyphenyl)acetamide); used as analgesic and antipyretic.
### Aspirin
Salicylic acid + acetic anhydride --(acid catalyst, e.g. H2SO4/H3PO4)→ acetylsalicylic acid (aspirin) + acetic acid. This acetylates the phenolic –OH.
### Antihistamine / antipyretic PYQ
The Dec 2018 extracted question does not name specific drugs. Suitable examples: diphenhydramine as an antihistamine and paracetamol as an antipyretic. State the chosen examples clearly; do not claim the paper specified these names. Diphenhydramine synthesis is more advanced; for a short exam answer identify its ether-forming benzhydryl route only if the syllabus expects it.

## Related PYQs and answer points (source: PYQ.md)
1. **April 2022 Part A Q1(10), 1.5 marks:** Differentiate SN1 and SN2. Give two-step vs one-step, intermediate, rate laws, substrate preference and stereochemistry.
2. **April 2022 Part B Q2(a)(ii), 2 marks:** Define ozonolysis; show C=C cleavage to carbonyl compounds and mention use in locating double bonds.
3. **April 2022 Part B Q2(a)(iii), 3 marks:** Explain Diels–Alder; state conjugated diene + dienophile, thermal [4+2] cycloaddition and six-membered ring.
4. **April 2022 Part B Q7(a), 5 marks:** Synthesis of paracetamol and aspirin; write both balanced structural schemes and identify starting materials/reagent.
5. **May 2024 Part B Q7, 15 marks:** Explain substitution, addition, elimination, oxidation, reduction, cyclization and ring opening with structural changes/examples; then paracetamol synthesis. Give each a separate heading and finish with reaction scheme.
6. **December 2019 Part A Q1(10), 1.5 marks:** Define cyclization and give an example.
7. **December 2019 Part B Q6(b), 5 marks:** Synthesis of a commonly used analgesic; use paracetamol as a suitable example and give its synthesis and use.
8. **December 2019 Part B Q6(c), 5 marks:** Explain competition between nucleophilic substitution and elimination; state conditions favouring substitution (less hindered substrate, strong less bulky nucleophile, suitable solvent, lower temperature generally).
9. **December 2018 Part A Q1(10), 1.5 marks:** Define Walden inversion; relate it to backside attack in SN2.
10. **December 2018 Part B Q7(a), 8 marks:** Explain elimination mechanism, suitable example, Zaitsev rule and competition with substitution. Explain E1/E2 distinction if space permits.
11. **December 2018 Part B Q7(b), 7 marks (OCR marks uncertain):** Synthesis of an antihistamine and an antipyretic. Source does not identify compounds; state suitable examples such as diphenhydramine and paracetamol.

## Quick memory points
- SN1: two steps, carbocation, k[RX]; SN2: one step, backside attack, k[RX][Nu−].
- E1: carbocation, two steps; E2: concerted, strong base.
- Zaitsev: usually more substituted alkene major.
- Walden inversion = SN2 configuration inversion.
- Ozonolysis = cleavage of C=C.
- Diels–Alder = diene + dienophile, [4+2], six-membered ring.
- Paracetamol = p-aminophenol + acetic anhydride.
- Aspirin = salicylic acid + acetic anhydride, acid catalyst.

## Progress
- Organic reactions and mechanisms: taught; all located related PYQ entries answered; revise mechanisms and drug synthesis equations.
