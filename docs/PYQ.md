# WIX1003 / WXES1109 Past-Year Exam Questions Archive

Q: Give answer in hexadecimal for the following binary expression:
a) 11101 + 101011
b) 1110 x 110
c) 110011.10 - 110.11
Answer: a) 48_16 [Calculation: 11101_2 (29) + 101011_2 (43) = 72_10 = 48_16]
b) 54_16 [Calculation: 1110_2 (14) x 110_2 (6) = 84_10 = 54_16]
c) 2B.C_16 [Calculation: 110011.10_2 (51.5) - 110.11_2 (6.75) = 44.75_10 = 2B.C_16]
Explanation: Applies binary addition, multiplication, and fractional subtraction, then converts results to hexadecimal.
Source: WIX1003_1_2018.pdf, 2018 Sem1, Question 1
-----

Q: Simplify the following expression using Boolean algebra: BCDE + BC(DE)' + (BC)'DE
Answer: BC + DE [Proof: BCDE + BC(D' + E') + (B' + C')DE = BC(DE + D' + E') + (BC)'DE = BC(1) + (BC)'DE = BC + DE]
Explanation: Uses distributive, complement, and absorption laws to simplify the Boolean expression.
Source: WIX1003_1_2018.pdf, 2018 Sem1, Question 2
-----

Q: Design a combinational logic with five-inputs (named as A, B, C, D, E) and one-output (named as Y). The output will produce a logic-1 output when the majority of its inputs are logic-1 and produce a logic-0 output when the majority of its inputs are logic-0. (has table)
a) Show the truth table for the combinational logic circuit.
b) Seterusnya, dapatkan Sum of minterm (SOM).
c) Berdasarkan SOM pada soalan 3b, lukiskan penyahkod 5 x 32 bagi mewakili jadual kebenaran tersebut.
Answer: a) Truth table has 32 rows (00000 to 11111); Y=1 for all combinations with 3, 4, or 5 ones.
b) SOM Y = SUM m(11, 13, 14, 15, 19, 21, 22, 23, 25, 26, 27, 28, 29, 30, 31).
c) Connect inputs A, B, C, D, E to a 5x32 decoder and route all 16 specified minterm outputs into a single OR gate.
Explanation: Implements a 5-input majority voter circuit using canonical Sum of Minterms and a 5x32 decoder with an OR gate.
Source: WIX1003_1_2018.pdf, 2018 Sem1, Question 3
-----

Q: A 4-bits Binary-coded Decimal (BCD) (A, B, C, D) is used to light up a 7-segment display as in Figure 1. A combinational logic circuit is used to supply logic-1 to light up each segment in the 7-segment display. (has diagram)
a) Show the truth table for the combinational logic circuit with A, B, C and D as inputs and L1 to L7 as outputs. Assign the output as don't care if the input is not a BCD number.
b) Use Karnaugh map to get the simplified equation for each segments (L1-L7) in the 7-segment display.
c) Given only THREE types of logic gates which are OR gate, NOT gate and Exclusive-OR gate, build the combinational logic circuit for segment L1, L2 and L3.
Answer: a) Truth table maps BCD 0-9 to segments L1-L7; inputs 10-15 (1010 to 1111) are assigned Don't Care ('X').
b) K-maps minimize L1 through L7 by grouping 1s and exploiting Don't Cares.
c) L1, L2, L3 logic equations implemented using only OR, NOT, and XOR gates.
Explanation: Converts 4-bit BCD to 7-segment display drive signals using K-Map minimization and gate constraints.
Source: WIX1003_1_2018.pdf, 2018 Sem1, Question 4
-----

