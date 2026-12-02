/* Module 6A lesson, part 1: combinational circuits and the half adder.
   Format: see DESIGN.md, "Teacher-led lessons". Every bubble is 1 to 3 full sentences, 40 words or fewer. */
NG.lesson('m6a',{order:1,concepts:[

/* ------------------------------------------------------------------ */
{id:'combinational',title:'Combinational circuits',
 panels:{
  judges:{label:'Majority of 3: the judges\' light',lab:{model:'maj3',in:[{id:'A',label:'Judge A'},{id:'B',label:'Judge B'},{id:'C',label:'Judge C'}],
    read:['AB = {AB}, AC = {AC}, BC = {BC}','Y = AB + AC + BC = {Y}','Yes votes: {n} of 3'],
    table:{key:'m',title:'Show all 8 rows',cols:[{k:'A'},{k:'B'},{k:'C'},{k:'AB',sep:true},{k:'AC'},{k:'BC'},{k:'Y',sep:true}]}},
   fig:`<svg class="dg" viewBox="0 0 380 200" role="img" aria-label="Majority circuit: three AND gates take the pairs AB, AC and BC, and an OR gate joins them into Y">
<g data-hl="g-ab"><path class="dg-wire" data-sig="A" d="M40 30H122"/><path class="dg-wire" data-sig="B" d="M40 50H122"/><path class="dg-part" d="M120 20H150A20 20 0 0 1 150 60H120Z"/></g>
<g data-hl="g-ac"><path class="dg-wire" data-sig="A" d="M40 90H122"/><path class="dg-wire" data-sig="C" d="M40 110H122"/><path class="dg-part" d="M120 80H150A20 20 0 0 1 150 120H120Z"/></g>
<g data-hl="g-bc"><path class="dg-wire" data-sig="B" d="M40 150H122"/><path class="dg-wire" data-sig="C" d="M40 170H122"/><path class="dg-part" d="M120 140H150A20 20 0 0 1 150 180H120Z"/></g>
<path class="dg-wire" data-sig="AB" d="M170 40H228V85H250"/><path class="dg-wire" data-sig="AC" d="M170 100H250"/><path class="dg-wire" data-sig="BC" d="M170 160H236V115H250"/>
<g data-hl="g-or"><path class="dg-part" d="M244 70Q260 100 244 130Q289 130 309 100Q289 70 244 70Z"/></g>
<path class="dg-wire" data-sig="Y" d="M309 100H344"/><circle class="dg-lamp" data-sig="Y" cx="356" cy="100" r="12" stroke="#1b1d3a" stroke-width="3"/>
<text x="28" y="35" text-anchor="end">A</text><text x="28" y="55" text-anchor="end">B</text><text x="28" y="95" text-anchor="end">A</text><text x="28" y="115" text-anchor="end">C</text><text x="28" y="155" text-anchor="end">B</text><text x="28" y="175" text-anchor="end">C</text>
<text class="dg-small" x="176" y="30" data-val="AB" data-pre="AB = "></text><text class="dg-small" x="176" y="95" data-val="AC" data-pre="AC = "></text><text class="dg-small" x="176" y="190" data-val="BC" data-pre="BC = "></text>
<text x="356" y="138" text-anchor="middle" data-val="Y" data-pre="Y = "></text></svg>`},
  vs:{label:'Two kinds of circuit',html:`<div class="table-wrap"><table class="table table--compare"><thead><tr><th scope="col"></th><th scope="col">Combinational</th><th scope="col">Sequential</th></tr></thead><tbody>
<tr><th scope="row">Output depends on</th><td>present inputs only</td><td>inputs + stored state</td></tr>
<tr><th scope="row">Memory</th><td>none</td><td>latches, flip-flops</td></tr>
<tr><th scope="row">Feedback loop</th><td>none</td><td>yes</td></tr>
<tr><th scope="row">Clock</th><td>not needed</td><td>usually</td></tr>
<tr><th scope="row">Examples</th><td>adders, MUX, decoders</td><td>counters, registers</td></tr></tbody></table></div>`},
  proc:{label:'Design procedure',html:`<ol class="bd-steps"><li data-hl="p1">Problem: name inputs and outputs</li><li data-hl="p2">Truth table: 2ⁿ rows</li><li data-hl="p3">Simplify: K-map or algebra</li><li data-hl="p4">Equation: simplest SOP</li><li data-hl="p5">Circuit: draw the gates</li></ol>`},
  tt:{label:'Truth table, Y = 1 for 2 or more yes votes',html:`<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">m</th><th scope="col">A</th><th scope="col">B</th><th scope="col">C</th><th scope="col" class="sep">Y</th></tr></thead><tbody>
<tr><td>0</td><td>0</td><td>0</td><td>0</td><td class="sep">0</td></tr><tr><td>1</td><td>0</td><td>0</td><td>1</td><td class="sep">0</td></tr><tr><td>2</td><td>0</td><td>1</td><td>0</td><td class="sep">0</td></tr>
<tr data-hl="r3"><td>3</td><td>0</td><td>1</td><td>1</td><td class="sep is-1">1</td></tr><tr><td>4</td><td>1</td><td>0</td><td>0</td><td class="sep">0</td></tr>
<tr data-hl="r5"><td>5</td><td>1</td><td>0</td><td>1</td><td class="sep is-1">1</td></tr><tr data-hl="r6"><td>6</td><td>1</td><td>1</td><td>0</td><td class="sep is-1">1</td></tr><tr data-hl="r7"><td>7</td><td>1</td><td>1</td><td>1</td><td class="sep is-1">1</td></tr></tbody></table></div>
<p class="bd-eq">Y = Σm(3, 5, 6, 7)</p>`},
  kmap:{label:'K-map: three pairs',html:`<div class="kmap" style="grid-template-columns:auto repeat(4,auto)" role="img" aria-label="Karnaugh map of Y with columns BC 00 01 11 10 and rows A 0 and 1. Ones at m3, m5, m6 and m7, grouped as three pairs that share m7.">
<span class="kmap__corner">A \\ BC</span><span class="kmap__hd kmap__hd--col">00</span><span class="kmap__hd kmap__hd--col">01</span><span class="kmap__hd kmap__hd--col">11</span><span class="kmap__hd kmap__hd--col">10</span>
<span class="kmap__hd kmap__hd--row">0</span><span class="kcell is-0"><span class="mi">0</span>0</span><span class="kcell is-0"><span class="mi">1</span>0</span><span class="kcell is-1" data-hl="k-bc"><span class="mi">3</span>1</span><span class="kcell is-0"><span class="mi">2</span>0</span>
<span class="kmap__hd kmap__hd--row">1</span><span class="kcell is-0"><span class="mi">4</span>0</span><span class="kcell is-1" data-hl="k-ac"><span class="mi">5</span>1</span><span class="kcell is-1" data-hl="k-bc k-ac k-ab"><span class="mi">7</span>1</span><span class="kcell is-1" data-hl="k-ab"><span class="mi">6</span>1</span></div>
<ul class="bd-list"><li data-hl="k-bc">m3 + m7: A changes, so drop it: BC</li><li data-hl="k-ac">m5 + m7: B changes: AC</li><li data-hl="k-ab">m6 + m7: C changes: AB</li></ul>`}
 },
 rule:[['Combinational','output depends on present inputs only'],['Sequential','output depends on inputs and stored state'],['Combinational has','no memory, no feedback loop, no clock'],
   ['Truth table size','2ⁿ rows for n inputs'],['Design steps','problem, truth table, simplify, equation, circuit'],['Majority of 3','Y = AB + AC + BC = Σm(3, 5, 6, 7)']],
 more:[['Blocks in this module','adders, subtractors, MUX, DEMUX, decoders, encoders, comparators, code converters'],['Settling','output is valid after the gate delays'],['Majority of 3','equals a full adder\'s carry out']],
 alt:['Think of a desk lamp and a TV. The lamp is on or off depending only on where the switch is right now: that is combinational.',
   'The TV channel depends on which buttons you pressed earlier, because the TV remembers. Remembering is what makes a circuit sequential.'],
 react:[{when:{n:3},say:'All three judges said yes. Now all three AND gates give 1, and the OR gate still just gives 1. Extra yes votes never push the output above 1.'},
   {when:{n:2},say:'Two yes votes: A = {A}, B = {B}, C = {C}. Exactly one AND gate sees two 1s, so it fires, and the OR gate turns the light on.'},
   {when:{n:1},say:'Only one judge said yes. Every AND gate needs both of its inputs at 1, so none of them fires and the light stays off.'},
   {when:{n:0},say:'Nobody said yes, so every AND gate gives 0, and so does the OR gate.'}],
 steps:[
  {kind:'hook',show:['judges'],set:{A:0,B:0,C:0},say:'Imagine three judges, A, B and C, each with a yes button. A contestant goes through when at least two of them press yes. The light on the board has to show that result instantly.'},
  {kind:'idea',say:'A circuit like this is called combinational. That means its output depends only on the inputs at this moment. It has no memory, so it never cares what the buttons did a minute ago.'},
  {kind:'idea',show:['vs'],say:'The other kind of circuit is called sequential. It stores something, so its output depends on the inputs and on what it remembers, the way a counter does. Everything in this module is combinational.'},
  {kind:'see',show:['judges'],set:{A:1,B:1,C:0},hl:['g-ab'],say:'Watch the board. Judges A and B press yes and C presses no. The top AND gate sees A and B both at 1, so it outputs 1, and the OR gate passes that 1 to the light.'},
  {kind:'try',label:'Try the judges',say:'Now you try. Press the judges\' switches under the circuit and watch which AND gate wakes up. Can you light it using a pair I have not shown you yet?'},
  {kind:'idea',show:['proc'],say:'How would you design a circuit like this from nothing? Every combinational circuit is designed with the same five steps, listed on the board. Let me walk through them with the judges.'},
  {kind:'cases',label:'Step 1: the problem',hl:['p1'],say:'Step one is to say the problem in words and name the inputs and outputs. Here the inputs are A, B and C, one per judge, and the output Y is 1 when the contestant goes through.'},
  {kind:'cases',label:'Step 2: truth table',show:['proc','tt'],hl:['p2','r3','r5','r6','r7'],say:'Step two is the truth table, which lists every possible input. Three inputs give 2 times 2 times 2, which is 8 rows. Y is 1 on rows 3, 5, 6 and 7, the rows with at least two 1s.'},
  {kind:'cases',label:'Step 3: simplify',show:['proc','kmap'],hl:['p3'],say:'Step three is to simplify. A Karnaugh map, or K-map, is a grid that puts neighbouring rows side by side. Here the 1s form three pairs, and each pair lets you drop the one input that changes.'},
  {kind:'cases',label:'Step 4: equation',hl:['p4','k-ab','k-ac','k-bc'],say:'Step four is to write the simplest equation from the groups. The three pairs give AB, AC and BC, so Y = AB + AC + BC. In logic, plus means OR.'},
  {kind:'cases',label:'Step 5: circuit',show:['proc','judges'],hl:['p5','g-ab','g-ac','g-bc','g-or'],say:'Step five is to draw it: one AND gate for each term and one OR gate to join them. That is exactly the judges\' circuit you have been playing with.'},
  {kind:'tip',tip:{tag:'connects',note:'Y = AB + AC + BC is also a full adder\'s carry out.',for:'g-or'},say:'Keep this equation in mind. When we reach the full adder, its carry out turns out to be this same majority of three bits.'},
  {kind:'rule',show:['rule'],say:'Here is everything about combinational circuits on one card. Read down the left side first, then check that each line on the right makes sense to you.'},
  {kind:'check',ask:{opts:['Combinational','Sequential'],a:1,why:['That is tempting, because it is built from gates too. But counting means remembering the earlier presses, and a combinational circuit cannot remember anything.','Right. To count, the circuit has to keep the count so far, and keeping means memory. Memory makes it sequential.']},
    say:'Quick check. A circuit counts how many times a button has been pressed. Is it combinational or sequential?'},
  {kind:'check',show:['tt'],ask:{opts:['Y = 0','Y = 1'],a:1,why:['It is tempting to think B\'s no vote blocks the result. But A and C are two yes votes, so the AND gate for AC fires and Y is 1.','Yes. A and C make two yes votes, the AC gate outputs 1, and the OR gate passes it on. That is row 5 of the table.']},
    say:'One more. With A = 1, B = 0 and C = 1, what does the judges\' circuit output? Find the row in the truth table if it helps.'},
  {kind:'more',show:['more'],say:'A few extra details are on the board. You do not need them for the next concept, but they can turn up in multiple choice questions.'}
 ]},

/* ------------------------------------------------------------------ */
{id:'half-adder',title:'Half adder',
 panels:{
  sums:{label:'Adding two bits',html:`<div class="bd-sums"><p class="bd-eq">0 + 0 = 0<span class="bd-sub"> = 00</span></p><p class="bd-eq">0 + 1 = 1<span class="bd-sub"> = 01</span></p><p class="bd-eq">1 + 0 = 1<span class="bd-sub"> = 01</span></p><p class="bd-eq" data-hl="sum-11">1 + 1 = 2<span class="bd-sub"> = 10</span></p></div>
<p class="bd-note">carry, sum</p>`},
  ha:{label:'Half adder',lab:{model:'ha',in:[{id:'A'},{id:'B'}],
    read:['S = A ⊕ B = {A} ⊕ {B} = {S}','C = A · B = {A} · {B} = {C}','C S = {C}{S} in binary = {n}'],
    table:{key:'m',title:'Show all 4 rows',cols:[{k:'A'},{k:'B'},{k:'C',sep:true},{k:'S'}]}},
   fig:`<svg class="dg" viewBox="0 0 380 170" role="img" aria-label="Half adder: A and B feed an XOR gate giving the sum S and an AND gate giving the carry C">
<g data-hl="g-in"><path class="dg-wire" data-sig="A" d="M30 42H148"/><path class="dg-wire" data-sig="A" d="M70 42V122H156"/><path class="dg-wire" data-sig="B" d="M30 58H148"/><path class="dg-wire" data-sig="B" d="M100 58V138H156"/>
<circle class="dg-node" cx="70" cy="42" r="4.5"/><circle class="dg-node" cx="100" cy="58" r="4.5"/><text x="14" y="47" text-anchor="middle">A</text><text x="14" y="63" text-anchor="middle">B</text></g>
<path class="dg-wire" data-sig="S" d="M202 50H262"/><path class="dg-wire" data-sig="C" d="M198 130H262"/>
<g data-hl="g-xor"><path class="dg-part" d="M150 30Q166 50 150 70Q190 70 206 50Q190 30 150 30Z"/><path class="dg-part" style="fill:none" d="M142 30Q158 50 142 70"/><text class="dg-small" x="176" y="24" text-anchor="middle">XOR</text></g>
<g data-hl="g-and"><path class="dg-part" d="M150 110H180A20 20 0 0 1 180 150H150Z"/><text class="dg-small" x="172" y="104" text-anchor="middle">AND</text></g>
<text x="268" y="55" data-val="S" data-pre="S = "></text><text x="268" y="135" data-val="C" data-pre="C = "></text></svg>`}
 },
 rule:[['Sum','S = A ⊕ B, 1 when the inputs differ'],['Carry','C = AB, 1 only for 1 + 1'],['As minterms','S = Σm(1, 2), C = Σm(3)'],['Gates','one XOR and one AND'],['Limit','no carry input, so rightmost column only']],
 more:[['Why "half"','it adds 2 bits; a full column needs 3'],['C S together','the 2-bit count of 1s in A and B'],['Built from NAND only','5 NAND gates (4 make XOR, 1 more inverts NAND to AND)']],
 alt:['Think of a mileage counter whose digits only go 0 and 1. When a digit already shows 1 and you add 1, it rolls back to 0 and nudges the next digit up.',
   'The roll back is the sum bit, and the nudge is the carry. A half adder is one digit of that counter.'],
 react:[{when:{A:1,B:1},say:'1 plus 1 is two. The XOR sees equal inputs and gives S = 0, while the AND sees two 1s and gives C = 1. Together C S reads 10, which is two in binary.'},
   {when:{A:1,B:0},say:'Only A is 1, so the inputs differ. The XOR gives S = 1, and the AND gives C = 0 because it needs both inputs at 1.'},
   {when:{A:0,B:1},say:'Only B is 1. Order does not matter in addition, so this gives the same as 1 plus 0: S = 1 and C = 0.'},
   {when:{A:0,B:0},say:'0 plus 0 is 0. Both gates output 0.'}],
 steps:[
  {kind:'hook',show:['sums'],say:'When you add 7 and 5 on paper, you write 2 and carry 1. Computers add in binary, where every digit is 0 or 1, and they carry too. Let us build the smallest circuit that adds.'},
  {kind:'see',hl:['sum-11'],say:'Here are all four ways to add two bits. The first three fit in one digit. But 1 plus 1 is two, and two in binary is 10: a 0 in this column and a 1 carried to the next.'},
  {kind:'idea',say:'So adding two bits needs two outputs. S, the sum, is the digit you write down, and C, the carry, is the digit you pass to the next column. A circuit that does exactly this is called a half adder.'},
  {kind:'see',show:['ha','sums'],set:{A:1,B:0},hl:['g-xor'],say:'Look at the sum: it is 1 when the two bits are different. The XOR gate, short for exclusive OR, gives 1 only when its inputs differ. So the sum is S = A XOR B.'},
  {kind:'see',set:{A:1,B:1},hl:['g-and'],say:'Now the carry: it is 1 only for 1 plus 1. The AND gate gives 1 only when both inputs are 1. So the carry is C = A AND B, usually written AB.'},
  {kind:'try',label:'Try the half adder',show:['ha'],set:{A:0,B:0},say:'Your turn. Flip A and B and watch the S and C wires light up, while the lines under the circuit show the equations with your numbers. Try all four combinations.'},
  {kind:'cases',label:'Case 0 + 0',set:{A:0,B:0},say:'Case one: A = 0 and B = 0. There is nothing to add, so S = 0 and C = 0.'},
  {kind:'cases',label:'Case 0 + 1',set:{A:0,B:1},say:'Case two: A = 0 and B = 1. The answer is one, so S = 1 and there is no carry, C = 0.'},
  {kind:'cases',label:'Case 1 + 0',set:{A:1,B:0},say:'Case three: A = 1 and B = 0. Order does not matter when you add, so this matches case two: S = 1 and C = 0.'},
  {kind:'cases',label:'Case 1 + 1',set:{A:1,B:1},hl:['g-and'],say:'Case four: A = 1 and B = 1. The answer two needs two digits, so S = 0 and C = 1. This is the only case that makes a carry.'},
  {kind:'tip',tip:{tag:'trap',note:'A half adder has no carry input. It can only add the rightmost column.',for:'g-in'},say:'Here is the trap. A half adder has no input for a carry coming from the column on its right. That is why it is only half: it suits the rightmost column and no other.'},
  {kind:'tip',tip:{tag:'hook',note:'Sum asks "different?" (XOR). Carry asks "both?" (AND).',for:'g-xor'},say:'An easy way to remember it: the sum asks whether the bits are different, and the carry asks whether they are both 1.'},
  {kind:'rule',show:['rule'],say:'Here is the whole half adder on one card: the two equations, the same thing as minterm lists, the two gates, and its one limit.'},
  {kind:'check',ask:{opts:['AND','XOR','OR'],a:0,why:['Right. The carry is 1 only when both bits are 1, and that is exactly what AND does.','XOR is tempting because it sits right beside the carry in the circuit, but XOR makes the sum. It gives 0 for 1 plus 1, exactly when a carry is needed.','OR is tempting because it sounds like adding. But OR also gives 1 for 0 plus 1, and that case has no carry.']},
    say:'Quick check. Which gate makes the half adder\'s carry?'},
  {kind:'check',ask:{opts:['S = 1, C = 1','S = 0, C = 1','S = 1, C = 0'],a:1,why:['This is tempting if you think "two 1s in, two 1s out". But two is written 10 in binary, so the sum digit is 0.','Yes. 1 plus 1 is two, which is 10 in binary: carry 1, sum 0.','This would be the answer for 0 plus 1. With both inputs at 1 the XOR gives 0, and the carry must appear.']},
    say:'What does a half adder output for A = 1 and B = 1?'},
  {kind:'more',show:['more'],say:'Some extra facts for multiple choice are on the board, including how many NAND gates it takes to build a half adder.'}
 ]}
]});
