# Module 6A coverage: Combinational Circuits

This file checks the teacher-led pilot for Module 6A against three sources: `docs/Notes.md` (Chapter 5), `docs/PYQ.md`, and the Must-cover list in `docs/BRIEF.md`. The step numbers come straight from the lesson data in `modules/lessons/m6a-*.js`, so they match the step dots and the jump list on the page. To open a concept, go to `modules/m6a.html#c-<concept id>`.

The lesson has 24 concepts and 560 steps. The worked examples have 20 examples and 178 steps. The Practice bank has 56 questions.

## 1. Checklist and coverage map

The source column says where each item comes from. N means the notes, P means a past-year question (PYQ), and M means the Must-cover list. A dash means the item is not in any source, but the lesson teaches it because it is a common exam trap. "Rule card" and "more card" are the board cards at the end of each concept. Where an item is taught in more than six steps, only the first six are listed.

| Topic | Item | Source | Where it is taught |
|---|---|---|---|
| Combinational | Definition: output depends only on present inputs, no memory | N, M | `combinational` step 2; rule card |
|  | Contrast with sequential (memory, feedback, clock) | M | `combinational` steps 3, 14; rule card |
|  | Design procedure: problem, truth table, K-map, equation, circuit | M | `combinational` steps 7, 8, 9, 10, 11 |
| Half adder | S = A ⊕ B | N, M | `half-adder` steps 4, 12, 14; rule and more card |
|  | C = AB | N, M | `half-adder` steps 5, 16; rule and more card |
|  | Truth table, all 4 rows, and the circuit | M | `half-adder` steps 2, 10; rule card |
| Full adder | Why a third input: carry in from the column on the right | M | `full-adder` steps 3, 4; rule card |
|  | S = A ⊕ B ⊕ Cin (odd number of 1s) | N, M | `full-adder` steps 11, 13; rule card |
|  | Cout = AB + ACin + BCin (majority) | N, M | `full-adder` steps 16, 28; rule and more card |
|  | Truth table, all 8 rows, K-maps | M | `full-adder` steps 12, 15; more card |
|  | Second form Cout = AB + Cin(A ⊕ B) | N | `full-adder` rule card |
| FA from HAs | Two half adders plus an OR gate (2020 Sem1 Q4, 2015 Sem1 Q3) | N, M | `fa-from-ha` steps 1, 2, 5, 7, 11, 13; rule card |
|  | Why OR works: C1 and C2 are never both 1 | N | `fa-from-ha` steps 9, 10, 11; rule card |
| Half subtractor | D = X ⊕ Y | N, M | `half-subtractor` steps 3, 9, 13; rule card |
|  | B = X'Y, borrow only for 0 − 1 | N, M | `half-subtractor` steps 4, 8, 10, 12, 13, 15; rule and more card |
|  | Trap: borrow is X'Y, not XY' | - | `half-subtractor` steps 12, 15 |
| Full subtractor | D = X ⊕ Y ⊕ Bin | N, M | `full-subtractor` step 8; rule card |
|  | Bout = X'Y + X'Bin + YBin | N, M | `full-subtractor` steps 9, 15, 20; rule card |
|  | Truth table, all 8 rows, grouped by answer | M | `full-subtractor` steps 3, 4, 5, 6, 7, 11 |
|  | Built from two half subtractors and an OR gate | N | `full-subtractor` steps 10, 12; rule card |
| Add/sub control | S = 0 adds, S = 1 subtracts | N, P | `add-sub-control` steps 2, 6, 7, 11, 12, 13; rule card |
|  | 16-row truth table with X, Y, Z, S | P | `add-sub-control` step 6 |
|  | F1 = X ⊕ Y ⊕ Z for both jobs | P | `add-sub-control` steps 3, 4, 5, 8, 24; rule and more card |
|  | F2 = X'YS + X'ZS + YZ + XYS' + XZS' by K-map | P | `add-sub-control` steps 14, 15, 16; rule and more card |
| Ripple carry | n full adders; each carry out feeds the next carry in | M | `ripple-carry` step 5; rule card |
|  | C0, and the fifth bit when the sum is over 15 | M | `ripple-carry` steps 6, 7, 8, 12, 13, 14; rule and more card |
|  | Delay: Cn = n tc, S(n−1) = (n−1)tc + ts, take the later | M | `ripple-carry` steps 16, 18, 19, 21, 22, 25; rule and more card |
|  | Worst case: a carry that ripples through every stage | M | `ripple-carry` steps 15, 16, 28; rule card |
| Adder-subtractor | XOR control line M; Bi ⊕ M inverts B when M = 1 | M | `adder-subtractor` steps 4, 5, 6, 7, 8, 9; rule and more card |
|  | A − B = A + B' + 1 (two's complement, M into C0) | M | `adder-subtractor` steps 2, 3, 7; rule card |
| Overflow | Signed range of n bits | M | `overflow` steps 11, 21, 23, 26; rule and more card |
|  | Only same-sign operands can overflow when adding | M | `overflow` steps 14, 15; rule card |
|  | Detection: V = Cn ⊕ Cn−1 | M | `overflow` steps 5, 7; rule and more card |
|  | Detection: result sign differs from the operands | M | `overflow` steps 17, 23; rule card |
|  | Overflow versus carry out | M | `overflow` steps 5, 7, 18, 19, 20, 21; rule card |
|  | Overflow when subtracting | M | `overflow` steps 8, 12, 14, 17, 23; rule card |
| BCD adder | BCD digits 0000 to 1001; six unused codes | M | `bcd-adder` steps 4, 7, 10, 14; rule card |
|  | Correction condition C = K + Z8Z4 + Z8Z2 | M | `bcd-adder` steps 11, 12, 15, 16, 26; rule card |
|  | Add 6 (0110) and why six | M | `bcd-adder` steps 3, 6, 7, 11, 14, 17; rule and more card |
|  | Sum 16 to 19 case (K = 1) | M | `bcd-adder` steps 3, 13, 19, 26; rule and more card |
|  | Several digits chained by carries (58 + 69) | M | `bcd-adder` steps 2, 21, 23 |
| MUX | 2ⁿ data inputs, n select lines, one output | N, M | `mux` steps 2, 3, 6, 8, 9, 15; rule and more card |
|  | 2:1 MUX Y = S'I0 + SI1 | M | `mux` steps 6, 7, 8, 16; rule card |
|  | 4:1 MUX equation | N, M | `mux` steps 2, 5, 9, 13, 17, 23; rule and more card |
|  | Enable input | - | `mux` steps 21, 22, 30; rule and more card |
| MUX functions | Method 1: all n variables on selects | N, M | `mux-functions` steps 2, 4, 6; rule card |
|  | Method 2: n − 1 variables on selects, residues 0, 1, x, x' | M | `mux-functions` step 6; rule and more card |
|  | All four residue cases (0, 1, x, x') | M | `mux-functions` steps 4, 15, 24 |
|  | Don't-care rows | M | `mux-functions` steps 17, 18, 21, 36; rule card |
|  | 4-variable function on an 8:1 MUX | M | `mux-functions` steps 2, 28, 30, 36, 38; rule card |
|  | Cout with a 4:1 MUX: 0, Cin, Cin, 1 (2012 Sem2 Q3) | P | `mux-functions` steps 32, 33, 34; rule card |
|  | Method 3 (the variable on the data side is not the last one) | - | `mux-functions` step 22; rule card |
| MUX trees | 8:1 from 4:1s and a 2:1 | M | `mux-trees` steps 1, 13, 14, 20; rule and more card |
|  | 16:1 from 4:1s | M | `mux-trees` steps 7, 8, 9, 14, 19; rule and more card |
|  | 4:1 from 2:1s | M | `mux-trees` steps 1, 3, 10, 13, 14, 16; rule and more card |
|  | Counting the MUXes in a tree | M | `mux-trees` steps 12, 17, 18, 19, 21; rule and more card |
| DEMUX | 1-to-2ⁿ: one data input routed by n select lines | N, M | `demux` steps 2, 3, 4, 7, 9, 11; rule and more card |
|  | A DEMUX is a decoder with enable | N, M | `demux` steps 8, 9, 13, 15; rule and more card |
| Decoder | n code inputs, 2ⁿ outputs, exactly one active | N, M | `decoder` steps 1, 2; rule and more card |
|  | Each output is one minterm | N, M | `decoder` steps 5, 6, 7, 10, 21; rule and more card |
|  | 3-to-8 decoder | N | `decoder` steps 11, 12, 17, 22; more card |
|  | Enable input | M | `decoder` steps 15, 16, 17, 18, 19, 21; rule and more card |
|  | Active-high versus active-low outputs | M | `decoder` steps 14, 18, 19, 20, 22, 23; rule card |
| Decoder functions | Active-high, 1s into an OR gate | M | `decoder-functions` steps 2, 3, 6, 9, 10, 12; rule card |
|  | Active-high, 0s into a NOR gate | M | `decoder-functions` steps 10, 25; rule card |
|  | Active-low, 1s into a NAND gate | M | `decoder-functions` steps 7, 8, 25; rule card |
|  | Active-low, 0s into an AND gate | M | `decoder-functions` steps 7, 11; rule card |
|  | Full adder on one 3-to-8 decoder (2012 Sem2 Q3) | P | `decoder-functions` steps 1, 15, 16; rule and more card |
|  | Majority of 5 on a 5 × 32 decoder (2018 Sem1 Q3) | P | `decoder-functions` steps 18, 22, 26; rule and more card |
| Decoder trees | 3-to-8 from two 2-to-4 decoders | M | `decoder-trees` steps 1, 9, 11, 16, 17, 18; rule card |
|  | 4-to-16 from smaller decoders | M | `decoder-trees` steps 7, 9, 16, 17; rule card |
|  | Low bits to every decoder, high bits drive the enables | M | `decoder-trees` steps 2, 4, 6, 7, 8, 9; rule and more card |
| Encoder | 2ⁿ inputs to an n-bit code with OR gates, inverse of a decoder | N, M | `encoder` steps 2, 7, 9, 13; rule and more card |
|  | 4-to-2 and 8-to-3 equations | N | `encoder` steps 4, 18, 19, 20; rule and more card |
|  | Trap: two inputs at once give a wrong code | M | `encoder` steps 12, 15; rule and more card |
|  | Trap: no input and D0 both give 000 | M | `encoder` step 13; rule card |
| Priority encoder | Highest-priority input wins; don't-cares below it | M | `priority-encoder` steps 1, 3, 4, 5, 6, 7; rule and more card |
|  | Valid output V for the no-input case | M | `priority-encoder` steps 2, 22 |
|  | Equations x = D2 + D3, y = D3 + D1D2', V | M | `priority-encoder` step 12; rule card |
|  | Variant: D0 has the highest priority | M | `priority-encoder` steps 6, 17, 18, 19, 20, 21; rule card |
| Comparator | Outputs A > B, A = B, A < B, exactly one is 1 | N, M | `comparator` steps 2, 3, 4, 7, 9, 13; rule and more card |
|  | 1-bit equations AB', A'B, XNOR | N | `comparator` steps 3, 4, 7, 11; rule card |
|  | 4-bit equality: x3x2x1x0 | N | `comparator` steps 12, 13, 14, 17, 18, 19; rule card |
|  | 4-bit greater-than: decided at the first differing bit from the MSB | N | `comparator` steps 10, 21; rule card |
| Code converters | BCD to Excess-3: XS3 = BCD + 3, don't-cares for 10 to 15 | N | `bcd-to-xs3` steps 3, 5, 14, 17; rule card |
|  | Excess-3 output equations by K-map (2009 Sem1 Q2) | N | `bcd-to-xs3` steps 8, 10, 13, 16; rule and more card |
|  | Self-complementing property of Excess-3 | - | `bcd-to-xs3` more card |
|  | Binary to Gray | M | `gray-code` steps 7, 8, 12, 13, 14, 19; rule card |
|  | Gray to binary | M | `gray-code` steps 6, 12, 14, 23; rule card |
|  | One-bit-change property, reflected construction | M | `gray-code` steps 3, 5, 20, 24; rule and more card |
| Seven-segment | BCD to segments, don't-cares for 10 to 15 (2018 Sem1 Q4a) | P | `seven-segment` steps 7, 18; rule card |
|  | L1, L2, L3 by K-map (2018 Sem1 Q4b) | P | `seven-segment` steps 2, 3, 5, 6, 8, 9; rule and more card |
|  | L1 to L3 with only OR, NOT and XOR (2018 Sem1 Q4c) | P | `seven-segment` steps 8, 11, 13, 15, 17, 18; rule card |
|  | L4 to L7 equations (2018 Sem1 Q4b) | P | `seven-segment` step 2; rule and more card |

### Example types covered by Worked examples

Each example is solved on the board one step at a time and ends with a "your turn" copy that has editable numbers.

| Level | Example | Steps |
|---|---|---|
| Easy | Full adder from half adders (`ex-fa2`) | 7 |
| Easy | 4-bit ripple-carry addition (`ex-add`) | 8 |
| Easy | Binary 1011 to Gray code (`ex-gray`) | 7 |
| Easy | Read a MUX as a gate (`ex-muxread`) | 8 |
| Easy | 3-to-8 decoder outputs (`ex-dec`) | 6 |
| Medium | Subtract with the adder-subtractor (`ex-addsub`) | 11 |
| Medium | Spot signed overflow (`ex-overflow`) | 11 |
| Medium | Ripple-carry delay, 82 ns (`ex-delay`) | 9 |
| Medium | BCD addition, 58 + 69 (`ex-bcd`) | 8 |
| Medium | A 3-variable function on a 4:1 MUX (`ex-muxfn`) | 9 |
| Medium | A function from an active-low decoder (`ex-decfn`) | 7 |
| Medium | Priority encoder trace (`ex-prio`) | 6 |
| Medium | 4-bit magnitude comparator (`ex-cmp`) | 7 |
| Medium | A 16:1 MUX from 4:1 MUXes (`ex-tree`) | 6 |
| Hard | 4 variables on an 8:1 MUX with don't-cares (`ex-muxfn4`) | 13 |
| Exam | Majority of 5 on a decoder, PYQ 2018 Sem1 Q3 (`ex-majority`) | 9 |
| Exam | Adder and subtractor in one, PYQ 2020 Sem1 Q4 (`ex-pyq2020`) | 13 |
| Exam | Full adder on a MUX and a decoder, PYQ 2012 Sem2 Q3 (`ex-pyq2012`) | 12 |
| Exam | Seven-segment L1 to L3 with OR, NOT and XOR, PYQ 2018 Sem1 Q4 (`ex-pyq2018seg`) | 12 |
| Exam | BCD to Excess-3 converter, 2009 Sem1 Q2 topic (`ex-xs3`) | 9 |

## 2. Exam-readiness test

For each past-year question on these topics, the question is: can a student answer every part using only what the lesson and worked examples teach?

| PYQ | Parts | Ready? | Where it is taught | What is missing |
|---|---|---|---|---|
| 2018 Sem1 Q3, majority of 5 | a) 32-row truth table; b) sum of minterms; c) 5 × 32 decoder with an OR gate | Yes | `decoder-functions` steps 18 to 22 and 26; `ex-majority` steps 1 to 8 (counting rows with C(5,3) + C(5,4) + C(5,5) = 16, every minterm listed, decoder wiring) | Nothing. The printed answer misses m7; the lesson teaches all 16 minterms and says why. |
| 2018 Sem1 Q4, seven-segment | a) truth table with don't-cares; b) K-maps for L1 to L7; c) L1, L2, L3 with only OR, NOT and XOR | Mostly | `seven-segment` steps 2 to 20; `ex-pyq2018seg` steps 1 to 12 | L4 to L7 are only given as final equations on the more card. The K-map method is taught in full for L1 to L3, so the student can do L4 to L7 the same way, but no step walks through those four maps. The paper's Figure 1 is missing, so the lesson assumes L1 to L7 are segments a to g. |
| 2020 Sem1 Q4, adder and subtractor in one | a) 16-row truth table; b) K-maps for F1 and F2 | Yes | `add-sub-control` steps 2 to 24; `ex-pyq2020` steps 1 to 13 | Nothing. The printed F2 misses XZS'; the lesson teaches the five-term answer and tests the row the printed answer gets wrong. |
| 2012 Sem2 Q3, full adder on a MUX and a decoder | Cout on a 4:1 MUX; S on a 3-to-8 decoder | Yes | `mux-functions` steps 32 to 34; `decoder-functions` steps 1, 15, 16; `ex-pyq2012` steps 1 to 12 | Nothing. The paper says "8:1 decoder"; the lesson explains that this means 3-to-8. |

