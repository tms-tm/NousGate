/* Module 6B lesson, part 4: the JK flip-flop and the T flip-flop, with all four flip-flops side by side.
   Format: see DESIGN.md, "Teacher-led lessons". Every bubble is 1 to 3 full sentences, 40 words or fewer. */
NG.lesson('m6b',{order:4,concepts:[

/* ------------------------------------------------------------------ */
{id:'jk-ff',title:'JK flip-flop',
 panels:{
  vs:{label:'SR against JK',html:`<div class="table-wrap"><table class="table table--compare"><thead><tr><th scope="col">Inputs</th><th scope="col">SR flip-flop</th><th scope="col">JK flip-flop</th></tr></thead><tbody>
<tr><th scope="row">00</th><td>hold</td><td>hold</td></tr><tr><th scope="row">01</th><td>reset</td><td>reset</td></tr><tr><th scope="row">10</th><td>set</td><td>set</td></tr>
<tr data-hl="v-11"><th scope="row">11</th><td>forbidden</td><td>toggle: Q+ = Q'</td></tr></tbody></table></div>`},
  jk:{label:'JK flip-flop: what happens at the edge',lab:{model:'jkff',in:[{id:'J'},{id:'K'},{id:'Q',label:'Q now'}],
    read:['J K = {J}{K}: {mode}','JQ\' = {J} · {nQ} = {JQ}, K\'Q = {nK} · {Q} = {KQ}','Q+ = JQ\' + K\'Q = {Qn}'],
    table:{key:'m',title:'All 8 rows (your row is lit)',open:true,cols:[{k:'J'},{k:'K'},{k:'Q'},{k:'Qn',h:'Q+',sep:true},{k:'mode',h:'action'}]}},
   fig:`<svg class="dg" viewBox="0 0 380 190" role="img" aria-label="JK flip-flop symbol: inputs J and K, a clock input marked with a triangle, and outputs Q and Q prime">
<g data-hl="f-in"><path class="dg-wire" data-sig="J" d="M40 55H130"/><path class="dg-wire" data-sig="K" d="M40 135H130"/><text x="30" y="60" text-anchor="end">J</text><text x="30" y="140" text-anchor="end">K</text></g>
<g data-hl="f-clk"><path class="dg-wire" d="M40 95H130"/><text class="dg-small" x="34" y="100" text-anchor="end">CLK</text></g>
<rect class="dg-part" x="130" y="30" width="110" height="130" rx="6"/>
<g data-hl="f-tri"><path class="dg-part" style="fill:none" d="M130 83L146 95L130 107"/></g>
<text x="140" y="60">J</text><text x="140" y="140">K</text><text x="232" y="60" text-anchor="end">Q</text><text x="232" y="140" text-anchor="end">Q'</text>
<path class="dg-wire" data-sig="Qn" d="M240 55H310"/><circle class="dg-lamp" data-sig="Qn" cx="324" cy="55" r="12" stroke="#1b1d3a" stroke-width="3"/><path class="dg-wire" d="M240 135H310"/>
<text x="185" y="22" text-anchor="middle" data-val="Q" data-pre="Q now = "></text><text x="324" y="95" text-anchor="middle" data-val="Qn" data-pre="Q+ = "></text></svg>`},
  tt:{label:'Truth table (function table)',html:`<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">J</th><th scope="col">K</th><th scope="col" class="sep">Q+</th><th scope="col">Action</th></tr></thead><tbody>
<tr data-hl="j-hold"><td>0</td><td>0</td><td class="sep">Q</td><td>hold</td></tr><tr data-hl="j-reset"><td>0</td><td>1</td><td class="sep">0</td><td>reset</td></tr>
<tr data-hl="j-set"><td>1</td><td>0</td><td class="sep is-1">1</td><td>set</td></tr><tr data-hl="j-tog"><td>1</td><td>1</td><td class="sep">Q'</td><td>toggle</td></tr></tbody></table></div>`},
  ct:{label:'Characteristic table',html:`<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">m</th><th scope="col">J</th><th scope="col">K</th><th scope="col">Q</th><th scope="col" class="sep">Q+</th></tr></thead><tbody>
<tr data-hl="c-00"><td>0</td><td>0</td><td>0</td><td>0</td><td class="sep">0</td></tr><tr data-hl="c-00"><td>1</td><td>0</td><td>0</td><td>1</td><td class="sep is-1">1</td></tr>
<tr data-hl="c-01"><td>2</td><td>0</td><td>1</td><td>0</td><td class="sep">0</td></tr><tr data-hl="c-01"><td>3</td><td>0</td><td>1</td><td>1</td><td class="sep">0</td></tr>
<tr data-hl="c-10"><td>4</td><td>1</td><td>0</td><td>0</td><td class="sep is-1">1</td></tr><tr data-hl="c-10"><td>5</td><td>1</td><td>0</td><td>1</td><td class="sep is-1">1</td></tr>
<tr data-hl="c-11"><td>6</td><td>1</td><td>1</td><td>0</td><td class="sep is-1">1</td></tr><tr data-hl="c-11"><td>7</td><td>1</td><td>1</td><td>1</td><td class="sep">0</td></tr></tbody></table></div>
<p class="bd-eq">Q+ = Σm(1, 4, 5, 6)</p>`},
  km:{label:'K-map of Q+',html:`<div class="kmap" style="grid-template-columns:auto repeat(4,auto)" role="img" aria-label="Karnaugh map of Q next with columns K Q 00 01 11 10 and rows J 0 and 1. Ones at m1, m4, m5 and m6. m4 and m6 pair by wrapping round the J = 1 row; m1 pairs with m5 in the column K Q = 01.">
<span class="kmap__corner">J \\ KQ</span><span class="kmap__hd kmap__hd--col">00</span><span class="kmap__hd kmap__hd--col">01</span><span class="kmap__hd kmap__hd--col">11</span><span class="kmap__hd kmap__hd--col">10</span>
<span class="kmap__hd kmap__hd--row">0</span><span class="kcell is-0"><span class="mi">0</span>0</span><span class="kcell is-1" data-hl="k-kq"><span class="mi">1</span>1</span><span class="kcell is-0"><span class="mi">3</span>0</span><span class="kcell is-0"><span class="mi">2</span>0</span>
<span class="kmap__hd kmap__hd--row">1</span><span class="kcell is-1" data-hl="k-jq"><span class="mi">4</span>1</span><span class="kcell is-1" data-hl="k-kq"><span class="mi">5</span>1</span><span class="kcell is-0"><span class="mi">7</span>0</span><span class="kcell is-1" data-hl="k-jq"><span class="mi">6</span>1</span></div>
<ul class="bd-list"><li data-hl="k-jq">m4 + m6 (wrap round): K changes: JQ'</li><li data-hl="k-kq">m1 + m5: J changes: K'Q</li></ul>
<p class="bd-eq" data-hl="k-eq">Q+ = JQ' + K'Q</p>`}
 },
 rule:[['Inputs','J (acts like S), K (acts like R), and the clock'],['J K = 00','hold: Q+ = Q'],['J K = 01','reset: Q+ = 0'],['J K = 10','set: Q+ = 1'],
   ['J K = 11','toggle: Q+ = Q\''],['Characteristic table','J, K and Q in: Q+ = Σm(1, 4, 5, 6)'],['K-map groups','m4 + m6 gives JQ\'; m1 + m5 gives K\'Q'],
   ['Characteristic equation','Q+ = JQ\' + K\'Q'],['Forbidden input','none: the SR\'s 11 becomes toggle'],['Symbol','J, K, CLK with a triangle, outputs Q and Q\'']],
 more:[['Inside','Q\' is gated into the J side and Q into the K side'],['Level-triggered danger','J = K = 1 with a long clock pulse toggles again and again: race-around'],
   ['Excitation','0 → 0: 0X; 0 → 1: 1X; 1 → 0: X1; 1 → 1: X0'],['Most flexible','acts as SR, as D (K = J\') or as T (J = K)'],
   ['Your notes','00 no change, 01 reset, 10 set, 11 toggle: all correct'],['Memory hook','J wakes a 0, K\' keeps a 1']],
 alt:['Think of a lamp with two buttons, on (J) and off (K), checked only when the clock ticks. Press on and it lights; press off and it goes dark.',
   'Press both together and, instead of jamming, it simply flips to whatever it was not. That flip is the toggle.'],
 react:[{when:{mode:'toggle'},say:'J = K = 1, so the flip-flop toggles. Q was {Q}, so Q+ = {Qn}, the opposite. In the equation, JQ\' = {JQ} and K\'Q = {KQ}.'},
   {when:{mode:'set'},say:'J = 1 and K = 0 ask for set, so Q+ = 1 whatever Q was. Here JQ\' = {JQ} and K\'Q = {KQ}, and their OR is 1.'},
   {when:{mode:'reset'},say:'J = 0 and K = 1 ask for reset, so Q+ = 0 whatever Q was. Both terms of the equation are 0.'},
   {when:{mode:'hold'},say:'J = K = 0, so the flip-flop holds: Q+ = Q = {Q}. In the equation, K\' = 1 lets K\'Q copy Q.'}],
 steps:[
  {kind:'hook',show:['vs'],hl:['v-11'],say:'The SR flip-flop wastes one of its four input patterns, because S = R = 1 is forbidden. What if that pattern did something useful instead? That idea gives the JK flip-flop, the most flexible of the four types.'},
  {kind:'idea',show:['jk','vs'],set:{J:0,K:0,Q:0},hl:['f-in'],say:'J plays the part of S, the set input, and K plays the part of R, the reset input. The letters have no agreed meaning, so just remember: J sets and K resets.'},
  {kind:'cases',label:'J K = 00: hold',show:['jk','tt'],set:{J:0,K:0,Q:1},hl:['j-hold'],say:'Case one: J = 0 and K = 0. Nothing is asked for, so at the edge the flip-flop holds: Q+ = Q. Here the stored 1 stays 1.'},
  {kind:'cases',label:'J K = 01: reset',set:{J:0,K:1,Q:1},hl:['j-reset'],say:'Case two: J = 0 and K = 1. This is reset: at the edge Q+ = 0, whatever Q was. Here the 1 is cleared to 0.'},
  {kind:'cases',label:'J K = 10: set',set:{J:1,K:0,Q:0},hl:['j-set'],say:'Case three: J = 1 and K = 0. This is set: at the edge Q+ = 1, whatever Q was. Here the 0 becomes 1.'},
  {kind:'cases',label:'J K = 11: toggle',set:{J:1,K:1,Q:0},hl:['j-tog'],say:'Case four: J = 1 and K = 1, the new part. To toggle means to flip to the opposite value, so Q+ = Q\'. Here Q is 0, so it becomes 1.'},
  {kind:'see',set:{J:1,K:1,Q:1},hl:['j-tog'],say:'Keep J = K = 1 and start from Q = 1. Now the toggle gives Q+ = 0. Edge after edge, the output goes 0, 1, 0, 1, flipping exactly once at each edge.'},
  {kind:'tip',tip:{tag:'hook',note:'J K = 00, 01, 10, 11: Hold, Reset, Set, Toggle. H R S T is alphabetical.',for:'j-hold'},say:'An easy way to remember the order: read the inputs 00, 01, 10, 11, and the actions are hold, reset, set, toggle. H, R, S, T is alphabetical.'},
  {kind:'idea',label:'SR with toggle',show:['vs','tt'],hl:['v-11','j-tog'],say:'So a JK flip-flop is an SR flip-flop with the forbidden row turned into toggle. Inside, Q\' is fed back to the J side and Q to the K side, so only one side can act at a time.'},
  {kind:'try',label:'Try the JK flip-flop',show:['jk'],set:{J:0,K:0,Q:0},say:'Your turn. Choose J, K and the stored Q, and watch Q+ and the two terms of the equation, while the table under the circuit lights your row. Can you visit all eight rows?'},
  {kind:'see',label:'Characteristic table: hold rows',show:['ct','tt'],hl:['c-00'],say:'Now the characteristic table, with Q as a third input, so eight rows. With J = K = 0, Q+ copies Q: row 000 gives 0 and row 001 gives 1.'},
  {kind:'see',label:'Characteristic table: reset rows',hl:['c-01'],say:'With J = 0 and K = 1, the flip-flop resets: rows 010 and 011 both give Q+ = 0.'},
  {kind:'see',label:'Characteristic table: set rows',hl:['c-10'],say:'With J = 1 and K = 0, it sets: rows 100 and 101 both give Q+ = 1.'},
  {kind:'see',label:'Characteristic table: toggle rows',hl:['c-11'],say:'With J = K = 1, it toggles: row 110 has Q = 0, so Q+ = 1, and row 111 has Q = 1, so Q+ = 0. The 1s are in rows 1, 4, 5 and 6.'},
  {kind:'see',label:'K-map: the wrap-round pair',show:['km','ct'],hl:['k-jq'],say:'Put Q+ on a K-map, J down the side and K Q across the top. The cells m4 and m6 sit at the two ends of the J = 1 row, and the ends wrap round, so they are neighbours.'},
  {kind:'see',label:'K-map: JQ\'',hl:['k-jq'],say:'In that pair, J = 1 and Q = 0 stay fixed while K changes. Dropping K leaves JQ\'.'},
  {kind:'see',label:'K-map: K\'Q',hl:['k-kq'],say:'Next, pair m1 with m5, the column where K = 0 and Q = 1. J changes, so it drops out, leaving K\'Q. Every 1 is now covered.'},
  {kind:'idea',hl:['k-eq'],say:'So Q+ = JQ\' + K\'Q. In words: a 0 becomes 1 when J says so, and a 1 stays 1 unless K says reset. A short way to say it is: J wakes a 0, K\' keeps a 1.'},
  {kind:'cases',label:'Check by plugging in',show:['km','tt'],hl:['k-eq'],say:'Check it a second way. J K = 00 gives 0 + Q = Q, hold; 01 gives 0 + 0 = 0, reset; 10 gives Q\' + Q = 1, set; 11 gives Q\' + 0 = Q\', toggle.'},
  {kind:'tip',tip:{tag:'trap',note:'WRONG WAY: Q+ = JQ + K\'Q\' or JQ\' + KQ. RIGHT WAY: Q+ = JQ\' + K\'Q.',for:'k-eq'},say:'Watch the primes. JQ + K\'Q\' and JQ\' + KQ look almost the same but are wrong. The second one is the T input for building a JK from a T, which is a different thing.'},
  {kind:'tip',tip:{tag:'speed',note:'Test a JK option with J = K = 1 (must give Q\') and J = K = 0 (must give Q). Not safe when two options are equal forms.',for:'k-eq'},say:'Speed hack: try J = K = 1 in each option, which must give Q\', then J = K = 0, which must give Q. Not safe when two options are written differently but are algebraically equal.'},
  {kind:'rule',show:['rule'],say:'Here is the JK flip-flop on one card: the four cases, the characteristic table as a minterm list, the K-map groups and the equation.'},
  {kind:'check',show:['jk'],set:{J:1,K:1,Q:1},ask:{opts:['Q+ = 0','Q+ = 1','Forbidden'],a:0,why:['Right. J = K = 1 toggles, and Q was 1, so Q+ = 0.','This is tempting because J = 1 sounds like set. But with K = 1 as well, the flip-flop toggles instead.','This is tempting if you are thinking of the SR flip-flop. The JK uses 11 for toggle, so nothing is forbidden.']},
    say:'Quick check. A JK flip-flop stores Q = 1, and at the edge J = 1 and K = 1. What is Q+?'},
  {kind:'check',ask:{opts:['Q+ = JQ\' + K\'Q','Q+ = JQ + K\'Q\'','Q+ = JQ\' + KQ'],a:0,why:['Yes. J wakes a 0, and K\' keeps a 1. It passes the J = K = 1 test: Q\' + 0 = Q\'.','This is tempting because it has the same letters. But with J = K = 1 it gives Q, and toggle must give Q\'.','This is tempting because it is a real formula, the T input for a JK built from a T. With J = K = 0 it gives 0, not hold.']},
    say:'Which is the characteristic equation of the JK flip-flop?'},
  {kind:'more',show:['more'],say:'Some extra facts are on the board, including the race-around danger of a level-triggered JK and a preview of the JK excitation table.'}
 ]},

/* ------------------------------------------------------------------ */
{id:'t-ff',title:'T flip-flop',
 panels:{
  t:{label:'T flip-flop: what happens at the edge',lab:{model:'tff',in:[{id:'T'},{id:'Q',label:'Q now'}],
    read:['T = {T}: {mode}','Q+ = {eq}'],
    table:{key:'m',title:'Show all 4 rows',cols:[{k:'T'},{k:'Q'},{k:'Qn',h:'Q+',sep:true},{k:'mode',h:'action'}]}},
   fig:`<svg class="dg" viewBox="0 0 380 180" role="img" aria-label="T flip-flop symbol: input T, a clock input marked with a triangle, and outputs Q and Q prime">
<g data-hl="f-in"><path class="dg-wire" data-sig="T" d="M40 60H130"/><text x="30" y="65" text-anchor="end">T</text></g>
<g data-hl="f-clk"><path class="dg-wire" d="M40 125H130"/><text class="dg-small" x="34" y="130" text-anchor="end">CLK</text></g>
<rect class="dg-part" x="130" y="30" width="110" height="125" rx="6"/>
<g data-hl="f-tri"><path class="dg-part" style="fill:none" d="M130 113L146 125L130 137"/></g>
<text x="140" y="65">T</text><text x="232" y="65" text-anchor="end">Q</text><text x="232" y="130" text-anchor="end">Q'</text>
<path class="dg-wire" data-sig="Qn" d="M240 60H310"/><circle class="dg-lamp" data-sig="Qn" cx="324" cy="60" r="12" stroke="#1b1d3a" stroke-width="3"/><path class="dg-wire" d="M240 125H310"/>
<text x="185" y="22" text-anchor="middle" data-val="Q" data-pre="Q now = "></text><text x="324" y="100" text-anchor="middle" data-val="Qn" data-pre="Q+ = "></text></svg>`},
  tabs:{label:'Truth table and characteristic table',html:`<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">T</th><th scope="col" class="sep">Q+</th><th scope="col">Action</th></tr></thead><tbody>
<tr data-hl="t-0"><td>0</td><td class="sep">Q</td><td>hold</td></tr><tr data-hl="t-1"><td>1</td><td class="sep">Q'</td><td>toggle</td></tr></tbody></table></div>
<div class="table-wrap" data-hl="c-all"><table class="table table--truth"><thead><tr><th scope="col">T</th><th scope="col">Q</th><th scope="col" class="sep">Q+</th></tr></thead><tbody>
<tr><td>0</td><td>0</td><td class="sep">0</td></tr><tr><td>0</td><td>1</td><td class="sep is-1">1</td></tr><tr><td>1</td><td>0</td><td class="sep is-1">1</td></tr><tr><td>1</td><td>1</td><td class="sep">0</td></tr></tbody></table></div>
<p class="bd-eq" data-hl="c-all">Q+ = T ⊕ Q = TQ' + T'Q</p>`},
  fromjk:{label:'T flip-flop from a JK',html:`<svg class="dg" viewBox="0 0 380 170" role="img" aria-label="A JK flip-flop whose J and K inputs are joined into one input T. The clock enters between them with a triangle.">
<g data-hl="tie"><path class="dg-wire" d="M50 22V130H140M50 50H140"/><circle class="dg-node" cx="50" cy="50" r="4.5"/><text x="50" y="16" text-anchor="middle">T</text></g>
<path class="dg-wire" d="M105 90H140"/><text class="dg-small" x="100" y="95" text-anchor="end">CLK</text>
<rect class="dg-part" x="140" y="25" width="110" height="130" rx="6"/><path class="dg-part" style="fill:none" d="M140 78L156 90L140 102"/>
<text x="150" y="55">J</text><text x="150" y="135">K</text><text x="242" y="55" text-anchor="end">Q</text><text x="242" y="135" text-anchor="end">Q'</text>
<path class="dg-wire" d="M250 50H300M250 130H300"/></svg>
<ul class="bd-list"><li data-hl="tie">J = K = T</li><li>T = 0: J K = 00, hold</li><li>T = 1: J K = 11, toggle</li></ul>`},
  div:{label:'T = 1 held: Q at half the clock frequency',html:`<svg class="dg" viewBox="0 0 380 112" role="img" aria-label="Timing diagram with T held at 1. Q flips at every rising edge of the clock, so one period of Q lasts two clock periods.">
<g data-hl="w-clk"><path class="dg-wave dg-wave--clk" d="M52 12H72V34H92V12H112V34H132V12H152V34H172V12H192V34H212V12H232V34H252V12H272V34H292V12H312V34H332V12H352V34H372"/>
<path class="dg-edge" d="M88 27L92 20L96 27M128 27L132 20L136 27M168 27L172 20L176 27M208 27L212 20L216 27M248 27L252 20L256 27M288 27L292 20L296 27M328 27L332 20L336 27"/></g>
<g data-hl="w-q"><path class="dg-wave dg-wave--clk" style="stroke:var(--c-link)" d="M52 92H92V70H132V92H172V70H212V92H252V70H292V92H332V70H372"/></g>
<path class="dg-tick" d="M92 4V100M132 4V100M172 4V100M212 4V100M252 4V100M292 4V100M332 4V100"/>
<text x="44" y="28" text-anchor="end">CLK</text><text x="44" y="88" text-anchor="end">Q</text></svg>
<p class="bd-eq" data-hl="w-q">f(Q) = f(CLK) ÷ 2</p>`},
  all4:{label:'All four flip-flops',html:`<div class="table-wrap"><table class="table table--compare"><thead><tr><th scope="col">Type</th><th scope="col">Inputs</th><th scope="col">Q+</th><th scope="col">Special</th></tr></thead><tbody>
<tr data-hl="a-sr"><th scope="row">SR</th><td>S, R</td><td>S + R'Q</td><td>SR = 0: 11 forbidden</td></tr>
<tr data-hl="a-jk"><th scope="row">JK</th><td>J, K</td><td>JQ' + K'Q</td><td>11 toggles</td></tr>
<tr data-hl="a-d"><th scope="row">D</th><td>D</td><td>D</td><td>stores D</td></tr>
<tr data-hl="a-t"><th scope="row">T</th><td>T</td><td>T ⊕ Q</td><td>1 toggles, 0 holds</td></tr></tbody></table></div>`}
 },
 rule:[['Input','T (toggle), plus the clock'],['T = 0','hold: Q+ = Q'],['T = 1','toggle: Q+ = Q\''],['Characteristic equation','Q+ = T ⊕ Q = TQ\' + T\'Q'],
   ['From a JK','tie J = K = T'],['T = 1 held','Q has half the clock frequency (divide by 2)'],['Forbidden input','none'],
   ['All four: SR','Q+ = S + R\'Q, with SR = 0'],['All four: JK','Q+ = JQ\' + K\'Q'],['All four: D','Q+ = D'],['All four: T','Q+ = T ⊕ Q']],
 more:[['Counters','up count: bit i toggles when all lower bits are 1'],['Ripple chain','n stages with T = 1 divide the clock by 2ⁿ'],
   ['Excitation','T = Q ⊕ Q+: 1 exactly when Q must change'],['From a D','D = T ⊕ Q (an XOR in front)'],
   ['Family','JK: SR plus toggle; T: JK with J = K; D: JK with K = J\''],['Only forbidden input','the SR\'s S = R = 1']],
 alt:['Think of a ceiling light on a pull cord. Each pull flips it, off to on or on to off.',
   'T = 1 means pull the cord at the next clock tick, and T = 0 means leave it alone.'],
 react:[{when:{T:1,Q:0},say:'T = 1 toggles. Q was 0, so Q+ = 1 ⊕ 0 = 1: the output flips up.'},
   {when:{T:1,Q:1},say:'T = 1 toggles. Q was 1, so Q+ = 1 ⊕ 1 = 0: the output flips down.'},
   {when:{T:0},say:'T = 0 holds, so Q+ = Q = {Q}. An XOR with 0 changes nothing.'}],
 steps:[
  {kind:'hook',show:['t'],set:{T:1,Q:0},say:'Think of a lamp with a single push button: press once and it comes on, press again and it goes off. Each press flips it. A flip-flop that flips like this at each clock edge is perfect for counting.'},
  {kind:'idea',hl:['f-in'],say:'This is the T flip-flop, where T stands for toggle. It has one input, T. With T = 1 the output flips at each active edge, and with T = 0 it holds.'},
  {kind:'cases',label:'T = 0, Q = 0: hold',show:['t','tabs'],set:{T:0,Q:0},hl:['t-0'],say:'Case one: T = 0 and Q = 0. T = 0 means hold, so Q+ = 0.'},
  {kind:'cases',label:'T = 0, Q = 1: hold',set:{T:0,Q:1},hl:['t-0'],say:'Case two: T = 0 and Q = 1. Still hold, so Q+ = 1. With T = 0 the flip-flop simply keeps its bit.'},
  {kind:'cases',label:'T = 1, Q = 0: toggle',set:{T:1,Q:0},hl:['t-1'],say:'Case three: T = 1 and Q = 0. Toggle, so the output flips up: Q+ = 1.'},
  {kind:'cases',label:'T = 1, Q = 1: toggle',set:{T:1,Q:1},hl:['t-1'],say:'Case four: T = 1 and Q = 1. Toggle again, so the output flips down: Q+ = 0.'},
  {kind:'see',hl:['c-all'],say:'Now read the characteristic table. Q+ is 1 exactly when T and Q are different. That is the XOR pattern, so Q+ = T ⊕ Q, said "T XOR Q".'},
  {kind:'idea',hl:['c-all'],say:'Here is a second way to see it. XOR with 0 leaves a bit alone, and XOR with 1 flips it. So T ⊕ Q holds for T = 0 and toggles for T = 1, just as the cases said.'},
  {kind:'tip',tip:{tag:'hook',note:'T is for "Time to change?": T = 1 exactly when Q must change.',for:'c-all'},say:'A hook to remember it: T asks "time to change?" T = 1 means yes, flip the bit; T = 0 means no, keep it.'},
  {kind:'try',label:'Try the T flip-flop',set:{T:0,Q:0},say:'Your turn. Set T and the stored Q, then read Q+. Next, keep T = 1 and copy each Q+ into Q, as the next edge would: what pattern does Q make?'},
  {kind:'see',show:['fromjk','t'],hl:['tie'],say:'You can make a T flip-flop from a JK by joining J and K into one input, so J = K = T. Then T = 0 gives 00, hold, and T = 1 gives 11, toggle.'},
  {kind:'cases',label:'Check with the JK equation',hl:['tie'],say:'Check it with algebra. Put J = K = T into Q+ = JQ\' + K\'Q, and you get TQ\' + T\'Q. That is exactly T ⊕ Q.'},
  {kind:'tip',tip:{tag:'connects',note:'T from JK: J = K = T. T from D: D = T ⊕ Q.',for:'tie'},say:'This is your first flip-flop conversion. Later you will build a T from a D as well, by putting an XOR in front: D = T ⊕ Q.'},
  {kind:'see',show:['div'],hl:['w-clk'],say:'Now hold T = 1 and let the clock run. The arrows mark the rising edges, and Q flips at every one of them.'},
  {kind:'see',hl:['w-q'],say:'Q needs two clock periods to finish one period of its own. So Q has half the frequency of the clock: the T flip-flop divides the clock frequency by 2. A 1 MHz clock gives a 500 kHz output.'},
  {kind:'idea',label:'Why counters use it',say:'Count in binary, 000, 001, 010, 011, 100, and watch each bit. The lowest bit flips every time, and every other bit flips exactly when all the bits below it are 1. Flipping on cue is a T flip-flop\'s job.'},
  {kind:'tip',tip:{tag:'trick',note:'Up count: T0 = 1, T1 = Q0, T2 = Q1Q0. Only for plain binary counting.',for:'w-q'},say:'Trick for counters: in a binary up count, T0 = 1, T1 = Q0 and T2 = Q1Q0. It is faster than a full table, but only for plain binary counting, never for other sequences.'},
  {kind:'see',show:['all4'],hl:['a-sr','a-jk','a-d','a-t'],say:'Here are all four flip-flops side by side. SR has Q+ = S + R\'Q with SR = 0, and JK has Q+ = JQ\' + K\'Q. D has Q+ = D, and T has Q+ = T ⊕ Q.'},
  {kind:'idea',label:'One family',hl:['a-jk','a-t'],say:'They form one family. The JK is the SR with toggle added, the T is a JK with J and K tied, and the D is a JK with K = J\'. Only the SR has a forbidden input.'},
  {kind:'rule',show:['rule'],say:'Here is the T flip-flop on one card, with the four characteristic equations underneath so you can revise them together.'},
  {kind:'check',ask:{opts:['Q = 1','Q = 0','Q = 3'],a:0,why:['Right. Q goes 0, then 1, 0, 1: three flips from 0 end at 1.','This is tempting if you count two flips. Three flips from 0 give 1, because an odd number of flips ends on the opposite value.','This is tempting if you think the flip-flop counts the edges. It stores only one bit, so it can only be 0 or 1.']},
    say:'Quick check. A T flip-flop starts at Q = 0, with T = 1 held. What is Q after three rising edges?'},
  {kind:'check',ask:{opts:['1 kHz','2 kHz','4 kHz'],a:0,why:['Yes. Q flips once per clock period, so one full period of Q takes two clock periods: 2 kHz ÷ 2 = 1 kHz.','This is tempting because Q changes at every clock edge. But a full period of Q needs two changes, up and down.','This is tempting if you think flipping speeds things up. Flipping once per edge halves the frequency instead.']},
    say:'A 2 kHz clock drives a T flip-flop with T = 1 held. What is the frequency of Q?'},
  {kind:'more',show:['more'],say:'A few extra facts are on the board, including the ripple chain that divides by more than 2, and the whole flip-flop family in one line.'}
 ]}
]});