Q: Based on the state table as in Diagram 4, answer the following questions: (has table)
a) Show the maps for JK flip flops and get the JK flip-flop equation (JA, KA, JB, KB, JC and KC).
b) Based on the JK flip-flop equation from question 6a, get the next state for the states that are not in the cycle (i.e 000; 011; 100).
c) Show the full state diagram.
Answer: a) K-maps yield input equations: JA, KA, JB, KB, JC, KC.
b) Substitute unused state vector values into equations to calculate their next states.
c) State diagram drawn with 8 state nodes and transition arrows for all input conditions.
Explanation: Analyzes synchronous sequential circuits by deriving JK excitation equations, mapping unused states, and completing state diagrams.
Source: WIX1003_1_2018.pdf, 2018 Sem1, Question 6
-----

Q: Convert the following numbers to the given format:
a) (1111000.101)_2 = (?)_10
b) (8A9D)_H = (?)_8
c) Convert 8_10 into 8-bit two's complement.
d) Convert (AB5.7)_12 into base 7 number. The calculation should stop until 3 decimal point.
Answer: a) 120.625_10 [64+32+16+8 + 0.5+0.125]
b) 105235_8 [(8A9D)_16 = 1000 1010 1001 1101_2 = 1 005 235_8]
c) 00001000_2
d) 3362.404_7 [(AB5.7)_12 = 10*144 + 11*12 + 5 + 7/12 = 1577.5833_10 = 3362.404_7]
Explanation: Performs conversions across binary, decimal, hexadecimal, octal, duodecimal, base 7, and 2's complement formats.
Source: WXES1109_1_2013.pdf, 2013 Sem1, Question 1
-----

Q: Rewrite the following Boolean function into Sum-Of-Minterms (SOM) and Product-Of-Maxterm (POM):
a) (XY + Z)(Y + XZ)
b) WXY' + WXZ' + WXZ + YZ'
Answer: a) SOM: F(X,Y,Z) = SUM m(3, 5, 6, 7); POM: F(X,Y,Z) = PI M(0, 1, 2, 4)
b) SOM: F(W,X,Y,Z) = SUM m(2, 6, 10, 11, 12, 13, 14, 15); POM: F(W,X,Y,Z) = PI M(0, 1, 3, 4, 5, 7, 8, 9)
Explanation: Converts non-canonical Boolean expressions into canonical SOM and POM forms.
Source: WXES1109_1_2013.pdf, 2013 Sem1, Question 2
-----

Q: Simplify the function F. Find all PI (Prime Implicants) and EPI (Essential Prime Implicants):
a) F(W,X,Y,Z) = SUM m(0, 2, 5, 7, 8, 10, 12, 13, 14, 15)
b) F(A,B,C,D) = SUM m(4, 6, 7, 8, 12, 15) + SUM d(2, 3, 5, 10, 11, 14)
Answer: a) PIs: X'Z', XZ, WX; EPIs: X'Z', XZ, WX; Simplified F = X'Z' + XZ + WX.
b) Minimal SOP expression obtained by incorporating Don't Cares 'd' to form largest PI groups.
Explanation: Uses 4-variable K-Maps to identify Prime Implicants, Essential Prime Implicants, and minimal logic expressions.
Source: WXES1109_1_2013.pdf, 2013 Sem1, Question 3
-----

Q: Question below is about Hamming Error Detection Code:
a) Given an 8-bit number "1100 0100" and assume that even parity is used. What is the value of the 12-bit Hamming Code data as shown in Figure 1? (has diagram)
b) Determine the error position if C8 C4 C2 C1 = 1 0 1 0.
Answer: a) 12-bit Hamming Code: P1=1, P2=0, P4=1, P8=0 -> Data = 101110000100_2
b) Error position = C8*8 + C4*4 + C2*2 + C1*1 = 8 + 0 + 2 + 0 = 10 (Bit position 10 is in error).
Explanation: Calculates parity bit positions for Hamming code generation and interprets syndrome bits to locate single-bit errors.
Source: WXES1109_1_2015.pdf, 2015 Sem1, Question 2
-----