The notes also tag these questions, but their text is not in `docs/PYQ.md`, so they could not be tested word for word: 2015 Sem1 Q3 (full adder from half adders), 2012 Sem1 Q2a and 2007 Sem1 Q4 and 2009 Sem1 Q3 (functions on a MUX), 2012 Sem1 Q2b (encoder), 2012 Sem1 Q4 (adder and subtractor in one), and 2009 Sem1 Q2 (BCD to Excess-3). Each of those topics is covered in the map above. If you add their text to `docs/PYQ.md`, they can be checked the same way.

## 3. Things in the sources that look wrong

The lesson teaches the correct version of each of these. They are also listed for the learner on the Review page under "Source fixes".

1. **The encoder is tagged with 2018 Sem1 Q3c in the notes.** That question uses a 5 × 32 decoder, not an encoder.
2. **The notes call the decoder's inputs "select inputs".** They are code inputs. Select lines belong to a MUX. The lesson says "code inputs" and points out the difference.
3. **2012 Sem2 Q3 says "8:1 decoder".** Decoders are named inputs to outputs, so this means a 3-to-8 decoder. An 8:1 shape is a MUX.
4. **2018 Sem1 Q3b lists 15 minterms and misses m7.** Row 7 is 00111, which has three 1s, so Y = 1. The full answer has 16 minterms. The printed part c even says "all 16", which does not match its own list.
5. **2020 Sem1 Q4b gives F2 without the term XZS'.** Without it, F2 is 0 at X = 1, Y = 0, Z = 1, S = 0, which is 1 + 0 + 1 and needs a carry. The correct F2 is X'YS + X'ZS + YZ + XYS' + XZS'.
6. **2018 Sem1 Q4 refers to a Figure 1 that is not in the PYQ file.** The lesson assumes L1 to L7 are segments a to g, in the usual order, and says so on the board.
7. **Several PYQs cited in the notes are not in `docs/PYQ.md`.** These are 2009 Sem1 Q2, 2015 Sem1 Q3, 2012 Sem1 Q2 and Q4, 2007 Sem1 Q4, and 2009 Sem1 Q3.

