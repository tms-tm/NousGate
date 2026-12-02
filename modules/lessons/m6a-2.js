/* Module 6A lesson, part 2: full adder, full adder from half adders, half and full subtractor,
   and the combined adder/subtractor with a control input (PYQ 2020 Sem1 Q4, 2012 Sem1 Q4).
   Format: see DESIGN.md, "Teacher-led lessons". Every bubble is 1 to 3 full sentences, 40 words or fewer. */
NG.lesson('m6a',{order:2,concepts:[

/* ------------------------------------------------------------------ */
{id:'full-adder',title:'Full adder',
 panels:{
  col:{label:'3 + 3 in binary, column by column',html:`<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col"></th><th scope="col">Column 2</th><th scope="col">Column 1</th><th scope="col">Column 0</th></tr></thead><tbody>
<tr><th scope="row">Carry in</th><td>1</td><td data-hl="mid" class="is-1">1</td><td data-hl="right">none</td></tr>
<tr><th scope="row">A = 3</th><td>0</td><td data-hl="mid">1</td><td data-hl="right">1</td></tr>
<tr><th scope="row">B = 3</th><td>0</td><td data-hl="mid">1</td><td data-hl="right">1</td></tr>
<tr><th scope="row" class="sep">Sum = 6</th><td class="sep">1</td><td class="sep" data-hl="mid">1</td><td class="sep" data-hl="right">0</td></tr></tbody></table></div>
<p class="bd-eq" data-hl="right">Column 0: 1 + 1 = 10</p><p class="bd-eq" data-hl="mid">Column 1: 1 + 1 + 1 = 11</p>`},
  tt:{label:'Full adder truth table',html:`<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">m</th><th scope="col">A</th><th scope="col">B</th><th scope="col">Cin</th><th scope="col" class="sep">1s</th><th scope="col" class="sep">Cout</th><th scope="col">S</th></tr></thead><tbody>
<tr data-hl="c0"><td>0</td><td>0</td><td>0</td><td>0</td><td class="sep">0</td><td class="sep">0</td><td>0</td></tr><tr data-hl="c1"><td>1</td><td>0</td><td>0</td><td>1</td><td class="sep">1</td><td class="sep">0</td><td class="is-1">1</td></tr><tr data-hl="c1"><td>2</td><td>0</td><td>1</td><td>0</td><td class="sep">1</td><td class="sep">0</td><td class="is-1">1</td></tr><tr data-hl="c2"><td>3</td><td>0</td><td>1</td><td>1</td><td class="sep">2</td><td class="sep is-1">1</td><td>0</td></tr>
<tr data-hl="c1"><td>4</td><td>1</td><td>0</td><td>0</td><td class="sep">1</td><td class="sep">0</td><td class="is-1">1</td></tr><tr data-hl="c2"><td>5</td><td>1</td><td>0</td><td>1</td><td class="sep">2</td><td class="sep is-1">1</td><td>0</td></tr><tr data-hl="c2"><td>6</td><td>1</td><td>1</td><td>0</td><td class="sep">2</td><td class="sep is-1">1</td><td>0</td></tr><tr data-hl="c3"><td>7</td><td>1</td><td>1</td><td>1</td><td class="sep">3</td><td class="sep is-1">1</td><td class="is-1">1</td></tr></tbody></table></div>
<p class="bd-eq" data-hl="eq-s">S = Σm(1, 2, 4, 7)</p><p class="bd-eq" data-hl="eq-c">Cout = Σm(3, 5, 6, 7)</p>`},
  ks:{label:'K-map of S: no groups',html:`<div class="kmap" style="grid-template-columns:auto repeat(4,auto)" role="img" aria-label="Karnaugh map of S with columns B Cin 00 01 11 10 and rows A 0 and 1. Ones at m1, m2, m4 and m7 in a chessboard pattern, so no two ones are neighbours.">
<span class="kmap__corner">A \\ B Cin</span><span class="kmap__hd kmap__hd--col">00</span><span class="kmap__hd kmap__hd--col">01</span><span class="kmap__hd kmap__hd--col">11</span><span class="kmap__hd kmap__hd--col">10</span>
<span class="kmap__hd kmap__hd--row">0</span><span class="kcell is-0"><span class="mi">0</span>0</span><span class="kcell is-1" data-hl="k-s"><span class="mi">1</span>1</span><span class="kcell is-0"><span class="mi">3</span>0</span><span class="kcell is-1" data-hl="k-s"><span class="mi">2</span>1</span>
<span class="kmap__hd kmap__hd--row">1</span><span class="kcell is-1" data-hl="k-s"><span class="mi">4</span>1</span><span class="kcell is-0"><span class="mi">5</span>0</span><span class="kcell is-1" data-hl="k-s"><span class="mi">7</span>1</span><span class="kcell is-0"><span class="mi">6</span>0</span></div>
<p class="bd-eq" data-hl="k-s">S = A ⊕ B ⊕ Cin</p><p class="bd-note">1 when the count of 1s is odd</p>`},
  kc:{label:'K-map of Cout: three pairs',html:`<div class="kmap" style="grid-template-columns:auto repeat(4,auto)" role="img" aria-label="Karnaugh map of Cout with columns B Cin 00 01 11 10 and rows A 0 and 1. Ones at m3, m5, m6 and m7, grouped as three pairs that share m7.">
<span class="kmap__corner">A \\ B Cin</span><span class="kmap__hd kmap__hd--col">00</span><span class="kmap__hd kmap__hd--col">01</span><span class="kmap__hd kmap__hd--col">11</span><span class="kmap__hd kmap__hd--col">10</span>
<span class="kmap__hd kmap__hd--row">0</span><span class="kcell is-0"><span class="mi">0</span>0</span><span class="kcell is-0"><span class="mi">1</span>0</span><span class="kcell is-1" data-hl="k-bc"><span class="mi">3</span>1</span><span class="kcell is-0"><span class="mi">2</span>0</span>
<span class="kmap__hd kmap__hd--row">1</span><span class="kcell is-0"><span class="mi">4</span>0</span><span class="kcell is-1" data-hl="k-ac"><span class="mi">5</span>1</span><span class="kcell is-1" data-hl="k-bc k-ac k-ab"><span class="mi">7</span>1</span><span class="kcell is-1" data-hl="k-ab"><span class="mi">6</span>1</span></div>
<ul class="bd-list"><li data-hl="k-bc">m3 + m7: A changes: BCin</li><li data-hl="k-ac">m5 + m7: B changes: ACin</li><li data-hl="k-ab">m6 + m7: Cin changes: AB</li></ul>
<p class="bd-eq">Cout = AB + ACin + BCin</p>`},
  fa:{label:'Full adder',lab:{model:'fa',in:[{id:'A'},{id:'B'},{id:'Cin'}],
    read:['S = A ⊕ B ⊕ Cin = {A} ⊕ {B} ⊕ {Cin} = {S}','AB = {AB}, ACin = {ACin}, BCin = {BCin}, so Cout = {Cout}','Second form: AB + Cin(A ⊕ B) = {AB} + {Cin} · {P} = {Cout}','Count of 1s: {n} = Cout S = {Cout}{S} in binary'],
    table:{key:'m',title:'Show all 8 rows',cols:[{k:'A'},{k:'B'},{k:'Cin'},{k:'n',h:'1s',sep:true},{k:'Cout',sep:true},{k:'S'}]}},
   fig:`<svg class="dg" viewBox="0 0 400 245" role="img" aria-label="Full adder: an XOR gate of A, B and Cin gives the sum S. Three AND gates take the pairs AB, ACin and BCin, and an OR gate joins them into the carry out Cout.">
<g data-hl="g-s"><path class="dg-wire" data-sig="A" d="M36 26H148"/><path class="dg-wire" data-sig="B" d="M36 44H151"/><path class="dg-wire" data-sig="Cin" d="M36 62H148"/>
<path class="dg-part" d="M150 14Q168 44 150 74Q194 74 212 44Q194 14 150 14Z"/><path class="dg-part" style="fill:none" d="M142 14Q160 44 142 74"/></g>
<path class="dg-wire" data-sig="S" d="M212 44H262"/>
<g data-hl="g-ab"><path class="dg-wire" data-sig="A" d="M36 100H122"/><path class="dg-wire" data-sig="B" d="M36 120H122"/><path class="dg-part" d="M120 90H150A20 20 0 0 1 150 130H120Z"/></g>
<g data-hl="g-ac"><path class="dg-wire" data-sig="A" d="M36 150H122"/><path class="dg-wire" data-sig="Cin" d="M36 170H122"/><path class="dg-part" d="M120 140H150A20 20 0 0 1 150 180H120Z"/></g>
<g data-hl="g-bc"><path class="dg-wire" data-sig="B" d="M36 200H122"/><path class="dg-wire" data-sig="Cin" d="M36 220H122"/><path class="dg-part" d="M120 190H150A20 20 0 0 1 150 230H120Z"/></g>
<path class="dg-wire" data-sig="AB" d="M170 110H240V145H250"/><path class="dg-wire" data-sig="ACin" d="M170 160H252"/><path class="dg-wire" data-sig="BCin" d="M170 210H236V175H250"/>
<g data-hl="g-or"><path class="dg-part" d="M244 130Q260 160 244 190Q289 190 309 160Q289 130 244 130Z"/></g>
<path class="dg-wire" data-sig="Cout" d="M309 160H344"/><circle class="dg-lamp" data-sig="Cout" cx="356" cy="160" r="12" stroke="#1b1d3a" stroke-width="3"/>
<text x="28" y="31" text-anchor="end">A</text><text x="28" y="49" text-anchor="end">B</text><text x="28" y="67" text-anchor="end">Cin</text>
<text x="28" y="105" text-anchor="end">A</text><text x="28" y="125" text-anchor="end">B</text><text x="28" y="155" text-anchor="end">A</text><text x="28" y="175" text-anchor="end">Cin</text><text x="28" y="205" text-anchor="end">B</text><text x="28" y="225" text-anchor="end">Cin</text>
<text x="268" y="49" data-val="S" data-pre="S = "></text>
<text class="dg-small" x="176" y="102" data-val="AB" data-pre="AB = "></text><text class="dg-small" x="176" y="152" data-val="ACin" data-pre="ACin = "></text><text class="dg-small" x="176" y="228" data-val="BCin" data-pre="BCin = "></text>
<text x="356" y="198" text-anchor="middle" data-val="Cout" data-pre="Cout = "></text></svg>`},
  two:{label:'Two ways to write Cout',html:`<p class="bd-eq" data-hl="f1">Cout = AB + ACin + BCin</p><p class="bd-eq" data-hl="f2">Cout = AB + Cin(A ⊕ B)</p>
<ul class="bd-list"><li data-hl="q1">A = B = 1: AB = 1, both give 1</li><li data-hl="q2">A ≠ B: AB = 0, both give Cin</li><li data-hl="q3">A = B = 0: both give 0</li></ul>
<p class="bd-eq" data-hl="alg">AB + Cin(A + B) = AB + Cin(A ⊕ B) + ABCin = AB + Cin(A ⊕ B)</p>`}
 },
 rule:[['Inputs','A, B and Cin (carry in from the column on the right)'],['Outputs','S (sum bit) and Cout (carry to the next column)'],
   ['Sum','S = A ⊕ B ⊕ Cin (odd parity)'],['Sum as minterms','S = Σm(1, 2, 4, 7)'],
   ['Carry','Cout = AB + ACin + BCin, majority of three'],['Carry as minterms','Cout = Σm(3, 5, 6, 7)'],
   ['Carry, second form','Cout = AB + Cin(A ⊕ B)'],['Cout S together','the count of 1s in binary'],['Notes\' letters','X, Y, Cin instead of A, B, Cin']],
 more:[['K-map of S','chessboard of 1s, no groups, so XOR stays'],['Cout equals','the majority-of-3 (judges) circuit'],['Two-level SOP gates','S: 4 AND + 1 OR; Cout: 3 AND + 1 OR'],
   ['Why "full"','it adds a whole column: two bits plus the carry']],
 alt:['Picture three friends dropping coins in a jar, each adding 0 or 1. The full adder reports how many coins went in, written as a 2-bit number.',
   'The right digit, S, says whether the count is odd. The left digit, Cout, says whether at least two friends dropped a coin.'],
 react:[{when:{n:3},say:'All three inputs are 1. Three is 11 in binary, so S = 1 because three is odd, and Cout = 1 because three is a majority.'},
   {when:{n:2},say:'Two inputs are 1: A = {A}, B = {B}, Cin = {Cin}. Two is 10 in binary, so S = 0 and Cout = 1. One AND gate fires.'},
   {when:{n:1},say:'Only one input is 1: A = {A}, B = {B}, Cin = {Cin}. One is odd, so S = 1, but one is not a majority, so Cout = 0.'},
   {when:{n:0},say:'All three inputs are 0, so there is nothing to add. S = 0 and Cout = 0.'}],
 steps:[
  {kind:'hook',show:['col'],hl:['right'],say:'Let us add 3 and 3 in binary: 011 plus 011. The rightmost column is 1 plus 1, which gives 0 and a carry of 1. A half adder handles that column fine.'},
  {kind:'see',hl:['mid'],say:'Now look at the middle column. It has to add 1 plus 1 plus the carry that came in, which is three bits. Three is 11 in binary, so it writes 1 and carries 1 again.'},
  {kind:'idea',say:'A half adder has only two inputs, so it cannot add a middle column. Every column except the rightmost one receives a carry in, so it needs a circuit with three inputs.'},
  {kind:'idea',show:['fa'],set:{A:0,B:0,Cin:0},say:'That circuit is the full adder. Its inputs are A, B and Cin, the carry in from the column on the right. Its outputs are S, the sum bit, and Cout, the carry out to the next column.'},
  {kind:'idea',say:'Your course notes call the inputs X, Y and Cin. I keep A and B here so they match the half adder you just built. Only the names differ, and the logic is exactly the same.'},
  {kind:'see',show:['tt'],say:'Three inputs give 2 times 2 times 2, which is 8 rows. In each row, count how many inputs are 1. That count, written in binary as Cout then S, is the answer.'},
  {kind:'cases',label:'No 1s: row 0',hl:['c0'],say:'Row 0 has no 1s: 0 plus 0 plus 0 is zero. So S = 0 and Cout = 0.'},
  {kind:'cases',label:'One 1: rows 1, 2, 4',hl:['c1'],say:'Rows 1, 2 and 4 each have exactly one 1, from Cin, B or A. One is 01 in binary, so S = 1 and Cout = 0 in all three rows.'},
  {kind:'cases',label:'Two 1s: rows 3, 5, 6',hl:['c2'],say:'Rows 3, 5 and 6 each have two 1s. Two is 10 in binary, so S = 0 and Cout = 1. This is the same as the half adder\'s 1 plus 1.'},
  {kind:'cases',label:'Three 1s: row 7',hl:['c3'],say:'Row 7 has all three inputs at 1. Three is 11 in binary, so S = 1 and Cout = 1. This is the middle column of our 3 plus 3.'},
  {kind:'see',hl:['eq-s','c1','c3'],say:'Now read the S column. S is 1 on rows 1, 2, 4 and 7, where the number of 1s is odd. So S = Σm(1, 2, 4, 7), where Σm lists the rows that give 1.'},
  {kind:'see',show:['ks'],hl:['k-s'],say:'On a K-map, the 1s of S sit like the black squares of a chessboard, and no two of them are neighbours. There are no groups to make, so S cannot be simplified as a sum of products.'},
  {kind:'idea',say:'Instead, use XOR. An XOR of several bits gives 1 when an odd number of them are 1, which is called odd parity. So S = A XOR B XOR Cin.'},
  {kind:'see',show:['tt'],hl:['eq-c','c2','c3'],say:'Now the carry. Cout is 1 on rows 3, 5, 6 and 7, the rows where at least two inputs are 1. So Cout = Σm(3, 5, 6, 7).'},
  {kind:'see',show:['kc'],hl:['k-ab','k-ac','k-bc'],say:'On the K-map, those four 1s form three pairs that all share m7. Each pair drops the input that changes, giving AB, ACin and BCin. So Cout = AB + ACin + BCin.'},
  {kind:'tip',tip:{tag:'connects',note:'Cout = AB + ACin + BCin is the judges\' majority of three.',for:'k-ab'},say:'Does that look familiar? It is the judges\' circuit from the first concept, with Cin as the third judge. The carry is simply the majority of three bits.'},
  {kind:'see',show:['fa'],set:{A:1,B:1,Cin:0},hl:['g-s','g-ab'],say:'Here is the whole circuit. The XOR at the top makes S, and the three AND gates and the OR gate make Cout. With A = 1 and B = 1, only the AB gate fires.'},
  {kind:'try',label:'Try the full adder',set:{A:0,B:0,Cin:0},goal:{when:{S:1,Cout:1},say:'You found it: A = 1, B = 1 and Cin = 1. Three is 11 in binary, so both outputs are 1. That is the only row where this happens.'},
    say:'Your turn. Flip A, B and Cin, and watch S and Cout change. Can you find the one input pattern that makes both S and Cout equal 1?'},
  {kind:'idea',show:['two','fa'],hl:['f2'],say:'There is a second way to write the carry: Cout = AB + Cin(A XOR B). In words, carry out when A and B are both 1, or when exactly one of them is 1 and a carry comes in.'},
  {kind:'cases',label:'Equal forms: A = B = 1',set:{A:1,B:1,Cin:0},hl:['q1'],say:'Why are the two forms equal? Take A = 1 and B = 1 first. Then AB = 1, so both forms give Cout = 1, whatever Cin is.'},
  {kind:'cases',label:'Equal forms: A differs from B',set:{A:1,B:0,Cin:1},hl:['q2'],say:'Let A and B differ, say A = 1 and B = 0. Then AB = 0 and only ACin can be 1, so the first form gives Cin. The second gives Cin too, since A XOR B = 1.'},
  {kind:'cases',label:'Equal forms: A = B = 0',set:{A:0,B:0,Cin:1},hl:['q3'],say:'Last, let A = 0 and B = 0. Every product in both forms has A or B in it, so both forms give 0, even though Cin = 1.'},
  {kind:'cases',label:'Equal forms: algebra',hl:['alg'],say:'In algebra, A + B equals A XOR B plus AB. So Cin(A + B) adds an extra ABCin term, and AB already covers it. That leaves AB + Cin(A XOR B).'},
  {kind:'tip',tip:{tag:'speed',note:'Count the 1s and write the count in binary: Cout S. Not safe for subtractors.',for:'g-or'},say:'Speed hack: to fill a full adder row, count the 1s and write the count as two bits, Cout then S. Not safe for subtractors, where the borrow is not a count.'},
  {kind:'rule',show:['rule'],say:'Here is the full adder on one card: what goes in, what comes out, both formulas for the carry, and the minterm lists you may be asked to write.'},
  {kind:'check',show:['fa'],ask:{opts:['S = 1, Cout = 1','S = 0, Cout = 1','S = 1, Cout = 0'],a:1,why:['This is tempting if you think every 1 shows up in the output. But two 1s make two, which is 10 in binary, so S = 0.','Right. Two inputs are 1, two is 10 in binary, so Cout = 1 and S = 0. That is row 5.','This is tempting because A XOR B is 1 here. But S also includes Cin: 1 XOR 0 XOR 1 is 0, and two 1s make a carry.']},
    say:'Quick check. What does a full adder output for A = 1, B = 0 and Cin = 1?'},
  {kind:'check',ask:{opts:['Σm(1, 2, 4, 7)','Σm(3, 5, 6, 7)','Σm(1, 2, 3, 7)'],a:0,why:['Yes. Those are the rows with an odd number of 1s: one 1 in rows 1, 2 and 4, and three in row 7.','This is tempting because it is the other output in the same table. But these are the rows with two or more 1s, which is Cout.','This is tempting because it looks like the sum rows with one swap. But row 3 has two 1s, an even count, so S = 0 there.']},
    say:'Which minterm list is the full adder\'s sum S?'},
  {kind:'more',show:['more'],say:'A few extra facts are on the board. They are handy for multiple choice, especially the gate counts and the link to the majority circuit.'}
 ]},

/* ------------------------------------------------------------------ */
{id:'fa-from-ha',title:'Full adder from two half adders',
 panels:{
  fa2:{label:'Two half adders and an OR gate',lab:{model:'fa2',in:[{id:'A'},{id:'B'},{id:'Cin'}],
    read:['Half adder 1: S1 = A ⊕ B = {S1}, C1 = AB = {C1}','Half adder 2: S = S1 ⊕ Cin = {S}, C2 = S1 · Cin = {C2}','OR gate: Cout = C1 + C2 = {C1} + {C2} = {Cout}','Count of 1s: {n} = Cout S = {Cout}{S}'],
    table:{key:'m',title:'Show all 8 rows',cols:[{k:'A'},{k:'B'},{k:'Cin'},{k:'S1',sep:true},{k:'C1'},{k:'C2'},{k:'Cout',sep:true},{k:'S'}]},
    steps:[{label:'inputs arrive',sig:[]},{label:'half adder 1 adds A and B',sig:['S1','C1']},{label:'half adder 2 adds Cin',sig:['S','C2']},{label:'OR gate joins the carries',sig:['Cout']}]},
   fig:`<svg class="dg" viewBox="0 0 400 175" role="img" aria-label="Full adder from two half adders. Half adder 1 adds A and B, giving S1 and C1. Half adder 2 adds S1 and Cin, giving S and C2. An OR gate joins C1 and C2 into Cout.">
<path class="dg-wire" data-sig="A" d="M30 75H50"/><path class="dg-wire" data-sig="B" d="M30 115H50"/><path class="dg-wire" data-sig="Cin" d="M30 150H170"/>
<text x="24" y="80" text-anchor="end">A</text><text x="24" y="120" text-anchor="end">B</text><text x="24" y="155" text-anchor="end">Cin</text>
<g data-hl="g-ha1"><rect class="dg-part" x="50" y="60" width="70" height="70"/><text x="85" y="99" text-anchor="middle">HA 1</text><text class="dg-small" x="114" y="79" text-anchor="end">C</text><text class="dg-small" x="114" y="119" text-anchor="end">S</text></g>
<g data-hl="w-c1"><path class="dg-wire" data-sig="C1" d="M120 75H281"/><text class="dg-small" x="176" y="68" data-val="C1" data-pre="C1 = "></text></g>
<path class="dg-wire" data-sig="S1" d="M120 115H170"/><text class="dg-small" x="144" y="108" text-anchor="middle" data-val="S1" data-pre="S1 = "></text>
<g data-hl="g-ha2"><rect class="dg-part" x="170" y="95" width="70" height="70"/><text x="205" y="134" text-anchor="middle">HA 2</text><text class="dg-small" x="234" y="119" text-anchor="end">C</text><text class="dg-small" x="234" y="154" text-anchor="end">S</text></g>
<g data-hl="w-c2"><path class="dg-wire" data-sig="C2" d="M240 115H281"/><text class="dg-small" x="244" y="138" data-val="C2" data-pre="C2 = "></text></g>
<path class="dg-wire" data-sig="S" d="M240 150H300"/><text x="306" y="155" data-val="S" data-pre="S = "></text>
<g data-hl="g-or"><path class="dg-part" d="M276 65Q292 95 276 125Q321 125 341 95Q321 65 276 65Z"/></g>
<path class="dg-wire" data-sig="Cout" d="M341 95H352"/><circle class="dg-lamp" data-sig="Cout" cx="364" cy="95" r="10" stroke="#1b1d3a" stroke-width="3"/>
<text x="364" y="56" text-anchor="middle" data-val="Cout" data-pre="Cout = "></text></svg>`},
  eqs:{label:'What each part does',html:`<ul class="bd-list"><li data-hl="e-ha1">HA 1: S1 = A ⊕ B, C1 = AB</li><li data-hl="e-ha2">HA 2: S = S1 ⊕ Cin, C2 = S1 Cin</li><li data-hl="e-or">OR: Cout = C1 + C2</li></ul>
<p class="bd-eq" data-hl="e-sum">Cout = AB + Cin(A ⊕ B)</p>
<ul class="bd-list"><li data-hl="n1">C1 = 1 needs A = B = 1, so S1 = 0, so C2 = 0</li><li data-hl="n2">C2 = 1 needs S1 = 1, so A ≠ B, so C1 = 0</li><li data-hl="n3">never both 1: C1 + C2 = C1 ⊕ C2</li></ul>`}
 },
 rule:[['Half adder 1','S1 = A ⊕ B, C1 = AB'],['Half adder 2','S = S1 ⊕ Cin, C2 = S1 Cin'],['OR gate','Cout = C1 + C2'],
   ['Result','Cout = AB + Cin(A ⊕ B)'],['C1 and C2','never both 1, so the OR could be an XOR'],['Parts','2 XOR, 2 AND and 1 OR: 5 gates']],
 more:[['Tested in','2020 Sem1 Q4 and 2015 Sem1 Q3 (notes, slides 5 and 10)'],['Settling','S waits for two XOR delays, one after the other'],['Hierarchical design','build big blocks from smaller tested blocks']],
 alt:['Think of adding three numbers in your head. You add the first two, note any carry, then add the third to that result and note any carry again.',
   'Half adder 1 is the first addition and half adder 2 is the second. The OR gate just says: did either addition carry?'],
 react:[{when:{C1:1},say:'C1 = 1 because A and B are both 1. That makes S1 = 0, so half adder 2 has nothing to carry and C2 = 0.'},
   {when:{C2:1},say:'C2 = 1: S1 is 1 because A and B differ, and Cin is 1, so half adder 2 carries. C1 stays 0 because A and B are not both 1.'},
   {when:{Cout:0},say:'No carry this time: neither half adder sees two 1s. Cout = 0 and S = {S}.'}],
 steps:[
  {kind:'hook',show:['fa2'],set:{A:0,B:0,Cin:0},say:'You already know how to build a half adder. Instead of designing a full adder from nothing, could you reuse two half adders you have already built? Engineers love reusing tested parts like this.'},
  {kind:'idea',show:['fa2','eqs'],hl:['e-ha1','e-ha2','e-or'],say:'The plan has two stages. Half adder 1 adds A and B. Half adder 2 then adds Cin to that first sum, and an OR gate collects the two carries.'},
  {kind:'see',set:{A:1,B:0,Cin:1},stage:1,hl:['g-ha1','e-ha1'],say:'Stage one: half adder 1 adds A and B, giving S1 = A XOR B and C1 = AB. With A = 1 and B = 0, S1 = 1 and C1 = 0.'},
  {kind:'see',stage:2,hl:['g-ha2','e-ha2'],say:'Stage two: half adder 2 adds S1 and Cin. Its sum S = S1 XOR Cin is the final sum, and its carry is C2 = S1 times Cin. Here 1 plus 1 gives S = 0, C2 = 1.'},
  {kind:'see',stage:3,hl:['g-or','e-or'],say:'Stage three: the OR gate gives Cout = C1 + C2, so a carry from either half adder becomes the carry out. Here C2 = 1, so Cout = 1, and 1 plus 0 plus 1 is 10.'},
  {kind:'see',set:{A:1,B:1,Cin:1},anim:true,hl:['w-c1'],say:'Watch the signals settle for 1 plus 1 plus 1. Half adder 1 makes C1 = 1 and S1 = 0. Half adder 2 adds 0 and 1, so S = 1 and C2 = 0.'},
  {kind:'try',label:'Try two half adders',set:{A:0,B:0,Cin:0},say:'Your turn. Set any inputs, then press the stage buttons to step through the circuit. Watch which half adder makes the carry each time.'},
  {kind:'idea',hl:['e-sum'],say:'Put the pieces together: Cout = C1 + C2 = AB + (A XOR B)Cin. That is the second carry formula from the full adder concept, now built from parts.'},
  {kind:'cases',label:'C1 = 1 forces C2 = 0',set:{A:1,B:1,Cin:1},hl:['n1','w-c1'],say:'Can C1 and C2 both be 1? Suppose C1 = 1. That needs A = 1 and B = 1, which makes S1 = 0, so C2 = S1 times Cin must be 0.'},
  {kind:'cases',label:'C2 = 1 forces C1 = 0',set:{A:0,B:1,Cin:1},hl:['n2','w-c2'],say:'Now suppose C2 = 1. That needs S1 = 1, so A and B differ, and then they cannot both be 1. So C1 = 0.'},
  {kind:'tip',tip:{tag:'insight',note:'C1 and C2 are never both 1, so the final OR could be an XOR.',for:'n3'},say:'So the two carries are never 1 together. OR and XOR only disagree when both inputs are 1, so the final OR gate could even be an XOR gate.'},
  {kind:'tip',tip:{tag:'trap',note:'C2 = S1 · Cin, not A · Cin. Half adder 2 adds S1, not A.',for:'g-ha2'},say:'Watch out for one trap. Half adder 2 adds S1 and Cin, so its carry is S1 times Cin. It is not A times Cin.'},
  {kind:'rule',show:['rule'],say:'Here is the two-half-adder build on one card: what each half adder makes, how the OR gate joins them, and why the carries never clash.'},
  {kind:'check',show:['fa2'],ask:{opts:['C1 = 1 only','C2 = 1 only','Both C1 and C2'],a:0,why:['Right. A and B are both 1, so C1 = 1. That makes S1 = 0, so half adder 2 cannot carry.','This is tempting because Cin = 1 seems to feed the second carry. But S1 = 0 here, and C2 = S1 times Cin is 0.','This is tempting because there are three 1s going in. But C1 and C2 are never both 1: C1 = 1 forces S1 = 0, which forces C2 = 0.']},
    say:'Quick check. With A = 1, B = 1 and Cin = 1, which carries are 1 inside the circuit?'},
  {kind:'check',ask:{opts:['5 gates','4 gates','6 gates'],a:0,why:['Yes. Each half adder is one XOR and one AND, so two of them make 4 gates, and the OR gate makes 5.','This is tempting if you count only the two XOR and two AND gates. But the OR gate that joins C1 and C2 is a fifth gate.','This is tempting if you think each half adder needs three gates. A half adder is only one XOR and one AND.']},
    say:'How many gates does this full adder use in total?'},
  {kind:'more',show:['more'],say:'Here are a few extra facts, including which past-year questions asked for this build.'}
 ]},

/* ------------------------------------------------------------------ */
{id:'half-subtractor',title:'Half subtractor',
 panels:{
  subs:{label:'Subtracting two bits',html:`<div class="bd-sums"><p class="bd-eq">0 − 0 = 0</p><p class="bd-eq">1 − 0 = 1</p><p class="bd-eq">1 − 1 = 0</p><p class="bd-eq" data-hl="sub-01">0 − 1: borrow, then 10 − 1 = 1</p></div>
<p class="bd-note">a borrow is worth 2</p>`},
  hs:{label:'Half subtractor: X − Y',lab:{model:'fs',in:[{id:'X'},{id:'Y'}],
    read:['D = X ⊕ Y = {X} ⊕ {Y} = {D1}','B = X\' · Y = {B1}'],
    table:{key:'m',title:'Show all 4 rows',cols:[{k:'X'},{k:'Y'},{k:'B1',h:'B',sep:true},{k:'D1',h:'D'}]}},
   fig:`<svg class="dg" viewBox="0 0 380 170" role="img" aria-label="Half subtractor: X and Y feed an XOR gate giving the difference D. X passes through a NOT gate and joins Y at an AND gate giving the borrow B.">
<g data-hl="g-in"><path class="dg-wire" data-sig="X" d="M30 42H148"/><path class="dg-wire" data-sig="X" d="M60 42V138H80"/><path class="dg-wire" data-sig="Y" d="M30 58H148"/><path class="dg-wire" data-sig="Y" d="M120 58V122H156"/>
<circle class="dg-node" cx="60" cy="42" r="4.5"/><circle class="dg-node" cx="120" cy="58" r="4.5"/><text x="14" y="47" text-anchor="middle">X</text><text x="14" y="63" text-anchor="middle">Y</text></g>
<g data-hl="g-not"><path class="dg-part" d="M80 128L100 138L80 148Z"/><circle class="dg-part" cx="104" cy="138" r="4"/><path class="dg-wire" data-sig="nX" d="M108 138H156"/><text class="dg-small" x="130" y="160" text-anchor="middle">X'</text></g>
<path class="dg-wire" data-sig="D1" d="M202 50H262"/><path class="dg-wire" data-sig="B1" d="M198 130H262"/>
<g data-hl="g-xor"><path class="dg-part" d="M150 30Q166 50 150 70Q190 70 206 50Q190 30 150 30Z"/><path class="dg-part" style="fill:none" d="M142 30Q158 50 142 70"/><text class="dg-small" x="176" y="24" text-anchor="middle">XOR</text></g>
<g data-hl="g-and"><path class="dg-part" d="M150 110H180A20 20 0 0 1 180 150H150Z"/><text class="dg-small" x="172" y="104" text-anchor="middle">AND</text></g>
<text x="268" y="55" data-val="D1" data-pre="D = "></text><text x="268" y="135" data-val="B1" data-pre="B = "></text></svg>`}
 },
 rule:[['Job','X − Y for one bit: X on top, Y taken away'],['Difference','D = X ⊕ Y, 1 when the bits differ'],['Borrow','B = X\'Y, 1 only for 0 − 1'],
   ['As minterms','D = Σm(1, 2), B = Σm(1), with m = XY'],['Gates','one XOR, one NOT, one AND'],['Limit','no borrow input, so rightmost column only']],
 more:[['Same as half adder','D is the sum S; only the second output changes'],['Borrow value','a borrow from the left is worth 2 in this column'],['0 − 1 in full','borrow 1, then 2 − 1 = 1, so B D = 11']],
 alt:['Think of paying 1 coin from a purse that holds 0 coins. You fetch a 2-coin piece from the next purse, pay 1, and keep 1 as change.',
   'Fetching from the next purse is the borrow, B = 1. The coin you keep is the difference, D = 1.'],
 react:[{when:{X:0,Y:1},say:'0 minus 1 does not fit, so the column borrows. The borrow is worth 2, and 2 minus 1 is 1, so D = 1 and B = 1.'},
   {when:{X:1,Y:0},say:'1 minus 0 is 1. The bits differ, so D = 1, and the top bit is big enough, so no borrow: B = 0.'},
   {when:{X:1,Y:1},say:'1 minus 1 is 0. The bits are equal, so D = 0, and nothing needs borrowing, so B = 0.'},
   {when:{X:0,Y:0},say:'0 minus 0 is 0. Both outputs are 0.'}],
 steps:[
  {kind:'hook',show:['subs'],say:'Now subtraction. When you work out 52 minus 7 on paper, 2 minus 7 does not fit, so you borrow ten from the next column. Binary borrows too, but each borrow is worth two.'},
  {kind:'idea',say:'From here on I use the letters from your course notes. X is the bit on top and Y is the bit being taken away. A half subtractor works out X minus Y for one bit.'},
  {kind:'idea',say:'It has two outputs. D, the difference, is the bit you write down. B, the borrow, is 1 when this column had to borrow from the column on its left.'},
  {kind:'see',hl:['sub-01'],say:'Here are all four ways to subtract one bit from another. Three of them are easy. The last one, 0 minus 1, needs a borrow.'},
  {kind:'cases',label:'Case 0 − 0',show:['hs','subs'],set:{X:0,Y:0},say:'Case one: X = 0 and Y = 0. 0 minus 0 is 0, so D = 0 and B = 0.'},
  {kind:'cases',label:'Case 1 − 0',set:{X:1,Y:0},say:'Case two: X = 1 and Y = 0. 1 minus 0 is 1, so D = 1, and nothing was borrowed, so B = 0.'},
  {kind:'cases',label:'Case 1 − 1',set:{X:1,Y:1},say:'Case three: X = 1 and Y = 1. 1 minus 1 is 0, so D = 0 and B = 0.'},
  {kind:'cases',label:'Case 0 − 1',set:{X:0,Y:1},hl:['sub-01'],say:'Case four: X = 0 and Y = 1. You cannot take 1 from 0, so you borrow from the left, and the borrow is worth 2. 2 minus 1 is 1, so D = 1 and B = 1.'},
  {kind:'see',set:{X:1,Y:0},hl:['g-xor'],say:'D is 1 in cases two and four, exactly when X and Y differ. That is XOR again, so D = X XOR Y, the same as the half adder\'s sum.'},
  {kind:'see',set:{X:0,Y:1},hl:['g-not','g-and'],say:'B is 1 only in case four, where X = 0 and Y = 1. So B = X\'Y, which means NOT X AND Y. The NOT gate with the little circle flips X before the AND gate.'},
  {kind:'try',label:'Try the half subtractor',set:{X:0,Y:0},say:'Your turn. Flip X and Y and watch D and B. Which combination makes the borrow light up, and what happens to D at the same time?'},
  {kind:'tip',tip:{tag:'trap',note:'B = X\'Y, not XY\'. The borrow happens when the top bit X is the smaller one.',for:'g-not'},say:'Here is a common trap. The borrow is X\'Y, not XY\'. A borrow happens when the top bit is 0 and the bit taken away is 1.'},
  {kind:'tip',tip:{tag:'hook',note:'Difference asks "different?" (XOR). Borrow asks "0 on top, 1 below?" (X\'Y).',for:'g-xor'},say:'An easy way to remember it: the difference asks whether the bits are different, just like the sum. The borrow asks whether the top bit is 0 and the bottom bit is 1.'},
  {kind:'rule',show:['rule'],say:'Here is the half subtractor on one card: its job, both equations, the minterm lists, the gates, and the same limit the half adder had.'},
  {kind:'check',show:['hs'],ask:{opts:['X\'Y','XY\'','XY'],a:0,why:['Right. The borrow is needed only for 0 minus 1, which is X = 0 and Y = 1, written X\'Y.','This is tempting because it looks like a fair swap of the letters. But XY\' is 1 for 1 minus 0, which needs no borrow.','This is tempting because it is the half adder\'s carry. But 1 minus 1 is 0 with no borrow at all.']},
    say:'Quick check. Which expression is the half subtractor\'s borrow?'},
  {kind:'check',ask:{opts:['D = 1, B = 1','D = 1, B = 0','D = 0, B = 1'],a:0,why:['Yes. 0 minus 1 borrows 2 from the left, and 2 minus 1 is 1, so D = 1 and B = 1.','This is tempting because the bits differ, so D = 1 is right. But 0 is too small to take 1 from, so a borrow is needed.','This is tempting if you think a borrow cancels everything out. But after borrowing, 2 minus 1 leaves 1, so D = 1.']},
    say:'What does a half subtractor output for X = 0 and Y = 1?'},
  {kind:'more',show:['more'],say:'Some extra facts for multiple choice are on the board, including what the borrow is worth.'}
 ]},

/* ------------------------------------------------------------------ */
{id:'full-subtractor',title:'Full subtractor',
 panels:{
  tt:{label:'Full subtractor truth table',html:`<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">m</th><th scope="col">X</th><th scope="col">Y</th><th scope="col">Bin</th><th scope="col" class="sep">X − Y − Bin</th><th scope="col" class="sep">Bout</th><th scope="col">D</th></tr></thead><tbody>
<tr data-hl="d0"><td>0</td><td>0</td><td>0</td><td>0</td><td class="sep">0</td><td class="sep">0</td><td>0</td></tr><tr data-hl="dm1"><td>1</td><td>0</td><td>0</td><td>1</td><td class="sep">−1</td><td class="sep is-1">1</td><td class="is-1">1</td></tr><tr data-hl="dm1"><td>2</td><td>0</td><td>1</td><td>0</td><td class="sep">−1</td><td class="sep is-1">1</td><td class="is-1">1</td></tr><tr data-hl="dm2"><td>3</td><td>0</td><td>1</td><td>1</td><td class="sep">−2</td><td class="sep is-1">1</td><td>0</td></tr>
<tr data-hl="dp1"><td>4</td><td>1</td><td>0</td><td>0</td><td class="sep">1</td><td class="sep">0</td><td class="is-1">1</td></tr><tr data-hl="d0"><td>5</td><td>1</td><td>0</td><td>1</td><td class="sep">0</td><td class="sep">0</td><td>0</td></tr><tr data-hl="d0"><td>6</td><td>1</td><td>1</td><td>0</td><td class="sep">0</td><td class="sep">0</td><td>0</td></tr><tr data-hl="dm1"><td>7</td><td>1</td><td>1</td><td>1</td><td class="sep">−1</td><td class="sep is-1">1</td><td class="is-1">1</td></tr></tbody></table></div>
<p class="bd-eq" data-hl="eq-d">D = Σm(1, 2, 4, 7)</p><p class="bd-eq" data-hl="eq-b">Bout = Σm(1, 2, 3, 7)</p><p class="bd-note">negative: add 2, Bout = 1</p>`},
  kb:{label:'K-map of Bout: three pairs',html:`<div class="kmap" style="grid-template-columns:auto repeat(4,auto)" role="img" aria-label="Karnaugh map of Bout with columns Y Bin 00 01 11 10 and rows X 0 and 1. Ones at m1, m2, m3 and m7, grouped as three pairs that share m3.">
<span class="kmap__corner">X \\ Y Bin</span><span class="kmap__hd kmap__hd--col">00</span><span class="kmap__hd kmap__hd--col">01</span><span class="kmap__hd kmap__hd--col">11</span><span class="kmap__hd kmap__hd--col">10</span>
<span class="kmap__hd kmap__hd--row">0</span><span class="kcell is-0"><span class="mi">0</span>0</span><span class="kcell is-1" data-hl="k-nxb"><span class="mi">1</span>1</span><span class="kcell is-1" data-hl="k-nxb k-nxy k-yb"><span class="mi">3</span>1</span><span class="kcell is-1" data-hl="k-nxy"><span class="mi">2</span>1</span>
<span class="kmap__hd kmap__hd--row">1</span><span class="kcell is-0"><span class="mi">4</span>0</span><span class="kcell is-0"><span class="mi">5</span>0</span><span class="kcell is-1" data-hl="k-yb"><span class="mi">7</span>1</span><span class="kcell is-0"><span class="mi">6</span>0</span></div>
<ul class="bd-list"><li data-hl="k-nxb">m1 + m3: Y changes: X'Bin</li><li data-hl="k-nxy">m3 + m2: Bin changes: X'Y</li><li data-hl="k-yb">m3 + m7: X changes: YBin</li></ul>
<p class="bd-eq">Bout = X'Y + X'Bin + YBin</p>`},
  fs:{label:'Two half subtractors and an OR gate',lab:{model:'fs',in:[{id:'X'},{id:'Y'},{id:'Bin'}],
    read:['X − Y − Bin = {X} − {Y} − {Bin} = {diff}','Half subtractor 1: D1 = X ⊕ Y = {D1}, B1 = X\'Y = {B1}','Half subtractor 2: D = D1 ⊕ Bin = {D}, B2 = D1\' · Bin = {B2}','OR gate: Bout = B1 + B2 = {Bout}'],
    table:{key:'m',title:'Show all 8 rows',cols:[{k:'X'},{k:'Y'},{k:'Bin'},{k:'diff',h:'X − Y − Bin',sep:true},{k:'Bout',sep:true},{k:'D'}]},
    steps:[{label:'inputs arrive',sig:[]},{label:'half subtractor 1 works out X − Y',sig:['D1','B1']},{label:'half subtractor 2 takes away Bin',sig:['D','B2']},{label:'OR gate joins the borrows',sig:['Bout']}]},
   fig:`<svg class="dg" viewBox="0 0 400 175" role="img" aria-label="Full subtractor from two half subtractors. Half subtractor 1 works out X minus Y, giving D1 and B1. Half subtractor 2 takes Bin away from D1, giving D and B2. An OR gate joins B1 and B2 into Bout.">
<path class="dg-wire" data-sig="X" d="M30 75H50"/><path class="dg-wire" data-sig="Y" d="M30 115H50"/><path class="dg-wire" data-sig="Bin" d="M30 150H170"/>
<text x="24" y="80" text-anchor="end">X</text><text x="24" y="120" text-anchor="end">Y</text><text x="24" y="155" text-anchor="end">Bin</text>
<g data-hl="g-hs1"><rect class="dg-part" x="50" y="60" width="70" height="70"/><text x="85" y="99" text-anchor="middle">HS 1</text><text class="dg-small" x="114" y="79" text-anchor="end">B</text><text class="dg-small" x="114" y="119" text-anchor="end">D</text></g>
<g data-hl="w-b1"><path class="dg-wire" data-sig="B1" d="M120 75H281"/><text class="dg-small" x="176" y="68" data-val="B1" data-pre="B1 = "></text></g>
<path class="dg-wire" data-sig="D1" d="M120 115H170"/><text class="dg-small" x="144" y="108" text-anchor="middle" data-val="D1" data-pre="D1 = "></text>
<g data-hl="g-hs2"><rect class="dg-part" x="170" y="95" width="70" height="70"/><text x="205" y="134" text-anchor="middle">HS 2</text><text class="dg-small" x="234" y="119" text-anchor="end">B</text><text class="dg-small" x="234" y="154" text-anchor="end">D</text></g>
<g data-hl="w-b2"><path class="dg-wire" data-sig="B2" d="M240 115H281"/><text class="dg-small" x="244" y="138" data-val="B2" data-pre="B2 = "></text></g>
<path class="dg-wire" data-sig="D" d="M240 150H300"/><text x="306" y="155" data-val="D" data-pre="D = "></text>
<g data-hl="g-or"><path class="dg-part" d="M276 65Q292 95 276 125Q321 125 341 95Q321 65 276 65Z"/></g>
<path class="dg-wire" data-sig="Bout" d="M341 95H352"/><circle class="dg-lamp" data-sig="Bout" cx="364" cy="95" r="10" stroke="#1b1d3a" stroke-width="3"/>
<text x="364" y="56" text-anchor="middle" data-val="Bout" data-pre="Bout = "></text></svg>`},
  vs:{label:'Full adder and full subtractor side by side',html:`<div class="table-wrap"><table class="table table--compare"><thead><tr><th scope="col"></th><th scope="col">Full adder</th><th scope="col">Full subtractor</th></tr></thead><tbody>
<tr data-hl="v-in"><th scope="row">Inputs</th><td>X, Y, Cin</td><td>X, Y, Bin</td></tr>
<tr data-hl="v-s"><th scope="row">Sum / difference</th><td>X ⊕ Y ⊕ Cin</td><td>X ⊕ Y ⊕ Bin</td></tr>
<tr data-hl="v-c"><th scope="row">Carry / borrow</th><td>XY + XCin + YCin</td><td>X'Y + X'Bin + YBin</td></tr>
<tr data-hl="v-m"><th scope="row">Minterms</th><td>Σm(3, 5, 6, 7)</td><td>Σm(1, 2, 3, 7)</td></tr></tbody></table></div>
<p class="bd-eq" data-hl="v-c">borrow = carry with X replaced by X'</p>`}
 },
 rule:[['Job','X − Y − Bin, where Bin is the borrow in'],['Difference','D = X ⊕ Y ⊕ Bin = Σm(1, 2, 4, 7)'],['Borrow out','Bout = X\'Y + X\'Bin + YBin = Σm(1, 2, 3, 7)'],
   ['Negative result','add 2: Bout = 1, D = result + 2'],['Half subtractor 1','D1 = X ⊕ Y, B1 = X\'Y'],['Half subtractor 2','D = D1 ⊕ Bin, B2 = D1\'Bin'],['OR gate','Bout = B1 + B2 (never both 1)'],
   ['Versus full adder','same D as S; borrow is the carry with X complemented']],
 more:[['Value check','X − Y − Bin = D − 2 × Bout'],['Bout second form','Bout = X\'Y + Bin(X ⊕ Y)\''],['K-map of D','chessboard like the sum, no groups']],
 alt:['Think of paying a bill from a purse while also owing a coin from earlier. You take away the bill and the old debt together.',
   'If the purse runs short, you fetch a 2-coin piece from the next purse: that is Bout. What is left in your hand is D.'],
 react:[{when:{diff:-2},say:'0 minus 1 minus 1 is minus two. Borrow 2: minus two plus two is 0, so D = 0 and Bout = 1.'},
   {when:{diff:-1},say:'X minus Y minus Bin is minus one here. Borrow 2: minus one plus two is 1, so D = 1 and Bout = 1.'},
   {when:{diff:1},say:'1 minus 0 minus 0 is 1. Nothing is negative, so D = 1 and Bout = 0.'},
   {when:{diff:0},say:'The answer is 0: X = {X}, Y = {Y}, Bin = {Bin}. Nothing is negative, so D = 0 and Bout = 0.'}],
 steps:[
  {kind:'hook',show:['tt'],say:'Back to 52 minus 7. After the ones column borrows, the tens column has to pay that borrow back. So every column except the rightmost subtracts its own bit and a borrow coming in.'},
  {kind:'idea',say:'A full subtractor works out X minus Y minus Bin, where Bin is the borrow in from the column on the right. Its outputs are D, the difference, and Bout, the borrow out to the next column.'},
  {kind:'see',say:'Three inputs give 8 rows. In each row, work out X minus Y minus Bin as an ordinary number. If the answer is negative, borrow 2: Bout = 1, and D is the answer plus 2.'},
  {kind:'cases',label:'Answer 0: rows 0, 5, 6',show:['tt','fs'],set:{X:1,Y:0,Bin:1},hl:['d0'],say:'Rows 0, 5 and 6 all give 0: for example 1 minus 0 minus 1 is 0. Nothing is negative, so D = 0 and Bout = 0.'},
  {kind:'cases',label:'Answer 1: row 4',set:{X:1,Y:0,Bin:0},hl:['dp1'],say:'Row 4 is 1 minus 0 minus 0, which is 1. Nothing is negative, so D = 1 and Bout = 0. This is the only row with no borrow and D = 1.'},
  {kind:'cases',label:'Answer −1: rows 1, 2, 7',set:{X:0,Y:1,Bin:0},hl:['dm1'],say:'Rows 1, 2 and 7 all give minus one, for example 0 minus 1 minus 0. Borrow 2, and minus one plus two is 1. So D = 1 and Bout = 1.'},
  {kind:'cases',label:'Answer −2: row 3',set:{X:0,Y:1,Bin:1},hl:['dm2'],say:'Row 3 is 0 minus 1 minus 1, which is minus two. Borrow 2, and minus two plus two is 0. So D = 0 and Bout = 1.'},
  {kind:'see',show:['tt'],hl:['eq-d','dm1','dp1'],say:'Now read the D column. D is 1 on rows 1, 2, 4 and 7, where an odd number of inputs are 1. That is the full adder\'s sum pattern, so D = X XOR Y XOR Bin.'},
  {kind:'see',show:['tt','kb'],hl:['eq-b','k-nxb','k-nxy','k-yb'],say:'Bout is 1 on rows 1, 2, 3 and 7. On the K-map they form three pairs, all sharing m3. So Bout = X\'Y + X\'Bin + YBin.'},
  {kind:'idea',show:['fs'],set:{X:0,Y:1,Bin:1},stage:1,hl:['g-hs1'],say:'You can build it from two half subtractors and an OR gate. Half subtractor 1 works out X minus Y, giving D1 = X XOR Y and B1 = X\'Y.'},
  {kind:'see',stage:2,hl:['g-hs2'],say:'Half subtractor 2 takes Bin away from D1. Its difference D = D1 XOR Bin is the answer bit. Its borrow is B2 = D1\'Bin, because D1 is now the bit on top.'},
  {kind:'see',stage:3,hl:['g-or','w-b1','w-b2'],say:'The OR gate gives Bout = B1 + B2. Like the adder, the two borrows are never both 1: B1 = 1 needs X = 0 and Y = 1, which makes D1 = 1 and forces B2 = 0.'},
  {kind:'try',label:'Try the full subtractor',set:{X:0,Y:0,Bin:0},say:'Your turn. Set X, Y and Bin, then step through the stages. Try to find every input pattern that makes Bout = 1, and check the answer line each time.'},
  {kind:'idea',show:['vs'],hl:['v-s'],say:'Now put the full adder and full subtractor side by side, both written with the notes\' letters. The sum and the difference are the same XOR of three bits. Only the second output changes.'},
  {kind:'see',hl:['v-c'],say:'Compare the carry XY + XCin + YCin with the borrow X\'Y + X\'Bin + YBin. Replace X with X\' in the carry and you get the borrow. Nothing else changes.'},
  {kind:'tip',tip:{tag:'hook',note:'Borrow = carry with X complemented.',for:'v-c'},say:'So remember just one thing: the borrow is the carry with X flipped. The term without X, YBin, stays exactly the same.'},
  {kind:'tip',tip:{tag:'trap',note:'In half subtractor 2, D1 is on top: B2 = D1\'Bin, not D1 · Bin.',for:'v-c'},say:'A common trap: in the second half subtractor, D1 is the bit on top. So its borrow is D1\'Bin, not D1 times Bin as in the adder.'},
  {kind:'rule',show:['rule'],say:'Here is the full subtractor on one card: the job, both equations with their minterms, the two-half-subtractor build, and how it compares with the full adder.'},
  {kind:'check',show:['fs'],ask:{opts:['D = 0, Bout = 1','D = 1, Bout = 1','D = 0, Bout = 0'],a:0,why:['Right. 0 minus 1 minus 1 is minus two. Borrow 2, and minus two plus two is 0, so D = 0 and Bout = 1.','This is tempting because rows with a borrow often have D = 1. But this answer is minus two, not minus one, so D = 0.','This is tempting because D is 0. But the answer is negative, so this column must still borrow: Bout = 1.']},
    say:'Quick check. What does a full subtractor output for X = 0, Y = 1 and Bin = 1?'},
  {kind:'check',ask:{opts:['X\'Y + X\'Bin + YBin','XY + XBin + YBin','X\'Y\' + X\'Bin + YBin'],a:0,why:['Yes. It is the carry with X complemented, which matches the K-map pairs X\'Bin, X\'Y and YBin.','This is tempting because it is the full adder\'s carry. But it gives 0 for 0 minus 1 minus 0, which needs a borrow.','This is tempting if you complement both X and Y. Only X flips: X\'Y\' would wrongly borrow for 0 minus 0 minus 0.']},
    say:'Which expression is the full subtractor\'s borrow out?'},
  {kind:'more',show:['more'],say:'A few extra facts are on the board, including a quick way to check any row: X minus Y minus Bin always equals D minus twice Bout.'}
 ]},

/* ------------------------------------------------------------------ */
{id:'add-sub-control',title:'One circuit that adds or subtracts',
 panels:{
  io:{label:'Adder or subtractor, chosen by S',html:`<svg class="dg" viewBox="0 0 320 150" role="img" aria-label="A block with inputs X, Y, Z and the control input S on the left, and outputs F1 and F2 on the right.">
<path class="dg-wire" d="M40 30H110"/><path class="dg-wire" d="M40 60H110"/><path class="dg-wire" d="M40 90H110"/><g data-hl="g-sctl"><path class="dg-wire" d="M40 120H110"/><text x="32" y="125" text-anchor="end">S</text></g>
<text x="32" y="35" text-anchor="end">X</text><text x="32" y="65" text-anchor="end">Y</text><text x="32" y="95" text-anchor="end">Z</text>
<rect class="dg-part" x="110" y="15" width="110" height="120"/><text x="165" y="70" text-anchor="middle">add or</text><text x="165" y="88" text-anchor="middle">subtract</text>
<g data-hl="g-f1"><path class="dg-wire" d="M220 55H266"/><text x="272" y="60">F1</text></g><g data-hl="g-f2"><path class="dg-wire" d="M220 95H266"/><text x="272" y="100">F2</text></g></svg>
<ul class="bd-list"><li data-hl="io-0">S = 0: X + Y + Z, Z = carry in</li><li data-hl="io-1">S = 1: X − Y − Z, Z = borrow in</li><li data-hl="g-f1">F1 = sum or difference</li><li data-hl="g-f2">F2 = carry or borrow</li></ul>`},
  tt:{label:'Truth table, m = XYZS',html:`<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">m</th><th scope="col">X</th><th scope="col">Y</th><th scope="col">Z</th><th scope="col">S</th><th scope="col" class="sep">Works out</th><th scope="col" class="sep">F1</th><th scope="col">F2</th></tr></thead><tbody>
<tr data-hl="s0 r0"><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td class="sep">0+0+0 = 0</td><td class="sep">0</td><td>0</td></tr>
<tr data-hl="s1 r1"><td>1</td><td>0</td><td>0</td><td>0</td><td>1</td><td class="sep">0−0−0 = 0</td><td class="sep">0</td><td>0</td></tr>
<tr data-hl="s0 r2"><td>2</td><td>0</td><td>0</td><td>1</td><td>0</td><td class="sep">0+0+1 = 1</td><td class="sep is-1">1</td><td>0</td></tr>
<tr data-hl="s1 r3"><td>3</td><td>0</td><td>0</td><td>1</td><td>1</td><td class="sep">0−0−1 = −1</td><td class="sep is-1">1</td><td class="is-1">1</td></tr>
<tr data-hl="s0 r4"><td>4</td><td>0</td><td>1</td><td>0</td><td>0</td><td class="sep">0+1+0 = 1</td><td class="sep is-1">1</td><td>0</td></tr>
<tr data-hl="s1 r5"><td>5</td><td>0</td><td>1</td><td>0</td><td>1</td><td class="sep">0−1−0 = −1</td><td class="sep is-1">1</td><td class="is-1">1</td></tr>
<tr data-hl="s0 r6"><td>6</td><td>0</td><td>1</td><td>1</td><td>0</td><td class="sep">0+1+1 = 2</td><td class="sep">0</td><td class="is-1">1</td></tr>
<tr data-hl="s1 r7"><td>7</td><td>0</td><td>1</td><td>1</td><td>1</td><td class="sep">0−1−1 = −2</td><td class="sep">0</td><td class="is-1">1</td></tr>
<tr data-hl="s0 r8"><td>8</td><td>1</td><td>0</td><td>0</td><td>0</td><td class="sep">1+0+0 = 1</td><td class="sep is-1">1</td><td>0</td></tr>
<tr data-hl="s1 r9"><td>9</td><td>1</td><td>0</td><td>0</td><td>1</td><td class="sep">1−0−0 = 1</td><td class="sep is-1">1</td><td>0</td></tr>
<tr data-hl="s0 r10"><td>10</td><td>1</td><td>0</td><td>1</td><td>0</td><td class="sep">1+0+1 = 2</td><td class="sep">0</td><td class="is-1">1</td></tr>
<tr data-hl="s1 r11"><td>11</td><td>1</td><td>0</td><td>1</td><td>1</td><td class="sep">1−0−1 = 0</td><td class="sep">0</td><td>0</td></tr>
<tr data-hl="s0 r12"><td>12</td><td>1</td><td>1</td><td>0</td><td>0</td><td class="sep">1+1+0 = 2</td><td class="sep">0</td><td class="is-1">1</td></tr>
<tr data-hl="s1 r13"><td>13</td><td>1</td><td>1</td><td>0</td><td>1</td><td class="sep">1−1−0 = 0</td><td class="sep">0</td><td>0</td></tr>
<tr data-hl="s0 r14"><td>14</td><td>1</td><td>1</td><td>1</td><td>0</td><td class="sep">1+1+1 = 3</td><td class="sep is-1">1</td><td class="is-1">1</td></tr>
<tr data-hl="s1 r15"><td>15</td><td>1</td><td>1</td><td>1</td><td>1</td><td class="sep">1−1−1 = −1</td><td class="sep is-1">1</td><td class="is-1">1</td></tr></tbody></table></div>
<p class="bd-eq" data-hl="eq-f1">F1 = Σm(2, 3, 4, 5, 8, 9, 14, 15)</p><p class="bd-eq" data-hl="eq-f2">F2 = Σm(3, 5, 6, 7, 10, 12, 14, 15)</p>`},
  kmap:{label:'K-map of F2: one quad, four pairs',html:`<div class="kmap" style="grid-template-columns:auto repeat(4,auto)" role="img" aria-label="Karnaugh map of F2 with rows XY 00 01 11 10 and columns ZS 00 01 11 10. Ones at m3, m5, m6, m7, m10, m12, m14 and m15. Groups: the quad m6 m7 m14 m15 is YZ; pairs m5 m7 is X'YS, m3 m7 is X'ZS, m12 m14 is XYS', m10 m14 is XZS'.">
<span class="kmap__corner">XY \\ ZS</span><span class="kmap__hd kmap__hd--col">00</span><span class="kmap__hd kmap__hd--col">01</span><span class="kmap__hd kmap__hd--col">11</span><span class="kmap__hd kmap__hd--col">10</span>
<span class="kmap__hd kmap__hd--row">00</span><span class="kcell is-0"><span class="mi">0</span>0</span><span class="kcell is-0"><span class="mi">1</span>0</span><span class="kcell is-1" data-hl="k-nxzs"><span class="mi">3</span>1</span><span class="kcell is-0"><span class="mi">2</span>0</span>
<span class="kmap__hd kmap__hd--row">01</span><span class="kcell is-0"><span class="mi">4</span>0</span><span class="kcell is-1" data-hl="k-nxys"><span class="mi">5</span>1</span><span class="kcell is-1" data-hl="k-yz k-nxys k-nxzs"><span class="mi">7</span>1</span><span class="kcell is-1" data-hl="k-yz"><span class="mi">6</span>1</span>
<span class="kmap__hd kmap__hd--row">11</span><span class="kcell is-1" data-hl="k-xyns"><span class="mi">12</span>1</span><span class="kcell is-0"><span class="mi">13</span>0</span><span class="kcell is-1" data-hl="k-yz"><span class="mi">15</span>1</span><span class="kcell is-1" data-hl="k-yz k-xyns k-xzns"><span class="mi">14</span>1</span>
<span class="kmap__hd kmap__hd--row">10</span><span class="kcell is-0"><span class="mi">8</span>0</span><span class="kcell is-0"><span class="mi">9</span>0</span><span class="kcell is-0"><span class="mi">11</span>0</span><span class="kcell is-1" data-hl="k-xzns"><span class="mi">10</span>1</span></div>
<ul class="bd-list"><li data-hl="k-yz">m6 + m7 + m14 + m15: YZ</li><li data-hl="k-nxys">m5 + m7: X'YS</li><li data-hl="k-nxzs">m3 + m7: X'ZS</li><li data-hl="k-xyns">m12 + m14: XYS'</li><li data-hl="k-xzns">m10 + m14: XZS'</li></ul>`},
  eqs:{label:'F1 and F2',html:`<p class="bd-eq" data-hl="e-f1">F1 = X ⊕ Y ⊕ Z</p><p class="bd-eq" data-hl="e-full">F2 = XYS' + XZS' + X'YS + X'ZS + YZ</p><p class="bd-eq" data-hl="e-fact">F2 = YZ + (X ⊕ S)(Y + Z)</p>
<ul class="bd-list"><li data-hl="e-s0">S = 0: X ⊕ 0 = X, F2 = XY + XZ + YZ (carry)</li><li data-hl="e-s1">S = 1: X ⊕ 1 = X', F2 = X'Y + X'Z + YZ (borrow)</li></ul>`},
  pyq:{label:'Check the printed answer',html:`<p class="bd-eq" data-hl="p-print">Printed: F2 = X'YS + X'ZS + YZ + XYS'</p><p class="bd-eq" data-hl="p-miss">Missing: XZS'</p>
<p class="bd-eq" data-hl="p-test">m10: X = 1, Y = 0, Z = 1, S = 0</p><ul class="bd-list"><li data-hl="p-test">1 + 0 + 1 = 10, so F2 must be 1</li><li data-hl="p-test">printed terms: 0 + 0 + 0 + 0 = 0</li></ul>`}
 },
 rule:[['Control S','0: X + Y + Z; 1: X − Y − Z'],['Z','carry in when adding, borrow in when subtracting'],['F1','X ⊕ Y ⊕ Z for both jobs'],
   ['F1 as minterms','Σm(2, 3, 4, 5, 8, 9, 14, 15), with m = XYZS'],['F2 when S = 0','carry: XY + XZ + YZ'],['F2 when S = 1','borrow: X\'Y + X\'Z + YZ'],
   ['F2 as minterms','Σm(3, 5, 6, 7, 10, 12, 14, 15)'],['F2 simplest SOP','XYS\' + XZS\' + X\'YS + X\'ZS + YZ'],['F2 factored','YZ + (X ⊕ S)(Y + Z)'],['K-map of F2','one quad (YZ) and four pairs, all needed']],
 more:[['Printed PYQ answer','misses XZS\', so it gives 0 at m10 (1 + 0 + 1)'],['Also asked','2012 Sem1 Q4; notes slides 9 and 14'],['Extra hardware','one XOR makes X ⊕ S for the carry logic'],
   ['F1 ignores S','sum and difference are the same XOR']],
 alt:['Think of a calculator key that switches between plus and minus. The digit you write down is worked out the same way either way.',
   'Only the carry or borrow changes, and it changes by looking at X the other way round. One XOR gate on X does that flip.'],
 steps:[
  {kind:'hook',show:['io'],hl:['g-sctl'],say:'Building one chip that adds and another that subtracts wastes space. The full adder and full subtractor are almost the same, so why not build one circuit and choose the job with a switch?'},
  {kind:'idea',hl:['io-0','io-1'],say:'The switch is a control input called S. With S = 0 the circuit adds X plus Y plus Z, and with S = 1 it works out X minus Y minus Z. Z is the carry or borrow in.'},
  {kind:'idea',hl:['g-f1','g-f2'],say:'F1 is the sum or the difference, and F2 is the carry or the borrow. This is past-year question 2020 Semester 1 Question 4, and it was also asked in 2012 Semester 1 Question 4.'},
  {kind:'tip',tip:{tag:'trap',note:'Here S is the control input, not the sum. The sum is called F1.',for:'g-sctl'},say:'Careful with the letter S. In this question S is the control switch, not the sum. The sum or difference is called F1.'},
  {kind:'see',show:['io','eqs'],hl:['e-f1'],say:'Start with F1. The sum and the difference are the same XOR of three bits, so F1 never needs S at all. F1 = X XOR Y XOR Z for both jobs.'},
  {kind:'see',show:['tt'],hl:['s0'],say:'Four inputs give 16 rows, numbered with S as the last bit. In the rows with S = 0, F2 is the full adder\'s carry, 1 when at least two of X, Y and Z are 1.'},
  {kind:'see',hl:['s1'],say:'In the rows with S = 1, F2 is the full subtractor\'s borrow, 1 when X minus Y minus Z is negative. Check the Works out column on each highlighted row.'},
  {kind:'see',hl:['eq-f2','eq-f1'],say:'Collect the rows where F2 = 1: minterms 3, 5, 6, 7, 10, 12, 14 and 15. F1 is 1 on minterms 2, 3, 4, 5, 8, 9, 14 and 15.'},
  {kind:'see',show:['kmap'],say:'Put the eight 1s of F2 on a 4-variable K-map, with XY down the side and ZS across the top. Both use the order 00, 01, 11, 10, so neighbours differ in one bit.'},
  {kind:'cases',label:'Quad: YZ',hl:['k-yz'],say:'First, the group of four: m6, m7, m14 and m15. Here Y and Z are both 1, while X and S change, so the group is YZ. Two 1s always carry when adding, and always borrow when subtracting.'},
  {kind:'cases',label:'Pair: X\'YS',hl:['k-nxys'],say:'Next, the pair m5 and m7. X = 0, Y = 1 and S = 1 stay fixed while Z changes, so the pair is X\'YS: subtracting 1 from 0 borrows.'},
  {kind:'cases',label:'Pair: X\'ZS',hl:['k-nxzs'],say:'The pair m3 and m7 keeps X = 0, Z = 1 and S = 1 while Y changes. That gives X\'ZS: a borrow in, taken from a 0, borrows again.'},
  {kind:'cases',label:'Pair: XYS\'',hl:['k-xyns'],say:'The pair m12 and m14 wraps from the left edge to the right edge. X = 1, Y = 1 and S = 0 stay fixed, so it is XYS\': adding 1 plus 1 carries.'},
  {kind:'cases',label:'Pair: XZS\'',hl:['k-xzns'],say:'The last pair is m10 and m14: X = 1, Z = 1 and S = 0, so it is XZS\'. It is the only group that covers m10, which is 1 plus 0 plus 1 when adding.'},
  {kind:'see',show:['kmap','eqs'],hl:['e-full'],say:'Every group is needed, because each one covers a 1 that no other group covers. So the simplest sum of products is F2 = XYS\' + XZS\' + X\'YS + X\'ZS + YZ.'},
  {kind:'tip',show:['pyq','eqs'],tip:{tag:'insight',note:'The printed PYQ answer misses XZS\'. Test m10: it gives 0, but 1 + 0 + 1 carries.',for:'p-miss'},hl:['p-print','p-miss'],say:'Be careful with the printed answer for this question. It lists only four terms and misses XZS\', so do not copy it into your exam.'},
  {kind:'cases',label:'Testing the printed answer',hl:['p-test'],say:'Test it on m10: X = 1, Y = 0, Z = 1 and S = 0, which is 1 plus 0 plus 1. That makes two, so F2 must be 1, but every printed term gives 0.'},
  {kind:'idea',show:['eqs'],hl:['e-fact'],say:'There is a neater way to see F2. XS\' + X\'S is X XOR S, so the four pairs factor into (X XOR S)(Y + Z). That gives F2 = YZ + (X XOR S)(Y + Z).'},
  {kind:'cases',label:'S = 0 gives the carry',hl:['e-s0'],say:'When S = 0, X XOR 0 is just X. So F2 = YZ + X(Y + Z), which is XY + XZ + YZ, the full adder\'s carry.'},
  {kind:'cases',label:'S = 1 gives the borrow',hl:['e-s1'],say:'When S = 1, X XOR 1 is X\'. So F2 = YZ + X\'(Y + Z), which is X\'Y + X\'Z + YZ, the full subtractor\'s borrow.'},
  {kind:'tip',tip:{tag:'trick',note:'Build F2 as the carry circuit with X ⊕ S in place of X.',for:'e-fact'},say:'This gives a neat build: feed X and S into one XOR gate, and use its output in place of X in the carry circuit. One extra gate turns the carry into a borrow.'},
  {kind:'rule',show:['rule'],say:'Here is the whole adder-subtractor on one card: what S does, both outputs as formulas and minterms, and the factored form of F2.'},
  {kind:'check',show:['tt'],ask:{opts:['F2 = 1','F2 = 0'],a:0,why:['Right. With S = 0 the circuit adds, and 1 plus 0 plus 1 is two, which carries. That is m10, covered by XZS\'.','This is tempting because the printed answer gives 0 here. But adding 1 plus 0 plus 1 makes two, so there must be a carry.']},
    say:'Quick check. With X = 1, Y = 0, Z = 1 and S = 0, what is F2?'},
  {kind:'check',ask:{opts:['F1 = 0, F2 = 0','F1 = 0, F2 = 1','F1 = 1, F2 = 1'],a:0,why:['Yes. S = 1 means subtract: 1 minus 0 minus 1 is 0, so there is no difference bit and no borrow. That is m11.','This is tempting because the same inputs carried when S was 0. But subtracting gives 0, which is not negative, so no borrow.','This is tempting if you add instead of subtract. F1 is the XOR of 1, 0 and 1, which is 0.']},
    say:'One more. With X = 1, Y = 0, Z = 1 and S = 1, what are F1 and F2?'},
  {kind:'more',show:['more'],say:'Some extra notes are on the board, including the other year this question was asked and the one gate the control really needs.'}
 ]}
]});
