/* Module 6A worked examples: Bit solves each example step by step on the whiteboard, then "Your turn".
   Generated examples use the calc generators in labs.js (one walk step per generator row; a walk with no say
   speaks that row's plain-words line). Exam walkthroughs are static board HTML.
   PYQ 2018 Sem1 Q4: the paper's Figure 1 is not in our sources, so L1 to L7 are taken as segments a to g. */
NG.lesson('m6a-ex',{order:1,concepts:[
/* ------------------------------------------------------------------ */
{id:'ex-fa2',title:'Easy: full adder from half adders',
 panels:{
  work:{label:'Worked example',calc:'fa2',fixed:true,p:{A:1,B:1,Cin:1}},
  mine:{label:'Your turn',calc:'fa2',p:{A:1,B:0,Cin:1}}
 },
 steps:[
  {kind:'hook',label:'The question',show:['work'],reveal:0,say:'A full adder adds three bits: A, B and a carry in, Cin. Exams ask you to build one from two half adders and an OR gate. Let us trace A = 1, B = 1, Cin = 1.'},
  {kind:'walk',label:'Half adder 1',reveal:1},
  {kind:'walk',label:'Half adder 2',reveal:2},
  {kind:'walk',label:'Join carries',reveal:3},
  {kind:'walk',label:'Read result',reveal:4},
  {kind:'walk',label:'Answer and check',reveal:'all',say:'So S = 1 and Cout = 1. Check it another way: all three inputs are 1, and three in binary is 11, so the 2s bit Cout is 1 and the 1s bit S is 1. Both methods agree.'},
  {kind:'turn',label:'Your turn',show:['mine'],say:'Now you pick the bits. Try A = 1, B = 0 and Cin = 1, then try all three at 0, and watch which half adder makes the carry each time.',turnSay:'You chose A = {A}, B = {B} and Cin = {Cin}.'}
 ]},
/* ------------------------------------------------------------------ */
{id:'ex-add',title:'Easy: 4-bit ripple-carry addition',
 panels:{
  work:{label:'Worked example',calc:'add',fixed:true,p:{A:'1011',B:'0110',C0:0}},
  mine:{label:'Your turn',calc:'add',p:{A:'0111',B:'0001',C0:0}}
 },
 steps:[
  {kind:'hook',label:'The question',show:['work'],reveal:0,say:'A ripple-carry adder is a row of full adders, one per column, and each carry ripples into the next column. Let us add A = 1011, which is 11, and B = 0110, which is 6, with C0 = 0.'},
  {kind:'walk',label:'Bit 0',reveal:1},
  {kind:'walk',label:'Bit 1',reveal:2},
  {kind:'walk',label:'Bit 2',reveal:3},
  {kind:'walk',label:'Bit 3',reveal:4},
  {kind:'walk',label:'Read result',reveal:5},
  {kind:'walk',label:'Answer and check',reveal:'all',say:'The four sum bits are 0001 and the final carry C4 is 1, so the full answer is 10001. Check in decimal: 11 plus 6 is 17, and 17 in binary is 10001. They match.'},
  {kind:'turn',label:'Your turn',show:['mine'],say:'Your turn. Type your own A and B, up to 8 bits each, and set C0. Try 0111 plus 0001 and watch one carry ripple through three columns.',turnSay:'You are adding {A} and {B} with C0 = {C0}.'}
 ]},
/* ------------------------------------------------------------------ */
{id:'ex-gray',title:'Easy: binary 1011 to Gray code',
 panels:{
  work:{label:'Worked example',calc:'gray',fixed:true,p:{v:'1011',dir:'bg'}},
  mine:{label:'Your turn',calc:'gray',p:{v:'0110',dir:'bg'}}
 },
 steps:[
  {kind:'hook',label:'The question',show:['work'],reveal:0,say:'Gray code is a way of counting where only one bit changes between neighbouring numbers, which stops sensors misreading a half-way position. Let us convert the binary number 1011 into Gray code, one bit at a time.'},
  {kind:'walk',label:'Top bit',reveal:1},
  {kind:'walk',label:'Bit 2',reveal:2},
  {kind:'walk',label:'Bit 1',reveal:3},
  {kind:'walk',label:'Bit 0',reveal:4},
  {kind:'walk',label:'Answer and check',reveal:'all',say:'The Gray code is 1110. To check, convert it back: each binary bit is the binary bit above it XOR the next Gray bit, which gives 1, 0, 1, 1. That is 1011 again.'},
  {kind:'turn',label:'Your turn',show:['mine'],say:'Now try your own. Convert 0110 to Gray code first, then switch the direction to Gray to binary and turn your answer back into 0110.',turnSay:'You are converting {v}.'}
 ]},
/* ------------------------------------------------------------------ */
{id:'ex-muxread',title:'Easy: read a MUX as a gate',
 panels:{
  work:{label:'Worked example',calc:'muxread',fixed:true,p:{I:'0110'}},
  mine:{label:'Your turn',calc:'muxread',p:{I:'0001'}}
 },
 steps:[
  {kind:'hook',label:'The question',show:['work'],reveal:0,say:'A multiplexer (MUX) is a switch: its select lines choose which data input reaches the output. Wire the data inputs I0 to I3 to the fixed bits 0, 1, 1, 0 and the MUX behaves like a gate. Which gate?'},
  {kind:'walk',label:'S1 S0 = 00',reveal:1},
  {kind:'walk',label:'S1 S0 = 01',reveal:2},
  {kind:'walk',label:'S1 S0 = 10',reveal:3},
  {kind:'walk',label:'S1 S0 = 11',reveal:4},
  {kind:'walk',label:'Name it',reveal:5,say:'Y is 1 only for the select patterns 01 and 10, where S1 and S0 are different. Giving 1 when two inputs differ is exactly what an XOR gate does, so Y = S1 XOR S0.'},
  {kind:'walk',label:'Answer and check',reveal:'all',say:'So this MUX acts as an XOR gate. Check with the MUX equation: keep only the terms whose data input is 1, giving Y = S1\'S0 + S1S0\', the XOR formula you already know.'},
  {kind:'turn',label:'Your turn',show:['mine'],say:'Your turn. Type four new bits for I0 to I3. Try 0001, then 0111, and see which gate each one makes.',turnSay:'You wired I0 I1 I2 I3 = {I}.'}
 ]},
/* ------------------------------------------------------------------ */
{id:'ex-dec',title:'Easy: 3-to-8 decoder outputs',
 panels:{
  work:{label:'Worked example',calc:'dec',fixed:true,p:{E:1,code:'101',OL:'0',EL:'0'}},
  mine:{label:'Your turn',calc:'dec',p:{E:1,code:'110',OL:'0',EL:'0'}}
 },
 steps:[
  {kind:'hook',label:'The question',show:['work'],reveal:0,say:'A decoder reads a binary code and switches on the one output with that number. A 3-to-8 decoder has 3 code inputs and 8 outputs, Y0 to Y7. With the enable on and the code 101, which output wakes up?'},
  {kind:'walk',label:'Enabled?',reveal:1},
  {kind:'walk',label:'Which output',reveal:2},
  {kind:'walk',label:'Output levels',reveal:3},
  {kind:'walk',label:'Answer and check',reveal:'all',say:'Only Y5 is 1, and the other seven outputs are 0. Check with the output equation: each output is the enable AND its minterm, and only minterm 5 is 1 for the inputs 101.'},
  {kind:'turn',label:'Your turn',show:['mine'],say:'Now change the example. Switch the outputs to active-low, or set the E pin to 0, and predict all eight outputs before you read them.',turnSay:'Your inputs are {code} with the E pin at {E}.'}
 ]},
/* ------------------------------------------------------------------ */
{id:'ex-addsub',title:'Medium: subtract with the adder-subtractor',
 panels:{
  work:{label:'Worked example',calc:'addsub',fixed:true,p:{A:'0101',B:'0011',M:1}},
  mine:{label:'Your turn',calc:'addsub',p:{A:'0011',B:'0101',M:1}}
 },
 steps:[
  {kind:'hook',label:'The question',show:['work'],reveal:0,say:'An adder-subtractor is a 4-bit adder with an XOR gate on each B input and a mode line M. When M = 1 it works out A minus B. Let us do 0101 minus 0011, which is 5 minus 3.'},
  {kind:'walk',label:'XOR control',reveal:1},
  {kind:'walk',label:'Bit 0',reveal:2},
  {kind:'walk',label:'Bit 1',reveal:3},
  {kind:'walk',label:'Bit 2',reveal:4},
  {kind:'walk',label:'Bit 3',reveal:5},
  {kind:'walk',label:'Overflow flag',reveal:6},
  {kind:'walk',label:'Read signed',reveal:7,say:'Read as signed numbers, this is 5 minus 3, which should be 2. That fits in the range -8 to +7 that 4 bits can hold, so the result 0010 is right.'},
  {kind:'walk',label:'Read unsigned',reveal:8},
  {kind:'walk',label:'Answer and check',reveal:'all',say:'The result is 0010, with C4 = 1 and V = 0. Second check: the adder really added 0101 and 1100, which have different signs, and different signs can never overflow. In decimal, 5 minus 3 is 2.'},
  {kind:'turn',label:'Your turn',show:['mine'],say:'Your turn. Keep M = 1 and try A = 0011 and B = 0101, a smaller number minus a bigger one. Watch what the final carry tells you.',turnSay:'You set A = {A}, B = {B} and M = {M}.'}
 ]},
/* ------------------------------------------------------------------ */
{id:'ex-overflow',title:'Medium: spot signed overflow',
 panels:{
  work:{label:'Worked example',calc:'addsub',fixed:true,p:{A:'0101',B:'0100',M:0}},
  mine:{label:'Your turn',calc:'addsub',p:{A:'1000',B:'0001',M:1}}
 },
 steps:[
  {kind:'hook',label:'The question',show:['work'],reveal:0,say:'In 4 bits, signed numbers only reach from -8 to +7. So what happens when the adder-subtractor adds 5 and 4, with M = 0? Watch the overflow flag V, which warns you when a signed answer does not fit.'},
  {kind:'walk',label:'XOR control',reveal:1},
  {kind:'walk',label:'Bit 0',reveal:2},
  {kind:'walk',label:'Bit 1',reveal:3},
  {kind:'walk',label:'Bit 2',reveal:4},
  {kind:'walk',label:'Bit 3',reveal:5},
  {kind:'walk',label:'Overflow flag',reveal:6},
  {kind:'walk',label:'Read signed',reveal:7,say:'Read as signed numbers, this is 5 plus 4, which should be 9. But 9 is outside -8 to +7, the range 4 bits can hold, and that is exactly why V is 1.'},
  {kind:'walk',label:'Read unsigned',reveal:8},
  {kind:'walk',label:'Answer and check',reveal:'all',say:'The adder gives 1001 with V = 1. Read as signed, 1001 is -7, not 9, so the answer really is wrong. Second check: two positive numbers gave a negative-looking result, and the sign rule calls that overflow.'},
  {kind:'turn',label:'Your turn',show:['mine'],say:'Now hunt for overflow yourself. Try M = 1 with A = 1000 and B = 0001, which is -8 minus 1, and see whether V lights up.',turnSay:'You set A = {A}, B = {B} and M = {M}.'}
 ]},
/* ------------------------------------------------------------------ */
{id:'ex-delay',title:'Medium: ripple-carry delay',
 panels:{
  work:{label:'Worked example',calc:'delay',fixed:true,p:{n:8,tc:10,ts:12}},
  mine:{label:'Your turn',calc:'delay',p:{n:16,tc:10,ts:12}}
 },
 steps:[
  {kind:'hook',label:'The question',show:['work'],reveal:0,say:'A ripple-carry adder is slow because each column waits for the carry before it. Here each full adder takes 10 nanoseconds (ns) to pass a carry and 12 ns to make a sum. How long can an 8-bit add take?'},
  {kind:'walk',label:'Worst case',reveal:1},
  {kind:'walk',label:'Carry into last stage',reveal:2},
  {kind:'walk',label:'Final carry',reveal:3},
  {kind:'walk',label:'Last sum bit',reveal:4},
  {kind:'walk',label:'Add time',reveal:5},
  {kind:'walk',label:'In gate levels',reveal:6},
  {kind:'walk',label:'Answer and check',reveal:'all',say:'The worst case is 82 ns. Check with the formulas: the final carry needs n times tc, 8 times 10 = 80 ns, and the last sum bit needs 7 times 10 plus 12 = 82 ns.'},
  {kind:'turn',label:'Your turn',show:['mine'],say:'Your turn. This one is a 16-bit adder with the same delays. Notice that doubling the bits roughly doubles the wait, then try your own delays.',turnSay:'You chose n = {n}, a carry delay of {tc} ns and a sum delay of {ts} ns.'}
 ]},
/* ------------------------------------------------------------------ */
{id:'ex-bcd',title:'Medium: BCD addition, 58 + 69',
 panels:{
  work:{label:'Worked example',calc:'bcd',fixed:true,p:{X:58,Y:69}},
  mine:{label:'Your turn',calc:'bcd',p:{X:45,Y:32}}
 },
 steps:[
  {kind:'hook',label:'The question',show:['work'],reveal:0,say:'Binary-coded decimal (BCD) stores each decimal digit in its own group of four bits. Adding BCD needs a correction whenever a digit goes past 9. Let us add 58 and 69, digit by digit, the way cascaded BCD adders do.'},
  {kind:'walk',label:'Units: add',reveal:1},
  {kind:'walk',label:'Units: correct',reveal:2,say:'The total 17 is more than 9, so it is not one BCD digit, and the check C = K + Z8Z4 + Z8Z2 gives 1. Adding six skips the six unused codes, leaving 0111 and a carry of 1.'},
  {kind:'walk',label:'Tens: add',reveal:3},
  {kind:'walk',label:'Tens: correct',reveal:4,say:'The total 12 is more than 9, and the check gives C = 1 through the term Z8Z4. Adding six turns 1100 into 10010, so you keep 0010 and carry 1 into the hundreds.'},
  {kind:'walk',label:'Read result',reveal:5},
  {kind:'walk',label:'Answer and check',reveal:'all',say:'The result is 0001 0010 0111, which reads as the digits 1, 2 and 7. Check in decimal: 58 plus 69 is 127. Both digits needed the add-six correction because both sums went past 9.'},
  {kind:'turn',label:'Your turn',show:['mine'],say:'Your turn. This one is 45 plus 32, where no digit goes past 9. Then try 99 plus 1, where a carry passes through every digit.',turnSay:'You are adding {X} and {Y}.'}
 ]},
/* ------------------------------------------------------------------ */
{id:'ex-muxfn',title:'Medium: a 3-variable function on a 4:1 MUX',
 panels:{
  work:{label:'Worked example',calc:'muxfn',fixed:true,p:{n:'3',on:'1, 3, 5, 6',dc:''}},
  mine:{label:'Your turn',calc:'muxfn',p:{n:'3',on:'0, 3, 5, 6',dc:''}}
 },
 steps:[
  {kind:'hook',label:'The question',show:['work'],reveal:0,say:'A 4:1 MUX can build any function of three variables. Two variables go on the select lines, and each data input gets the third, its NOT, 0 or 1. Let us build F(A, B, C) = Σm(1, 3, 5, 6).'},
  {kind:'walk',label:'Pair the rows',reveal:1},
  {kind:'walk',label:'I0',reveal:2},
  {kind:'walk',label:'I1',reveal:3},
  {kind:'walk',label:'I2',reveal:4},
  {kind:'walk',label:'I3',reveal:5},
  {kind:'walk',label:'Collect',reveal:6},
  {kind:'walk',label:'Answer and check',reveal:'all',say:'The data inputs are C, C, C and C\', so you need one MUX and one NOT gate. Second check: all 8 rows simulate correctly, and putting A on the data inputs instead gives 0, 1, A and A\'.'},
  {kind:'turn',label:'Your turn',show:['mine'],say:'Your turn. Type a new minterm list, for example 0, 3, 5, 6, and predict each data input before you read it. You can add don\'t-cares too.',turnSay:'Your function is Σm({on}).'}
 ]},
/* ------------------------------------------------------------------ */
{id:'ex-decfn',title:'Medium: a function from an active-low decoder',
 panels:{
  work:{label:'Worked example',calc:'decfn',fixed:true,p:{n:'3',on:'1, 2, 4, 7',OL:'1'}},
  mine:{label:'Your turn',calc:'decfn',p:{n:'3',on:'0, 1, 2, 3, 5, 6',OL:'1'}}
 },
 steps:[
  {kind:'hook',label:'The question',show:['work'],reveal:0,say:'A decoder already makes every minterm, so one extra gate can collect the ones you need. Many real decoders have active-low outputs, which show 0 when chosen. Let us build F = Σm(1, 2, 4, 7) from one of those.'},
  {kind:'walk',label:'List minterms',reveal:1},
  {kind:'walk',label:'Pick the list',reveal:2},
  {kind:'walk',label:'Pick the gate',reveal:3},
  {kind:'walk',label:'Wire it',reveal:4},
  {kind:'walk',label:'Answer and check',reveal:'all',say:'So F is a 4-input NAND fed by outputs 1, 2, 4 and 7. Check with De Morgan: a NAND of inverted signals is an OR of the originals, so F = m1 + m2 + m4 + m7.'},
  {kind:'turn',label:'Your turn',show:['mine'],say:'Your turn. This function has more 1s than 0s, so watch how the gate and the wired outputs change. Then switch to active-high outputs.',turnSay:'Your function is Σm({on}).'}
 ]},
/* ------------------------------------------------------------------ */
{id:'ex-prio',title:'Medium: priority encoder trace',
 panels:{
  work:{label:'Worked example',calc:'prio',fixed:true,p:{D:'0110',top:'3'}},
  mine:{label:'Your turn',calc:'prio',p:{D:'0000',top:'3'}}
 },
 steps:[
  {kind:'hook',label:'The question',show:['work'],reveal:0,say:'A priority encoder outputs the number of the highest-priority input that is 1, even when several are 1 at once. Here D3 has the highest priority. Two inputs are on, D2 and D1, so which one wins?'},
  {kind:'walk',label:'Check D3',reveal:1},
  {kind:'walk',label:'Check D2',reveal:2},
  {kind:'walk',label:'Code',reveal:3},
  {kind:'walk',label:'Answer and check',reveal:'all',say:'The output is x y = 10 with V = 1. Check with the equations: x = D2 + D3 = 1, and y = D3 + D1D2\' = 0 because D2 is 1. The equations agree with the scan.'},
  {kind:'turn',label:'Your turn',show:['mine'],say:'Your turn. This one starts at 0000, so see what V does when no input is on. Then switch the priority so D0 is highest.',turnSay:'Your inputs are D3 D2 D1 D0 = {D}.'}
 ]},
/* ------------------------------------------------------------------ */
{id:'ex-cmp',title:'Medium: 4-bit magnitude comparator',
 panels:{
  work:{label:'Worked example',calc:'cmp',fixed:true,p:{A:'1010',B:'1001'}},
  mine:{label:'Your turn',calc:'cmp',p:{A:'0111',B:'1000'}}
 },
 steps:[
  {kind:'hook',label:'The question',show:['work'],reveal:0,say:'A magnitude comparator says whether A is greater than, equal to, or less than B. Like comparing prices, it starts at the most significant bit (MSB) and stops where they first differ. Compare A = 1010 and B = 1001.'},
  {kind:'walk',label:'Bit 3',reveal:1},
  {kind:'walk',label:'Bit 2',reveal:2},
  {kind:'walk',label:'Bit 1',reveal:3},
  {kind:'walk',label:'Outputs',reveal:4},
  {kind:'walk',label:'Answer and check',reveal:'all',say:'A > B is the only output that is 1. Check in decimal: 1010 is 10 and 1001 is 9, and 10 is bigger than 9.'},
  {kind:'turn',label:'Your turn',show:['mine'],say:'Your turn. This one is A = 0111 and B = 1000, where A has more 1s but is still smaller. Then try two equal numbers.',turnSay:'You compared A = {A} with B = {B}.'}
 ]},
/* ------------------------------------------------------------------ */
{id:'ex-tree',title:'Medium: a 16:1 MUX from 4:1 MUXes',
 panels:{
  work:{label:'Worked example',calc:'tree',fixed:true,p:{kind:'mux',big:16,small:4}},
  mine:{label:'Your turn',calc:'tree',p:{kind:'mux',big:64,small:4}}
 },
 steps:[
  {kind:'hook',label:'The question',show:['work'],reveal:0,say:'Suppose you need a 16:1 MUX but only have 4:1 MUXes. You build a tree: a first level of small MUXes, then more MUXes that choose between their outputs. How many 4:1 MUXes does it take?'},
  {kind:'walk',label:'Level 1',reveal:1},
  {kind:'walk',label:'Level 2',reveal:2},
  {kind:'walk',label:'Total',reveal:3},
  {kind:'walk',label:'Answer and check',reveal:'all',say:'You need 5 MUXes: 4 on the first level and 1 on the second. Check another way: each 4:1 MUX turns 4 lines into 1, removing 3, and 16 lines must lose 15, so 15 divided by 3 is 5.'},
  {kind:'turn',label:'Your turn',show:['mine'],say:'Your turn. This one builds a 64:1 MUX from 4:1 MUXes. You can also switch to a decoder, for example a 4-to-16 decoder from 2-to-4 decoders.',turnSay:'You chose a big size of {big} and a small size of {small}.'}
 ]},
/* ------------------------------------------------------------------ */
{id:'ex-muxfn4',title:'Hard: 4 variables on an 8:1 MUX with don\'t-cares',
 panels:{
  work:{label:'Worked example',calc:'muxfn',fixed:true,p:{n:'4',on:'1, 2, 4, 8, 9, 13, 14',dc:'5, 10'}},
  mine:{label:'Your turn',calc:'muxfn',p:{n:'4',on:'0, 3, 6, 9, 12, 15',dc:'1, 7'}}
 },
 steps:[
  {kind:'hook',label:'The question',show:['work'],reveal:0,say:'Now four variables on an 8:1 MUX: F = Σm(1, 2, 4, 8, 9, 13, 14), with don\'t-cares at rows 5 and 10. A don\'t-care, marked X, is a row that never happens, so either value is fine.'},
  {kind:'walk',label:'Pair the rows',reveal:1},
  {kind:'walk',label:'I0',reveal:2},
  {kind:'walk',label:'I1',reveal:3},
  {kind:'walk',label:'I2',reveal:4,say:'Rows 4 and 5 give 1 and X. If you treat the X as 1, both rows are 1, so I2 is simply tied to 1 and needs no D at all.'},
  {kind:'walk',label:'I3',reveal:5,say:'Rows 6 and 7 are both 0, so F is 0 whatever D is. Tie I3 to 0.'},
  {kind:'walk',label:'I4',reveal:6,say:'Rows 8 and 9 are both 1, so F is 1 whatever D is. Tie I4 to 1.'},
  {kind:'walk',label:'I5',reveal:7,say:'Rows 10 and 11 give X and 0. This time treat the X as 0, so both rows are 0 and I5 is tied to 0.'},
  {kind:'walk',label:'I6',reveal:8},
  {kind:'walk',label:'I7',reveal:9},
  {kind:'walk',label:'Collect',reveal:10},
  {kind:'walk',label:'Answer and check',reveal:'all',say:'Second check: simulating all 16 rows gives F on every row that matters, and solving it with A on the data inputs instead gives A, 1, 1, 0, A\', 1, A, 0.'},
  {kind:'turn',label:'Your turn',show:['mine'],say:'Your turn. Change the minterms or the don\'t-care list, and watch how each X can turn a D or D\' input into a plain 0 or 1.',turnSay:'Your function is Σm({on}).'}
 ]},
/* ------------------------------------------------------------------ */
{id:'ex-majority',title:'Exam: majority of 5 on a decoder (PYQ 2018 Sem1 Q3)',
 panels:{
  work:{label:'Worked example',calc:'majority',fixed:true,p:{n:5,t:3}},
  mine:{label:'Your turn',calc:'majority',p:{n:3,t:2}}
 },
 steps:[
  {kind:'hook',label:'The question',show:['work'],reveal:0,say:'This is PYQ 2018 Sem1 Q3. Five inputs, A to E, and the output Y is 1 when at least three of them are 1. Find the sum of minterms (SOM) and build it from a 5 × 32 decoder.'},
  {kind:'walk',label:'Count rows',reveal:1,say:'First count the rows where Y = 1. C(5, 3) means the number of ways to choose 3 inputs out of 5, which is 10. Add 5 ways to choose 4 and 1 way to choose all 5: 16 rows.'},
  {kind:'walk',label:'3 ones',reveal:2,say:'Here are the 10 rows with exactly three 1s, starting with 7, which is 00111. The printed answer to this paper leaves 7 out, but 00111 has three 1s, so it belongs.'},
  {kind:'walk',label:'4 ones',reveal:3},
  {kind:'walk',label:'5 ones',reveal:4,say:'Only one row has all five inputs at 1: row 31, which is 11111.'},
  {kind:'walk',label:'SOM',reveal:5},
  {kind:'walk',label:'Decoder',reveal:6,say:'A 5 × 32 decoder gives one output for each row, with A on its most significant input. Wire the 16 outputs into a single OR gate and Y is done.'},
  {kind:'walk',label:'Answer and check',reveal:'all',say:'That gives sixteen minterms, wired into one 16-input OR gate. Checking all 32 rows by brute force finds the same 16. The paper\'s printed answer lists only 15 because it misses m7.'},
  {kind:'turn',label:'Your turn',show:['mine'],say:'Your turn. This one is n = 3 with a threshold of 2, the judges\' circuit from the first lesson. Check that you get Σm(3, 5, 6, 7).',turnSay:'You chose {n} inputs and a threshold of {t}.'}
 ]},
/* ------------------------------------------------------------------ */
{id:'ex-pyq2020',title:'Exam: adder and subtractor in one (PYQ 2020 Sem1 Q4)',
 panels:{
  tt:{label:'S = 0: add X + Y + Z. S = 1: subtract X − Y − Z',html:'<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">S</th><th scope="col" class="sep">X</th><th scope="col">Y</th><th scope="col">Z</th><th scope="col" class="sep">F2</th><th scope="col">F1</th></tr></thead><tbody><tr data-hl="s0"><td>0</td><td class="sep">0</td><td>0</td><td>0</td><td class="sep" data-hl="f2">0</td><td data-hl="f1">0</td></tr><tr data-hl="s0"><td>0</td><td class="sep">0</td><td>0</td><td class="is-1">1</td><td class="sep" data-hl="f2">0</td><td class="is-1" data-hl="f1">1</td></tr><tr data-hl="s0"><td>0</td><td class="sep">0</td><td class="is-1">1</td><td>0</td><td class="sep" data-hl="f2">0</td><td class="is-1" data-hl="f1">1</td></tr><tr data-hl="s0"><td>0</td><td class="sep">0</td><td class="is-1">1</td><td class="is-1">1</td><td class="sep is-1" data-hl="f2">1</td><td data-hl="f1">0</td></tr><tr data-hl="s0"><td>0</td><td class="sep is-1">1</td><td>0</td><td>0</td><td class="sep" data-hl="f2">0</td><td class="is-1" data-hl="f1">1</td></tr><tr data-hl="s0 r-test"><td>0</td><td class="sep is-1">1</td><td>0</td><td class="is-1">1</td><td class="sep is-1" data-hl="f2">1</td><td data-hl="f1">0</td></tr><tr data-hl="s0"><td>0</td><td class="sep is-1">1</td><td class="is-1">1</td><td>0</td><td class="sep is-1" data-hl="f2">1</td><td data-hl="f1">0</td></tr><tr data-hl="s0"><td>0</td><td class="sep is-1">1</td><td class="is-1">1</td><td class="is-1">1</td><td class="sep is-1" data-hl="f2">1</td><td class="is-1" data-hl="f1">1</td></tr><tr data-hl="s1"><td class="is-1">1</td><td class="sep">0</td><td>0</td><td>0</td><td class="sep" data-hl="f2">0</td><td data-hl="f1">0</td></tr><tr data-hl="s1"><td class="is-1">1</td><td class="sep">0</td><td>0</td><td class="is-1">1</td><td class="sep is-1" data-hl="f2">1</td><td class="is-1" data-hl="f1">1</td></tr><tr data-hl="s1"><td class="is-1">1</td><td class="sep">0</td><td class="is-1">1</td><td>0</td><td class="sep is-1" data-hl="f2">1</td><td class="is-1" data-hl="f1">1</td></tr><tr data-hl="s1"><td class="is-1">1</td><td class="sep">0</td><td class="is-1">1</td><td class="is-1">1</td><td class="sep is-1" data-hl="f2">1</td><td data-hl="f1">0</td></tr><tr data-hl="s1"><td class="is-1">1</td><td class="sep is-1">1</td><td>0</td><td>0</td><td class="sep" data-hl="f2">0</td><td class="is-1" data-hl="f1">1</td></tr><tr data-hl="s1"><td class="is-1">1</td><td class="sep is-1">1</td><td>0</td><td class="is-1">1</td><td class="sep" data-hl="f2">0</td><td data-hl="f1">0</td></tr><tr data-hl="s1"><td class="is-1">1</td><td class="sep is-1">1</td><td class="is-1">1</td><td>0</td><td class="sep" data-hl="f2">0</td><td data-hl="f1">0</td></tr><tr data-hl="s1"><td class="is-1">1</td><td class="sep is-1">1</td><td class="is-1">1</td><td class="is-1">1</td><td class="sep is-1" data-hl="f2">1</td><td class="is-1" data-hl="f1">1</td></tr></tbody></table></div>'},
  kf2:{label:'K-map of F2',html:'<div class="kmap" style="grid-template-columns:auto repeat(4,auto)" role="img" aria-label="Karnaugh map of F2 with rows XY and columns ZS. Ones at cells 3, 5, 6, 7, 10, 12, 14 and 15, covered by the quad YZ and four pairs."><span class="kmap__corner">XY \\ ZS</span><span class="kmap__hd kmap__hd--col">00</span><span class="kmap__hd kmap__hd--col">01</span><span class="kmap__hd kmap__hd--col">11</span><span class="kmap__hd kmap__hd--col">10</span><span class="kmap__hd kmap__hd--row">00</span><span class="kcell is-0"><span class="mi">0</span>0</span><span class="kcell is-0"><span class="mi">1</span>0</span><span class="kcell is-1" data-hl="g-xnzs"><span class="mi">3</span>1</span><span class="kcell is-0"><span class="mi">2</span>0</span><span class="kmap__hd kmap__hd--row">01</span><span class="kcell is-0"><span class="mi">4</span>0</span><span class="kcell is-1" data-hl="g-xnys"><span class="mi">5</span>1</span><span class="kcell is-1" data-hl="g-yz g-xnys g-xnzs"><span class="mi">7</span>1</span><span class="kcell is-1" data-hl="g-yz"><span class="mi">6</span>1</span><span class="kmap__hd kmap__hd--row">11</span><span class="kcell is-1" data-hl="g-xys"><span class="mi">12</span>1</span><span class="kcell is-0"><span class="mi">13</span>0</span><span class="kcell is-1" data-hl="g-yz"><span class="mi">15</span>1</span><span class="kcell is-1" data-hl="g-yz g-xys g-xzs"><span class="mi">14</span>1</span><span class="kmap__hd kmap__hd--row">10</span><span class="kcell is-0"><span class="mi">8</span>0</span><span class="kcell is-0"><span class="mi">9</span>0</span><span class="kcell is-0"><span class="mi">11</span>0</span><span class="kcell is-1" data-hl="g-xzs"><span class="mi">10</span>1</span></div><ul class="bd-list"><li data-hl="g-yz">quad: YZ</li><li data-hl="g-xnys">pair: X\'YS</li><li data-hl="g-xnzs">pair: X\'ZS</li><li data-hl="g-xys">pair: XYS\'</li><li data-hl="g-xzs">pair: XZS\'</li></ul>'},
  kf1:{label:'K-map of F1',html:'<div class="kmap" style="grid-template-columns:auto repeat(4,auto)" role="img" aria-label="Karnaugh map of F1 with rows XY and columns ZS. Ones at cells 2, 3, 4, 5, 8, 9, 14 and 15, in four pairs that differ only in S."><span class="kmap__corner">XY \\ ZS</span><span class="kmap__hd kmap__hd--col">00</span><span class="kmap__hd kmap__hd--col">01</span><span class="kmap__hd kmap__hd--col">11</span><span class="kmap__hd kmap__hd--col">10</span><span class="kmap__hd kmap__hd--row">00</span><span class="kcell is-0"><span class="mi">0</span>0</span><span class="kcell is-0"><span class="mi">1</span>0</span><span class="kcell is-1" data-hl="f1-a"><span class="mi">3</span>1</span><span class="kcell is-1" data-hl="f1-a"><span class="mi">2</span>1</span><span class="kmap__hd kmap__hd--row">01</span><span class="kcell is-1" data-hl="f1-b"><span class="mi">4</span>1</span><span class="kcell is-1" data-hl="f1-b"><span class="mi">5</span>1</span><span class="kcell is-0"><span class="mi">7</span>0</span><span class="kcell is-0"><span class="mi">6</span>0</span><span class="kmap__hd kmap__hd--row">11</span><span class="kcell is-0"><span class="mi">12</span>0</span><span class="kcell is-0"><span class="mi">13</span>0</span><span class="kcell is-1" data-hl="f1-d"><span class="mi">15</span>1</span><span class="kcell is-1" data-hl="f1-d"><span class="mi">14</span>1</span><span class="kmap__hd kmap__hd--row">10</span><span class="kcell is-1" data-hl="f1-c"><span class="mi">8</span>1</span><span class="kcell is-1" data-hl="f1-c"><span class="mi">9</span>1</span><span class="kcell is-0"><span class="mi">11</span>0</span><span class="kcell is-0"><span class="mi">10</span>0</span></div><ul class="bd-list"><li data-hl="f1-a">pair: X\'Y\'Z</li><li data-hl="f1-b">pair: X\'YZ\'</li><li data-hl="f1-c">pair: XY\'Z\'</li><li data-hl="f1-d">pair: XYZ</li></ul>'},
  eq2:{label:'F2, carry or borrow',html:'<p class="bd-eq" data-hl="e-f2">F2 = XYS\' + XZS\' + X\'YS + X\'ZS + YZ</p><p class="bd-eq" data-hl="e-paper">Printed: X\'YS + X\'ZS + YZ + XYS\' (no XZS\')</p>'},
  eq1:{label:'F1, sum or difference',html:'<p class="bd-eq" data-hl="e-f1">F1 = X\'Y\'Z + X\'YZ\' + XY\'Z\' + XYZ = X ⊕ Y ⊕ Z</p>'},
  chk:{label:'Second method',html:'<p class="bd-eq" data-hl="chk-add">S = 0: F2 = XY + XZ + YZ</p><p class="bd-eq" data-hl="chk-sub">S = 1: F2 = X\'Y + X\'Z + YZ</p><p class="bd-eq" data-hl="chk-f2">F2 = YZ + (X ⊕ S)(Y + Z)</p>'}
 },
 steps:[
  {kind:'hook',label:'The question',show:['tt'],say:'This is PYQ 2020 Sem1 Q4. One circuit does two jobs: when the control input S is 0 it is a full adder, and when S is 1 it is a full subtractor. The inputs are X, Y and Z.'},
  {kind:'walk',label:'Add half',hl:['s0'],say:'Start with the top half, where S = 0. Here the circuit adds X + Y + Z, so F1 is the sum bit and F2 is the carry, which is 1 when at least two inputs are 1.'},
  {kind:'walk',label:'Subtract half',hl:['s1'],say:'In the bottom half, S = 1, so it works out X minus Y minus Z. F1 is the difference bit, and F2 is the borrow, which is 1 when Y + Z is bigger than X.'},
  {kind:'walk',label:'F1 column',hl:['f1'],say:'Look down the F1 column. The difference bit and the sum bit come out the same: both are 1 when an odd number of X, Y and Z are 1. So S makes no difference to F1.'},
  {kind:'walk',label:'F2: the quad',show:['kf2'],hl:['g-yz'],say:'Now the K-map for F2, with XY down the side and ZS across the top. The biggest group is the quad where Y = 1 and Z = 1, giving YZ. It works in both modes.'},
  {kind:'walk',label:'F2: subtract pairs',hl:['g-xnys','g-xnzs'],say:'Two pairs sit where S = 1. Cells 5 and 7 give X\'YS, and cells 3 and 7 give X\'ZS. Each one says: borrow when X is 0 and you take away a 1.'},
  {kind:'walk',label:'F2: add pairs',hl:['g-xys','g-xzs'],say:'Two more pairs sit where S = 0. Cells 12 and 14, wrapping round the row, give XYS\', and cells 10 and 14 give XZS\'. Each one says: carry when X is 1 and one more input is 1.'},
  {kind:'walk',label:'F2 equation',show:['kf2','eq2'],hl:['e-f2'],say:'Every 1 is now covered and every pair is needed, so F2 = XYS\' + XZS\' + X\'YS + X\'ZS + YZ. That is five terms.'},
  {kind:'walk',label:'The printed answer',hl:['e-paper','g-xzs'],say:'Careful here. The printed answer for this paper leaves out XZS\'. Without it, cell 10 on the K-map is a 1 that no group covers.'},
  {kind:'walk',label:'Test the missing term',show:['tt','eq2'],hl:['r-test','e-paper'],say:'Test that row: X = 1, Y = 0, Z = 1 and S = 0 means adding 1 + 0 + 1, which is two. That needs a carry, but the printed F2 gives 0, so XZS\' must stay.'},
  {kind:'walk',label:'F1 equation',show:['kf1','eq1'],hl:['f1-a','f1-b','f1-c','f1-d','e-f1'],say:'Now F1. Its 1s come in pairs that differ only in S, so S drops out, leaving four terms. That pattern is 1 for an odd number of 1s, so F1 = X XOR Y XOR Z.'},
  {kind:'walk',label:'Check F2 another way',show:['eq2','chk'],hl:['chk-add','chk-sub'],say:'A second method checks F2. Adding gives the carry XY + XZ + YZ. Subtracting gives the borrow X\'Y + X\'Z + YZ, which is the same with X flipped.'},
  {kind:'walk',label:'Both methods agree',hl:['chk-f2','e-f2'],say:'X is flipped exactly when S is 1, which XOR does, so F2 = YZ + (X XOR S)(Y + Z). Trying all 16 rows, this matches the five-term answer every time.'}
 ]},
/* ------------------------------------------------------------------ */
{id:'ex-pyq2012',title:'Exam: full adder on a MUX and a decoder (PYQ 2012 Sem2 Q3)',
 panels:{
  tt:{label:'Full adder truth table',html:'<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">m</th><th scope="col" class="sep">A</th><th scope="col">B</th><th scope="col">Cin</th><th scope="col" class="sep">Cout</th><th scope="col">S</th></tr></thead><tbody><tr data-hl="r0 ab0"><td>0</td><td class="sep">0</td><td>0</td><td>0</td><td class="sep" data-hl="co">0</td><td data-hl="s">0</td></tr><tr data-hl="r1 ab0 s-on"><td class="is-1">1</td><td class="sep">0</td><td>0</td><td class="is-1">1</td><td class="sep" data-hl="co">0</td><td class="is-1" data-hl="s">1</td></tr><tr data-hl="r2 ab1 s-on"><td>2</td><td class="sep">0</td><td class="is-1">1</td><td>0</td><td class="sep" data-hl="co">0</td><td class="is-1" data-hl="s">1</td></tr><tr data-hl="r3 ab1"><td>3</td><td class="sep">0</td><td class="is-1">1</td><td class="is-1">1</td><td class="sep is-1" data-hl="co">1</td><td data-hl="s">0</td></tr><tr data-hl="r4 ab2 s-on"><td>4</td><td class="sep is-1">1</td><td>0</td><td>0</td><td class="sep" data-hl="co">0</td><td class="is-1" data-hl="s">1</td></tr><tr data-hl="r5 ab2"><td>5</td><td class="sep is-1">1</td><td>0</td><td class="is-1">1</td><td class="sep is-1" data-hl="co">1</td><td data-hl="s">0</td></tr><tr data-hl="r6 ab3"><td>6</td><td class="sep is-1">1</td><td class="is-1">1</td><td>0</td><td class="sep is-1" data-hl="co">1</td><td data-hl="s">0</td></tr><tr data-hl="r7 ab3 s-on"><td>7</td><td class="sep is-1">1</td><td class="is-1">1</td><td class="is-1">1</td><td class="sep is-1" data-hl="co">1</td><td class="is-1" data-hl="s">1</td></tr></tbody></table></div>'},
  mux:{label:'Cout on a 4:1 MUX',html:'<svg class="dg" viewBox="0 0 340 240" role="img" aria-label="A 4:1 multiplexer with data inputs I0 = 0, I1 = Cin, I2 = Cin and I3 = 1, select lines A on S1 and B on S0, and output Cout.">\n<g data-hl="g-i0"><path class="dg-wire" d="M80 50H150"/><text x="72" y="55" text-anchor="end">0</text><text class="dg-small" x="156" y="55">I0</text></g>\n<g data-hl="g-i1"><path class="dg-wire" d="M80 90H150"/><text x="72" y="95" text-anchor="end">Cin</text><text class="dg-small" x="156" y="95">I1</text></g>\n<g data-hl="g-i2"><path class="dg-wire" d="M80 130H150"/><text x="72" y="135" text-anchor="end">Cin</text><text class="dg-small" x="156" y="135">I2</text></g>\n<g data-hl="g-i3"><path class="dg-wire" d="M80 170H150"/><text x="72" y="175" text-anchor="end">1</text><text class="dg-small" x="156" y="175">I3</text></g>\n<path class="dg-part" d="M150 20L220 50V170L150 200Z"/><text class="dg-small" x="196" y="115" text-anchor="middle">4:1</text>\n<g data-hl="g-sel"><path class="dg-wire" d="M165 194V218"/><path class="dg-wire" d="M205 177V218"/><text x="165" y="234" text-anchor="middle">A</text><text x="205" y="234" text-anchor="middle">B</text><text class="dg-small" x="171" y="214">S1</text><text class="dg-small" x="211" y="214">S0</text></g>\n<g data-hl="g-out"><path class="dg-wire" d="M220 110H270"/><text x="276" y="115">Cout</text></g></svg><p class="bd-eq" data-hl="e-mux">I0, I1, I2, I3 = 0, Cin, Cin, 1</p>'},
  dec:{label:'S on a 3-to-8 decoder',html:'<svg class="dg" viewBox="0 0 380 260" role="img" aria-label="A 3-to-8 decoder with inputs A, B and Cin. Outputs 1, 2, 4 and 7 are wired into one OR gate whose output is S; outputs 0, 3, 5 and 6 are unused.">\n<g data-hl="d-in"><path class="dg-wire" d="M44 80H90"/><path class="dg-wire" d="M44 130H90"/><path class="dg-wire" d="M44 180H90"/><text x="38" y="85" text-anchor="end">A</text><text x="38" y="135" text-anchor="end">B</text><text x="38" y="185" text-anchor="end">Cin</text></g>\n<rect class="dg-part" x="90" y="22" width="80" height="216"/><text class="dg-small" x="116" y="135" text-anchor="middle">3-to-8</text>\n<text class="dg-small" x="164" y="44" text-anchor="end">0</text><text class="dg-small" x="164" y="70" text-anchor="end">1</text><text class="dg-small" x="164" y="96" text-anchor="end">2</text><text class="dg-small" x="164" y="122" text-anchor="end">3</text><text class="dg-small" x="164" y="148" text-anchor="end">4</text><text class="dg-small" x="164" y="174" text-anchor="end">5</text><text class="dg-small" x="164" y="200" text-anchor="end">6</text><text class="dg-small" x="164" y="226" text-anchor="end">7</text>\n<path class="dg-wire" d="M170 40H182"/><path class="dg-wire" d="M170 118H182"/><path class="dg-wire" d="M170 170H182"/><path class="dg-wire" d="M170 196H182"/><g data-hl="d-m1"><path class="dg-wire" d="M170 66H255V112H277"/></g><g data-hl="d-m2"><path class="dg-wire" d="M170 92H240V128H284"/></g><g data-hl="d-m4"><path class="dg-wire" d="M170 144H225V152H284"/></g><g data-hl="d-m7"><path class="dg-wire" d="M170 222H232V168H277"/></g>\n<g data-hl="d-or"><path class="dg-part" d="M270 100Q292 140 270 180Q320 180 340 140Q320 100 270 100Z"/><path class="dg-wire" d="M340 140H360"/><text x="366" y="145">S</text></g></svg><p class="bd-eq" data-hl="e-dec">S = Σm(1, 2, 4, 7)</p>'},
  chk:{label:'Second method',html:'<p class="bd-eq" data-hl="c-mux">Cout = A\'B·Cin + AB\'·Cin + AB = AB + Cin(A ⊕ B)</p><p class="bd-eq" data-hl="c-dec">m1, m2, m4, m7: odd number of 1s = A ⊕ B ⊕ Cin</p>'}
 },
 steps:[
  {kind:'hook',label:'The question',show:['tt'],say:'This is PYQ 2012 Sem2 Q3. The truth table is a full adder, with inputs A, B and Cin and outputs S and Cout. You must build Cout from one 4:1 MUX and S from a decoder.'},
  {kind:'walk',label:'Read the wording',say:'One wording trap first. The paper says an 8:1 decoder, but decoders are named inputs to outputs, so it means a 3-to-8 decoder: three inputs and eight outputs.'},
  {kind:'walk',label:'I0',hl:['ab0'],say:'For the MUX, put A on the top select line, S1, and B on S0. Each data input then covers two rows that differ only in Cin. Rows 0 and 1 have Cout = 0, so I0 = 0.'},
  {kind:'walk',label:'I1',hl:['ab1'],say:'Rows 2 and 3, where A B = 01, give Cout = 0 and then 1. Cout simply copies Cin, so I1 = Cin.'},
  {kind:'walk',label:'I2',hl:['ab2'],say:'Rows 4 and 5, where A B = 10, also give 0 and then 1. So I2 = Cin as well.'},
  {kind:'walk',label:'I3',hl:['ab3'],say:'Rows 6 and 7, where A B = 11, give Cout = 1 both times, because 1 + 1 always carries. So I3 = 1.'},
  {kind:'walk',label:'The MUX',show:['mux'],hl:['g-i0','g-i1','g-i2','g-i3','e-mux'],say:'So the MUX gets 0, Cin, Cin and 1 on I0 to I3, with A and B on the select lines. No extra gates are needed at all.'},
  {kind:'walk',label:'S as minterms',show:['tt'],hl:['s-on'],say:'Now S. Read down the S column: it is 1 on rows 1, 2, 4 and 7. So S = Σm(1, 2, 4, 7).'},
  {kind:'walk',label:'Decoder inputs',show:['dec'],hl:['d-in'],say:'Feed A, B and Cin into the 3-to-8 decoder, with A on the top input as the most significant bit. Each output now goes to 1 for exactly one row of the table.'},
  {kind:'walk',label:'The OR gate',hl:['d-m1','d-m2','d-m4','d-m7','d-or','e-dec'],say:'Wire outputs 1, 2, 4 and 7 into one OR gate. Whichever of those rows is happening, its output is 1 and the OR gate passes it on, so the OR output is S.'},
  {kind:'walk',label:'Check the MUX',show:['mux','chk'],hl:['c-mux'],say:'Check the MUX by algebra. It gives A\'B·Cin + AB\'·Cin + AB, which tidies up to AB + Cin(A XOR B), the usual full adder carry. Trying all 8 rows agrees.'},
  {kind:'walk',label:'Check the decoder',show:['dec','chk'],hl:['c-dec'],say:'Check the decoder too. Rows 1, 2, 4 and 7 are exactly the rows with an odd number of 1s, and that is what A XOR B XOR Cin, the sum, means.'}
 ]},
/* ------------------------------------------------------------------ */
{id:'ex-pyq2018seg',title:'Exam: seven-segment L1 to L3 with OR, NOT and XOR (PYQ 2018 Sem1 Q4)',
 panels:{
  seg:{label:'Segments, L1 to L7 = a to g',html:'<svg class="dg" viewBox="0 0 200 216" role="img" aria-label="A seven-segment digit with segments L1 to L7 taken as a to g: L1 the top bar, L2 upper right, L3 lower right, L4 bottom, L5 lower left, L6 upper left and L7 the middle bar.">\n<g data-hl="sg1"><rect class="dg-part" x="56" y="22" width="68" height="12" rx="6"/><text x="90" y="15" text-anchor="middle">L1 (a)</text></g>\n<g data-hl="sg2"><rect class="dg-part" x="128" y="38" width="12" height="62" rx="6"/><text x="146" y="74">L2 (b)</text></g>\n<g data-hl="sg3"><rect class="dg-part" x="128" y="116" width="12" height="62" rx="6"/><text x="146" y="152">L3 (c)</text></g>\n<rect class="dg-part" x="56" y="182" width="68" height="12" rx="6"/><text class="dg-small" x="90" y="210" text-anchor="middle">L4 (d)</text>\n<rect class="dg-part" x="40" y="116" width="12" height="62" rx="6"/><text class="dg-small" x="34" y="152" text-anchor="end">L5 (e)</text>\n<rect class="dg-part" x="40" y="38" width="12" height="62" rx="6"/><text class="dg-small" x="34" y="74" text-anchor="end">L6 (f)</text>\n<rect class="dg-part" x="56" y="102" width="68" height="12" rx="6"/><text class="dg-small" x="90" y="134" text-anchor="middle">L7 (g)</text></svg>'},
  tt:{label:'BCD digit to segments',html:'<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">Digit</th><th scope="col" class="sep">A</th><th scope="col">B</th><th scope="col">C</th><th scope="col">D</th><th scope="col" class="sep">L1</th><th scope="col">L2</th><th scope="col">L3</th></tr></thead><tbody><tr data-hl="d0"><td>0</td><td class="sep">0</td><td>0</td><td>0</td><td>0</td><td class="sep is-1" data-hl="c1">1</td><td class="is-1" data-hl="c2">1</td><td class="is-1" data-hl="c3">1</td></tr><tr data-hl="d1"><td class="is-1">1</td><td class="sep">0</td><td>0</td><td>0</td><td class="is-1">1</td><td class="sep" data-hl="c1">0</td><td class="is-1" data-hl="c2">1</td><td class="is-1" data-hl="c3">1</td></tr><tr data-hl="d2"><td>2</td><td class="sep">0</td><td>0</td><td class="is-1">1</td><td>0</td><td class="sep is-1" data-hl="c1">1</td><td class="is-1" data-hl="c2">1</td><td data-hl="c3">0</td></tr><tr data-hl="d3"><td>3</td><td class="sep">0</td><td>0</td><td class="is-1">1</td><td class="is-1">1</td><td class="sep is-1" data-hl="c1">1</td><td class="is-1" data-hl="c2">1</td><td class="is-1" data-hl="c3">1</td></tr><tr data-hl="d4"><td>4</td><td class="sep">0</td><td class="is-1">1</td><td>0</td><td>0</td><td class="sep" data-hl="c1">0</td><td class="is-1" data-hl="c2">1</td><td class="is-1" data-hl="c3">1</td></tr><tr data-hl="d5"><td>5</td><td class="sep">0</td><td class="is-1">1</td><td>0</td><td class="is-1">1</td><td class="sep is-1" data-hl="c1">1</td><td data-hl="c2">0</td><td class="is-1" data-hl="c3">1</td></tr><tr data-hl="d6"><td>6</td><td class="sep">0</td><td class="is-1">1</td><td class="is-1">1</td><td>0</td><td class="sep is-1" data-hl="c1">1</td><td data-hl="c2">0</td><td class="is-1" data-hl="c3">1</td></tr><tr data-hl="d7"><td>7</td><td class="sep">0</td><td class="is-1">1</td><td class="is-1">1</td><td class="is-1">1</td><td class="sep is-1" data-hl="c1">1</td><td class="is-1" data-hl="c2">1</td><td class="is-1" data-hl="c3">1</td></tr><tr data-hl="d8"><td>8</td><td class="sep is-1">1</td><td>0</td><td>0</td><td>0</td><td class="sep is-1" data-hl="c1">1</td><td class="is-1" data-hl="c2">1</td><td class="is-1" data-hl="c3">1</td></tr><tr data-hl="d9"><td>9</td><td class="sep is-1">1</td><td>0</td><td>0</td><td class="is-1">1</td><td class="sep is-1" data-hl="c1">1</td><td class="is-1" data-hl="c2">1</td><td class="is-1" data-hl="c3">1</td></tr><tr data-hl="dx"><td>10 to 15</td><td class="sep" colspan="4">1010 to 1111</td><td class="sep" data-hl="c1">X</td><td data-hl="c2">X</td><td data-hl="c3">X</td></tr></tbody></table></div>'},
  k1:{label:'K-map of L1',html:'<div class="kmap" style="grid-template-columns:auto repeat(4,auto)" role="img" aria-label="Karnaugh map of L1 with rows AB and columns CD. Zeros at cells 1 and 4, don\'t-cares at 10 to 15, covered by octets A and C, the quad BD and the four corners B\'D\'."><span class="kmap__corner">AB \\ CD</span><span class="kmap__hd kmap__hd--col">00</span><span class="kmap__hd kmap__hd--col">01</span><span class="kmap__hd kmap__hd--col">11</span><span class="kmap__hd kmap__hd--col">10</span><span class="kmap__hd kmap__hd--row">00</span><span class="kcell is-1" data-hl="k1-bndn"><span class="mi">0</span>1</span><span class="kcell is-0"><span class="mi">1</span>0</span><span class="kcell is-1" data-hl="k1-c"><span class="mi">3</span>1</span><span class="kcell is-1" data-hl="k1-c k1-bndn"><span class="mi">2</span>1</span><span class="kmap__hd kmap__hd--row">01</span><span class="kcell is-0"><span class="mi">4</span>0</span><span class="kcell is-1" data-hl="k1-bd"><span class="mi">5</span>1</span><span class="kcell is-1" data-hl="k1-c k1-bd"><span class="mi">7</span>1</span><span class="kcell is-1" data-hl="k1-c"><span class="mi">6</span>1</span><span class="kmap__hd kmap__hd--row">11</span><span class="kcell is-x" data-hl="k1-a"><span class="mi">12</span>X</span><span class="kcell is-x" data-hl="k1-a k1-bd"><span class="mi">13</span>X</span><span class="kcell is-x" data-hl="k1-a k1-c k1-bd"><span class="mi">15</span>X</span><span class="kcell is-x" data-hl="k1-a k1-c"><span class="mi">14</span>X</span><span class="kmap__hd kmap__hd--row">10</span><span class="kcell is-1" data-hl="k1-a k1-bndn"><span class="mi">8</span>1</span><span class="kcell is-1" data-hl="k1-a"><span class="mi">9</span>1</span><span class="kcell is-x" data-hl="k1-a k1-c"><span class="mi">11</span>X</span><span class="kcell is-x" data-hl="k1-a k1-c k1-bndn"><span class="mi">10</span>X</span></div><ul class="bd-list"><li data-hl="k1-a">octet: A</li><li data-hl="k1-c">octet: C</li><li data-hl="k1-bd">quad: BD</li><li data-hl="k1-bndn">corners: B\'D\'</li></ul>'},
  k2:{label:'K-map of L2',html:'<div class="kmap" style="grid-template-columns:auto repeat(4,auto)" role="img" aria-label="Karnaugh map of L2 with rows AB and columns CD. Zeros at cells 5 and 6, don\'t-cares at 10 to 15, covered by the octet B\' and the quads C\'D\' and CD."><span class="kmap__corner">AB \\ CD</span><span class="kmap__hd kmap__hd--col">00</span><span class="kmap__hd kmap__hd--col">01</span><span class="kmap__hd kmap__hd--col">11</span><span class="kmap__hd kmap__hd--col">10</span><span class="kmap__hd kmap__hd--row">00</span><span class="kcell is-1" data-hl="k2-bn k2-cndn"><span class="mi">0</span>1</span><span class="kcell is-1" data-hl="k2-bn"><span class="mi">1</span>1</span><span class="kcell is-1" data-hl="k2-bn k2-cd"><span class="mi">3</span>1</span><span class="kcell is-1" data-hl="k2-bn"><span class="mi">2</span>1</span><span class="kmap__hd kmap__hd--row">01</span><span class="kcell is-1" data-hl="k2-cndn"><span class="mi">4</span>1</span><span class="kcell is-0"><span class="mi">5</span>0</span><span class="kcell is-1" data-hl="k2-cd"><span class="mi">7</span>1</span><span class="kcell is-0"><span class="mi">6</span>0</span><span class="kmap__hd kmap__hd--row">11</span><span class="kcell is-x" data-hl="k2-cndn"><span class="mi">12</span>X</span><span class="kcell is-x"><span class="mi">13</span>X</span><span class="kcell is-x" data-hl="k2-cd"><span class="mi">15</span>X</span><span class="kcell is-x"><span class="mi">14</span>X</span><span class="kmap__hd kmap__hd--row">10</span><span class="kcell is-1" data-hl="k2-bn k2-cndn"><span class="mi">8</span>1</span><span class="kcell is-1" data-hl="k2-bn"><span class="mi">9</span>1</span><span class="kcell is-x" data-hl="k2-bn k2-cd"><span class="mi">11</span>X</span><span class="kcell is-x" data-hl="k2-bn"><span class="mi">10</span>X</span></div><ul class="bd-list"><li data-hl="k2-bn">octet: B\'</li><li data-hl="k2-cndn">quad: C\'D\'</li><li data-hl="k2-cd">quad: CD</li></ul>'},
  k3:{label:'K-map of L3',html:'<div class="kmap" style="grid-template-columns:auto repeat(4,auto)" role="img" aria-label="Karnaugh map of L3 with rows AB and columns CD. A single zero at cell 2, don\'t-cares at 10 to 15, covered by the octets B, C\' and D."><span class="kmap__corner">AB \\ CD</span><span class="kmap__hd kmap__hd--col">00</span><span class="kmap__hd kmap__hd--col">01</span><span class="kmap__hd kmap__hd--col">11</span><span class="kmap__hd kmap__hd--col">10</span><span class="kmap__hd kmap__hd--row">00</span><span class="kcell is-1" data-hl="k3-cn"><span class="mi">0</span>1</span><span class="kcell is-1" data-hl="k3-cn k3-d"><span class="mi">1</span>1</span><span class="kcell is-1" data-hl="k3-d"><span class="mi">3</span>1</span><span class="kcell is-0"><span class="mi">2</span>0</span><span class="kmap__hd kmap__hd--row">01</span><span class="kcell is-1" data-hl="k3-b k3-cn"><span class="mi">4</span>1</span><span class="kcell is-1" data-hl="k3-b k3-cn k3-d"><span class="mi">5</span>1</span><span class="kcell is-1" data-hl="k3-b k3-d"><span class="mi">7</span>1</span><span class="kcell is-1" data-hl="k3-b"><span class="mi">6</span>1</span><span class="kmap__hd kmap__hd--row">11</span><span class="kcell is-x" data-hl="k3-b k3-cn"><span class="mi">12</span>X</span><span class="kcell is-x" data-hl="k3-b k3-cn k3-d"><span class="mi">13</span>X</span><span class="kcell is-x" data-hl="k3-b k3-d"><span class="mi">15</span>X</span><span class="kcell is-x" data-hl="k3-b"><span class="mi">14</span>X</span><span class="kmap__hd kmap__hd--row">10</span><span class="kcell is-1" data-hl="k3-cn"><span class="mi">8</span>1</span><span class="kcell is-1" data-hl="k3-cn k3-d"><span class="mi">9</span>1</span><span class="kcell is-x" data-hl="k3-d"><span class="mi">11</span>X</span><span class="kcell is-x"><span class="mi">10</span>X</span></div><ul class="bd-list"><li data-hl="k3-b">octet: B</li><li data-hl="k3-cn">octet: C\'</li><li data-hl="k3-d">octet: D</li></ul>'},
  eq:{label:'Using only OR, NOT and XOR',html:'<p class="bd-eq" data-hl="e1">L1 = A + C + BD + B\'D\' = A + C + (B ⊕ D)\'</p><p class="bd-eq" data-hl="e2">L2 = B\' + C\'D\' + CD = B\' + (C ⊕ D)\'</p><p class="bd-eq" data-hl="e3">L3 = B + C\' + D</p>'}
 },
 steps:[
  {kind:'hook',label:'The question',show:['seg','tt'],say:'This is PYQ 2018 Sem1 Q4. A BCD digit ABCD, with A as the most significant bit, drives a seven-segment display. You must build segments L1, L2 and L3 using only OR, NOT and XOR gates.'},
  {kind:'walk',label:'Which segment is which',hl:['sg1','sg2','sg3'],say:'The paper\'s figure is missing from our copy, so we use the usual order: L1 to L7 are segments a to g. That makes L1 the top bar, L2 the upper right and L3 the lower right.'},
  {kind:'walk',label:'The L1 column',hl:['c1','dx'],say:'Fill the table by picturing each digit. L1, the top bar, is lit for every digit except 1 and 4. Codes 10 to 15 are not BCD, so every output there is a don\'t-care, written X.'},
  {kind:'walk',label:'The L2 column',hl:['c2'],say:'L2, the upper right bar, is lit for every digit except 5 and 6. Picture a 5 or a 6 and you will see that corner is empty.'},
  {kind:'walk',label:'The L3 column',hl:['c3'],say:'L3, the lower right bar, is lit for every digit except 2. The 2 is the only digit whose lower right corner is empty.'},
  {kind:'walk',label:'L1: two octets',show:['k1'],hl:['k1-a','k1-c'],say:'Now the K-map for L1, using each X as a 1 wherever that helps. The bottom two rows, where A = 1, form an octet giving A. The right two columns, where C = 1, form an octet giving C.'},
  {kind:'walk',label:'L1: quad and corners',hl:['k1-bd','k1-bndn'],say:'Cells 0 and 5 are still uncovered. Cell 5 joins the middle square of four, giving BD, and cell 0 joins the four corners, giving B\'D\'. So L1 = A + C + BD + B\'D\'.'},
  {kind:'walk',label:'L1 without AND',show:['k1','eq'],hl:['e1'],say:'We have no AND gates, so look again at BD + B\'D\'. It is 1 exactly when B and D are equal, which is NOT (B XOR D). So L1 = A + C + (B XOR D)\'.'},
  {kind:'walk',label:'L2: K-map',show:['k2','eq'],hl:['k2-bn','k2-cndn','k2-cd'],say:'For L2, the top and bottom rows, where B = 0, wrap round into an octet giving B\'. The first column gives C\'D\' and the third column gives CD, so L2 = B\' + C\'D\' + CD.'},
  {kind:'walk',label:'L2 without AND',hl:['e2'],say:'Same trick again: C\'D\' + CD is 1 when C and D are equal, which is NOT (C XOR D). So L2 = B\' + (C XOR D)\', built from two NOT gates, one XOR and one OR.'},
  {kind:'walk',label:'L3',show:['k3','eq'],hl:['k3-b','k3-cn','k3-d','e3'],say:'L3 has a single 0, at cell 2, so three octets cover everything else: B, C\' and D. L3 = B + C\' + D, which already uses only OR and NOT.'},
  {kind:'walk',label:'Check every digit',show:['tt','eq'],hl:['d2','e3'],say:'Check a digit by hand. For 2, which is 0010, L3 = 0 + 0 + 0 = 0, so the lower right stays dark, as it should. Testing all ten digits the same way matches the table.'}
 ]},
/* ------------------------------------------------------------------ */
{id:'ex-xs3',title:'Exam: BCD to Excess-3 converter',
 panels:{
  tt:{label:'BCD ABCD to Excess-3 wxyz (digit + 3)',html:'<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">Digit</th><th scope="col" class="sep">A</th><th scope="col">B</th><th scope="col">C</th><th scope="col">D</th><th scope="col" class="sep">w</th><th scope="col">x</th><th scope="col">y</th><th scope="col">z</th></tr></thead><tbody><tr data-hl="d0"><td>0</td><td class="sep">0</td><td>0</td><td>0</td><td>0</td><td class="sep" data-hl="cw">0</td><td data-hl="cx">0</td><td class="is-1" data-hl="cy">1</td><td class="is-1" data-hl="cz">1</td></tr><tr data-hl="d1"><td class="is-1">1</td><td class="sep">0</td><td>0</td><td>0</td><td class="is-1">1</td><td class="sep" data-hl="cw">0</td><td class="is-1" data-hl="cx">1</td><td data-hl="cy">0</td><td data-hl="cz">0</td></tr><tr data-hl="d2"><td>2</td><td class="sep">0</td><td>0</td><td class="is-1">1</td><td>0</td><td class="sep" data-hl="cw">0</td><td class="is-1" data-hl="cx">1</td><td data-hl="cy">0</td><td class="is-1" data-hl="cz">1</td></tr><tr data-hl="d3"><td>3</td><td class="sep">0</td><td>0</td><td class="is-1">1</td><td class="is-1">1</td><td class="sep" data-hl="cw">0</td><td class="is-1" data-hl="cx">1</td><td class="is-1" data-hl="cy">1</td><td data-hl="cz">0</td></tr><tr data-hl="d4"><td>4</td><td class="sep">0</td><td class="is-1">1</td><td>0</td><td>0</td><td class="sep" data-hl="cw">0</td><td class="is-1" data-hl="cx">1</td><td class="is-1" data-hl="cy">1</td><td class="is-1" data-hl="cz">1</td></tr><tr data-hl="d5"><td>5</td><td class="sep">0</td><td class="is-1">1</td><td>0</td><td class="is-1">1</td><td class="sep is-1" data-hl="cw">1</td><td data-hl="cx">0</td><td data-hl="cy">0</td><td data-hl="cz">0</td></tr><tr data-hl="d6"><td>6</td><td class="sep">0</td><td class="is-1">1</td><td class="is-1">1</td><td>0</td><td class="sep is-1" data-hl="cw">1</td><td data-hl="cx">0</td><td data-hl="cy">0</td><td class="is-1" data-hl="cz">1</td></tr><tr data-hl="d7"><td>7</td><td class="sep">0</td><td class="is-1">1</td><td class="is-1">1</td><td class="is-1">1</td><td class="sep is-1" data-hl="cw">1</td><td data-hl="cx">0</td><td class="is-1" data-hl="cy">1</td><td data-hl="cz">0</td></tr><tr data-hl="d8"><td>8</td><td class="sep is-1">1</td><td>0</td><td>0</td><td>0</td><td class="sep is-1" data-hl="cw">1</td><td data-hl="cx">0</td><td class="is-1" data-hl="cy">1</td><td class="is-1" data-hl="cz">1</td></tr><tr data-hl="d9"><td>9</td><td class="sep is-1">1</td><td>0</td><td>0</td><td class="is-1">1</td><td class="sep is-1" data-hl="cw">1</td><td class="is-1" data-hl="cx">1</td><td data-hl="cy">0</td><td data-hl="cz">0</td></tr><tr data-hl="dx"><td>10 to 15</td><td class="sep" colspan="4">1010 to 1111</td><td class="sep">X</td><td>X</td><td>X</td><td>X</td></tr></tbody></table></div>'},
  kw:{label:'K-map of w',html:'<div class="kmap" style="grid-template-columns:auto repeat(4,auto)" role="img" aria-label="Karnaugh map of w with rows AB and columns CD. Ones at cells 5 to 9, don\'t-cares at 10 to 15, covered by the octet A and the quads BC and BD."><span class="kmap__corner">AB \\ CD</span><span class="kmap__hd kmap__hd--col">00</span><span class="kmap__hd kmap__hd--col">01</span><span class="kmap__hd kmap__hd--col">11</span><span class="kmap__hd kmap__hd--col">10</span><span class="kmap__hd kmap__hd--row">00</span><span class="kcell is-0"><span class="mi">0</span>0</span><span class="kcell is-0"><span class="mi">1</span>0</span><span class="kcell is-0"><span class="mi">3</span>0</span><span class="kcell is-0"><span class="mi">2</span>0</span><span class="kmap__hd kmap__hd--row">01</span><span class="kcell is-0"><span class="mi">4</span>0</span><span class="kcell is-1" data-hl="kw-bd"><span class="mi">5</span>1</span><span class="kcell is-1" data-hl="kw-bc kw-bd"><span class="mi">7</span>1</span><span class="kcell is-1" data-hl="kw-bc"><span class="mi">6</span>1</span><span class="kmap__hd kmap__hd--row">11</span><span class="kcell is-x" data-hl="kw-a"><span class="mi">12</span>X</span><span class="kcell is-x" data-hl="kw-a kw-bd"><span class="mi">13</span>X</span><span class="kcell is-x" data-hl="kw-a kw-bc kw-bd"><span class="mi">15</span>X</span><span class="kcell is-x" data-hl="kw-a kw-bc"><span class="mi">14</span>X</span><span class="kmap__hd kmap__hd--row">10</span><span class="kcell is-1" data-hl="kw-a"><span class="mi">8</span>1</span><span class="kcell is-1" data-hl="kw-a"><span class="mi">9</span>1</span><span class="kcell is-x" data-hl="kw-a"><span class="mi">11</span>X</span><span class="kcell is-x" data-hl="kw-a"><span class="mi">10</span>X</span></div><ul class="bd-list"><li data-hl="kw-a">octet: A</li><li data-hl="kw-bc">quad: BC</li><li data-hl="kw-bd">quad: BD</li></ul>'},
  kx:{label:'K-map of x',html:'<div class="kmap" style="grid-template-columns:auto repeat(4,auto)" role="img" aria-label="Karnaugh map of x with rows AB and columns CD. Ones at cells 1, 2, 3, 4 and 9, don\'t-cares at 10 to 15, covered by the quads B\'C and B\'D and the pair BC\'D\'."><span class="kmap__corner">AB \\ CD</span><span class="kmap__hd kmap__hd--col">00</span><span class="kmap__hd kmap__hd--col">01</span><span class="kmap__hd kmap__hd--col">11</span><span class="kmap__hd kmap__hd--col">10</span><span class="kmap__hd kmap__hd--row">00</span><span class="kcell is-0"><span class="mi">0</span>0</span><span class="kcell is-1" data-hl="kx-bnd"><span class="mi">1</span>1</span><span class="kcell is-1" data-hl="kx-bnc kx-bnd"><span class="mi">3</span>1</span><span class="kcell is-1" data-hl="kx-bnc"><span class="mi">2</span>1</span><span class="kmap__hd kmap__hd--row">01</span><span class="kcell is-1" data-hl="kx-bcndn"><span class="mi">4</span>1</span><span class="kcell is-0"><span class="mi">5</span>0</span><span class="kcell is-0"><span class="mi">7</span>0</span><span class="kcell is-0"><span class="mi">6</span>0</span><span class="kmap__hd kmap__hd--row">11</span><span class="kcell is-x" data-hl="kx-bcndn"><span class="mi">12</span>X</span><span class="kcell is-x"><span class="mi">13</span>X</span><span class="kcell is-x"><span class="mi">15</span>X</span><span class="kcell is-x"><span class="mi">14</span>X</span><span class="kmap__hd kmap__hd--row">10</span><span class="kcell is-0"><span class="mi">8</span>0</span><span class="kcell is-1" data-hl="kx-bnd"><span class="mi">9</span>1</span><span class="kcell is-x" data-hl="kx-bnc kx-bnd"><span class="mi">11</span>X</span><span class="kcell is-x" data-hl="kx-bnc"><span class="mi">10</span>X</span></div><ul class="bd-list"><li data-hl="kx-bnc">quad: B\'C</li><li data-hl="kx-bnd">quad: B\'D</li><li data-hl="kx-bcndn">pair: BC\'D\'</li></ul>'},
  ky:{label:'K-map of y',html:'<div class="kmap" style="grid-template-columns:auto repeat(4,auto)" role="img" aria-label="Karnaugh map of y with rows AB and columns CD. Ones at cells 0, 3, 4, 7 and 8, don\'t-cares at 10 to 15, covered by the quads CD and C\'D\'."><span class="kmap__corner">AB \\ CD</span><span class="kmap__hd kmap__hd--col">00</span><span class="kmap__hd kmap__hd--col">01</span><span class="kmap__hd kmap__hd--col">11</span><span class="kmap__hd kmap__hd--col">10</span><span class="kmap__hd kmap__hd--row">00</span><span class="kcell is-1" data-hl="ky-cndn"><span class="mi">0</span>1</span><span class="kcell is-0"><span class="mi">1</span>0</span><span class="kcell is-1" data-hl="ky-cd"><span class="mi">3</span>1</span><span class="kcell is-0"><span class="mi">2</span>0</span><span class="kmap__hd kmap__hd--row">01</span><span class="kcell is-1" data-hl="ky-cndn"><span class="mi">4</span>1</span><span class="kcell is-0"><span class="mi">5</span>0</span><span class="kcell is-1" data-hl="ky-cd"><span class="mi">7</span>1</span><span class="kcell is-0"><span class="mi">6</span>0</span><span class="kmap__hd kmap__hd--row">11</span><span class="kcell is-x" data-hl="ky-cndn"><span class="mi">12</span>X</span><span class="kcell is-x"><span class="mi">13</span>X</span><span class="kcell is-x" data-hl="ky-cd"><span class="mi">15</span>X</span><span class="kcell is-x"><span class="mi">14</span>X</span><span class="kmap__hd kmap__hd--row">10</span><span class="kcell is-1" data-hl="ky-cndn"><span class="mi">8</span>1</span><span class="kcell is-0"><span class="mi">9</span>0</span><span class="kcell is-x" data-hl="ky-cd"><span class="mi">11</span>X</span><span class="kcell is-x"><span class="mi">10</span>X</span></div><ul class="bd-list"><li data-hl="ky-cd">quad: CD</li><li data-hl="ky-cndn">quad: C\'D\'</li></ul>'},
  kz:{label:'K-map of z',html:'<div class="kmap" style="grid-template-columns:auto repeat(4,auto)" role="img" aria-label="Karnaugh map of z with rows AB and columns CD. Ones at the even cells, covered by the octet D\'."><span class="kmap__corner">AB \\ CD</span><span class="kmap__hd kmap__hd--col">00</span><span class="kmap__hd kmap__hd--col">01</span><span class="kmap__hd kmap__hd--col">11</span><span class="kmap__hd kmap__hd--col">10</span><span class="kmap__hd kmap__hd--row">00</span><span class="kcell is-1" data-hl="kz-dn"><span class="mi">0</span>1</span><span class="kcell is-0"><span class="mi">1</span>0</span><span class="kcell is-0"><span class="mi">3</span>0</span><span class="kcell is-1" data-hl="kz-dn"><span class="mi">2</span>1</span><span class="kmap__hd kmap__hd--row">01</span><span class="kcell is-1" data-hl="kz-dn"><span class="mi">4</span>1</span><span class="kcell is-0"><span class="mi">5</span>0</span><span class="kcell is-0"><span class="mi">7</span>0</span><span class="kcell is-1" data-hl="kz-dn"><span class="mi">6</span>1</span><span class="kmap__hd kmap__hd--row">11</span><span class="kcell is-x" data-hl="kz-dn"><span class="mi">12</span>X</span><span class="kcell is-x"><span class="mi">13</span>X</span><span class="kcell is-x"><span class="mi">15</span>X</span><span class="kcell is-x" data-hl="kz-dn"><span class="mi">14</span>X</span><span class="kmap__hd kmap__hd--row">10</span><span class="kcell is-1" data-hl="kz-dn"><span class="mi">8</span>1</span><span class="kcell is-0"><span class="mi">9</span>0</span><span class="kcell is-x"><span class="mi">11</span>X</span><span class="kcell is-x" data-hl="kz-dn"><span class="mi">10</span>X</span></div><ul class="bd-list"><li data-hl="kz-dn">octet: D\'</li></ul>'},
  eq:{label:'Excess-3 equations',html:'<p class="bd-eq" data-hl="e-w">w = A + BC + BD</p><p class="bd-eq" data-hl="e-x">x = B\'C + B\'D + BC\'D\'</p><p class="bd-eq" data-hl="e-y">y = CD + C\'D\'</p><p class="bd-eq" data-hl="e-z">z = D\'</p><p class="bd-eq" data-hl="e-6">6 = 0110: w x y z = 1 0 0 1 = 9</p>'}
 },
 steps:[
  {kind:'hook',label:'The question',show:['tt'],say:'Excess-3 code writes each decimal digit as the digit plus 3, in four bits. For example, 5 becomes 8, which is 1000. Let us design the converter from a BCD digit ABCD to Excess-3 wxyz.'},
  {kind:'walk',label:'The table',hl:['d0','d9','dx'],say:'Fill the table by adding 3 to every digit: 0 becomes 0011 and 9 becomes 1100. Codes 10 to 15 never appear in BCD, so their outputs are don\'t-cares.'},
  {kind:'walk',label:'w',show:['kw','eq'],hl:['kw-a','kw-bc','kw-bd','e-w'],say:'K-map for w: it is 1 for digits 5 to 9. The bottom two rows give the octet A, and with the Xs, two quads give BC and BD. So w = A + BC + BD.'},
  {kind:'walk',label:'x: two quads',show:['kx','eq'],hl:['kx-bnc','kx-bnd'],say:'K-map for x: it is 1 for digits 1 to 4 and for 9. With the Xs, cells where B = 0 and C = 1 give B\'C, and cells where B = 0 and D = 1 give B\'D.'},
  {kind:'walk',label:'x: the last pair',hl:['kx-bcndn','e-x'],say:'That leaves cell 4, which is 0100. It pairs with the X in cell 12 to give BC\'D\'. So x = B\'C + B\'D + BC\'D\'.'},
  {kind:'walk',label:'y',show:['ky','eq'],hl:['ky-cd','ky-cndn','e-y'],say:'K-map for y: it is 1 for digits 0, 3, 4, 7 and 8. The column CD = 11 gives CD and the column CD = 00 gives C\'D\', so y = CD + C\'D\'.'},
  {kind:'walk',label:'z',show:['kz','eq'],hl:['kz-dn','e-z'],say:'K-map for z: it is 1 for the even digits 0, 2, 4, 6 and 8, which are exactly the codes with D = 0. So z = D\', just one NOT gate.'},
  {kind:'walk',label:'Check a digit',show:['tt','eq'],hl:['d6','e-6'],say:'Now check with a digit. Take 6, which is 0110: w = 0 + 1 + 0 = 1, x = 0 + 0 + 0 = 0, y = 0 + 0 = 0 and z = 1.'},
  {kind:'walk',label:'Both methods agree',hl:['e-6'],say:'That gives 1001, which is 9, and 6 plus 3 is indeed 9. Trying all ten digits the same way matches the table every time.'}
 ]}
]});
