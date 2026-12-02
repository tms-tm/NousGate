# WIX1003 Complete Study Notes

Chapter 1: Number Systems and Error Detection

Base Conversion & Radix Weighted Power
- Base R numbers are weighted by powers of R.
- Binary (base 2) uses digits 0 and 1; Octal (base 8) uses digits 0-7; Hexadecimal (base 16) uses digits 0-9 and A-F.
- For an n-bit binary integer, the largest value is 2^n - 1.
- Binary to octal conversion groups 3 bits from the radix point, while binary to hexadecimal conversion groups 4 bits from the radix point. [Tested: 2016 Sem1 Q1, 2017 Sem1 Q1, 2018 Sem1 Q1, 2018 Sem2 Q1]

Conversion Between Bases
- Base R to decimal conversion is performed by digit multiplication with appropriate positional weights.
- Decimal to base R conversion uses repeated division by R for the integer part and repeated multiplication by R for the fractional part. [Tested: 2015 Sem1 Q1, 2007 Sem1 Q1, 2009 Sem1 Q1]

Signed Number Representations
- Negative numbers can be represented using Sign & Magnitude, 1's Complement, or 2's Complement. (has table) Slide 80, 81
- In 1's complement, negative numbers are formed by inverting all bits. Range for n-bit is -(2^(n-1) - 1) to +(2^(n-1) - 1).
- In 2's complement, negative numbers are formed by inverting all bits and adding 1. Formula: -x = 2^n - x. Range for n-bit is -(2^(n-1)) to +(2^(n-1) - 1). [Tested: 2015 Sem1 Q1c, 2007 Sem1 Q1c]

