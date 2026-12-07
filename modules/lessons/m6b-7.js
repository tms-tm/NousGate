/* Module 6B lesson, part 7: registers and shift registers (PYQ 2020 Sem1 Q3), the ripple (asynchronous) counter,
   and the synchronous counter with an up/down input.
   Format: see DESIGN.md, "Teacher-led lessons". Every bubble is 1 to 3 full sentences, 40 words or fewer. */
NG.lesson('m6b',{order:7,concepts:[

/* ------------------------------------------------------------------ */
{id:'registers',title:'Registers and shift registers',
 panels:{
  reg:{label:'A 4-bit register: parallel load',html:`<svg class="dg" viewBox="0 0 400 185" role="img" aria-label="A 4-bit register: four D flip-flops side by side. Each has its own data input, D3 to D0, at the top and its own output, Q3 to Q0, at the bottom. One clock line runs to all four.">
<g data-hl="r-d"><path class="dg-wire" d="M68 18V40M158 18V40M248 18V40M338 18V40"/><text class="dg-small" x="68" y="13" text-anchor="middle">D3</text><text class="dg-small" x="158" y="13" text-anchor="middle">D2</text><text class="dg-small" x="248" y="13" text-anchor="middle">D1</text><text class="dg-small" x="338" y="13" text-anchor="middle">D0</text></g>
<g data-hl="r-ff"><rect class="dg-part" x="40" y="40" width="56" height="70"/><rect class="dg-part" x="130" y="40" width="56" height="70"/><rect class="dg-part" x="220" y="40" width="56" height="70"/><rect class="dg-part" x="310" y="40" width="56" height="70"/>
<text class="dg-small" x="68" y="58" text-anchor="middle">D</text><text class="dg-small" x="158" y="58" text-anchor="middle">D</text><text class="dg-small" x="248" y="58" text-anchor="middle">D</text><text class="dg-small" x="338" y="58" text-anchor="middle">D</text>
<text class="dg-small" x="82" y="104" text-anchor="middle">Q</text><text class="dg-small" x="172" y="104" text-anchor="middle">Q</text><text class="dg-small" x="262" y="104" text-anchor="middle">Q</text><text class="dg-small" x="352" y="104" text-anchor="middle">Q</text>
<path class="dg-part" d="M46 110L53 101L60 110ZM136 110L143 101L150 110ZM226 110L233 101L240 110ZM316 110L323 101L330 110Z"/></g>
<g data-hl="r-q"><path class="dg-wire" d="M82 110V172M172 110V172M262 110V172M352 110V172"/><text class="dg-small" x="87" y="172">Q3</text><text class="dg-small" x="177" y="172">Q2</text><text class="dg-small" x="267" y="172">Q1</text><text class="dg-small" x="357" y="172">Q0</text></g>
<g data-hl="r-clk"><path class="dg-wire" d="M4 145H323M53 145V110M143 145V110M233 145V110M323 145V110"/><circle class="dg-node" cx="53" cy="145" r="4"/><circle class="dg-node" cx="143" cy="145" r="4"/><circle class="dg-node" cx="233" cy="145" r="4"/><text class="dg-small" x="4" y="138">CLK</text></g></svg>`},
  chain:{label:'A 4-bit shift register: each Q feeds the next D',html:`<svg class="dg" viewBox="0 0 400 150" role="img" aria-label="Four D flip-flops QA, QB, QC and QD in a chain. Serial data enters the D input of QA, each Q output feeds the D input of the next flip-flop, and QD gives the serial output. One clock line runs to all four.">
<g data-hl="c-ff"><rect class="dg-part" x="40" y="30" width="56" height="70"/><rect class="dg-part" x="130" y="30" width="56" height="70"/><rect class="dg-part" x="220" y="30" width="56" height="70"/><rect class="dg-part" x="310" y="30" width="56" height="70"/>
<text class="dg-small" x="45" y="55">D</text><text class="dg-small" x="135" y="55">D</text><text class="dg-small" x="225" y="55">D</text><text class="dg-small" x="315" y="55">D</text>
<text class="dg-small" x="91" y="55" text-anchor="end">Q</text><text class="dg-small" x="181" y="55" text-anchor="end">Q</text><text class="dg-small" x="271" y="55" text-anchor="end">Q</text><text class="dg-small" x="361" y="55" text-anchor="end">Q</text>
<text x="68" y="82" text-anchor="middle">QA</text><text x="158" y="82" text-anchor="middle">QB</text><text x="248" y="82" text-anchor="middle">QC</text><text x="338" y="82" text-anchor="middle">QD</text>
<path class="dg-part" d="M60 100L68 91L76 100ZM150 100L158 91L166 100ZM240 100L248 91L256 100ZM330 100L338 91L346 100Z"/></g>
<g data-hl="c-in"><path class="dg-wire" d="M4 50H40"/><text class="dg-small" x="4" y="42">in</text></g>
<g data-hl="c-link"><path class="dg-wire" d="M96 50H130M186 50H220M276 50H310"/></g>
<g data-hl="c-out"><path class="dg-wire" d="M366 50H396"/><text class="dg-small" x="396" y="42" text-anchor="end">out</text></g>
<g data-hl="c-clk"><path class="dg-wire" d="M4 125H338M68 125V100M158 125V100M248 125V100M338 125V100"/><circle class="dg-node" cx="68" cy="125" r="4"/><circle class="dg-node" cx="158" cy="125" r="4"/><circle class="dg-node" cx="248" cy="125" r="4"/><text class="dg-small" x="4" y="118">CLK</text></g></svg>`},
  move:{label:'Shifting 1, 0, 1, 1 in at the left',html:`<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">Edge</th><th scope="col">In</th><th scope="col" class="sep">QA</th><th scope="col">QB</th><th scope="col">QC</th><th scope="col">QD</th></tr></thead><tbody>
<tr><td>start</td><td></td><td class="sep">0</td><td>0</td><td>0</td><td>0</td></tr>
<tr data-hl="m1"><td>1</td><td class="is-1">1</td><td class="sep is-1">1</td><td>0</td><td>0</td><td>0</td></tr>
<tr data-hl="m2"><td>2</td><td>0</td><td class="sep">0</td><td class="is-1">1</td><td>0</td><td>0</td></tr>
<tr data-hl="m3"><td>3</td><td class="is-1">1</td><td class="sep is-1">1</td><td>0</td><td class="is-1">1</td><td>0</td></tr>
<tr data-hl="m4"><td>4</td><td class="is-1">1</td><td class="sep is-1">1</td><td class="is-1">1</td><td>0</td><td class="is-1">1</td></tr></tbody></table></div>
<p class="bd-eq" data-hl="m4">QD QC QB QA = 1011</p>`},
  types:{label:'Four kinds of register',html:`<div class="table-wrap"><table class="table table--compare"><thead><tr><th scope="col">Type</th><th scope="col">Data in</th><th scope="col">Data out</th><th scope="col">Use</th></tr></thead><tbody>
<tr data-hl="t-siso"><th scope="row">SISO</th><td>serial</td><td>serial</td><td>delay line</td></tr>
<tr data-hl="t-sipo"><th scope="row">SIPO</th><td>serial</td><td>parallel</td><td>serial to parallel</td></tr>
<tr data-hl="t-piso"><th scope="row">PISO</th><td>parallel</td><td>serial</td><td>parallel to serial</td></tr>
<tr data-hl="t-pipo"><th scope="row">PIPO</th><td>parallel</td><td>parallel</td><td>storage</td></tr></tbody></table></div>`},
  shl:{label:'5-bit shift register',lab:{model:'shreg',in:[{id:'R',kind:'word',bits:5,label:'Start'},{id:'op',kind:'choice',label:'Operation',options:['Rotate left','Rotate right','Logical shift left','Logical shift right','Arithmetic shift right']},{id:'n',kind:'digit',plain:true,min:0,max:5,label:'Times'}],
    read:['Start: {R:b5} = {R}','{op}, {times}: {trail}','Result: {Yb} = {dec}'],
    table:{key:'Times',title:'Show every step',rows:[{set:{n:0},label:'0'},{set:{n:1},label:'1'},{set:{n:2},label:'2'},{set:{n:3},label:'3'},{set:{n:4},label:'4'},{set:{n:5},label:'5'}],cols:[{k:'Yb',h:'Register'},{k:'dec',h:'Value',sep:true}]}},
   fig:`<svg class="dg" viewBox="0 0 380 180" role="img" aria-label="A 5-bit register before and after the chosen operation. The top row shows the starting bits R4 to R0. The bottom row shows the bits Y4 to Y0 after shifting or rotating the chosen number of times.">
<text class="dg-small" x="105" y="30" text-anchor="middle">4</text><text class="dg-small" x="165" y="30" text-anchor="middle">3</text><text class="dg-small" x="225" y="30" text-anchor="middle">2</text><text class="dg-small" x="285" y="30" text-anchor="middle">1</text><text class="dg-small" x="345" y="30" text-anchor="middle">0</text>
<text class="dg-small" x="4" y="66">before</text>
<g data-hl="sh-top"><rect class="dg-lamp" data-sig="R4" x="80" y="40" width="50" height="40" rx="6" stroke="#1b1d3a" stroke-width="2.5"/><rect class="dg-lamp" data-sig="R3" x="140" y="40" width="50" height="40" rx="6" stroke="#1b1d3a" stroke-width="2.5"/><rect class="dg-lamp" data-sig="R2" x="200" y="40" width="50" height="40" rx="6" stroke="#1b1d3a" stroke-width="2.5"/><rect class="dg-lamp" data-sig="R1" x="260" y="40" width="50" height="40" rx="6" stroke="#1b1d3a" stroke-width="2.5"/><rect class="dg-lamp" data-sig="R0" x="320" y="40" width="50" height="40" rx="6" stroke="#1b1d3a" stroke-width="2.5"/>
<text x="105" y="66" text-anchor="middle" data-val="R4"></text><text x="165" y="66" text-anchor="middle" data-val="R3"></text><text x="225" y="66" text-anchor="middle" data-val="R2"></text><text x="285" y="66" text-anchor="middle" data-val="R1"></text><text x="345" y="66" text-anchor="middle" data-val="R0"></text></g>
<text class="dg-small" x="200" y="106" text-anchor="middle" data-val="op"></text><text class="dg-small" x="372" y="106" text-anchor="end" data-val="n" data-pre="times: "></text>
<text class="dg-small" x="4" y="146">after</text>
<g data-hl="sh-bot"><rect class="dg-lamp" data-sig="Y4" x="80" y="120" width="50" height="40" rx="6" stroke="#1b1d3a" stroke-width="2.5"/><rect class="dg-lamp" data-sig="Y3" x="140" y="120" width="50" height="40" rx="6" stroke="#1b1d3a" stroke-width="2.5"/><rect class="dg-lamp" data-sig="Y2" x="200" y="120" width="50" height="40" rx="6" stroke="#1b1d3a" stroke-width="2.5"/><rect class="dg-lamp" data-sig="Y1" x="260" y="120" width="50" height="40" rx="6" stroke="#1b1d3a" stroke-width="2.5"/><rect class="dg-lamp" data-sig="Y0" x="320" y="120" width="50" height="40" rx="6" stroke="#1b1d3a" stroke-width="2.5"/>
<text x="105" y="146" text-anchor="middle" data-val="Y4"></text><text x="165" y="146" text-anchor="middle" data-val="Y3"></text><text x="225" y="146" text-anchor="middle" data-val="Y2"></text><text x="285" y="146" text-anchor="middle" data-val="Y1"></text><text x="345" y="146" text-anchor="middle" data-val="Y0"></text></g>
<text class="dg-small" x="105" y="176" text-anchor="middle">MSB</text><text class="dg-small" x="345" y="176" text-anchor="middle">LSB</text></svg>`}
 },
 rule:[['Register','n flip-flops on one shared clock store n bits'],['Parallel load','every bit copied together at the clock edge'],['Shift register','each Q feeds the next D; one place per clock'],
   ['SISO, SIPO','serial in; serial or parallel out'],['PISO, PIPO','parallel in; serial or parallel out'],['Rotate left or right','the bit falling off re-enters at the other end'],
   ['Logical shift left','bits move left, 0 enters on the right'],['Logical shift right','bits move right, 0 enters on the left'],['Arithmetic shift right','bits move right, the sign bit is copied'],
   ['Shift left','× 2, only if no 1 falls off'],['Shift right','÷ 2 rounded down; signed numbers need arithmetic shift'],
   ['2020 Sem1 Q3 on 11001','ROR × 4: 10011, LSL × 3: 01000, LSR × 2: 00110']],
 more:[['n rotations','in an n-bit register give back the original value'],['Rotate right k places','equals rotate left n − k places in n bits'],['SISO delay','n stages delay the data by n clock periods'],
   ['Arithmetic shift left','the same as logical shift left'],['CPU registers','PC, IR, MAR and MDR are parallel-load registers in the CPU'],['x86 instructions','SHL, SHR, SAR, ROL and ROR in assembly']],
 alt:['Picture a line of people passing parcels along, all on the same whistle. At every whistle each person hands their parcel to the next, and a new parcel joins at the front.',
   'That line is a shift register. A rotate is when the person at the far end walks round to the front with their parcel, so no parcel is ever lost.'],
 react:[{when:{op:'rotate left'},say:'Rotate left {times}: each move sends the leftmost bit round to the right end, so no bit is lost. The trail is {trail}.'},
   {when:{op:'rotate right'},say:'Rotate right {times}: each move sends the rightmost bit round to the left end. The trail is {trail}.'},
   {when:{op:'logical shift left'},say:'Logical shift left {times}: a 0 enters on the right each time and the leftmost bit is lost. The trail is {trail}.'},
   {when:{op:'logical shift right'},say:'Logical shift right {times}: a 0 enters on the left each time and the rightmost bit is lost. The trail is {trail}.'},
   {when:{op:'arithmetic shift right'},say:'Arithmetic shift right {times}: the sign bit is copied into the gap each time, so a leading 1 stays 1. The trail is {trail}.'}],
 steps:[
  {kind:'hook',show:['reg'],say:'When you type a number into a calculator, it has to hold that number while you press the next key. One flip-flop stores one bit. So how would you store a whole 4-bit number?'},
  {kind:'idea',hl:['r-ff'],say:'You line up four flip-flops, usually D flip-flops, and give them all the same clock. A group like this is called a register. Each flip-flop holds one bit, so n flip-flops hold an n-bit number.'},
  {kind:'see',hl:['r-d','r-clk'],say:'Each flip-flop has its own data input, D3 to D0. At the clock edge all four copy their D inputs at the same moment. Loading every bit together like this is called parallel load.'},
  {kind:'idea',show:['chain'],hl:['c-link'],say:'Now wire them differently: each flip-flop\'s output Q feeds the next flip-flop\'s input D. This chain is called a shift register, because at every clock edge each bit moves one place along.'},
  {kind:'see',label:'Shift 1, 0, 1, 1 in',show:['chain','move'],hl:['m4','c-in'],say:'Send the bits 1, 0, 1, 1 in at the left, one per clock edge. At each edge, every flip-flop takes the bit its left neighbour held just before. After edge 4, QD QC QB QA reads 1011.'},
  {kind:'idea',show:['types'],say:'So data can enter one bit per clock, called serial, or all bits at once, called parallel. It can leave either way too. That gives four kinds of register, named by how data goes in and out.'},
  {kind:'cases',label:'SISO',hl:['t-siso'],say:'Serial in, serial out, or SISO: bits enter at one end and leave at the other, one per clock. An n-bit SISO delays the data by n clock periods, so it works as a delay line.'},
  {kind:'cases',label:'SIPO',hl:['t-sipo'],say:'Serial in, parallel out, or SIPO: bits arrive one at a time, and after n edges you read all n at once. This turns serial data, such as bits from a cable, into a parallel word.'},
  {kind:'cases',label:'PISO',hl:['t-piso'],say:'Parallel in, serial out, or PISO: you load all n bits in one go, then shift them out one per clock. This is how a word is sent down a single wire.'},
  {kind:'cases',label:'PIPO',hl:['t-pipo'],say:'Parallel in, parallel out, or PIPO: all bits go in together and come out together. That is the plain storage register from the start of this concept.'},
  {kind:'idea',show:['shl'],set:{R:25,op:0,n:0},say:'A computer also shifts the bits inside a register to change a number. There are five moves to know. Each moves every bit one place per clock edge; they differ in what happens at the two ends.'},
  {kind:'cases',label:'Rotate left (ROL)',set:{R:25,op:0,n:1},hl:['sh-bot'],say:'Rotate left: every bit moves one place left, and the bit that falls off the left end comes back in on the right. 11001 becomes 10011. Nothing is lost.'},
  {kind:'cases',label:'Rotate right (ROR)',set:{R:25,op:1,n:1},hl:['sh-bot'],say:'Rotate right: every bit moves one place right, and the bit that falls off the right end comes back in on the left. 11001 becomes 11100.'},
  {kind:'cases',label:'Logical shift left (LSL)',set:{R:25,op:2,n:1},hl:['sh-bot'],say:'Logical shift left: every bit moves left, the leftmost bit is lost, and a 0 enters on the right. 11001 becomes 10010.'},
  {kind:'cases',label:'Logical shift right (LSR)',set:{R:25,op:3,n:1},hl:['sh-bot'],say:'Logical shift right: every bit moves right, the rightmost bit is lost, and a 0 enters on the left. 11001 becomes 01100.'},
  {kind:'cases',label:'Arithmetic shift right (ASR)',set:{R:25,op:4,n:1},hl:['sh-bot'],say:'Arithmetic shift right: bits move right, but the leftmost bit, the sign bit, is copied into the gap instead of a 0. 11001 becomes 11100, so a negative number stays negative.'},
  {kind:'try',label:'Try the shift register',set:{R:25,op:0,n:0},goal:{when:{Yb:'00110'},say:'You made 00110, through {trail}. The 2020 paper reaches it from 11001 with two logical shifts right.'},
    say:'Your turn. Pick an operation, set how many times, and watch the trail of values under the register. Can you turn 11001 into 00110?'},
  {kind:'see',label:'2020 Q3a: rotate right × 4',set:{R:25,op:1,n:4},hl:['sh-bot'],say:'Now the 2020 Sem1 question: a 5-bit register holds 11001. Rotating right four times gives 11100, then 01110, then 00111, then 10011. The answer is 10011.'},
  {kind:'tip',tip:{tag:'speed',note:'In 5 bits, rotate right 4 = rotate left 1. Not safe for shifts, which lose bits.',for:'sh-bot'},say:'Speed hack: in 5 bits, rotating right 4 places is the same as rotating left 1 place, because 4 + 1 = 5 brings every bit home. It is not safe for shifts, which lose bits.'},
  {kind:'see',label:'2020 Q3b: shift left × 3',set:{R:25,op:2,n:3},hl:['sh-bot'],say:'Part (b): logical shift left three times. 11001 becomes 10010, then 00100, then 01000. Two 1s and a 0 fell off the left end, so the answer is 01000.'},
  {kind:'see',label:'2020 Q3c: shift right × 2',set:{R:25,op:3,n:2},hl:['sh-bot'],say:'Part (c): logical shift right twice. 11001 becomes 01100, then 00110, so the answer is 00110. All three answers in your past-paper file are correct.'},
  {kind:'idea',label:'Shift left doubles',set:{R:6,op:2,n:1},say:'Shifting left moves every bit to a place worth twice as much, so it multiplies by 2. 00110 is 6, and one shift left gives 01100, which is 12. Shifting right divides by 2, rounding down.'},
  {kind:'cases',label:'When × 2 fails',set:{R:25,op:2,n:1},say:'This only works if nothing falls off. 11001 is 25, and 25 times 2 is 50, which needs six bits. The leading 1 is lost, and the register shows 10010, which is 18.'},
  {kind:'cases',label:'Signed numbers',set:{R:25,op:3,n:1},say:'Signed numbers need care too: in two\'s complement, 11001 means minus 7. A logical shift right puts a 0 in the sign bit, giving 01100, plus 12. An arithmetic shift right gives 11100, minus 4.'},
  {kind:'tip',tip:{tag:'trap',note:'WRONG WAY: a shift left always doubles. RIGHT WAY: only if no 1 falls off, and signed numbers shift right arithmetically.',for:'sh-bot'},say:'This is a classic trap. A shift doubles or halves a number only when no 1 falls off the end, and a signed number must use the arithmetic shift right.'},
  {kind:'rule',show:['rule'],say:'Here is everything about registers on one card: what a register is, the four kinds, the five moves, the multiply and divide rule with its limits, and the 2020 answers.'},
  {kind:'check',ask:{opts:['11100','01100','10011'],a:0,why:['Right. The 1 that falls off the right end comes back in on the left, so 11001 becomes 11100.','This is tempting because it is the logical shift right. A rotate keeps the bit that falls off and puts it back on the left, so the left bit is 1.','This is tempting because it is the answer for rotating right four times, or left once. One rotate right gives 11100.']},
    say:'Quick check. A 5-bit register holds 11001. What does it hold after one rotate right?'},
  {kind:'check',ask:{opts:['PISO','SIPO','PIPO'],a:0,why:['Right. Parallel in loads the whole word at once, and serial out sends it one bit per clock down a single wire.','This is tempting because it has the same letters. But SIPO goes the other way: serial in, parallel out.','This is tempting because a word goes in all at once. But PIPO also gives it out all at once, so it never uses one wire.']},
    say:'Which kind of register takes a whole word at once and sends it out one bit at a time on a single wire?'},
  {kind:'more',show:['more'],say:'A few extra facts are on the board, including the instruction names you will meet again in assembly language.'}
 ]},

/* ------------------------------------------------------------------ */
{id:'ripple-counter',title:'Ripple (asynchronous) counter',
 panels:{
  rip:{label:'3-bit ripple counter, negative-edge JK flip-flops',lab:{model:'ripple',in:[{id:'n',kind:'digit',plain:true,min:0,max:7,label:'Count before'}],
    read:['Before: Q2 Q1 Q0 = {Q2}{Q1}{Q0} = {n}','After FF0: {mid1}','After FF1: {mid2}','After FF2: {fin}','{glitch}'],
    table:{key:'Before',title:'Show all 8 counts',rows:[{set:{n:0},label:'0'},{set:{n:1},label:'1'},{set:{n:2},label:'2'},{set:{n:3},label:'3'},{set:{n:4},label:'4'},{set:{n:5},label:'5'},{set:{n:6},label:'6'},{set:{n:7},label:'7'}],
      cols:[{k:'trail',h:'Counts on the way'},{k:'flips',h:'Toggles',sep:true}]},
    steps:[{label:'Before the clock falls',sig:[]},{label:'CLK falls: FF0 toggles',sig:['mid1','N0','t0']},{label:'FF1 toggles only if Q0 fell',sig:['mid2','N1','t1']},{label:'FF2 toggles only if Q1 fell',sig:['fin','N2','t2','next','trail','flips','glitch']}]},
   fig:`<svg class="dg" viewBox="0 0 400 175" role="img" aria-label="3-bit ripple counter: three JK flip-flops with J and K tied to 1. The clock drives only FF0, through a bubble that means negative edge. Q0 drives the clock of FF1, and Q1 drives the clock of FF2.">
<g data-hl="f-jk"><path class="dg-wire" d="M36 62H50M36 108H50M156 62H170M156 108H170M276 62H290M276 108H290"/><text class="dg-small" x="33" y="67" text-anchor="end">1</text><text class="dg-small" x="33" y="113" text-anchor="end">1</text><text class="dg-small" x="153" y="67" text-anchor="end">1</text><text class="dg-small" x="153" y="113" text-anchor="end">1</text><text class="dg-small" x="273" y="67" text-anchor="end">1</text><text class="dg-small" x="273" y="113" text-anchor="end">1</text></g>
<g data-hl="f-ff"><rect class="dg-part" x="50" y="45" width="70" height="80"/><rect class="dg-part" x="170" y="45" width="70" height="80"/><rect class="dg-part" x="290" y="45" width="70" height="80"/>
<text class="dg-small" x="55" y="67">J</text><text class="dg-small" x="55" y="113">K</text><text class="dg-small" x="115" y="67" text-anchor="end">Q</text><text x="92" y="100" text-anchor="middle">FF0</text>
<text class="dg-small" x="175" y="67">J</text><text class="dg-small" x="175" y="113">K</text><text class="dg-small" x="235" y="67" text-anchor="end">Q</text><text x="212" y="100" text-anchor="middle">FF1</text>
<text class="dg-small" x="295" y="67">J</text><text class="dg-small" x="295" y="113">K</text><text class="dg-small" x="355" y="67" text-anchor="end">Q</text><text x="332" y="100" text-anchor="middle">FF2</text>
<path class="dg-part" d="M50 78L59 85L50 92ZM170 78L179 85L170 92ZM290 78L299 85L290 92Z"/></g>
<g data-hl="f-bub"><circle class="dg-part" cx="46" cy="85" r="4"/><circle class="dg-part" cx="166" cy="85" r="4"/><circle class="dg-part" cx="286" cy="85" r="4"/></g>
<g data-hl="f-clk"><path class="dg-wire" d="M4 85H42"/><text class="dg-small" x="4" y="78">CLK</text></g>
<g data-hl="f-link"><path class="dg-wire" data-sig="N0" d="M120 62H140V85H162"/><path class="dg-wire" data-sig="N1" d="M240 62H260V85H282"/></g>
<path class="dg-wire" data-sig="N0" d="M140 62V26"/><path class="dg-wire" data-sig="N1" d="M260 62V26"/><path class="dg-wire" data-sig="N2" d="M360 62H380V26"/>
<circle class="dg-node" cx="140" cy="62" r="4"/><circle class="dg-node" cx="260" cy="62" r="4"/>
<text class="dg-small" x="140" y="18" text-anchor="middle" data-val="N0" data-pre="Q0 = "></text><text class="dg-small" x="260" y="18" text-anchor="middle" data-val="N1" data-pre="Q1 = "></text><text class="dg-small" x="396" y="18" text-anchor="end" data-val="N2" data-pre="Q2 = "></text>
<text x="110" y="160" text-anchor="middle" data-val="n" data-pre="before: "></text><text x="290" y="160" text-anchor="middle" data-val="next" data-pre="after: "></text></svg>`},
  wave:{label:'Timing over eight clock falls',html:`<svg class="dg" viewBox="0 0 380 190" role="img" aria-label="Timing diagram of the 3-bit ripple counter over eight falling clock edges. Q0 changes just after every falling edge, Q1 after every second one and Q2 after every fourth. Each stage changes a little later than the one before."><text x="4" y="28">CLK</text><text x="4" y="68">Q0</text><text x="4" y="108">Q1</text><text x="4" y="148">Q2</text><path class="dg-wave dg-wave--clk" d="M44 32V14H64V32H84V14H104V32H124V14H144V32H164V14H184V32H204V14H224V32H244V14H264V32H284V14H304V32H324V14H344V32H364"/><path class="dg-tick" d="M64 8V158"/><path class="dg-tick" d="M104 8V158"/><path class="dg-tick" d="M144 8V158"/><path class="dg-tick" d="M184 8V158"/><path class="dg-tick" d="M224 8V158"/><path class="dg-tick" d="M264 8V158"/><path class="dg-tick" d="M304 8V158"/><path class="dg-tick" d="M344 8V158"/><path class="dg-wave is-live" data-hl="w-q0" d="M44 72H67V54H107V72H147V54H187V72H227V54H267V72H307V54H347V72H364"/><path class="dg-wave is-live" data-hl="w-q1" d="M44 112H110V94H190V112H270V94H350V112H364"/><path class="dg-wave is-live" data-hl="w-q2" d="M44 152H193V134H353V152H364"/><text class="dg-small" x="58" y="176" text-anchor="middle">0</text><text class="dg-small" x="88" y="176" text-anchor="middle">1</text><text class="dg-small" x="128" y="176" text-anchor="middle">2</text><text class="dg-small" x="168" y="176" text-anchor="middle">3</text><text class="dg-small" x="208" y="176" text-anchor="middle">4</text><text class="dg-small" x="248" y="176" text-anchor="middle">5</text><text class="dg-small" x="288" y="176" text-anchor="middle">6</text><text class="dg-small" x="328" y="176" text-anchor="middle">7</text><text class="dg-small" x="358" y="176" text-anchor="middle">0</text><text class="dg-small" x="4" y="176">count</text></svg>`},
  dir:{label:'Which way does it count?',html:`<div class="table-wrap"><table class="table table--compare"><thead><tr><th scope="col">Flip-flop edge</th><th scope="col">Next stage clocked by</th><th scope="col">Counts</th></tr></thead><tbody>
<tr data-hl="d-nq"><td>negative (bubble)</td><td>Q</td><td>up</td></tr>
<tr data-hl="d-nqb"><td>negative (bubble)</td><td>Q'</td><td>down</td></tr>
<tr data-hl="d-pq"><td>positive</td><td>Q</td><td>down</td></tr>
<tr data-hl="d-pqb"><td>positive</td><td>Q'</td><td>up</td></tr></tbody></table></div>`},
  modn:{label:'Mod-6 by clearing',html:`<p class="bd-eq" data-hl="m-clr">CLR' = (Q2 Q1)'</p><ul class="bd-list"><li data-hl="m-run">0 → 1 → 2 → 3 → 4 → 5</li><li data-hl="m-6">5 → 6 (a flash) → clear → 0</li></ul><p class="bd-note">3 flip-flops, counts 0 to 5</p>`}
 },
 rule:[['Flip-flops','T = 1, or JK with J = K = 1: toggle'],['Clock','only FF0 gets CLK; each later stage clocked by the previous'],
   ['Up count','negative edge from Q, or positive edge from Q\''],['Down count','negative edge from Q\', or positive edge from Q'],
   ['Frequency','each stage halves it: Q0 at f/2, Q2 at f/8'],['Modulus','n flip-flops give mod-2ⁿ, counts 0 to 2ⁿ − 1'],
   ['Settling time','n × tpd, growing with every bit'],['Wrong counts, 3 to 4','3 → 2 → 0 → 4 while rippling'],['Mod-N','a NAND detects N and clears all; N flashes briefly']],
 more:[['Also called','asynchronous counter: the stages do not share a clock'],['Maximum clock','about 1 / (n × tpd)'],['Decade (mod-10)','4 flip-flops; a NAND of Q3 and Q1 clears at 1010'],
   ['Flip-flops needed','smallest n with 2ⁿ ≥ N'],['Stage k output','Qk runs at f / 2^(k+1)']],
 alt:['Picture a row of dominoes. You push only the first one; every other domino falls because its neighbour knocked it over.',
   'A ripple counter works the same way. Only the first flip-flop feels the clock, and each change knocks on the next one, one after another, which takes time.'],
 react:[{when:{flips:1},say:'From {n}, only FF0 toggles. Q0 rises, and a rise does not clock FF1, so the count simply becomes {next}.'},
   {when:{flips:2},say:'From {n}, Q0 falls, so FF1 toggles too, and the count passes through {trail}. Q1 rises, so FF2 stays as it is.'},
   {when:{flips:3},say:'From {n}, all three stages toggle one after another: {trail}. This is the longest ripple a 3-bit counter can have.'}],
 steps:[
  {kind:'hook',show:['rip'],set:{n:0},say:'Think of a car\'s mileage counter. When the last digit rolls over from 9 to 0, it nudges the digit next to it. A binary counter can work the same way, with each bit nudging the next.'},
  {kind:'idea',say:'A counter is a circuit that steps through a fixed list of numbers, one step per clock pulse. Three flip-flops hold three bits, so this one counts 0, 1, 2 and on up to 7, then starts again at 0.'},
  {kind:'idea',hl:['f-jk'],say:'Every flip-flop here is a JK flip-flop with J = K = 1, which acts as a T flip-flop with T = 1. So it toggles, meaning it flips to the opposite value, at every clock edge it receives.'},
  {kind:'idea',hl:['f-clk','f-link'],say:'Here is the twist: only the first flip-flop, FF0, gets the real clock. Each later flip-flop is clocked by the output of the one before it, so FF1 listens to Q0 and FF2 listens to Q1.'},
  {kind:'see',hl:['f-bub'],say:'The small circle on each clock input, called a bubble, means negative edge. The flip-flop acts only when its clock falls from 1 to 0, never when it rises.'},
  {kind:'see',label:'Count 0 → 1',set:{n:0},anim:true,say:'Watch the count go from 0 to 1. The clock falls, so FF0 toggles and Q0 rises from 0 to 1. A rise is not a falling edge, so FF1 does nothing.'},
  {kind:'see',label:'Count 1 → 2',set:{n:1},anim:true,hl:['f-link'],say:'Now 1 to 2: FF0 toggles again, so Q0 falls from 1 to 0. That fall is a falling edge at FF1\'s clock, so FF1 toggles and Q1 rises. The count reads 010, which is 2.'},
  {kind:'idea',say:'So a bit flips whenever the bit before it falls from 1 to 0. That is exactly how a carry works when you add 1 in binary, so this wiring counts up.'},
  {kind:'try',label:'Try the ripple counter',set:{n:0},goal:{when:{flips:3},say:'Yes. From {n}, every bit flips, because each fall clocks the next stage. On the way the count passes through {trail}.'},
    say:'Your turn. Choose the count before the pulse with the stepper, then use the stage buttons to watch each flip-flop react. Which counts make all three flip-flops toggle?'},
  {kind:'see',label:'Timing diagram',show:['wave'],hl:['w-q0','w-q1','w-q2'],say:'Here is the timing diagram over eight clock falls. Q0 changes at every fall, Q1 at every second fall, and Q2 at every fourth. Read the three bits at any moment and you get the count below.'},
  {kind:'cases',label:'Each stage divides by 2',hl:['w-q0'],say:'Each stage toggles once for every two falls at its clock, so its output has half the frequency. With a 1 kHz clock, Q0 runs at 500 Hz, Q1 at 250 Hz and Q2 at 125 Hz.'},
  {kind:'cases',label:'Mod-8',say:'Three flip-flops give 2 × 2 × 2 = 8 different counts, 0 to 7. The number of different counts is called the modulus, so this is a mod-8 counter. In general, n flip-flops give mod-2ⁿ.'},
  {kind:'idea',label:'The ripple delay',hl:['w-q1','w-q2'],say:'Look closely: each output changes a little after the one before it. Every flip-flop needs a short time to change, called the propagation delay, tpd, and each stage has to wait for the previous one.'},
  {kind:'see',label:'3 → 4: wrong counts',show:['rip'],set:{n:3},anim:true,say:'Watch 3 become 4: FF0 toggles first, so the count briefly reads 2. Then FF1 toggles and it reads 0. Only when FF2 toggles does it read 4, so you get 3 → 2 → 0 → 4.'},
  {kind:'cases',label:'Worst case 7 → 0',set:{n:7},anim:true,say:'From 7 every bit ripples: 7 → 6 → 4 → 0. The count settles only after n × tpd, here 3 × tpd, so the clock period must be longer than that, or a reader sees wrong numbers.'},
  {kind:'idea',label:'Counting down',show:['dir'],hl:['d-nq'],say:'Counting down, a bit must flip when the bit before it rises from 0 to 1. Going from 100 down to 011, Q0 rises, and that rise must flip Q1. The board shows the four wirings.'},
  {kind:'cases',label:'Down: clock from Q\'',hl:['d-nqb'],say:'First way: keep negative-edge flip-flops, but clock each stage from Q\' of the one before. Q\' falls exactly when Q rises, so each stage now flips on a rise of the previous bit.'},
  {kind:'cases',label:'Down: positive edges',hl:['d-pq'],say:'Second way: keep the Q wiring but use positive-edge flip-flops, which act when their clock rises. Again each stage flips when the previous bit rises, so the count goes 0, 7, 6, 5.'},
  {kind:'cases',label:'Both changes: up again',hl:['d-pqb'],say:'Make both changes, positive edges and Q\', and they cancel out, so it counts up again. Exactly one change turns an up counter into a down counter.'},
  {kind:'idea',label:'Mod-N by clearing',show:['modn'],hl:['m-run'],say:'Sometimes you want fewer counts, such as 0 to 5, a mod-6 counter. You wait for the count 6, which is 110, and use it to clear every flip-flop. Clear forces each output to 0 at once.'},
  {kind:'cases',label:'The flash of 6',hl:['m-clr','m-6'],say:'A NAND gate of Q2 and Q1 gives 0 only at 110, and that 0 drives the active-low clear, CLR\'. The count 6 still flashes up for a moment before the clear acts, a known glitch.'},
  {kind:'tip',show:['rip'],tip:{tag:'trap',note:'WRONG WAY: a ripple counter shares one clock, so it is faster. RIGHT WAY: only FF0 gets the clock, so it is slower.',for:'f-clk'},say:'A common trap is swapping the two kinds of counter. In a ripple counter only the first flip-flop gets the clock, and that is exactly why it is the slow one.'},
  {kind:'tip',tip:{tag:'speed',note:'n stages: settle in n × tpd, last output at f / 2ⁿ, counts 0 to 2ⁿ − 1. Not safe for synchronous or mod-N counters.',for:'f-ff'},say:'Speed hack for number questions: n stages settle in n × tpd, the last output runs at f / 2ⁿ, and the count runs 0 to 2ⁿ − 1. It is not safe for synchronous or mod-N counters.'},
  {kind:'rule',show:['rule'],say:'Here is the ripple counter on one card: how it is wired, how to make it count up or down, the frequency and modulus rules, the ripple delay and the mod-N trick.'},
  {kind:'check',ask:{opts:['40 ns','10 ns','160 ns'],a:0,why:['Right. The change may have to pass through all 4 stages one after another, so it takes 4 × 10 = 40 ns.','This is tempting because each flip-flop takes only 10 ns. That is true of a synchronous counter, but here each stage waits for the one before.','This is tempting because a 4-bit counter has 16 counts. But the delay adds once per stage, not once per count: 4 × 10 ns.']},
    say:'Quick check. A 4-bit ripple counter uses flip-flops with tpd = 10 ns. What is the longest it can take for the count to settle?'},
  {kind:'check',show:['rip'],ask:{opts:['3 → 2 → 0 → 4','3 → 7 → 5 → 4','3 → 4 at once'],a:0,why:['Right. FF0 toggles first, giving 2, then FF1, giving 0, then FF2, giving 4.','This is tempting if you change the leftmost bit first. But the change starts at FF0, the only flip-flop with the clock, and moves left.','This is what a synchronous counter does. In a ripple counter each flip-flop waits for the one before it, so wrong counts appear.']},
    say:'The count is 3, which is 011, and the clock falls. Which counts appear on the way to 4?'},
  {kind:'more',show:['more'],say:'A few extra facts are on the board, including the decade counter and the formula for the frequency of any stage.'}
 ]},

/* ------------------------------------------------------------------ */
{id:'sync-counter',title:'Synchronous counter',
 panels:{
  sync:{label:'3-bit synchronous counter with T flip-flops',lab:{model:'sync3',in:[{id:'Q',kind:'word',bits:3,label:'Count Q'},{id:'U',label:'U (1 = up)'}],
    read:['Now {now}, counting {dir}','T1 = UQ0 + U\'Q0\' = {T1}, T2 = UQ1Q0 + U\'Q1\'Q0\' = {T2}','T0 = 1, so next = {nb} = {next}'],
    table:{key:'Q',title:'Show all 8 counts',rows:[{set:{Q:0},label:'0'},{set:{Q:1},label:'1'},{set:{Q:2},label:'2'},{set:{Q:3},label:'3'},{set:{Q:4},label:'4'},{set:{Q:5},label:'5'},{set:{Q:6},label:'6'},{set:{Q:7},label:'7'}],
      cols:[{k:'now',h:'Now'},{k:'T2',sep:true},{k:'T1'},{k:'T0'},{k:'nb',h:'Next',sep:true}]}},
   fig:`<svg class="dg" viewBox="0 0 380 200" role="img" aria-label="Synchronous 3-bit counter: toggle logic at the top takes U and the present count and drives T2, T1 and T0 of three T flip-flops. One clock line runs to all three flip-flops.">
<g data-hl="s-logic"><rect class="dg-part dg-part--soft" x="56" y="10" width="304" height="36" rx="8"/><text x="208" y="33" text-anchor="middle">toggle logic</text></g>
<path class="dg-wire" data-sig="U" d="M6 28H56"/><text class="dg-small" x="6" y="20" data-val="U" data-pre="U = "></text>
<path class="dg-wire" data-sig="T2" d="M85 46V80"/><path class="dg-wire" data-sig="T1" d="M195 46V80"/><path class="dg-wire" data-sig="T0" d="M305 46V80"/>
<text class="dg-small" x="91" y="68" data-val="T2" data-pre="T2 = "></text><text class="dg-small" x="201" y="68" data-val="T1" data-pre="T1 = "></text><text class="dg-small" x="311" y="68" data-val="T0" data-pre="T0 = "></text>
<g data-hl="s-ff"><rect class="dg-part" x="50" y="80" width="70" height="60"/><rect class="dg-part" x="160" y="80" width="70" height="60"/><rect class="dg-part" x="270" y="80" width="70" height="60"/>
<text class="dg-small" x="85" y="96" text-anchor="middle">T</text><text class="dg-small" x="195" y="96" text-anchor="middle">T</text><text class="dg-small" x="305" y="96" text-anchor="middle">T</text>
<path class="dg-part" d="M77 140L85 131L93 140ZM187 140L195 131L203 140ZM297 140L305 131L313 140Z"/></g>
<text x="85" y="122" text-anchor="middle" data-val="Q2" data-pre="Q2 = "></text><text x="195" y="122" text-anchor="middle" data-val="Q1" data-pre="Q1 = "></text><text x="305" y="122" text-anchor="middle" data-val="Q0" data-pre="Q0 = "></text>
<text class="dg-small" x="124" y="114" data-val="N2" data-pre="→ "></text><text class="dg-small" x="234" y="114" data-val="N1" data-pre="→ "></text><text class="dg-small" x="344" y="114" data-val="N0" data-pre="→ "></text>
<g data-hl="s-clk"><path class="dg-wire" d="M6 168H305M85 168V140M195 168V140M305 168V140"/><circle class="dg-node" cx="85" cy="168" r="4"/><circle class="dg-node" cx="195" cy="168" r="4"/><text class="dg-small" x="6" y="160">CLK</text></g>
<text x="6" y="194" data-val="now" data-pre="now "></text><text x="372" y="194" text-anchor="end" data-val="nb" data-pre="next "></text></svg>`},
  bits:{label:'Counting up: which bits flip?',html:`<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">Count</th><th scope="col">Q2</th><th scope="col">Q1</th><th scope="col">Q0</th><th scope="col" class="sep">T2</th><th scope="col">T1</th><th scope="col">T0</th></tr></thead><tbody>
<tr><td>0</td><td>0</td><td>0</td><td>0</td><td class="sep" data-hl="t2col">0</td><td data-hl="t1col">0</td><td class="is-1" data-hl="t0col">1</td></tr>
<tr><td>1</td><td>0</td><td>0</td><td>1</td><td class="sep" data-hl="t2col">0</td><td class="is-1" data-hl="t1col">1</td><td class="is-1" data-hl="t0col">1</td></tr>
<tr><td>2</td><td>0</td><td>1</td><td>0</td><td class="sep" data-hl="t2col">0</td><td data-hl="t1col">0</td><td class="is-1" data-hl="t0col">1</td></tr>
<tr><td>3</td><td>0</td><td>1</td><td>1</td><td class="sep is-1" data-hl="t2col">1</td><td class="is-1" data-hl="t1col">1</td><td class="is-1" data-hl="t0col">1</td></tr>
<tr><td>4</td><td>1</td><td>0</td><td>0</td><td class="sep" data-hl="t2col">0</td><td data-hl="t1col">0</td><td class="is-1" data-hl="t0col">1</td></tr>
<tr><td>5</td><td>1</td><td>0</td><td>1</td><td class="sep" data-hl="t2col">0</td><td class="is-1" data-hl="t1col">1</td><td class="is-1" data-hl="t0col">1</td></tr>
<tr><td>6</td><td>1</td><td>1</td><td>0</td><td class="sep" data-hl="t2col">0</td><td data-hl="t1col">0</td><td class="is-1" data-hl="t0col">1</td></tr>
<tr><td>7</td><td>1</td><td>1</td><td>1</td><td class="sep is-1" data-hl="t2col">1</td><td class="is-1" data-hl="t1col">1</td><td class="is-1" data-hl="t0col">1</td></tr></tbody></table></div>
<p class="bd-note">T = 1: that bit flips on the way to the next count</p>`},
  eq:{label:'Toggle equations',html:`<p class="bd-eq" data-hl="e-up">Up: T0 = 1, T1 = Q0, T2 = Q1Q0</p><p class="bd-eq" data-hl="e-dn">Down: T0 = 1, T1 = Q0', T2 = Q1'Q0'</p>
<p class="bd-eq" data-hl="e-ud">T1 = UQ0 + U'Q0'</p><p class="bd-eq" data-hl="e-ud2">T2 = UQ1Q0 + U'Q1'Q0'</p><p class="bd-note">U = 1 up, U = 0 down</p>`},
  cmp:{label:'Ripple against synchronous',html:`<div class="table-wrap"><table class="table table--compare"><thead><tr><th scope="col"></th><th scope="col">Ripple</th><th scope="col">Synchronous</th></tr></thead><tbody>
<tr data-hl="v-clk"><th scope="row">Clock</th><td>first flip-flop only</td><td>every flip-flop</td></tr>
<tr data-hl="v-gates"><th scope="row">Extra gates</th><td>none</td><td>AND gates</td></tr>
<tr data-hl="v-time"><th scope="row">Settling</th><td>n × tpd</td><td>about one tpd</td></tr>
<tr data-hl="v-wrong"><th scope="row">Wrong counts</th><td>yes, while rippling</td><td>none</td></tr>
<tr data-hl="v-seq"><th scope="row">Sequences</th><td>binary, or mod-N by clearing</td><td>any order</td></tr></tbody></table></div>`}
 },
 rule:[['Clock','one common clock to every flip-flop'],['Up count','bit i toggles when all lower bits are 1'],['Up, 3 bits','T0 = 1, T1 = Q0, T2 = Q1Q0'],
   ['Down count','bit i toggles when all lower bits are 0'],['Down, 3 bits','T0 = 1, T1 = Q0\', T2 = Q1\'Q0\''],
   ['Up/down T1','T1 = UQ0 + U\'Q0\', with U = 1 counting up'],['Up/down T2','T2 = UQ1Q0 + U\'Q1\'Q0\''],['JK version','J = K = T for every flip-flop'],
   ['Settling','about one tpd plus a gate delay, any n']],
 more:[['Fourth bit','up T3 = Q2Q1Q0; down T3 = Q2\'Q1\'Q0\''],['Versus ripple','faster, no wrong counts, but needs AND gates'],
   ['Any sequence','designed with excitation tables and K-maps (next part)'],['Program counter','a synchronous counting register in the CPU']],
 alt:['Picture an orchestra watching one conductor. Every player moves on the same beat, but each one reads their own part to decide whether to play.',
   'The common clock is the conductor, and the toggle logic is each player\'s sheet music, telling that flip-flop whether to change on this beat.'],
 react:[{when:{U:1},say:'Counting up from {now}: T1 = Q0 = {T1} and T2 = Q1Q0 = {T2}. Every flip-flop with T = 1 toggles at the same edge, giving {nb}.'},
   {when:{U:0},say:'Counting down from {now}: T1 = Q0\' = {T1} and T2 = Q1\'Q0\' = {T2}. The flip-flops with T = 1 toggle together, giving {nb}.'}],
 steps:[
  {kind:'hook',show:['sync'],set:{Q:0,U:1},say:'The ripple counter was slow because each flip-flop waited for the one before it. What if every flip-flop heard the same clock and changed at the same instant?'},
  {kind:'idea',hl:['s-clk'],say:'That is a synchronous counter: every flip-flop is wired to the same clock, so they all change together at the edge. There is no ripple delay and no wrong count in between.'},
  {kind:'idea',hl:['s-logic'],say:'The catch is that each flip-flop must now decide for itself whether to toggle at the next edge. A few gates in front of the T inputs, called the toggle logic, decide from the present count.'},
  {kind:'see',show:['sync','bits'],hl:['t0col'],say:'Look at the binary count from 0 to 7, and at which bits must flip to reach the next count. Bit 0 flips at every single step, so T0 = 1 always.'},
  {kind:'cases',label:'T1 = Q0',hl:['t1col'],say:'Bit 1 flips only when bit 0 is 1, as in 001 to 010 or 101 to 110. Adding 1 to a 1 makes a carry, and the carry flips the next bit. So T1 = Q0.'},
  {kind:'cases',label:'T2 = Q1Q0',hl:['t2col'],say:'Bit 2 flips only when bits 1 and 0 are both 1, as in 011 to 100 and 111 to 000. So T2 = Q1 AND Q0, written Q1Q0, which needs one AND gate.'},
  {kind:'idea',label:'The toggle rule',say:'Here is the pattern: bit i toggles when all the bits below it are 1. A fourth bit would need T3 = Q2Q1Q0, which is just one more input on the AND gate.'},
  {kind:'see',show:['sync'],set:{Q:3,U:1},hl:['s-ff'],say:'Here the count is 011. T0, T1 and T2 are all 1, so all three flip-flops toggle at the same edge and the count becomes 100 in one clean step, with no 2 or 0 on the way.'},
  {kind:'try',label:'Try counting up',set:{Q:0,U:1},say:'Your turn. Set any count with the bit buttons and keep U = 1. Predict which T inputs are 1 before you look, then check the next count under the circuit.'},
  {kind:'idea',label:'Counting down',set:{Q:4,U:0},say:'Counting down works the other way round. Going from 100 down to 011, all three bits flip, because both lower bits were 0 and had to borrow from the bit above.'},
  {kind:'cases',label:'Down: all lower bits 0',show:['sync','eq'],hl:['e-dn'],say:'So counting down, bit i toggles when all the bits below it are 0. That gives T0 = 1, T1 = Q0\' and T2 = Q1\'Q0\'. The prime means NOT, so Q0\' is 1 when Q0 is 0.'},
  {kind:'cases',label:'Up/down input U',hl:['e-ud'],say:'An up/down counter has a control input U: U = 1 counts up and U = 0 counts down. Each T input chooses the up rule or the down rule, so T1 = UQ0 + U\'Q0\'.'},
  {kind:'cases',label:'T2 with U',hl:['e-ud2'],say:'In the same way, T2 = UQ1Q0 + U\'Q1\'Q0\'. When U = 1 the second term is 0, and when U = 0 the first term is 0, so only one rule is ever active.'},
  {kind:'try',label:'Try up and down',set:{Q:5,U:1},goal:{when:{now:'000',U:0},say:'Yes. Counting down from 000, every lower bit is 0, so T0, T1 and T2 are all 1. All three toggle and the count wraps round to 111, which is 7.'},
    say:'Flip U and watch the same count head the other way. Then set the count to 000 with U = 0. What happens at the next edge?'},
  {kind:'tip',tip:{tag:'connects',note:'JK flip-flops: J = K = T. Down counter: J0 = K0 = 1, J1 = K1 = Q0\', J2 = K2 = Q1\'Q0\'.',for:'e-dn'},say:'With JK flip-flops, tie J and K together to make each one a T flip-flop. The down rule then gives exactly the 2017 exam answer, which the next part designs in full.'},
  {kind:'see',label:'Ripple against synchronous',show:['cmp'],hl:['v-clk','v-time'],say:'Here are the two counters side by side. The synchronous counter needs extra AND gates, but it settles in about one delay whatever its size, and it never shows a wrong count.'},
  {kind:'tip',tip:{tag:'hook',note:'Up: a carry runs through 1s. Down: a borrow runs through 0s.',for:'v-seq'},say:'To remember the two rules, think of adding and taking away. Adding 1 carries through a run of 1s, and taking away 1 borrows through a run of 0s.'},
  {kind:'rule',show:['rule'],say:'Here is the synchronous counter on one card: the common clock, the up and down toggle rules, the up/down equations, and the JK version.'},
  {kind:'check',ask:{opts:['Q2Q1Q0','Q2','Q3Q2Q1Q0'],a:0,why:['Right. Bit 3 toggles only when every bit below it is 1, so T3 = Q2Q1Q0.','This is tempting because Q2 is the bit just below. But bit 3 needs a carry from all three lower bits, not only from Q2.','This is tempting because it includes every bit. But Q3 is the bit being decided, so it cannot be in its own toggle rule.']},
    say:'Quick check. In a 4-bit synchronous up counter, what is T3?'},
  {kind:'check',show:['sync'],ask:{opts:['FF0 and FF1','FF0 only','All three'],a:0,why:['Right: T0 = 1, and T1 = Q0\' = 1 because Q0 = 0. T2 = Q1\'Q0\' = 0 because Q1 = 1. So 010 becomes 001.','This is tempting because it is the up rule, where T1 = Q0 = 0. Counting down uses Q0\', which is 1 here.','This is tempting because Q0 = 0 sounds like a borrow for everyone. But T2 needs both lower bits at 0, and Q1 = 1.']},
    say:'A 3-bit synchronous down counter shows 010. Which flip-flops toggle at the next edge?'},
  {kind:'more',show:['more'],say:'A few extra facts are on the board, including the fourth bit and where you will meet a counting register again.'}
 ]}
]});
