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
