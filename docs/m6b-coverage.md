# Module 6B coverage: Sequential Circuits

This file checks the teacher-led build of Module 6B against three sources: `docs/Notes.md` (Chapter 6), `docs/PYQ.md`, and the Must-cover list in `docs/BRIEF.md`. The step numbers come straight from the lesson data (`node tools/coverage.js m6b md`), so they match the page.

The lesson has 23 concepts and 552 steps across `modules/lessons/m6b-1.js` to `m6b-8.js`. The worked examples have 14 examples and 179 steps (`m6b-examples.js`). The Practice bank has 68 questions (`modules/banks/m6b.js`). `node tools/check_lessons.js m6b` reports 0 errors. The 28 warnings are all "no rule card" or "no say it differently" on worked examples, the same as Module 6A's examples.

## 1. Checklist and coverage map

The source column says where each item comes from. N means the notes, P means a past-year question (PYQ), and M means the Must-cover list. A dash means the item is not in any source, but the lesson teaches it because later topics or exam questions need it. 77 items, 0 not taught.

| Topic | Item | Source | Where it is taught |
|---|---|---|---|
| Sequential basics | Output depends on present inputs and stored state | M | `sequential` steps 3, 4, 5, 7, 9, 10; rule card |
|  | Memory element and feedback loop | M | `sequential` steps 6, 7, 8, 9, 10, 13; rule and more card |
|  | Present state and next state (Q and Q+) | M | `sequential` steps 8, 9, 10, 11, 12, 14; rule and more card |
|  | Contrast with combinational | M | `sequential` steps 2, 5, 13, 21; rule and more card |
|  | Synchronous versus asynchronous sequential circuits | - | `sequential` steps 17, 18, 19; rule and more card |
| Clock | Clock signal: period, frequency, high and low levels | M | `clock` steps 5, 6, 7, 8, 9, 10; rule card |
|  | Rising (positive) and falling (negative) edge | M | `clock` steps 12, 13, 17, 20; rule card |
|  | Level-triggered versus edge-triggered | N, M | `clock` steps 3, 4, 12, 14, 15, 16; rule card |
| SR latch (NOR) | Cross-coupled NOR gates with feedback | M | `sr-nor` step 3; rule card |
|  | Set: S = 1, R = 0 gives Q = 1 | M | `sr-nor` steps 4, 6, 7, 8, 9, 11; rule and more card |
|  | Reset: S = 0, R = 1 gives Q = 0 | M | `sr-nor` steps 4, 8, 9, 11, 13, 18; rule and more card |
|  | Hold: S = R = 0 keeps Q | M | `sr-nor` steps 3, 7, 9, 11, 13, 22; rule card |
|  | Forbidden S = R = 1: Q = Q' = 0, then a race | M | `sr-nor` steps 10, 13, 15, 16, 17, 21; rule and more card |
|  | Inputs are active-high | M | `sr-nor` step 12; rule card |
| SR latch (NAND) | Active-low inputs S' and R' | M | `sr-nand` steps 4, 13, 19; rule card |
|  | Forbidden S' = R' = 0 gives Q = Q' = 1 | M | `sr-nand` steps 9, 11, 15, 18, 22; rule card |
|  | Hold is S' = R' = 1 | M | `sr-nand` steps 6, 10, 11, 14, 17, 19; rule and more card |
|  | Comparison table NOR against NAND latch | M | `sr-nand` steps 3, 5, 11, 12, 13, 14; rule and more card |
| Gated SR latch | Enable input: E = 0 holds whatever S and R do | M | `gated-sr` steps 2, 4, 5, 11, 12, 13; rule and more card |
|  | E = 1 behaves as an SR latch, still a forbidden case | M | `gated-sr` steps 2, 4, 6, 7, 8, 9; rule card |
| D latch | Q follows D while E = 1 (transparent) | N, M | `d-latch` steps 9, 20; rule and more card |
|  | Holds while E = 0 | N, M | `d-latch` steps 2, 7, 8, 12, 13; rule card |
|  | Built from a gated SR latch with R = D', no forbidden state | M | `d-latch` steps 1, 3, 4, 6, 21; rule card |
|  | Block diagram: inputs D and E (2017 Sem2 Q3b) | P | `d-latch` steps 14, 15, 16, 19, 21; rule and more card |
| Latch vs flip-flop | Latch is level-triggered, flip-flop is edge-triggered (2017 Sem2 Q3a) | N, P, M | `latch-vs-ff` steps 2, 3, 4, 18, 22; rule and more card |
|  | Positive and negative edge triggering; triangle and bubble on the symbol | M | `latch-vs-ff` steps 16, 17, 18, 19, 20, 21; rule and more card |
|  | D latch and D flip-flop on the same timing diagram | P, M | `latch-vs-ff` step 7 |
| SR flip-flop | Truth table and characteristic table | M | `sr-ff` steps 10, 11, 12, 13, 14, 21; rule and more card |
|  | Characteristic equation Q+ = S + R'Q with SR = 0 | M | `sr-ff` steps 17, 19, 22; rule card |
| D flip-flop | Q+ = D on the clock edge; basic storage cell | N, M | `d-ff` steps 2, 7, 21; rule card |
|  | Truth table, characteristic table, symbol | M | `d-ff` steps 4, 5, 7, 8, 18; rule card |
| JK flip-flop | Four cases: hold, reset, set, toggle | N, M | `jk-ff` steps 6, 7, 8, 9, 14, 19; rule and more card |
|  | Characteristic equation Q+ = JQ' + K'Q | N, M | `jk-ff` steps 18, 20, 24; rule card |
|  | Derived from the characteristic table by K-map | M | `jk-ff` steps 15, 16, 17, 22; rule card |
|  | JK fixes the SR forbidden case | M | `jk-ff` steps 1, 9; rule and more card |
| T flip-flop | T = 1 toggles, T = 0 holds | N, M | `t-ff` steps 2, 5, 6, 8, 11, 19; rule and more card |
|  | Q+ = T ⊕ Q | N, M | `t-ff` steps 7, 8, 12, 13, 18; rule and more card |
|  | JK with J = K = T; divides the clock frequency by 2 | M | `t-ff` steps 11, 12, 13, 15, 23; rule and more card |
| Excitation tables | Definition: inputs needed for a move Q to Q+ | N, M | `excitation` steps 3, 4, 5, 21, 22; rule card |
|  | JK: 0X, 1X, X1, X0 | N, M | `excitation` steps 6, 8, 9, 10, 11, 15; rule card |
|  | SR: 0X, 10, 01, X0 | M | `excitation` steps 14, 15, 16, 17, 18; rule and more card |
|  | D = Q+ and T = Q ⊕ Q+ | M | `excitation` steps 19, 20; rule card |
|  | Characteristic table versus excitation table | M | `excitation` steps 2, 5, 21, 22; rule card |
| Conversion | Procedure: wanted characteristic table, then available excitation, then K-map | M | `conversion` steps 3, 4, 5, 8, 9, 12; rule and more card |
|  | JK to D, JK to T | M | `conversion` steps 9, 12, 21, 24; rule card |
|  | D to T, T to JK, SR to JK, D to JK | M | `conversion` steps 14, 15, 16, 17, 18, 19; rule card |
| Race-around | Level-triggered JK with J = K = 1 toggles again and again while the clock is high | M | `race-around` steps 6, 9, 16, 17, 18, 19; rule and more card |
|  | Condition: pulse width longer than the propagation delay | M | `race-around` steps 5, 7, 11, 13, 15, 20; rule and more card |
|  | Cures: edge triggering, master-slave, a pulse shorter than the delay | M | `race-around` steps 10, 13, 14, 16, 19; rule card |
| Master-slave | Two latches with opposite clocks | M | `master-slave` steps 1, 2, 3, 4, 5, 6; rule card |
|  | Clock high: master follows J K, slave holds | M | `master-slave` steps 3, 6, 7, 10, 13, 17; rule card |
|  | Clock falls: slave copies the master; output changes once per pulse | M | `master-slave` steps 8, 9, 10, 11, 13, 14; rule card |
| Preset and clear | Asynchronous: act at once, override the clock and inputs | M | `preset-clear` steps 3, 6, 11, 12, 21; rule card |
|  | Usually active-low (PR', CLR'); both active is not allowed | M | `preset-clear` step 5; rule card |
|  | Used to start a circuit in a known state | M | `preset-clear` steps 1, 14, 17; rule and more card |
| Timing diagrams | Read inputs just before each active edge | M | `timing` steps 2, 3, 4, 5, 6, 7; rule and more card |
|  | Output changes only at active edges (positive or negative) | M | `timing` steps 5, 20, 22; rule card |
|  | Draw Q edge by edge for D, T and JK | M | `timing` steps 6, 16, 18, 24, 25; rule card |
| Registers | Register: n flip-flops sharing one clock store n bits | N | `registers` steps 2, 4, 6, 10, 11, 17; rule and more card |
|  | Shift register moves data one place per clock | N | `registers` steps 4, 11, 12, 13, 17; rule card |
|  | Rotate, logical shift left and right (2020 Sem1 Q3) | N, P | `registers` steps 12, 13, 18, 19, 27; rule and more card |
|  | Serial and parallel in and out (SISO, SIPO, PISO, PIPO) | - | `registers` steps 3, 6, 7, 8, 9, 10; rule and more card |
| Ripple counter | Clock only the first flip-flop; each stage clocked by the one before | N | `ripple-counter` steps 4, 13, 17, 18, 22; rule card |
|  | Each stage divides the frequency by 2; mod-2ⁿ | N | `ripple-counter` steps 11, 12, 20, 23, 24; rule and more card |
|  | Ripple delay and wrong in-between counts | N | `ripple-counter` steps 9, 13, 15, 22, 24, 25 |
|  | Up or down from the Q or Q' connection and edge type | - | `ripple-counter` steps 16, 17, 18, 19, 24; rule card |
| Synchronous counter | Common clock to every flip-flop; no ripple | N | `sync-counter` steps 1, 2, 18; rule card |
|  | T0 = 1, T1 = Q0, T2 = Q1Q0 counting up | N | `sync-counter` steps 5, 6, 7, 11, 12, 13; rule and more card |
|  | Down counting uses Q'; up/down control input | N, P | `sync-counter` steps 10, 11, 12, 14, 15, 17; rule and more card |
| State machines | State diagram: circles and arrows labelled input/output | N | `state-machines` steps 3, 5, 6, 7, 9, 10; rule and more card |
|  | State table: present state, input, next state, output | N | `state-machines` steps 8, 16, 18; rule card |
| Counter design | Design steps: diagram, table, excitation, K-maps, circuit | N, P | `counter-design` steps 2, 5, 6, 9, 17, 19; rule card |
|  | 3-bit synchronous down counter with JK (2017 Sem2 Q3c) | P | `counter-design` steps 1, 3, 8, 15, 23; rule and more card |
|  | Arbitrary sequence with JK (2008 Sem1 Q9) | N, P | `counter-design` steps 1, 15, 16; rule card |
| Unused states | Unused states are don't-cares while designing | P | `unused-states` steps 4, 6, 8, 9, 20 |
|  | Substitute unused states into the equations to find their next state (2018 Sem1 Q6) | P | `unused-states` steps 10, 19; rule card |
|  | Self-starting versus lock-out; complete state diagram | P | `unused-states` steps 14, 16, 17, 18, 22; rule and more card |

