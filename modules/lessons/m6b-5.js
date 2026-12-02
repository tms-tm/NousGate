/* Module 6B lesson, part 5: excitation tables and converting one flip-flop into another.
   Format: see DESIGN.md, "Teacher-led lessons". Every bubble is 1 to 3 full sentences, 40 words or fewer. */
NG.lesson('m6b',{order:5,concepts:[

/* ------------------------------------------------------------------ */
{id:'excitation',title:'Excitation tables',
 panels:{
  back:{label:'Two tables, two questions',html:`<div class="table-wrap"><table class="table table--compare"><thead><tr><th scope="col"></th><th scope="col">Characteristic</th><th scope="col">Excitation</th></tr></thead><tbody>
<tr data-hl="b-in"><th scope="row">Starts from</th><td>inputs and Q</td><td>Q and Q+</td></tr>
<tr data-hl="b-out"><th scope="row">Gives</th><td>Q+</td><td>inputs needed</td></tr>
<tr data-hl="b-use"><th scope="row">Used for</th><td>analysis: what happens next?</td><td>design: counters, conversions</td></tr>
<tr data-hl="b-x"><th scope="row">X entries</th><td>only SR's 11 rows</td><td>JK and SR</td></tr></tbody></table></div>`},
  jkchar:{label:'JK characteristic table',html:`<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">J</th><th scope="col">K</th><th scope="col">Q</th><th scope="col" class="sep">Q+</th><th scope="col">Action</th></tr></thead><tbody>
<tr data-hl="c00"><td>0</td><td>0</td><td>0</td><td class="sep">0</td><td>hold</td></tr>
<tr data-hl="c11"><td>0</td><td>0</td><td>1</td><td class="sep is-1">1</td><td>hold</td></tr>
<tr data-hl="c00"><td>0</td><td>1</td><td>0</td><td class="sep">0</td><td>reset</td></tr>
<tr data-hl="c10"><td>0</td><td>1</td><td>1</td><td class="sep">0</td><td>reset</td></tr>
<tr data-hl="c01"><td>1</td><td>0</td><td>0</td><td class="sep is-1">1</td><td>set</td></tr>
<tr data-hl="c11"><td>1</td><td>0</td><td>1</td><td class="sep is-1">1</td><td>set</td></tr>
<tr data-hl="c01"><td>1</td><td>1</td><td>0</td><td class="sep is-1">1</td><td>toggle</td></tr>
<tr data-hl="c10"><td>1</td><td>1</td><td>1</td><td class="sep">0</td><td>toggle</td></tr></tbody></table></div>`},
  jkex:{label:'JK excitation table',html:`<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">Q</th><th scope="col">Q+</th><th scope="col" class="sep">J</th><th scope="col">K</th><th scope="col" class="sep">Rows used</th></tr></thead><tbody>
<tr data-hl="e00"><td>0</td><td>0</td><td class="sep">0</td><td>X</td><td class="sep">hold, reset</td></tr>
<tr data-hl="e01"><td>0</td><td>1</td><td class="sep is-1">1</td><td>X</td><td class="sep">set, toggle</td></tr>
<tr data-hl="e10"><td>1</td><td>0</td><td class="sep">X</td><td class="is-1">1</td><td class="sep">reset, toggle</td></tr>
<tr data-hl="e11"><td>1</td><td>1</td><td class="sep">X</td><td>0</td><td class="sep">hold, set</td></tr></tbody></table></div>
<p class="bd-eq">0X, 1X, X1, X0</p>`},
  all:{label:'All four excitation tables',html:`<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">Q</th><th scope="col">Q+</th><th scope="col" class="sep">S</th><th scope="col">R</th><th scope="col" class="sep">J</th><th scope="col">K</th><th scope="col" class="sep">D</th><th scope="col" class="sep">T</th></tr></thead><tbody>
<tr data-hl="r00"><td>0</td><td>0</td><td class="sep" data-hl="x-sr">0</td><td data-hl="x-sr">X</td><td class="sep" data-hl="x-jk">0</td><td data-hl="x-jk">X</td><td class="sep" data-hl="x-d">0</td><td class="sep" data-hl="x-t">0</td></tr>
<tr data-hl="r01"><td>0</td><td>1</td><td class="sep is-1" data-hl="x-sr">1</td><td data-hl="x-sr">0</td><td class="sep is-1" data-hl="x-jk">1</td><td data-hl="x-jk">X</td><td class="sep is-1" data-hl="x-d">1</td><td class="sep is-1" data-hl="x-t">1</td></tr>
<tr data-hl="r10"><td>1</td><td>0</td><td class="sep" data-hl="x-sr">0</td><td class="is-1" data-hl="x-sr">1</td><td class="sep" data-hl="x-jk">X</td><td class="is-1" data-hl="x-jk">1</td><td class="sep" data-hl="x-d">0</td><td class="sep is-1" data-hl="x-t">1</td></tr>
<tr data-hl="r11"><td>1</td><td>1</td><td class="sep" data-hl="x-sr">X</td><td data-hl="x-sr">0</td><td class="sep" data-hl="x-jk">X</td><td data-hl="x-jk">0</td><td class="sep is-1" data-hl="x-d">1</td><td class="sep" data-hl="x-t">0</td></tr></tbody></table></div>
<p class="bd-eq" data-hl="x-d">D = Q+</p><p class="bd-eq" data-hl="x-t">T = Q ⊕ Q+</p>`},
  ex:{label:'Pick a move: Q now and Q next',lab:{model:'excite',in:[{id:'Q',label:'Q now'},{id:'Qn',label:'Q next'}],
    read:['Move {move}: {kind}','JK: J = {J}, K = {K}','SR: S = {S}, R = {R}','D = {D}, T = {T}'],
    table:{key:'m',title:'Show all 4 moves',cols:[{k:'Q'},{k:'Qn',h:'Q+'},{k:'S',sep:true},{k:'R'},{k:'J',sep:true},{k:'K'},{k:'D',sep:true},{k:'T',sep:true}]}},
   fig:`<svg class="dg" viewBox="0 0 380 200" role="img" aria-label="State diagram with two states, 0 and 1. Four arrows show the four moves: 0 to 0, 0 to 1, 1 to 0 and 1 to 1. Below, the inputs each flip-flop needs for the chosen move.">
<circle class="dg-part" cx="100" cy="70" r="28"/><text x="100" y="76" text-anchor="middle">0</text>
<circle class="dg-part" cx="280" cy="70" r="28"/><text x="280" y="76" text-anchor="middle">1</text>
<g data-hl="a01"><path class="dg-wire" d="M122 52Q190 10 258 52"/><path class="dg-arrow" d="M258 52L246.8 51L252.2 42.5Z"/><text class="dg-small" x="190" y="22" text-anchor="middle">0 → 1</text></g>
<g data-hl="a10"><path class="dg-wire" d="M258 88Q190 130 122 88"/><path class="dg-arrow" d="M122 88L133.2 89L127.8 97.5Z"/><text class="dg-small" x="190" y="128" text-anchor="middle">1 → 0</text></g>
<g data-hl="a00"><path class="dg-wire" d="M76 56C40 30 40 110 76 84"/><path class="dg-arrow" d="M76 84L70.9 93.9L64.9 85.8Z"/><text class="dg-small" x="58" y="124" text-anchor="middle">0 → 0</text></g>
<g data-hl="a11"><path class="dg-wire" d="M304 56C340 30 340 110 304 84"/><path class="dg-arrow" d="M304 84L309.1 93.9L315.1 85.8Z"/><text class="dg-small" x="322" y="124" text-anchor="middle">1 → 1</text></g>
<text x="20" y="162" data-val="J" data-pre="J = "></text><text x="100" y="162" data-val="K" data-pre="K = "></text><text x="200" y="162" data-val="S" data-pre="S = "></text><text x="280" y="162" data-val="R" data-pre="R = "></text>
<text x="20" y="190" data-val="D" data-pre="D = "></text><text x="100" y="190" data-val="T" data-pre="T = "></text><text x="200" y="190" data-val="move" data-pre="move "></text></svg>`}
 },
 rule:[['Excitation table','the inputs needed for a move from Q to Q+'],['Read it as','the characteristic table read backwards'],
   ['JK','0→0: 0X, 0→1: 1X, 1→0: X1, 1→1: X0'],['SR','0→0: 0X, 0→1: 10, 1→0: 01, 1→1: X0'],
   ['D','D = Q+, whatever Q is'],['T','T = Q ⊕ Q+, 1 only when the state changes'],['X','either value works: a don\'t-care'],
   ['Characteristic table','inputs and Q give Q+: for analysis'],['Excitation table use','design: counters and conversions']],
 more:[['Why JK designs are short','half the JK entries are X, so K-map groups grow'],['SR against JK','the same except 0→1 and 1→0, where SR has no X'],
   ['Memory hook','T: time to change? D: destination'],['Tested in','counter design: 2017 Sem2 Q3c and 2018 Sem1 Q6']],
 alt:['Think of a lift. The characteristic table says: press this button on this floor and you will end up there. The excitation table says: to get from this floor to that one, press one of these.',
   'An X is a button that does not matter for that trip, so you may press it or not, whichever makes your wiring simpler.'],
 react:[{when:{m:0},say:'You picked 0 → 0, staying at 0. JK needs J = 0 with K = X, SR needs S = 0 with R = X, D = 0, and T = 0 because nothing changes.'},
   {when:{m:1},say:'You picked 0 → 1, going up. JK needs J = 1 with K = X, since set and toggle both work, but SR needs exactly S = 1, R = 0. D = 1 and T = 1.'},
   {when:{m:2},say:'You picked 1 → 0, going down. JK needs J = X with K = 1, since reset and toggle both work, but SR needs exactly S = 0, R = 1. D = 0 and T = 1.'},
   {when:{m:3},say:'You picked 1 → 1, staying at 1. JK needs J = X with K = 0, SR needs S = X with R = 0, D = 1, and T = 0 because nothing changes.'}],
 steps:[
  {kind:'hook',show:['ex'],set:{Q:0,Qn:1},hl:['a01'],say:'Imagine you are designing a counter, and one flip-flop must go from 0 to 1 at the next clock edge. You know where it is and where it must go. Which inputs do you give it?'},
  {kind:'idea',show:['back'],hl:['b-in','b-out'],say:'The tables you know answer the opposite question. A characteristic table starts from the inputs and the present state Q, and tells you the next state, Q+, which we say as "Q next".'},
  {kind:'idea',say:'An excitation table turns that round. It starts from the move you want, from Q to Q next, and lists the inputs that cause it. Excitation simply means the push you give the flip-flop.'},
  {kind:'idea',hl:['b-use'],say:'Why bother? When you design a counter or convert one flip-flop into another, you always know the moves you need. The excitation table turns each wanted move straight into input values.'},
  {kind:'see',label:'Read the JK table backwards',show:['jkchar','jkex'],hl:['c00'],say:'Let us build the JK excitation table by reading its characteristic table backwards. Take the move 0 to 0 first. Find every row with Q = 0 and Q next = 0: JK = 00 and JK = 01.'},
  {kind:'cases',label:'JK 0 → 0: 0X',hl:['c00','e00'],say:'In both rows J = 0, so J must be 0. K is 0 in one row and 1 in the other, so either value works. We write K = X, a don\'t-care, and the move 0 to 0 needs 0X.'},
  {kind:'cases',label:'Why K = X for 0 → 0',hl:['e00'],say:'Why may K be anything? With J = 0, K = 0 means hold and K = 1 means reset. Holding a 0 and resetting a 0 both leave Q at 0.'},
  {kind:'cases',label:'JK 0 → 1: 1X',hl:['c01','e01'],say:'Now 0 to 1. The rows with Q = 0 and Q next = 1 are JK = 10, set, and JK = 11, toggle. J is 1 in both, but K differs, so 0 to 1 needs 1X.'},
  {kind:'cases',label:'JK 1 → 0: X1',hl:['c10','e10'],say:'Next, 1 to 0. The rows are JK = 01, reset, and JK = 11, toggle, which flips the 1 to a 0. K is 1 in both and J differs, so 1 to 0 needs X1.'},
  {kind:'cases',label:'JK 1 → 1: X0',hl:['c11','e11'],say:'Last, 1 to 1. The rows are JK = 00, hold, and JK = 10, set, which sets a Q that is already 1. K is 0 in both and J does not matter, so 1 to 1 needs X0.'},
  {kind:'tip',tip:{tag:'hook',note:'0X, 1X, X1, X0. From Q = 0 only J matters; from Q = 1 only K matters.',for:'e01'},say:'Here is a pattern to remember. From Q = 0, K is always X, because only J can change a 0. From Q = 1, J is always X, because only K can change a 1.'},
  {kind:'tip',tip:{tag:'trap',note:'WRONG WAY: 0 → 1 needs J = 1, K = 0. RIGHT WAY: J = 1, K = X, since toggle works too.',for:'e01'},say:'A common slip is writing set, 10, for the move 0 to 1. Toggle, 11, also gets you there, so K is a don\'t-care. Losing that X makes your K-maps bigger later.'},
  {kind:'try',label:'Try every move',show:['ex'],set:{Q:0,Qn:0},say:'Your turn. Set Q now and Q next with the two switches, and the board shows the inputs every flip-flop type needs for that move. Try all four moves and check them against the JK table.'},
  {kind:'see',label:'The SR flip-flop',show:['all'],hl:['x-sr'],say:'Now the SR flip-flop. It acts like JK, except that S = R = 1 is not allowed. So its table loses the toggle rows, and with them some of the freedom.'},
  {kind:'cases',label:'SR 0 → 0: 0X',hl:['x-sr','r00'],say:'For 0 to 0, hold, SR = 00, and reset, SR = 01, both keep a 0. So S = 0 and R = X, the same as JK.'},
  {kind:'cases',label:'SR 0 → 1: 10',hl:['x-sr','r01'],say:'For 0 to 1, only set works, SR = 10, because SR = 11 is forbidden. So S = 1 and R must be 0. There is no X in this row.'},
  {kind:'cases',label:'SR 1 → 0: 01',hl:['x-sr','r10'],say:'For 1 to 0, only reset works, SR = 01. So S = 0 and R = 1, again with no X.'},
  {kind:'cases',label:'SR 1 → 1: X0',hl:['x-sr','r11'],say:'For 1 to 1, hold, SR = 00, and set, SR = 10, both keep a 1. So S = X and R = 0, the same as JK.'},
  {kind:'cases',label:'D: D = Q+',hl:['x-d'],say:'The D flip-flop is the easiest of all. Its next state is whatever D was, so to reach a value you put that value on D. So D = Q next, whatever Q is now.'},
  {kind:'cases',label:'T: T = Q ⊕ Q+',hl:['x-t'],say:'For T, just ask whether the state must change. T = 1 toggles and T = 0 holds, so T = 1 only for 0 to 1 and for 1 to 0. That is T = Q XOR Q next.'},
  {kind:'tip',show:['back','all'],tip:{tag:'trap',note:'Characteristic: inputs and Q in, Q+ out. Excitation: Q and Q+ in, inputs out.',for:'b-out'},say:'Here is the classic mix-up. A question about what happens next needs the characteristic table. A question about which inputs you need, as in every design, needs the excitation table.'},
  {kind:'rule',show:['rule'],say:'Here are all four excitation tables on one card, with what an excitation table is and when you use it instead of the characteristic table.'},
  {kind:'check',show:['jkex'],ask:{opts:['X1','01','1X'],a:0,why:['Right. Reset, JK = 01, and toggle, JK = 11, both take a 1 to 0. K is 1 in both and J differs, so J = X.','Tempting, because reset is the obvious way to reach 0. But toggle, JK = 11, also takes 1 to 0, so J does not matter: X1.','Tempting because it is in the same table, but 1X is the move 0 to 1. Reading the Q = 0 rows instead of Q = 1 gives this slip.']},
    say:'Quick check. Which JK inputs take Q from 1 to 0?'},
  {kind:'check',show:['all'],ask:{opts:['T = 0','T = 1','T = X'],a:0,why:['Yes. Staying at 1 is no change, and T = 0 holds. In symbols, T = Q ⊕ Q+ = 1 ⊕ 1 = 0.','Tempting because the target is 1, which is the D answer. But T = 1 would toggle the 1 down to 0.','Tempting after JK, which is full of X entries. A T flip-flop has one input, and each move needs exactly one value of it.']},
    say:'One more. Which T input keeps a T flip-flop at 1, the move 1 to 1?'},
  {kind:'more',show:['more'],say:'A few extra facts are on the board, including why JK flip-flops give the shortest counter equations.'}
 ]},

/* ------------------------------------------------------------------ */
{id:'conversion',title:'Converting one flip-flop into another',
 panels:{
  proc:{label:'Conversion procedure',html:`<ol class="bd-steps"><li data-hl="p1">Want: characteristic table</li><li data-hl="p2">Have: excitation table</li><li data-hl="p3">K-map each input you have</li><li data-hl="p4">Draw the gates</li></ol>`},
  work:{label:'Worked: a D flip-flop from a JK',calc:'conv',fixed:true,p:{want:'D',have:'JK'}},
  kmd:{label:'K-maps for J and K',html:`<div class="bd-row"><div><div class="kmap" style="grid-template-columns:auto repeat(2,auto)" role="img" aria-label="K-map of J with rows D 0 and 1 and columns Q 0 and 1: 0 and X in row 0, 1 and X in row 1. The D = 1 row groups to J = D.">
<span class="kmap__corner">D \\ Q</span><span class="kmap__hd kmap__hd--col">0</span><span class="kmap__hd kmap__hd--col">1</span>
<span class="kmap__hd kmap__hd--row">0</span><span class="kcell is-0"><span class="mi">0</span>0</span><span class="kcell is-x"><span class="mi">1</span>X</span>
<span class="kmap__hd kmap__hd--row">1</span><span class="kcell is-1" data-hl="kj"><span class="mi">2</span>1</span><span class="kcell is-x" data-hl="kj"><span class="mi">3</span>X</span></div>
<p class="bd-eq" data-hl="kj">J = D</p></div>
<div><div class="kmap" style="grid-template-columns:auto repeat(2,auto)" role="img" aria-label="K-map of K with rows D 0 and 1 and columns Q 0 and 1: X and 1 in row 0, X and 0 in row 1. The D = 0 row groups to K = D'.">
<span class="kmap__corner">D \\ Q</span><span class="kmap__hd kmap__hd--col">0</span><span class="kmap__hd kmap__hd--col">1</span>
<span class="kmap__hd kmap__hd--row">0</span><span class="kcell is-x" data-hl="kk"><span class="mi">0</span>X</span><span class="kcell is-1" data-hl="kk"><span class="mi">1</span>1</span>
<span class="kmap__hd kmap__hd--row">1</span><span class="kcell is-x"><span class="mi">2</span>X</span><span class="kcell is-0"><span class="mi">3</span>0</span></div>
<p class="bd-eq" data-hl="kk">K = D'</p></div></div>`},
  circ:{label:'The two JK conversions',html:`<svg class="dg" viewBox="0 0 380 160" role="img" aria-label="Left: D goes straight to J and through a NOT gate to K of a JK flip-flop. Right: T goes to both J and K of a JK flip-flop.">
<g data-hl="c-d"><path class="dg-wire" d="M22 50H90"/><path class="dg-wire" d="M50 50V110H62"/><circle class="dg-node" cx="50" cy="50" r="4.5"/>
<path class="dg-part" d="M62 100L80 110L62 120Z"/><circle class="dg-part" cx="84" cy="110" r="4"/><path class="dg-wire" d="M88 110H90"/>
<rect class="dg-part" x="90" y="30" width="60" height="100"/><text class="dg-small" x="96" y="55">J</text><text class="dg-small" x="96" y="115">K</text><path class="dg-part" style="fill:none" d="M90 74L100 80L90 86"/>
<path class="dg-wire" d="M150 50H172"/><text x="176" y="55">Q</text><text x="16" y="55" text-anchor="end">D</text><text class="dg-small" x="120" y="152" text-anchor="middle">D from JK</text></g>
<g data-hl="c-t"><path class="dg-wire" d="M222 80H240"/><path class="dg-wire" d="M240 80V50H275"/><path class="dg-wire" d="M240 80V110H275"/><circle class="dg-node" cx="240" cy="80" r="4.5"/>
<rect class="dg-part" x="275" y="30" width="60" height="100"/><text class="dg-small" x="281" y="55">J</text><text class="dg-small" x="281" y="115">K</text><path class="dg-part" style="fill:none" d="M275 74L285 80L275 86"/>
<path class="dg-wire" d="M335 50H356"/><text x="360" y="55">Q</text><text x="216" y="85" text-anchor="end">T</text><text class="dg-small" x="305" y="152" text-anchor="middle">T from JK</text></g></svg>`},
  work2:{label:'Worked: a T flip-flop from a JK',calc:'conv',fixed:true,p:{want:'T',have:'JK'}},
  table6:{label:'Six conversions',html:`<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">Want</th><th scope="col">Have</th><th scope="col" class="sep">Connect</th></tr></thead><tbody>
<tr data-hl="t1"><td>D</td><td>JK</td><td class="sep">J = D, K = D'</td></tr>
<tr data-hl="t2"><td>T</td><td>JK</td><td class="sep">J = K = T</td></tr>
<tr data-hl="t3"><td>T</td><td>D</td><td class="sep">D = T ⊕ Q</td></tr>
<tr data-hl="t4"><td>JK</td><td>T</td><td class="sep">T = JQ' + KQ</td></tr>
<tr data-hl="t5"><td>JK</td><td>SR</td><td class="sep">S = JQ', R = KQ</td></tr>
<tr data-hl="t6"><td>JK</td><td>D</td><td class="sep">D = JQ' + K'Q</td></tr></tbody></table></div>`},
  kt:{label:'K-map of T for a JK from a T',html:`<div class="kmap" style="grid-template-columns:auto repeat(4,auto)" role="img" aria-label="K-map of T with columns K Q 00 01 11 10 and rows J 0 and 1. Ones at m3, m4, m6 and m7, grouped as the pair m4 and m6, giving JQ', and the pair m3 and m7, giving KQ.">
<span class="kmap__corner">J \\ KQ</span><span class="kmap__hd kmap__hd--col">00</span><span class="kmap__hd kmap__hd--col">01</span><span class="kmap__hd kmap__hd--col">11</span><span class="kmap__hd kmap__hd--col">10</span>
<span class="kmap__hd kmap__hd--row">0</span><span class="kcell is-0"><span class="mi">0</span>0</span><span class="kcell is-0"><span class="mi">1</span>0</span><span class="kcell is-1" data-hl="g-kq"><span class="mi">3</span>1</span><span class="kcell is-0"><span class="mi">2</span>0</span>
<span class="kmap__hd kmap__hd--row">1</span><span class="kcell is-1" data-hl="g-jq"><span class="mi">4</span>1</span><span class="kcell is-0"><span class="mi">5</span>0</span><span class="kcell is-1" data-hl="g-kq"><span class="mi">7</span>1</span><span class="kcell is-1" data-hl="g-jq"><span class="mi">6</span>1</span></div>
<ul class="bd-list"><li data-hl="g-jq">m4 + m6: K changes: JQ'</li><li data-hl="g-kq">m3 + m7: J changes: KQ</li></ul><p class="bd-eq">T = JQ' + KQ</p>`},
  split:{label:'Split on Q',html:`<ul class="bd-list"><li data-hl="s0">Q = 0: T = 1 when J = 1</li><li data-hl="s1">Q = 1: T = 1 when K = 1</li></ul>
<p class="bd-eq" data-hl="s2">T = JQ' + KQ</p><p class="bd-eq" data-hl="s3">D = (rise)Q' + (stay at 1)Q = JQ' + K'Q</p>`},
  mine:{label:'Your turn: any pair',calc:'conv',p:{want:'SR',have:'T'}}
 },
 rule:[['Step 1','characteristic table of the flip-flop you want'],['Step 2','excitation table of the flip-flop you have'],['Step 3','K-map each input of the one you have'],['Step 4','draw the gates, feeding Q back where needed'],
   ['D from JK','J = D, K = D\''],['T from JK','J = K = T'],['T from D','D = T ⊕ Q'],['JK from T','T = JQ\' + KQ'],['JK from SR','S = JQ\', R = KQ'],['JK from D','D = JQ\' + K\'Q'],
   ['Have a D','D = the wanted Q+ equation'],['Have a T','T = Q ⊕ the wanted Q+']],
 more:[['SR from T','T = SQ\' + RQ'],['SR from D','D = S + R\'Q'],['D from SR','S = D, R = D\''],['T from SR','S = TQ\', R = TQ'],['SR from JK','J = S, K = R'],
   ['Split on Q','safe when you have a D or T; with JK or SR use K-maps']],
 alt:['Think of a travel adapter. Your plug, the flip-flop you have, stays exactly as it is. The adapter, a few gates, makes it fit the socket the circuit expects, the flip-flop you want.',
   'The wanted flip-flop\'s characteristic table says what the socket expects. Your flip-flop\'s excitation table says how to deliver it.'],
 steps:[
  {kind:'hook',show:['proc'],say:'Suppose your parts drawer holds only JK flip-flops, but your circuit diagram calls for a D flip-flop. You do not need to buy one. A few gates in front of the JK can make it behave exactly like a D.'},
  {kind:'idea',say:'This is called flip-flop conversion. The flip-flop you have stays the same inside. You add gates that turn the wanted flip-flop\'s inputs, and Q, into the right inputs for the one you have.'},
  {kind:'idea',label:'The procedure: step 1',hl:['p1'],say:'Every conversion follows one procedure of four steps. Step one: write the characteristic table of the flip-flop you want. For each input and present state Q, it gives the Q next that must happen.'},
  {kind:'cases',label:'Step 2: excitation',hl:['p2'],say:'Step two: for each row, look up the excitation table of the flip-flop you have. It tells you which of its inputs make that move from Q to Q next.'},
  {kind:'cases',label:'Step 3: K-maps',hl:['p3'],say:'Step three: draw a K-map for each input of the flip-flop you have, as a function of the wanted inputs and Q. Use the X entries as don\'t-cares, and simplify.'},
  {kind:'cases',label:'Step 4: draw',hl:['p4'],say:'Step four: draw those equations as gates in front of the flip-flop you have, feeding Q back if an equation uses it. From outside, it now behaves exactly like the one you wanted.'},
  {kind:'see',label:'D from JK: want table',show:['work'],reveal:1,say:'Let us build a D from a JK in full. Step one: a D flip-flop\'s characteristic table has inputs D and Q, and Q next equals D in every row: 0, 0, 1, 1.'},
  {kind:'see',label:'D from JK: excitation',reveal:2,say:'Step two: look up each move in the JK excitation table. Row D Q = 00 is 0 to 0, which needs 0X. Then 1 to 0 needs X1, 0 to 1 needs 1X, and 1 to 1 needs X0.'},
  {kind:'see',label:'D from JK: J = D',show:['work','kmd'],reveal:3,hl:['kj'],say:'Step three for J: J must be 1 in row 2 and is X in rows 1 and 3. On the K-map, the 1 groups with the X beside it to fill the D = 1 row, so J = D.'},
  {kind:'see',label:'D from JK: K = D\'',reveal:4,hl:['kk'],say:'For K: K must be 1 in row 1 and is X in rows 0 and 2. Group the 1 with the X in row 0 to fill the D = 0 row, so K = D\'.'},
  {kind:'see',label:'D from JK: the circuit',show:['work','circ'],reveal:'all',hl:['c-d'],say:'Step four: wire D straight to J, and through a NOT gate to K. Check it: D = 1 gives JK = 10, set, and D = 0 gives JK = 01, reset. That is exactly a D flip-flop.'},
  {kind:'cases',label:'T from JK: J = K = T',show:['work2'],reveal:'all',say:'Now a T from a JK. The T table gives the moves 0 to 0, 1 to 1, 0 to 1 and 1 to 0, which need 0X, X0, 1X and X1. The K-maps give J = T and K = T.'},
  {kind:'cases',label:'T from JK: check',show:['work2','circ'],hl:['c-t'],say:'So you just tie J and K together and call the pair T. Check it: T = 0 makes JK = 00, hold, and T = 1 makes JK = 11, toggle. That is a T flip-flop.'},
  {kind:'cases',label:'T from D: D = T ⊕ Q',show:['table6'],hl:['t3'],say:'When the flip-flop you have is a D, it is even quicker. D must equal the wanted next state, so D is simply the wanted characteristic equation. For a T, that is D = T ⊕ Q.'},
  {kind:'cases',label:'JK from D: D = JQ\' + K\'Q',hl:['t6'],say:'The same shortcut builds a JK from a D: D = JQ\' + K\'Q, which is the JK characteristic equation itself. One AND-OR circuit goes in front of D, with Q fed back.'},
  {kind:'cases',label:'JK from T: T = JQ\' + KQ',show:['table6','kt'],hl:['t4','g-jq','g-kq'],say:'For a JK from a T, T must be 1 exactly when the state changes. Those rows are m3, m4, m6 and m7, and the K-map pairs them into JQ\' and KQ. So T = JQ\' + KQ.'},
  {kind:'cases',label:'JK from SR: S = JQ\', R = KQ',show:['table6'],hl:['t5'],say:'For a JK from an SR, use K-maps again, since the SR excitation has X entries. They give S = JQ\' and R = KQ. Feeding Q back means S and R are never both 1.'},
  {kind:'tip',show:['split','table6'],tip:{tag:'trick',note:'Split on Q: when Q = 0, what makes it rise? When Q = 1, what makes it fall? Not safe with a JK or SR you have.',for:'s2'},say:'A faster trick when you have a T is to split on Q. When Q = 0 the state must change exactly when J = 1, and when Q = 1, exactly when K = 1. So T = JQ\' + KQ.'},
  {kind:'idea',label:'When the split is safe',hl:['s3'],say:'The split works for a D too: D = JQ\' + K\'Q. Use it only when you have a D or a T, whose tables have no X entries. With a JK or SR, the K-map lets you use their X entries.'},
  {kind:'tip',show:['proc','table6'],tip:{tag:'trap',note:'WRONG WAY: characteristic table of the flip-flop you have. RIGHT WAY: characteristic of the one you want, excitation of the one you have.',for:'p1'},say:'The classic trap is swapping the two tables. The flip-flop you want says what must happen, so use its characteristic table. The one you have says how to make it happen, so use its excitation table.'},
  {kind:'tip',tip:{tag:'trap',note:'T = JQ\' + KQ builds a JK from a T. The JK equation is Q+ = JQ\' + K\'Q.',for:'t4'},say:'Watch the primes: JQ\' + KQ is the T input for a JK made from a T, while the JK equation is JQ\' + K\'Q. Test any version with J = K = 1, where Q next must be Q\'.'},
  {kind:'try',label:'Try any pair',show:['mine'],say:'Your turn. Pick the flip-flop you want and the one you have, and the board redoes all four steps. It starts on an SR from a T: check that you get T = SQ\' + RQ.'},
  {kind:'rule',show:['rule'],say:'Here is the whole procedure on one card, with the six conversions you are most likely to be asked for and the two shortcuts.'},
  {kind:'check',show:['table6'],ask:{opts:['J = D, K = D\'','J = K = D','J = D\', K = D'],a:0,why:['Right. D = 1 gives JK = 10, set, and D = 0 gives JK = 01, reset, so Q next always equals D.','Tempting, because tying J and K works for a T. But then D = 1 gives JK = 11, which toggles instead of storing 1.','Tempting if you mix up which side sets. J is the set side, so D = 1 must reach J. This wiring stores the opposite of D.']},
    say:'Quick check. You have a JK and want a D. What do you connect to J and K?'},
  {kind:'check',ask:{opts:['T = JQ\' + KQ','T = JQ\' + K\'Q','T = J ⊕ K'],a:0,why:['Yes. From Q = 0 the state changes when J = 1, and from Q = 1 it changes when K = 1.','Tempting, because it is the JK characteristic equation. But that gives Q next, and T must say whether Q changes, which is different.','Tempting because XOR turns up in T problems. But J = K = 1 must toggle, and J ⊕ K = 0 would hold instead.']},
    say:'One more. You have a T flip-flop and want a JK. What must T be?'},
  {kind:'more',show:['more'],say:'The other conversions are on the board too, worked the same way, so you can check any pair an exam gives you.'}
 ]}
]});