Q: Draw the following logical gates using NAND gates only: (has diagram)
a) F(A,B,C) = B + AC
b) [Logic Circuit Diagram]
Answer: a) F = ((B)' . (AC)')' = ((B . B)' . ((A . C)' . (A . C)')')' using 4 NAND gates.
b) Transform circuit using DeMorgan's laws and bubble-pushing to NAND-only gates.
Explanation: Implements arbitrary logic expressions and circuits using universal NAND gates.
Source: WIX1003_1_2020 (2).pdf, 2020 Sem1, Question 2
-----

Q: Full adder and full subtractor can be built in a single combinational logic circuit by using an input signal to select between the two function. The input and output of the combinational logic circuit is shown in Figure 1. If S equals to 1, the circuit works as a full subtractor and if S equals to 0, the circuit works as a full adder. (has diagram)
a) Show the truth table for the combinational logic circuit.
b) Obtain the simplified Sum of Product (SOP) of F2 and F1 by using Karnaugh Map.
Answer: a) Truth table constructed with inputs X, Y, Z, S and outputs F2 (Carry/Borrow) and F1 (Sum/Difference).
b) K-Map simplification yields: F1 = X XOR Y XOR Z; F2 = X'YS + X'ZS + YZ + XYS'.
Explanation: Designs a dual-function Adder/Subtractor combinational circuit using a control signal S.
Source: WIX1003_1_2020 (2).pdf, 2020 Sem1, Question 4
-----

Q: Please answer all the questions below:
a) What is the difference between a "latch" and "flip flop"?
b) Draw a block diagram of a D latch and a D flip-flop. Show and label all inputs and outputs.
c) Design a 3-bit "binary synchronous down-counter" using "J-K flip-flops". Draw the state diagram, showing the 3-bit flip-flop outputs.
Answer: a) Latches are level-sensitive memory elements; flip-flops are edge-triggered memory elements.
b) D latch has inputs D, Enable; D flip-flop has inputs D, Clock.
c) Counter sequence: 111 -> 110 -> 101 -> 100 -> 011 -> 010 -> 001 -> 000. J0=1, K0=1; J1=Q0', K1=Q0'; J2=Q0'Q1', K2=Q0'Q1'.
Explanation: Contrasts memory device triggering modes and synthesizes a 3-bit synchronous JK down-counter.
Source: WIX1003_2_2017.pdf, 2017 Sem2, Question 3
-----

Q: If the original 5-bit register value is 11001, what is its value after:
a) Rotate right four times.
b) Logical shift left three times.
c) Logical shift right two times.
Answer: a) 10011_2
b) 01000_2
c) 00110_2
Explanation: Applies bitwise register operations (rotate right, logical shift left, logical shift right).
Source: WIX1003_1_2020 (2).pdf, 2020 Sem1, Question 3
-----

Q: Design circuit based on the following Truth Table at Table 1 using 4:1 multiplexer only for Cout output and 8:1 decoder for S output. (has table)
Answer: Cout implemented via 4:1 MUX with select inputs A,B and inputs 0, Cin, Cin, 1. S implemented via 3x8 decoder connecting outputs m1, m2, m4, m7 to an OR gate.
Explanation: Constructs full adder outputs using 4:1 MUX and 3x8 decoder modules.
Source: WXES1109_2_2012.pdf, 2012 Sem2, Question 3
-----

Q: What is the final value of BL for the questions below in hexadecimal:
a) MOV BL, 1111 1101b
   NOT BL
b) MOV BL, 0001 1101b
   NEG BL
c) MOV BL, 43H
   SHL BL, 2
d) MOV BL, 26H
   ROL BL, 4
Answer: a) 02H [NOT 11111101b = 00000010b = 02H]
b) E3H [NEG 00011101b = 11100011b = E3H]
c) 0CH [43H = 01000011b << 2 = 00001100b = 0CH]
d) 62H [26H = 00100110b ROL 4 = 01100010b = 62H]
Explanation: Traces assembly language instructions for bitwise NOT, 2's complement negation, shift left, and rotate left.
Source: WXES1109_2_2007.pdf, 2007 Sem2, Question 9