## 2. Example types in the worked examples

| Grade | Example | Type | Method |
|---|---|---|---|
| Easy | Trace a NOR SR latch (10, 00, 01, 00, 11, 00) | Trace / find the output, including the unknown state after the forbidden pair | `srlatch` generator, your turn editable |
| Easy | Trace a NAND SR latch (01, 11, 10, 00, 11) | Trace with active-low inputs | `srlatch` generator |
| Easy | Shift and rotate 11001 (PYQ 2020 Sem1 Q3) | Register operations, three parts | `shift` generator, checked by rotating the other way and by ×2 and ÷2 |
| Medium | JK characteristic equation by K-map | Derivation | Static board: 8-row table and K-map |
| Medium | JK flip-flop over six clock edges | Timing trace | `ffseq` generator, checked by Q+ = JQ' + K'Q |
| Medium | T flip-flop as a divide-by-2 | Timing, frequency | `ffseq` generator |
| Medium | Latch versus flip-flop with D block diagrams (PYQ 2017 Sem2 Q3a, Q3b) | Comparison and drawing | Static SVGs and a timing table |
| Medium | D flip-flop from a JK | Conversion | `conv` generator, simulated on every row |
| Hard | JK flip-flop from a T | Conversion | `conv` generator, all 8 rows simulated |
| Hard | Master-slave JK with J = K = 1 | Phase-by-phase trace | Static table, matches the `msjk` model |
| Hard | Preset and clear on a timing diagram | Asynchronous inputs | Static table, matches the `pcff` model |
| Exam | 3-bit synchronous down counter with JK (PYQ 2017 Sem2 Q3c) | Counter design | `counter` generator; second method: the toggle rule |
| Exam | Counter for 2, 3, 5, 0, 7, 1, 4 with JK (2008 Sem1 Q9, from the notes) | Arbitrary-sequence design | `counter` generator; second method: run the equations round the cycle |
| Exam | JK equations, unused states and the full state diagram (PYQ 2018 Sem1 Q6) | Unused-state analysis, self-starting | `counter` generator; second method: substitution by hand |