## 4. How correctness was checked

Every equation, table and answer was solved by two methods.

- **Lab models.** Every model in `labs.js` used by this module was run over every input combination and compared with an independent formula: the truth table or arithmetic for the adders and subtractors, integer arithmetic for the ripple-carry adder, adder-subtractor, overflow and BCD adder, and the defining rule for the MUX, DEMUX, decoder, encoder, priority encoder, comparator, Excess-3, Gray code and seven-segment models. The check reported 0 problems.
- **Board equations.** Each K-map result was checked against its truth table by brute force over all rows, with don't-cares left free. Examples include the full adder, full subtractor, the 2020 F1 and F2, the 2018 L1 to L7, the Excess-3 outputs w, x, y, z, and the priority encoder.
- **Quick checks.** All 44 lesson quick-check answers were worked by hand, separately from the writers' brute-force runs.
- **Practice bank.** All 56 questions were checked by script and by hand. Every explanation says why each wrong option is tempting.
- **Worked examples.** Each exam example ends with a second-method check on the board, for example the MUX answer checked by algebra and the decoder answer checked against A ⊕ B ⊕ Cin.
- **Voice and engine rules.** `check_lessons.js` checked every bubble (at most 3 sentences and about 40 words), every board highlight, every tip tag, and every lab signal. It found 0 errors.

## 5. Thin spots

These are taught, but less richly than the rest.

- **Add/sub control circuit.** This has no live lab, only static panels, so the learner cannot flip X, Y, Z and S.
- **Some variants are static boards only.** These are the priority encoder with D0 highest, Gray to binary, the MUX enable, the 16:1 build, and the 4:1 built from 2:1 MUXes.
- **MUX tree lab.** The output is shown as text and does not glow along the chosen path.
- **BCD cascade (58 + 69).** It is shown as a static figure.
- **The 2-to-4 decoder figure runs on the DEMUX model.** The decoder model needs a third input, so the figure borrows the DEMUX model. The behaviour is the same, because a DEMUX is a decoder with enable.
- **The half subtractor reuses the full subtractor model with Bin fixed at 0.**
- **Seven-segment L4 to L7.** These are only on the more card, as noted above. The inner XNOR wires in the seven-segment gate figure do not glow.
- **Two long concepts.** `mux-functions` has 39 steps and `ripple-carry` has 29. Each might read better split in two.
- **Wire crossings.** The MUX gate figure and the 16:1 tree figure have small wire crossings.