Subtraction using Complements
- Subtraction M - N using radix complement (r's complement) adds M to the r's complement of N: M + (r^n - N).
- If M >= N, a final end carry r^n occurs and is ignored to give M - N.
- If M < N, no end carry occurs, resulting in -(N - M) in r's complement form. [Tested: 2015 Sem1 Q1c]

BCD, Gray Code, and Excess-3 Codes
- Binary Coded Decimal (BCD) uses 4 bits to encode decimal digits 0-9; states 10-15 (1010 to 1111) are invalid states. (has table) Slide 43
- Excess-3 code is derived by adding 3 (0011_2) to standard BCD. [Tested: 2009 Sem1 Q1e, 2009 Sem1 Q2]
- Gray code indexing changes by exactly 1 bit between consecutive values. [Tested: 2009 Sem1 Q1b, 2009 Sem1 Q4]

Hamming Error Detection and Correction Code
- Hamming code uses parity bits located at specific bit positions to detect and correct single-bit errors.
- Number of parity bits p for m information bits satisfies 2^p >= m + p + 1.
- Parity bits P1, P2, P4, P8 check specific bit positions whose binary position numbers have a 1 at bit positions 1, 2, 4, and 8 respectively. (has table) Slide 57 [Tested: 2015 Sem1 Q2, 2012 Sem1 Q3]


Chapter 2: Boolean Algebra and Canonical Forms

Fundamental Axioms and Theorems of Boolean Algebra
- Two-valued Boolean algebra operates on set B = {0, 1} with operators {+, ., '}. (has table) Slide 36
- Fundamental theorems: A + A' = 1 and A . A' = 0.
- Boolean algebraic simplification reduces literal counts and gate counts. [Tested: 2016 Sem1 Q2, 2017 Sem1 Q2, 2018 Sem1 Q2, 2018 Sem2 Q2]

DeMorgan's Theorems and Duality
- DeMorgan's First Theorem: (x + y)' = x'y' (NOR equals Bubbled-AND). (has table) Slide 33
- DeMorgan's Second Theorem: (xy)' = x' + y' (NAND equals Bubbled-OR). (has table) Slide 34 [Tested: 2016 Sem1 Q2, 2017 Sem1 Q2, 2018 Sem1 Q2]

Minterms, Maxterms, SOM, and POM Canonical Forms
- A minterm m_i is a product term containing every variable exactly once (normal or complemented); n variables produce 2^n minterms. (has table) Slide 26
- A maxterm M_i is a sum term containing every variable exactly once; complement of a minterm equals maxterm (m_i' = M_i). (has diagram) Slide 27
- Sum of Minterms (SOM) extracts and ORs minterms where function output is 1. (has table) Slide 28 [Tested: 2017 Sem1 Q3b, 2020 Sem1 Q1, 2007 Sem2 Q3, 2018 Sem1 Q3b]
- Product of Maxterms (POM) extracts and ANDs maxterms where function output is 0. [Tested: 2018 Sem2 Q2c, 2007 Sem2 Q3]


Chapter 3: Karnaugh Map (K-Map) Simplification

K-Map Structure and Gray Code Indexing
- K-Map layout uses Gray code sequence (00, 01, 11, 10) for adjacent cells so adjacent cells differ by exactly 1 bit. (has diagram) Slide 3
- Grouping adjacent cells of size 2^n eliminates n variables. (has diagram) Slide 5, 7

Grouping Rules and Variable Elimination
- 1 cell = 4 literals, 2 cells = 3 literals, 4 cells = 2 literals, 8 cells = 1 literal, 16 cells = 1 (no literals).

Prime Implicants and Essential Prime Implicants
- Implicant: any valid rectangular group of 1s of power-of-2 size. (has diagram) Slide 12
- Prime Implicant (PI): largest possible valid cluster that cannot be covered by a larger group.
- Essential Prime Implicant (EPI): a PI covering at least one '1' not covered by any other PI. (has diagram) Slide 12
- Minimum cover must include all EPIs plus minimum remaining PIs to cover all 1s. (has diagram) Slide 14 [Tested: 2007 Sem2 Q4, 2013 Sem1 Q3, 2015 Sem1 Q4]

Don't Care Conditions ('X') and POS Minimization
- Don't Care conditions ('X') represent invalid or impossible input combinations (e.g., BCD 10-15). (has diagram) Slide 18
- Treat 'X' as '1' only if it expands a cluster size; never create a cluster consisting entirely of 'X's.
- POS minimization groups zeros on the K-map to obtain F', then applies DeMorgan's theorem to get F. (has diagram) Slide 16 [Tested: 2018 Sem2 Q2b-c, 2020 Sem1 Q4b, 2016 Sem1 Q1b]


Chapter 4: Logic Gates and Universal Logic

Core Fundamental Gates
- NOT Gate (Inverter): F = A', output is inverted input. (has table) Slide 32
- AND Gate: F = A . B, output is 1 only when all inputs are 1. (has table) Slide 32
- OR Gate: F = A + B, output is 1 when any input is 1. (has table) Slide 32

Inverted and Special Gates
- NAND Gate: F = (A . B)', output is 0 only when all inputs are 1. (has diagram) Slide 55
- NOR Gate: F = (A + B)', output is 1 only when all inputs are 0. (has diagram) Slide 55
- XOR Gate: F = A (+) B, outputs 1 when inputs are different. (has diagram) Slide 56
- XNOR Gate: F = (A (+) B)', outputs 1 when inputs are identical. (has table) Slide 53

Universal Gates (NAND and NOR Implementation)
- NAND and NOR are universal gates because any Boolean function can be constructed using only NAND or only NOR gates. (has diagram) Slide 31
- Building NOT with NAND: F = (A . A)' = A'. (has diagram) Slide 60
- Building AND with NAND: F = ((A . B)' . (A . B)')' = A . B. (has diagram) Slide 60
- Building OR with NAND: F = ((A . A)' . (B . B)')' = A + B. (has diagram) Slide 60 [Tested: 2020 Sem1 Q2, 2017 Sem2 Q2, 2016 Sem1 Q2, 2018 Sem2 Q3b]


Chapter 5: Combinational Logic Circuits

Half Adder and Full Adder
- Half Adder adds two 1-bit binary inputs X and Y to produce Sum S = X (+) Y and Carry C = XY. (has diagram) Slide 3, 8
- Full Adder adds three 1-bit binary inputs X, Y, and Cin to produce Sum S = X (+) Y (+) Cin and Carry Out Cout = XY + XCin + YCin. (has diagram) Slide 4, 9, 10
- A Full Adder can be constructed hierarchically using two Half Adders and one OR gate. (has diagram) Slide 5, 10 [Tested: 2020 Sem1 Q4, 2015 Sem1 Q3]

Half Subtractor and Full Subtractor
- Half Subtractor subtracts Y from X to produce Difference D = X (+) Y and Borrow B = X'Y. (has diagram) Slide 7, 12
- Full Subtractor subtracts Y and Bin from X to produce Difference D = X (+) Y (+) Bin and Borrow Out Bout = X'Y + X'Bin + YBin. (has diagram) Slide 8, 13
- A combined Full Adder / Full Subtractor circuit uses a control signal S to select between addition (S=0) and subtraction (S=1). (has diagram) Slide 9, 14 [Tested: 2020 Sem1 Q4, 2012 Sem1 Q4]

Decoders and Encoders
- Decoder converts an n-bit binary input code into up to 2^n unique output lines (few-to-many translation). (has diagram) Slide 15, 20
- 3-to-8 Decoder maps 3 select inputs to 8 minterm outputs; active output corresponds to the binary value of inputs. (has diagram) Slide 15
- Encoder performs the mathematical inverse of a decoder, compressing 2^n input lines into an n-bit binary code output using OR gates. (has diagram) Slide 16, 21 [Tested: 2018 Sem1 Q3c, 2012 Sem1 Q2b]

Multiplexers (MUX) and Demultiplexers (DEMUX)
- Multiplexer (MUX) is a data selector that selects one of 2^n input data lines to route to a single output based on n select lines. Formula for 4-to-1 MUX: Y = I0 S1' S0' + I1 S1' S0 + I2 S1 S0' + I3 S1 S0. (has diagram) Slide 21, 26
- Demultiplexer (DEMUX) is a data distributor that routes a single data input D to one of 2^n output lines based on n select lines. (has diagram) Slide 19, 24
- A 1-to-2^n DEMUX is structurally identical to an n-to-2^n decoder with an Enable input line. (has diagram) Slide 20, 25
- Boolean functions can be implemented using a MUX by connecting variables to select lines and residues/constants to data inputs. [Tested: 2012 Sem1 Q2a, 2007 Sem1 Q4, 2009 Sem1 Q3]

Magnitude Comparators and Code Converters
- Magnitude Comparator compares two binary numbers A and B to generate three outputs: A > B, A = B, and A < B. (has diagram) Slide 14, 19
- Code Converter translates input code into a different output format, such as BCD to Excess-3 converter using K-map minimized logic expressions. (has diagram) Slide 11, 16, 17 [Tested: 2009 Sem1 Q2]


Chapter 6: Sequential Logic Circuits, Flip-Flops, Registers & Counters

Latches vs. Flip-Flops
- Latches are level-sensitive memory elements (transparent when Enable is active), whereas Flip-Flops are edge-triggered memory elements that change state only on clock pulse edges. (has diagram) Slide 21, 38
- Gated D Latch transfers input D to output Q when Enable E is 1, and holds previous output when E is 0. (has table) Slide 21, 38 [Tested: 2017 Sem2 Q3a, 2012 Sem1 Q3a]

Flip-Flop Types (SR, JK, D, T)
- J-K Flip-Flop: Inputs J and K control output on clock edge; J=0, K=0 (No change); J=0, K=1 (Reset Q=0); J=1, K=0 (Set Q=1); J=1, K=1 (Toggle output Q = Q'). Characteristic equation: Q(next) = J Q' + K' Q. (has table) Slide 17, 34
- D Flip-Flop: Input D tracks and stores data on clock edge; Q(next) = D. Basic memory cell in digital logic. (has table) Slide 19, 38
- T Flip-Flop: Input T toggles output Q when T=1 on clock edge; holds state when T=0; Q(next) = T (+) Q. [Tested: 2017 Sem2 Q3, 2018 Sem1 Q6, 2020 Sem1 Q6, 2007 Sem1 Q6]

State Tables, State Diagrams, and Excitation Tables
- State Diagram visually represents states as circles and state transitions as directed arrows labeled with Input/Output. (has diagram) Slide 42, 63
- State Table maps Current State and Input to Next State and Output. (has table) Slide 42, 52
- Excitation Table specifies the required Flip-Flop input values (e.g., J and K, or T) to cause a transition from Current State Q to Next State Q(next). [Tested: 2017 Sem1 Q6, 2018 Sem1 Q6, 2020 Sem1 Q6, 2008 Sem1 Q9, 2009 Sem1 Q4]

Registers and Shift Registers
- Register consists of a group of flip-flops used to store multi-bit binary data simultaneously under a common clock signal.
- Shift Register moves stored binary data left or right by one position per clock cycle (e.g., Logical Shift Left, Logical Shift Right, Rotate Right). [Tested: 2020 Sem1 Q3]

Counters (Asynchronous vs. Synchronous)
- Asynchronous Counter (Ripple Counter): Clock is applied to the first flip-flop only, and subsequent flip-flops are clocked by the outputs of preceding flip-flops; suffers from propagation delay / ripple effect. (has diagram) Slide 22, 38
- Synchronous Counter: Clock pulse is applied simultaneously to all flip-flops, providing reliable high-speed operation without ripple delays. (has diagram) Slide 23, 39
- Up/Down Counter counts sequentially upward or downward depending on a control input signal (e.g., Up=1, Down=0). [Tested: 2017 Sem2 Q3c, 2007 Sem2 Q8, 2008 Sem1 Q9, 2012 Sem1 Q5]


Chapter 7: Processor Architecture and Assembly Language Basics

Processor Architecture Basics
- Central Processing Unit (CPU) contains the Control Unit (CU), Arithmetic Logic Unit (ALU), and internal Registers.
- Special Function Registers (SFR) monitor and control processor hardware components (e.g., I/O ports, timers, interrupts). (has diagram) Slide 41

Assembly Language Instructions and Operations
- Assembly language instructions execute low-level register and memory operations.
- MOV instruction copies data from source operand to destination register (e.g., MOV BL, 43H).
- NOT and NEG instructions perform bitwise complementation (1's complement) and 2's complement negation respectively.
- SHL (Shift Left), SHR (Shift Right), and ROL (Rotate Left) perform bit manipulation on register values. [Tested: 2007 Sem2 Q9, 2016 Sem1 Q9]


Most Frequently Tested
1. Base Conversions and Complements: Converting between binary, octal, hexadecimal, and decimal, including 2's complement signed representation and subtraction [Tested across 2007, 2009, 2015, 2016, 2017, 2018, 2020].
2. Boolean Expression Simplification: Simplifying algebraic expressions using Boolean laws, DeMorgan's theorems, and basic gate theorems [Tested across 2013, 2015, 2016, 2017, 2018, 2020].
3. K-Map Simplification (SOM, POM, Prime Implicants, Don't Cares): Grouping minterms/maxterms on 3-variable or 4-variable K-maps to obtain simplified SOP/POS expressions and identifying Prime/Essential Prime Implicants [Tested across 2007, 2013, 2015, 2016, 2018, 2020].
4. Universal Gate Implementations (NAND/NOR): Constructing equivalent logic circuits or functions using only NAND gates or only NOR gates [Tested across 2013, 2016, 2017, 2018, 2020].
5. Multiplexer and Decoder Circuit Design: Implementing logic functions using 4:1 / 8:1 MUXes or 3-to-8 / 2-to-4 Decoders [Tested across 2007, 2009, 2012, 2018].
6. Sequential Circuit Analysis & Design (Flip-Flops, State Tables, State Diagrams): Deriving state tables, excitation tables, and state diagrams for sequential circuits using JK, D, or T flip-flops [Tested across 2007, 2008, 2009, 2012, 2015, 2017, 2018, 2020].
7. Counter Design (Synchronous / Asynchronous / Gray Code): Designing 2-bit or 3-bit binary up/down or Gray code counters using JK or T flip-flops [Tested across 2007, 2008, 2009, 2012, 2017, 2019].
8. Hamming Error Correction Code: Calculating parity bits (P1, P2, P4, P8) and determining single-bit error locations [Tested in 2012, 2015].


Tested But Not in Slides
1. 8051 Assembly Language Register Calculations: Specific exam questions asking to trace hexadecimal values of BL register after SHL, ROL, NOT, and NEG operations (e.g., 2007 Sem2 Q9).
2. Practical IC Pinout and Chip Configuration: Questions asking to implement gates or circuits using specific commercial IC pin numbers (e.g., SN 7400 quad 2-input NAND chip pin configurations in 2015 Sem1 Q6).
3. Complex Real-World Sequential State Machines: Real-world scenario state machine designs such as pedestrian traffic light controller with push-button inputs and turnstile entry machines (e.g., 2012 Sem1 Q4, 2018 Sem2 Q4).
4. Arbitrary Counter Sequence Design: Designing synchronous counters that count in non-binary arbitrary sequences (e.g., sequence 2 -> 3 -> 5 -> 0 -> 7 -> 1 -> 4 -> 2) using JK flip-flop excitation tables (e.g., 2008 Sem1 Q9).