## 3. Exam-readiness test

Every 6B question in `docs/PYQ.md` can be answered from the lesson alone:

- **2017 Sem2 Q3a** (latch versus flip-flop): `latch-vs-ff` teaches level-triggered against edge-triggered, and the latchff lab shows where the two differ.
- **2017 Sem2 Q3b** (block diagrams of a D latch and a D flip-flop): `d-latch` and `latch-vs-ff` draw both symbols with every pin labelled. Worked example 7 redraws them.
- **2017 Sem2 Q3c** (3-bit synchronous down counter with JK, plus its state diagram): `counter-design` works it in full, and worked example 12 repeats it with a second-method check. The source answer (J0 = K0 = 1, J1 = K1 = Q0', J2 = K2 = Q1'Q0') is correct.
- **2018 Sem1 Q6a, b, c** (JK maps and equations from a state table, next states of 000, 011 and 100, the full state diagram): `excitation`, `counter-design` and `unused-states` teach every step. The state table itself (Diagram 4) is missing from the sources, so the lesson and worked example 14 use an assumed cycle and say so. The method works for any table.
- **2020 Sem1 Q3** (rotate right four times, logical shift left three times, logical shift right twice, all on 11001): `registers` and worked example 3. The source answers 10011, 01000 and 00110 are correct.

The notes mark some questions as tested that are missing from `docs/PYQ.md`: 2008 Sem1 Q9, 2009 Sem1 Q4, 2012 Sem1 Q3a and Q5, 2017 Sem1 Q6, 2007 Sem1 Q6, 2007 Sem2 Q8 and 2020 Sem1 Q6. Their topics are all covered: excitation tables, JK and T counter design, up/down counters and the D latch.

The real-world state machines (traffic lights in 2012 Sem1 Q4, a turnstile in 2018 Sem2 Q4) are taught only as far as state tables and diagrams, in `state-machines`. There is no full worked example of one, because the questions themselves are not in the sources.

## 4. Things in the sources that look wrong

These are also on the Review page under "Source fixes".

- **PYQ 2018 Sem1 Q6** refers to "Diagram 4", which is not in the sources, and its answer key gives no equations.
  - The lesson assumes the cycle 001 → 010 → 101 → 111 → 110 → 001, and says so. This cycle leaves exactly the unused states the question names: 000, 011 and 100.
  - With JK flip-flops A, B, C it gives JA = C', KA = C', JB = 1, KB = C', JC = 1, KC = B + A'.
  - The unused states go 000 → 111, 011 → 010 and 100 → 011, so the counter is self-starting.
  - JA = B is an equally small answer, but it sends 000 to 011 instead. The lesson points this out.
- **Notes, up/down counter:** tagged "Tested: 2017 Sem2 Q3c", but that question asks for a down counter only.
- **Notes, D flip-flop:** says D "tracks" the input. Only a D latch follows D (while E = 1). A D flip-flop samples D at each active edge.
- **Notes, tested tags:** cite eight questions that are missing from the past-paper file (listed in section 3).
- **Notes, latches:** list no SR latch at all. The lesson adds the NOR, NAND and gated SR latches from the Must-cover list.

## 5. How correctness was checked

- **Lab models** (in `labs.js`: srnor, srnand, gsr, dlatch, srff, jkff, dff, tff, excite, race, msjk, pcff, shreg, ripple, sync3, ffwave, latchff). Each one was run over all its inputs in node and compared with an independent method:
  - The latches and flip-flops against their truth tables, not their equations.
  - Each excitation entry by feeding it back into the flip-flop and confirming it makes the move it is meant to.
  - Shifts and rotates against string slicing.
  - The ripple counter against a bit-by-bit simulation of the ripple.
  - The synchronous counter against plus or minus 1, mod 8.
  - ffwave against the `ffseq` generator.
- **Generators** (srlatch, shift, ffseq, conv, counter):
  - Each one prints its own second-method check, either a simulation or a different formula.
  - `conv` was run for all 12 ordered pairs of flip-flop types. Every conversion simulates correctly on every row.
  - The K-map minimiser was tested against brute force on 3,000 random functions of 2 to 4 variables, with don't-cares: 0 failures.
  - The PYQ answers (the down counter, the 2, 3, 5, 0, 7, 1, 4 counter and the 2020 shifts) were reproduced by hand and by the generators.
- **Lesson data:**
  - Each writer worked every table, quick check and react line twice: by hand, and against the lab model.
  - `check_lessons` validates every `set` key and template signal, every highlight id, the answer indexes, the viewBox widths, and the word and sentence limits.
- **Question bank:** all 68 answers were checked by a separate node simulation. Three existing questions were corrected (m6bq8, m6bq12 and m6bq25). Every why line now says why its wrong option is tempting.
- **Browser:**
  - All 731 lesson and example steps were stepped through at 1024px, 375px and 320px wide: no script errors, no missing board pieces, no sideways overflow.
  - The Review tabs and Practice were checked at 320px, the timing-diagram lab reacting to an edited J cell, and the light theme.
  - Test progress was removed from localStorage afterwards.

## 6. Thin spots

- **2018 Sem1 Q6:** the state table had to be assumed (see section 4).
- **Static figures instead of live labs:**
  - `state-machines` and `counter-design` use static SVG figures and the counter generator.
  - The T flip-flop's divide-by-2 waveform and the D flip-flop's delay waveform are static SVGs.
  - The race-around figure draws Q as a fixed zigzag that assumes Q starts at 0.
- **Latch labs have no settle stages.** Which gate settles first differs between set and reset, so the bubbles walk through the gate order instead.
- **Timing lab labels:** the lab keeps the D, T, JK and SR choice, so its J and K row labels do not rename when the learner switches type. The bubbles cover this.
- **Real-world state machines:** traffic lights and turnstiles have no full worked example (see section 3).
- **`registers`** is 29 steps, one over the usual aim.
