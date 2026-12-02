/* Module 6B lesson, part 1: sequential circuits (memory, feedback, present and next state) and the clock signal.
   Format: see DESIGN.md, "Teacher-led lessons". Every bubble is 1 to 3 full sentences, 40 words or fewer. */
NG.lesson('m6b',{order:1,concepts:[

/* ------------------------------------------------------------------ */
{id:'sequential',title:'Sequential circuits',
 panels:{
  two:{label:'Forgets or remembers?',html:`<div class="table-wrap"><table class="table table--compare"><thead><tr><th scope="col"></th><th scope="col">Doorbell</th><th scope="col">Light switch</th></tr></thead><tbody>
<tr><th scope="row">Press</th><td>rings</td><td>light on</td></tr>
<tr><th scope="row">Let go</th><td>silent</td><td>stays on</td></tr>
<tr data-hl="t-mem"><th scope="row">Remembers?</th><td>no</td><td>yes</td></tr></tbody></table></div>`},
  vs:{label:'Combinational (Module 6A) and sequential',html:`<div class="table-wrap"><table class="table table--compare"><thead><tr><th scope="col"></th><th scope="col">Combinational</th><th scope="col">Sequential</th></tr></thead><tbody>
<tr data-hl="v1"><th scope="row">Output depends on</th><td>present inputs only</td><td>inputs + stored state</td></tr>
<tr data-hl="v2"><th scope="row">Memory</th><td>none</td><td>latches, flip-flops</td></tr>
<tr data-hl="v3"><th scope="row">Feedback loop</th><td>none</td><td>yes</td></tr>
<tr data-hl="v4"><th scope="row">Clock</th><td>not needed</td><td>usually</td></tr>
<tr data-hl="v5"><th scope="row">Described by</th><td>truth table</td><td>state table, timing diagram</td></tr>
<tr data-hl="v6"><th scope="row">Examples</th><td>adders, MUX, decoders</td><td>registers, counters</td></tr></tbody></table></div>`},
  loop:{label:'A loop that remembers',lab:{model:'srnor',in:[{id:'S',label:'Set S'},{id:'R',label:'Reset R'},{id:'Q',label:'Q stored'}],
    read:['Stored before: Q = {Q}','After the loop settles: Q+ = {Qn}','{note}']},
   fig:`<svg class="dg" viewBox="0 0 400 230" role="img" aria-label="Two NOR gates in a loop. R enters the upper gate, whose output is Q. S enters the lower gate, whose output is Q prime. Each output is fed back into the other gate, and that loop holds the stored bit.">
<g data-hl="in-r"><path class="dg-wire" data-sig="R" d="M30 55H192"/><text x="16" y="60" text-anchor="middle">R</text></g>
<g data-hl="in-s"><path class="dg-wire" data-sig="S" d="M30 195H192"/><text x="16" y="200" text-anchor="middle">S</text></g>
<g data-hl="fb"><path class="dg-wire" data-sig="Qn" d="M300 75V105L165 130V155H192"/><path class="dg-wire" data-sig="Qbn" d="M320 175V145L160 120V95H192"/><circle class="dg-node" data-sig="Qn" cx="300" cy="75" r="4.5"/><circle class="dg-node" data-sig="Qbn" cx="320" cy="175" r="4.5"/></g>
<g data-hl="g-top"><path class="dg-part" d="M185 40Q202 75 185 110Q230 110 255 75Q230 40 185 40Z"/><circle class="dg-part" cx="260" cy="75" r="5"/><text class="dg-small" x="218" y="80" text-anchor="middle">NOR</text></g>
<g data-hl="g-bot"><path class="dg-part" d="M185 140Q202 175 185 210Q230 210 255 175Q230 140 185 140Z"/><circle class="dg-part" cx="260" cy="175" r="5"/><text class="dg-small" x="218" y="180" text-anchor="middle">NOR</text></g>
<path class="dg-wire" data-sig="Qn" d="M265 75H346"/><path class="dg-wire" data-sig="Qbn" d="M265 175H346"/>
<circle class="dg-lamp" data-sig="Qn" cx="360" cy="75" r="12" stroke="#1b1d3a" stroke-width="3"/><circle class="dg-lamp" data-sig="Qbn" cx="360" cy="175" r="12" stroke="#1b1d3a" stroke-width="3"/>
<text x="360" y="50" text-anchor="middle" data-val="Qn" data-pre="Q = "></text><text x="360" y="212" text-anchor="middle" data-val="Qbn" data-pre="Q' = "></text></svg>`},
  qq:{label:'Present state and next state',html:`<p class="bd-eq" data-hl="q1">Q = present state (now)</p><p class="bd-eq" data-hl="q2">Q+ = next state (after)</p>
<p class="bd-eq" data-hl="q3">Q = 1, R pressed: Q+ = 0</p><p class="bd-note">Q+ is also written Q(t+1) or Q(next)</p><p class="bd-note" data-hl="q4">n memory bits: up to 2ⁿ states</p>`},
  block:{label:'Every sequential circuit',html:`<svg class="dg" viewBox="0 0 400 215" role="img" aria-label="Block diagram of a sequential circuit. Inputs enter a combinational logic block, which gives the outputs. The logic sends the next state down to a memory block of latches or flip-flops, and the memory sends the present state back up to the logic. A clock, CLK, enters the memory.">
<g data-hl="b-logic"><rect class="dg-part" x="120" y="20" width="160" height="70" rx="6"/><text x="200" y="50" text-anchor="middle">Combinational</text><text x="200" y="70" text-anchor="middle">logic</text></g>
<path class="dg-wire" d="M20 55H120"/><text class="dg-small" x="20" y="45">inputs</text>
<path class="dg-wire" d="M280 55H385"/><text class="dg-small" x="385" y="45" text-anchor="end">outputs</text>
<g data-hl="b-mem"><rect class="dg-part" x="120" y="140" width="160" height="60" rx="6"/><text x="200" y="166" text-anchor="middle">Memory</text><text class="dg-small" x="200" y="186" text-anchor="middle">latches, flip-flops</text></g>
<g data-hl="b-ns b-fb"><path class="dg-wire" d="M250 90V140"/><path class="dg-edge" d="M244 130L250 140L256 130"/><text class="dg-small" x="260" y="120">next state Q+</text></g>
<g data-hl="b-ps b-fb"><path class="dg-wire" d="M150 140V90"/><path class="dg-edge" d="M144 100L150 90L156 100"/><text class="dg-small" x="140" y="120" text-anchor="end">present state Q</text></g>
<g data-hl="b-clk"><path class="dg-wire" d="M20 185H120"/><path class="dg-edge" d="M120 177L131 185L120 193"/><text class="dg-small" x="20" y="177">CLK</text></g></svg>`},
  sync:{label:'Two families',html:`<div class="table-wrap"><table class="table table--compare"><thead><tr><th scope="col"></th><th scope="col">Synchronous</th><th scope="col">Asynchronous</th></tr></thead><tbody>
<tr><th scope="row">Changes state</th><td data-hl="s1">at clock ticks only</td><td data-hl="s2">as soon as an input changes</td></tr>
<tr><th scope="row">Clock</th><td data-hl="s1">shared by all memory</td><td data-hl="s2">none</td></tr>
<tr><th scope="row">Examples</th><td data-hl="s1">registers, synchronous counters</td><td data-hl="s2">basic latch, ripple counter</td></tr>
<tr data-hl="s3"><th scope="row">Between ticks</th><td>logic settles, then all bits change together</td><td>bits change at different moments</td></tr></tbody></table></div>`}
 },
 rule:[['Combinational','output depends on present inputs only'],['Sequential','output depends on present inputs and stored state'],
   ['State','the bits held in the memory elements'],['Present state Q','what is stored now'],['Next state Q+','what is stored after the inputs act; say "Q next"'],
   ['Block picture','combinational logic + memory, joined by a feedback loop'],['n memory bits','up to 2ⁿ states'],
   ['Synchronous','changes state only at clock ticks'],['Asynchronous','changes as soon as an input changes; no clock']],
 more:[['Other names for Q+','Q(t+1), Q(next), Q*'],['Memory elements','latch (level-triggered) and flip-flop (edge-triggered)'],
   ['No loop','no memory, so the circuit is combinational'],['Asynchronous examples','basic SR latch, ripple counter'],
   ['Everyday sequential','counters, registers, the program counter in a CPU']],
 alt:['Think of the scoreboard at a football match. It does not show who is kicking the ball right now; it shows the total of everything that has happened so far.',
   'A thermometer is like a combinational circuit: it shows only the present. The scoreboard is sequential, because what it shows depends on the past, kept in memory.'],
 react:[{when:{mode:'forbidden'},say:'S and R are both 1. That is a combination we never use, and the next lesson shows you why. For now, set one of them back to 0.'},
   {when:{mode:'set'},say:'You pressed S, the set button, so Q+ = 1 whatever was stored before. Now copy that 1 into Q stored and let go of S.'},
   {when:{mode:'reset'},say:'You pressed R, the reset button, so Q+ = 0. Copy the 0 into Q stored, and the loop keeps it after you let go.'},
   {when:{mode:'hold',Q:1},say:'Nothing is pressed and the stored bit is 1. The loop keeps feeding that 1 back to itself, so Q+ stays 1. This is memory.'},
   {when:{mode:'hold'},say:'Nothing is pressed and the stored bit is 0. The loop feeds the 0 around, so Q+ stays 0.'}],
 steps:[
  {kind:'hook',show:['two'],say:'A doorbell rings only while you hold the button, and the moment you let go it forgets. A light switch stays where you left it. Every circuit in Module 6A was a doorbell.'},
  {kind:'idea',label:'Combinational: no memory',say:'Those Module 6A circuits are called combinational. Their output depends only on the inputs at this moment, so the same inputs always give the same output. They have no memory at all.'},
  {kind:'idea',label:'Sequential: stored state',hl:['t-mem'],say:'This module builds the light switch. A sequential circuit is one whose output depends on its present inputs and on what it has stored from the past. What it has stored is called its state.'},
  {kind:'idea',label:'One bit of memory',say:'Each stored bit lives in a memory element, a small circuit that holds one bit. You will meet two kinds, called latches and flip-flops. A circuit with n of them can hold up to 2ⁿ different states.'},
  {kind:'see',label:'Recap: the two kinds',show:['vs'],hl:['v1','v2'],say:'Here is the difference side by side. A combinational output depends on present inputs only, while a sequential output depends on inputs plus stored state, and that needs memory.'},
  {kind:'see',label:'Loop, clock, description',hl:['v3','v4','v5'],say:'Read the next rows. A sequential circuit has a feedback loop and usually a clock, and you describe it with a state table or a timing diagram instead of a plain truth table.'},
  {kind:'idea',label:'Feedback: a loop',show:['loop'],set:{S:0,R:0,Q:0},hl:['fb'],say:'How can plain gates remember? The trick is feedback: you wire a gate\'s output back round to an input, making a loop. On the board, each gate\'s output loops back into the other gate.'},
  {kind:'see',label:'Press set',set:{S:1,R:0,Q:0},hl:['in-s'],say:'Press S, the set button, while the loop stores 0. The loop flips over and the output becomes 1. Look at the line Q+ = 1 under the circuit.'},
  {kind:'see',label:'Let go: it remembers',set:{S:0,R:0,Q:1},hl:['fb'],say:'I let go of S and copied the new 1 into Q stored. Nothing is pressed, yet Q+ stays 1, because the loop keeps feeding that 1 back to itself. That is memory.'},
  {kind:'try',label:'Try the loop',set:{S:0,R:0,Q:0},say:'Your turn. Press S or R, then copy Q+ into Q stored the way the real loop would, and let go. Watch how the circuit remembers the last button you pressed.'},
  {kind:'idea',label:'Present state, next state',show:['qq'],hl:['q1','q2'],say:'We need names for before and after. Q is the present state, the bit stored now. Q+, which you say as Q next, is the next state: the bit stored after the inputs have acted.'},
  {kind:'cases',label:'Q and Q+ in an example',show:['loop','qq'],set:{S:0,R:1,Q:1},hl:['q3'],say:'Take Q = 1 and press R, the reset button. The present state is Q = 1, and the next state is Q+ = 0. Books also write Q+ as Q(t+1) or Q(next).'},
  {kind:'idea',label:'The block picture',show:['block'],hl:['b-logic','b-mem'],say:'Every sequential circuit has the same shape. A block of combinational logic does the thinking, and a block of memory holds the state. The two are joined in a loop.'},
  {kind:'see',label:'Logic makes the next state',hl:['b-ns'],say:'Follow the loop. The logic reads the inputs and the present state Q, and works out the next state Q+. That goes down into the memory.'},
  {kind:'see',label:'Memory feeds it back',hl:['b-ps'],say:'The memory holds it and feeds it back up as the new present state. This feedback path is what lets the outputs depend on the past.'},
  {kind:'idea',label:'When does memory update?',hl:['b-clk'],say:'One question is left: when should the memory take the next state? In most circuits a clock signal, written CLK, decides. It is a steady beat, and the next concept looks at it closely.'},
  {kind:'idea',label:'Synchronous circuits',show:['sync'],hl:['s1'],say:'That gives two families. A synchronous sequential circuit changes state only at a tick of the clock. Every memory element shares the clock, so all the bits change together.'},
  {kind:'cases',label:'Asynchronous circuits',hl:['s2'],say:'An asynchronous sequential circuit has no shared clock, so it changes state as soon as an input changes. The loop you just played with is asynchronous: it reacts the instant you press S or R.'},
  {kind:'cases',label:'Why most are synchronous',hl:['s3'],say:'Signals take slightly different times to pass through different gates. With a clock, the logic has the whole gap between ticks to settle, so the memory never stores a half-finished result.'},
  {kind:'tip',tip:{tag:'trap',note:'Sequential does not mean clocked. A basic latch is sequential with no clock at all.',for:'s2'},say:'Here is a trap. Memory, not a clock, is what makes a circuit sequential. A basic latch remembers, so it is sequential, even though it has no clock.'},
  {kind:'tip',show:['block'],tip:{tag:'hook',note:'Sequential = combinational logic + memory + a feedback loop.',for:'b-fb'},say:'To remember the shape, think of three pieces: logic, memory and the loop between them. If a circuit has no loop, it cannot remember, so it is combinational.'},
  {kind:'rule',show:['rule'],say:'Here is everything about sequential circuits on one card. Read down the left side first, then check that each line on the right makes sense to you.'},
  {kind:'check',ask:{opts:['A 4-bit adder','A 3-to-8 decoder','A register that holds a number'],a:2,why:['An adder is tempting because it sits inside every processor. But its sum depends only on the two numbers going in now, so it is combinational.','A decoder is tempting because it has many outputs. But each output depends only on the present code inputs, so it has no memory.','Right. A register keeps its number after the inputs change, so its output depends on stored state. Storing makes it sequential.']},
    say:'Quick check. Which of these is a sequential circuit?'},
  {kind:'check',ask:{opts:['3','6','8'],a:2,why:['3 is tempting because there are 3 elements. But each one can be 0 or 1 on its own, so the choices multiply rather than add.','6 is tempting if you add 2 for each element. The choices multiply instead: 2 times 2 times 2.','Yes. Each bit has 2 values, so 3 bits give 2 times 2 times 2, which is 8 states, from 000 to 111.']},
    say:'One more. A circuit has 3 memory elements, each holding one bit. How many different states can it hold at most?'},
  {kind:'more',show:['more'],say:'A few extra details are on the board. You do not need them for the next concept, but they can turn up in multiple choice questions.'}
 ]},

/* ------------------------------------------------------------------ */
{id:'clock',title:'The clock signal',
 panels:{
  wave:{label:'The clock: a square wave',html:`<svg class="dg" viewBox="0 0 400 190" role="img" aria-label="A clock signal: a square wave that switches between low 0 and high 1. The jump from 0 to 1 is the rising or positive edge; the drop from 1 to 0 is the falling or negative edge. The period T runs from one rising edge to the next.">
<text class="dg-small" x="14" y="65" text-anchor="middle">1</text><text class="dg-small" x="14" y="125" text-anchor="middle">0</text>
<path class="dg-wave dg-wave--clk" d="M26 120H70V60H130V120H190V60H250V120H310V60H370V120H390"/>
<g data-hl="c-high"><text x="100" y="96" text-anchor="middle">high</text></g>
<g data-hl="c-low"><text x="160" y="96" text-anchor="middle">low</text></g>
<g data-hl="c-rise"><circle class="dg-edge" cx="190" cy="90" r="14"/><text class="dg-small" x="182" y="22" text-anchor="end">rising edge</text><text class="dg-small" x="182" y="40" text-anchor="end">0 → 1</text></g>
<g data-hl="c-fall"><circle class="dg-edge" cx="250" cy="90" r="14"/><text class="dg-small" x="258" y="22">falling edge</text><text class="dg-small" x="258" y="40">1 → 0</text></g>
<g data-hl="c-T"><path class="dg-tick" d="M190 120V168M310 120V168"/><path class="dg-edge" d="M190 160H310M198 154L190 160L198 166M302 154L310 160L302 166"/><text class="dg-small" x="250" y="182" text-anchor="middle">period T</text></g></svg>`},
  freq:{label:'Period and frequency',html:`<p class="bd-eq" data-hl="f0">f = 1 / T</p><p class="bd-eq" data-hl="f0">T = 1 / f</p>
<ul class="bd-list"><li data-hl="f1">1 GHz: T = 1 / 10⁹ s = 1 ns</li><li data-hl="f2">100 MHz: T = 1 / 10⁸ s = 10 ns</li><li data-hl="f3">T = 20 ns: f = 1 / (20 × 10⁻⁹) = 50 MHz</li>
<li data-hl="f4">Duty cycle = high time / T × 100%</li><li data-hl="f5">3 ns high, T = 10 ns: 30%</li></ul>
<p class="bd-note">k = 10³, M = 10⁶, G = 10⁹; m = 10⁻³, µ = 10⁻⁶, n = 10⁻⁹</p>`},
  trig:{label:'Level-triggered and edge-triggered',html:`<svg class="dg" viewBox="0 0 400 205" role="img" aria-label="Two copies of the clock. Top, level-triggered: the whole high part of each cycle is shaded, because the element acts all the time the clock is 1. Bottom, edge-triggered: only the rising edges are marked with dots, because the element acts only at those instants.">
<g data-hl="lv"><text class="dg-small" x="20" y="18">level-triggered: latch</text>
<rect class="dg-part--accent" x="70" y="35" width="60" height="50" opacity=".55"/><rect class="dg-part--accent" x="190" y="35" width="60" height="50" opacity=".55"/><rect class="dg-part--accent" x="310" y="35" width="60" height="50" opacity=".55"/>
<path class="dg-wave dg-wave--clk" d="M20 85H70V35H130V85H190V35H250V85H310V35H370V85H390"/></g>
<g data-hl="ed"><text class="dg-small" x="20" y="123">edge-triggered: flip-flop</text>
<path class="dg-wave dg-wave--clk" d="M20 190H70V140H130V190H190V140H250V190H310V140H370V190H390"/>
<circle class="dg-ink" cx="70" cy="165" r="7"/><circle class="dg-ink" cx="190" cy="165" r="7"/><circle class="dg-ink" cx="310" cy="165" r="7"/></g></svg>`}
 },
 rule:[['Clock (CLK)','square wave switching between 0 and 1 at a fixed rate'],['High, low','the levels 1 and 0; each lasts a stretch of time'],
   ['Period T','time for one full cycle'],['Frequency f','cycles per second, in hertz (Hz); f = 1/T'],['Worked values','1 GHz: T = 1 ns; 100 MHz: T = 10 ns'],
   ['Duty cycle','high time / T × 100%; square wave 50%'],['Rising edge','the 0 → 1 instant; positive or leading edge'],
   ['Falling edge','the 1 → 0 instant; negative or trailing edge'],['Level-triggered','acts all through the active level: latch'],
   ['Edge-triggered','acts only at the active edge: flip-flop']],
 more:[['Unit prefixes','k 10³, M 10⁶, G 10⁹; m 10⁻³, µ 10⁻⁶, n 10⁻⁹'],['Setup time','inputs must be steady this long before the edge'],
   ['Hold time','inputs must stay steady this long after the edge'],['Propagation delay','time from the edge until Q actually changes'],
   ['Symbols (preview)','triangle on the clock input: edge; bubble plus triangle: falling edge']],
 alt:['Think of a class photo. A latch is a window with the blind up: while it is open, you see every movement as it happens.',
   'A flip-flop is the camera: it captures one instant, the click, which is the clock edge. The clock is the photographer counting to three at a steady beat.'],
 steps:[
  {kind:'hook',show:['wave'],say:'Picture a rowing crew. Someone calls out a steady beat, and every rower pulls on the same call, so the boat runs smoothly. A digital circuit with thousands of memory bits needs a beat like that too.'},
  {kind:'idea',label:'The clock signal',say:'That beat is the clock signal, written CLK. It switches between 0 and 1 again and again at a fixed rate. Drawn against time, it makes the shape on the board, called a square wave.'},
  {kind:'see',label:'High level',hl:['c-high'],say:'When the clock sits at 1, we say it is high, or at its high level. A level is a value that lasts for a stretch of time.'},
  {kind:'see',label:'Low level',hl:['c-low'],say:'When it sits at 0, it is low. A plain clock spends half its time high and half low, then repeats forever.'},
  {kind:'idea',label:'Period T',hl:['c-T'],say:'The time for one full cycle, one high part plus one low part, is called the period, written T. Measure it from any point to the same point in the next cycle, as the arrow does.'},
  {kind:'idea',label:'Frequency f = 1/T',show:['wave','freq'],hl:['f0'],say:'The frequency f is how many cycles happen in one second, measured in hertz (Hz). Period and frequency are flips of each other: f = 1/T, and T = 1/f.'},
  {kind:'cases',label:'1 GHz to period',hl:['f1'],say:'Example one. A 1 GHz clock runs 10⁹, or one billion, cycles per second. So T = 1/10⁹ seconds, which is 1 nanosecond (ns), a billionth of a second.'},
  {kind:'cases',label:'100 MHz to period',hl:['f2'],say:'Example two. 100 MHz is 100 million, or 10⁸, cycles per second, so T = 1/10⁸ seconds, which is 10 ns. A slower clock has a longer period.'},
  {kind:'cases',label:'Period to frequency',hl:['f3'],say:'Example three goes the other way. If T = 20 ns, then f = 1/(20 × 10⁻⁹) = 5 × 10⁷ hertz, which is 50 MHz.'},
  {kind:'tip',tip:{tag:'speed',note:'T in ns = 1000 / f in MHz. Not safe until f is in MHz: convert GHz or kHz first.',for:'f2'},say:'Speed hack: for the period in nanoseconds, divide 1000 by the frequency in megahertz, so 500 MHz gives 2 ns. It is not safe until the frequency is in MHz, so convert first.'},
  {kind:'idea',label:'Duty cycle',hl:['f4','f5'],say:'The duty cycle is the share of each period that the clock is high, as a percentage. A plain square wave has 50%. If it is high for 3 ns of a 10 ns period, the duty cycle is 30%.'},
  {kind:'see',label:'Rising edge',show:['wave'],hl:['c-rise'],say:'Now look where the level changes. The instant the clock jumps from 0 to 1 is the rising edge, also called the positive edge or leading edge.'},
  {kind:'see',label:'Falling edge',hl:['c-fall'],say:'The instant it drops from 1 to 0 is the falling edge, also called the negative edge or trailing edge. Each cycle has exactly one rising edge and one falling edge.'},
  {kind:'idea',label:'A level lasts, an edge is an instant',hl:['c-high','c-rise'],say:'Notice the difference in time. A level lasts for half a period, but an edge is a single instant that takes almost no time at all.'},
  {kind:'idea',label:'Level-triggered',show:['trig'],hl:['lv'],say:'That difference gives two ways for a memory element to listen to the clock. A level-triggered element acts during a level: the whole time the signal is 1, any input change gets through.'},
  {kind:'idea',label:'Edge-triggered',hl:['ed'],say:'An edge-triggered element acts only at an edge. It looks at its inputs at that one instant and ignores them for the rest of the cycle.'},
  {kind:'cases',label:'Positive or negative edge',hl:['ed'],say:'An edge-triggered element listens to one kind of edge only. Positive-edge triggered means it acts at each rising edge, and negative-edge triggered means it acts at each falling edge.'},
  {kind:'cases',label:'Latch or flip-flop',hl:['lv','ed'],say:'These two give the names you will use all module. A latch is level-triggered, and a flip-flop is edge-triggered. That one sentence answers a common exam question.'},
  {kind:'tip',tip:{tag:'connects',note:'Latch = level-triggered. Flip-flop = edge-triggered. Both store one bit.',for:'ed'},say:'Keep this pair in mind. The next lesson builds latches, which listen to a level, and later lessons build flip-flops, which listen to an edge.'},
  {kind:'tip',show:['wave'],tip:{tag:'trap',note:'Positive edge means the instant of 0 → 1, not the whole time the clock is 1.',for:'c-rise'},say:'A common slip is to read positive edge as while the clock is 1. A positive edge is only the instant it rises; the time spent at 1 is the high level.'},
  {kind:'rule',show:['rule'],say:'Here is the clock on one card: the two levels, the two edges, period and frequency, the duty cycle, and the two ways of triggering.'},
  {kind:'check',ask:{opts:['4 ns','0.4 ns','25 ns'],a:0,why:['Right. T = 1/(250 × 10⁶) = 4 × 10⁻⁹ seconds, which is 4 ns. The shortcut agrees: 1000 / 250 = 4.','0.4 ns is tempting if a power of ten slips. That would be a 2.5 GHz clock, ten times faster.','25 ns is tempting because the digits 2 and 5 appear in 250. But 25 ns gives f = 40 MHz, a much slower clock.']},
    say:'Quick check. A clock runs at 250 MHz. What is its period?'},
  {kind:'check',ask:{opts:['Level-triggered','Positive-edge triggered','Negative-edge triggered'],a:2,why:['Level is tempting because 1 and 0 are levels. But it acts at an instant, not during a stretch, so it is edge-triggered.','Positive edge is tempting because an edge is involved. But 1 to 0 is a fall, and positive means rising.','Yes. The drop from 1 to 0 is the negative edge, so the element is negative-edge triggered.']},
    say:'One more. A memory element changes only at the instant CLK goes from 1 to 0. How is it triggered?'},
  {kind:'more',show:['more'],say:'A few extra timing words are on the board. Setup time, hold time and propagation delay sometimes appear in multiple choice questions.'}
 ]}
]});
