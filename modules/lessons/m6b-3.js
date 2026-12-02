/* Module 6B lesson, part 3: latch versus flip-flop (PYQ 2017 Sem2 Q3a and Q3b), the SR flip-flop and the D flip-flop.
   Format: see DESIGN.md, "Teacher-led lessons". Every bubble is 1 to 3 full sentences, 40 words or fewer. */
(function(){
/* D latch against positive-edge D flip-flop. The clock is low then high in each of 4 periods, rising mid-period.
   Extra marks: a line on each rising edge (data-hl e1 to e4) and the edge numbers underneath. */
var EDGES=[99.25,177.75,256.25,334.75];
var LFFIG=NG.labs.waveFig({slots:4,left:60,rows:[{label:'CLK',clock:'fall',marks:false},{label:'D',sig:'D',n:16},{label:'Latch',sig:'L',n:16},{label:'FF',sig:'F',n:16}],
  aria:'Timing diagram over four clock periods. Rows: the clock, D, the D latch output and the positive-edge D flip-flop output. Lines mark the four rising edges.'})
  .replace('viewBox="0 0 380 160"','viewBox="0 0 380 176"')
  .replace('</svg>',EDGES.map(function(x,k){return '<path class="dg-edge" data-hl="e'+(k+1)+'" d="M'+x+' 2V154"/><text class="dg-small" x="'+x+'" y="171" text-anchor="middle">'+(k+1)+'</text>';}).join('')+'</svg>');
var D0=[0,0,0,1, 1,0,0,0, 1,1,1,0, 0,0,0,0];

NG.lesson('m6b',{order:3,concepts:[

/* ------------------------------------------------------------------ */
{id:'latch-vs-ff',title:'Latch versus flip-flop',
 panels:{
  cam:{label:'Two kinds of one-bit memory',html:`<div class="table-wrap"><table class="table table--compare"><thead><tr><th scope="col"></th><th scope="col">Latch</th><th scope="col">Flip-flop</th></tr></thead><tbody>
<tr data-hl="v-trig"><th scope="row">Triggered by</th><td>level of E</td><td>edge of CLK</td></tr>
<tr data-hl="v-when"><th scope="row">Q can change</th><td>any time E = 1</td><td>only at the edge</td></tr>
<tr data-hl="v-per"><th scope="row">Changes per clock</th><td>any number</td><td>at most one</td></tr>
<tr data-hl="v-name"><th scope="row">Also called</th><td>transparent, level-triggered</td><td>edge-triggered</td></tr>
<tr data-hl="v-pin"><th scope="row">Clock input</th><td>E, no triangle</td><td>CLK with a triangle</td></tr></tbody></table></div>`},
  clk:{label:'A clock signal and its edges',html:`<svg class="dg" viewBox="0 0 380 130" role="img" aria-label="A clock waveform. Rising edges, where the clock goes from 0 to 1, are positive edges. Falling edges, from 1 to 0, are negative edges. The flat top is the high level.">
<path class="dg-wire" d="M30 90H80V40H150V90H220V40H290V90H350"/>
<g data-hl="c-rise"><path class="dg-edge" d="M74 70L80 60L86 70"/><path class="dg-edge" d="M214 70L220 60L226 70"/><text class="dg-small" x="80" y="112" text-anchor="middle">rising</text><text class="dg-small" x="220" y="112" text-anchor="middle">rising</text></g>
<g data-hl="c-fall"><path class="dg-edge" d="M144 60L150 70L156 60"/><path class="dg-edge" d="M284 60L290 70L296 60"/><text class="dg-small" x="150" y="112" text-anchor="middle">falling</text><text class="dg-small" x="290" y="112" text-anchor="middle">falling</text></g>
<g data-hl="c-high"><path class="dg-edge" d="M86 30H144"/><text class="dg-small" x="115" y="24" text-anchor="middle">high level</text></g>
<text x="22" y="95" text-anchor="end">0</text><text x="22" y="45" text-anchor="end">1</text></svg>
<p class="bd-eq" data-hl="c-rise">positive edge: 0 → 1</p><p class="bd-eq" data-hl="c-fall">negative edge: 1 → 0</p>`},
  wave:{label:'D latch (E = CLK) against positive-edge D flip-flop',lab:{model:'latchff',in:[{id:'D',kind:'fn',v:D0,cell:'',cell1:true,label:'D per quarter'},{id:'Q0',label:'Q at start'}],
    read:['Latch: {Lseq}','Flip-flop: {Fseq}','{note}']},fig:LFFIG},
  sym:{label:'Reading the clock input',html:`<svg class="dg" viewBox="0 0 390 150" role="img" aria-label="Three symbols. A latch has a plain enable input E. A positive-edge flip-flop has a triangle on its clock input. A negative-edge flip-flop has a bubble and then a triangle.">
<g data-hl="s-latch"><path class="dg-wire" d="M5 40H25M5 90H25M95 40H115M95 90H115"/><rect class="dg-part" x="25" y="20" width="70" height="90" rx="5"/>
<text x="33" y="45">D</text><text x="33" y="95">E</text><text x="87" y="45" text-anchor="end">Q</text><text x="87" y="95" text-anchor="end">Q'</text><text class="dg-small" x="60" y="134" text-anchor="middle">latch</text></g>
<g data-hl="s-pos"><path class="dg-wire" d="M135 40H155M135 90H155M225 40H245M225 90H245"/><rect class="dg-part" x="155" y="20" width="70" height="90" rx="5"/><path class="dg-part" style="fill:none" d="M155 80L168 90L155 100"/>
<text x="163" y="45">D</text><text x="217" y="45" text-anchor="end">Q</text><text x="217" y="95" text-anchor="end">Q'</text><text class="dg-small" x="190" y="134" text-anchor="middle">positive edge</text></g>
<g data-hl="s-neg"><path class="dg-wire" d="M265 40H285M265 90H276M355 40H375M355 90H375"/><circle class="dg-part" cx="280" cy="90" r="5"/><rect class="dg-part" x="285" y="20" width="70" height="90" rx="5"/><path class="dg-part" style="fill:none" d="M285 80L298 90L285 100"/>
<text x="293" y="45">D</text><text x="347" y="45" text-anchor="end">Q</text><text x="347" y="95" text-anchor="end">Q'</text><text class="dg-small" x="320" y="134" text-anchor="middle">negative edge</text></g></svg>
<ul class="bd-list"><li data-hl="s-latch">no triangle: level (latch)</li><li data-hl="s-pos">triangle: rising edge</li><li data-hl="s-neg">bubble + triangle: falling edge</li></ul>`},
  blocks:{label:'2017 Sem2 Q3b: block diagrams',html:`<svg class="dg" viewBox="0 0 380 170" role="img" aria-label="Block diagrams. A D latch with inputs D and Enable E and outputs Q and Q prime. A D flip-flop with inputs D and Clock, marked with a triangle, and outputs Q and Q prime.">
<g data-hl="b-latch"><path class="dg-wire" d="M10 45H50M10 110H50M130 45H165M130 110H165"/><rect class="dg-part" x="50" y="20" width="80" height="115" rx="6"/>
<text x="58" y="50">D</text><text x="58" y="115">E</text><text x="122" y="50" text-anchor="end">Q</text><text x="122" y="115" text-anchor="end">Q'</text>
<text class="dg-small" x="4" y="38">data</text><text class="dg-small" x="4" y="103">enable</text><text x="90" y="160" text-anchor="middle">D latch</text></g>
<g data-hl="b-ff"><path class="dg-wire" d="M205 45H245M205 110H245M325 45H365M325 110H365"/><rect class="dg-part" x="245" y="20" width="80" height="115" rx="6"/><path class="dg-part" style="fill:none" d="M245 98L260 110L245 122"/>
<text x="253" y="50">D</text><text x="317" y="50" text-anchor="end">Q</text><text x="317" y="115" text-anchor="end">Q'</text>
<text class="dg-small" x="207" y="38">data</text><text class="dg-small" x="207" y="103">clock</text><text x="285" y="160" text-anchor="middle">D flip-flop</text></g></svg>`}
 },
 rule:[['Latch','level-triggered: acts the whole time E is active'],['Flip-flop','edge-triggered: acts only at the active clock edge'],
   ['Transparent','a latch with E = 1: Q follows the input'],['Positive edge','the clock rises, 0 → 1'],['Negative edge','the clock falls, 1 → 0'],
   ['Symbol, no triangle','latch (level-triggered)'],['Symbol, triangle','positive-edge flip-flop'],['Symbol, bubble then triangle','negative-edge flip-flop'],
   ['Flip-flop reads','the inputs just before the active edge'],['Changes per clock period','flip-flop at most once; latch any number'],
   ['2017 Sem2 Q3b','D latch: D, E; D flip-flop: D, CLK; outputs Q, Q\'']],
 more:[['Level, active low','latch acts while E = 0: bubble on E, no triangle'],['Pulse-triggered','master-slave: inputs taken while CLK = 1, Q changes as CLK falls'],
   ['Built from latches','two D latches with opposite enables make an edge-triggered D flip-flop'],
   ['Setup time','inputs must be steady this long before the edge'],['Hold time','inputs must stay steady this long after the edge'],
   ['Propagation delay','edge to Q change; hand-drawn diagrams treat it as zero'],['Enable names','a latch enable is often labelled E, C or G']],
 alt:['Think of a window and a camera. While the blind is up, a window shows every movement outside. That is a latch while E = 1.',
   'A camera keeps only the instant you click, however much people move afterwards. A flip-flop is the camera, and the clock edge is the click.'],
 react:[{when:{diff:0},say:'Now the two outputs agree in all 16 quarters. That happens when D stays still while the clock is high, so the open latch has nothing extra to copy.'},
   {say:'With your D, the latch and the flip-flop disagree in {diff} of the 16 quarters. Look for D changes while the clock is high: the latch copies them, the flip-flop does not.'}],
 steps:[
  {kind:'hook',show:['cam'],say:'Think of a class photo. Before the click people shuffle about, and a window would show you every shuffle, but the photo keeps just one instant. One-bit memories come in the same two kinds.'},
  {kind:'idea',hl:['v-trig','v-when'],say:'The window is a latch. A latch is level-triggered, which means it responds the whole time its enable E is at the active level, usually 1. While E = 1 it is transparent: Q copies the input.'},
  {kind:'idea',hl:['v-per'],say:'The camera is a flip-flop. A flip-flop is edge-triggered: it acts only at an edge, the instant its clock changes level. Between edges it ignores its inputs completely.'},
  {kind:'tip',tip:{tag:'hook',note:'Latch = window: shows every movement while open. Flip-flop = camera: one snapshot per click.',for:'v-trig'},say:'Keep the picture: the latch is a window, the flip-flop is a camera. If you remember one thing, remember that a latch works on a level and a flip-flop works on an edge.'},
  {kind:'idea',show:['clk','cam'],hl:['c-rise','c-fall'],say:'An edge comes in two kinds. A positive edge, or rising edge, is the instant the clock goes from 0 to 1. A negative edge, or falling edge, is the instant it drops from 1 to 0.'},
  {kind:'idea',hl:['c-rise'],say:'Why bother with edges? A flip-flop changes at most once per clock period, at an instant known in advance. So all flip-flops update together, and the gates between them have the rest of the period to settle.'},
  {kind:'see',label:'One timing diagram, two memories',show:['wave'],set:{D:D0,Q0:0},say:'On this timing diagram, a D latch and a positive-edge D flip-flop share one D and one clock, which is also the latch\'s enable. The numbered lines mark the rising edges, the only instants the flip-flop looks.'},
  {kind:'cases',label:'Period 1: D rises while high',hl:['e1'],say:'In period 1, D is 0 just before rising edge 1, so the flip-flop stays 0. Then, while the clock is still high, D rises. The open latch copies it at once, but the flip-flop has already looked.'},
  {kind:'cases',label:'Period 2: D falls while low',hl:['e2'],say:'In period 2 the clock falls, so the latch closes and keeps its 1, even when D drops in the low half. At edge 2, D is 0, so the flip-flop stays 0 and the reopened latch copies 0.'},
  {kind:'cases',label:'Period 3: up while low, down while high',hl:['e3'],say:'In period 3, D rises in the low half, so just before edge 3 it is 1, and the flip-flop becomes 1. Then D falls while the clock is high: the latch follows it down, the flip-flop keeps its 1.'},
  {kind:'cases',label:'Period 4: both end at 0',hl:['e4'],say:'In period 4, D is 0 just before edge 4, so the flip-flop drops to 0. The latch was already 0, so both end at 0, but by different routes.'},
  {kind:'see',hl:['e3','e4'],say:'Now compare the bottom two rows. The flip-flop changed only twice, exactly at edges 3 and 4. The latch changed four times, and twice it changed in the middle of a high half.'},
  {kind:'try',label:'Try it: make them agree',set:{D:D0,Q0:0},goal:{when:{diff:0},say:'They agree everywhere now. D no longer changes while the clock is high, so the open latch sees nothing that the flip-flop misses.'},
    say:'Your turn. Press the numbered D cells to change D, one quarter at a time, and both outputs redraw. Can you change D so the latch and the flip-flop agree in all 16 quarters?'},
  {kind:'cases',label:'A pulse while the clock is high',set:{D:[0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0],Q0:0},hl:['e1','e2'],say:'Here D makes one short pulse in period 1, while the clock is high. The latch is open, so it catches the pulse and holds it until the next period. The flip-flop never sees it.'},
  {kind:'cases',label:'A pulse while the clock is low',set:{D:[0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0],Q0:0},hl:['e2'],say:'Now the pulse comes in the low half of period 2. The latch is closed, and by edge 2 the pulse is over. So both outputs miss it and stay at 0.'},
  {kind:'idea',show:['sym'],hl:['s-pos'],say:'How do you tell them apart on a diagram? Look at the clock input: a small triangle there means edge-triggered. A flip-flop with just a triangle acts on the positive, rising edge.'},
  {kind:'cases',label:'Bubble then triangle',hl:['s-neg'],say:'A small circle, called a bubble, before the triangle means the clock is inverted first. So that flip-flop acts on the negative edge, the instant the clock falls from 1 to 0.'},
  {kind:'cases',label:'No triangle',hl:['s-latch'],say:'No triangle at all means level-triggered: a latch. Its enable is usually labelled E, C or G. A bubble on a latch\'s enable means it is open while E = 0 instead.'},
  {kind:'tip',tip:{tag:'trap',note:'WRONG WAY: Q changes at rising edges despite a bubble. RIGHT WAY: bubble + triangle means falling edges only.',for:'s-neg'},say:'A classic slip is missing that tiny bubble and drawing changes at every rising edge. Before you draw anything, check the clock input and mark the active edges first.'},
  {kind:'tip',tip:{tag:'speed',note:'No triangle: latch; triangle: rising edge; bubble then triangle: falling edge. Not safe for master-slave flip-flops.',for:'s-pos'},say:'Speed hack: read the trigger straight from the symbol. It is not safe for a master-slave flip-flop, which takes its inputs during the whole high phase and changes as the clock falls.'},
  {kind:'see',label:'Block diagrams (2017 Sem2 Q3b)',show:['blocks'],hl:['b-latch','b-ff'],say:'A past paper asked you to draw a D latch and a D flip-flop as blocks. Label the latch inputs D and E, the flip-flop inputs D and CLK with its triangle, and both outputs Q and Q\'.'},
  {kind:'idea',label:'The exam answer (2017 Sem2 Q3a)',show:['cam'],hl:['v-trig','v-when'],say:'Another past paper asked for the difference. Write: a latch is level-triggered, so it changes whenever its input changes while enabled. A flip-flop is edge-triggered, so it changes only at a clock edge.'},
  {kind:'rule',show:['rule'],say:'Here is the whole comparison on one card: the two kinds of triggering, the two kinds of edge, and how to read each from the symbol.'},
  {kind:'check',show:['sym'],ask:{opts:['Only as the clock falls, 1 to 0','Only as the clock rises, 0 to 1','Any time while the clock is 1'],a:0,why:['Right. The bubble inverts the clock, so the triangle sees a rising edge exactly when the real clock falls.','This is tempting because the triangle alone means rising edge. But the bubble in front flips that to the falling edge.','This is tempting because it is how a latch works. But a triangle always means edge-triggered, never level.']},
    say:'Quick check. A symbol has a bubble and then a triangle on its clock input. When can its output change?'},
  {kind:'check',show:['wave'],set:{D:D0,Q0:0},ask:{opts:['The D latch','The D flip-flop','Both of them'],a:0,why:['Yes. While the clock is high, the latch is transparent, so Q copies D straight away.','This is tempting because the clock is high, which sounds active. But the flip-flop acted at the rising edge and now waits for the next one.','This is tempting because they share D and the clock. But only the latch is open during the high level.']},
    say:'The clock is high, and D changes from 0 to 1. Which output follows the change straight away?'},
  {kind:'more',show:['more'],say:'A few extra details are on the board, including setup and hold time and the pulse-triggered master-slave type. They are handy for multiple choice.'}
 ]},

/* ------------------------------------------------------------------ */
{id:'sr-ff',title:'SR flip-flop',
 panels:{
  sr:{label:'SR flip-flop: what happens at the edge',lab:{model:'srff',in:[{id:'S'},{id:'R'},{id:'Q',label:'Q now'}],
    read:['S R = {S}{R}: {mode}','{eq}','Q+ = {Qn}'],
    table:{key:'m',title:'Show all 8 rows',cols:[{k:'S'},{k:'R'},{k:'Q'},{k:'Qn',h:'Q+',sep:true},{k:'mode',h:'action'}]}},
   fig:`<svg class="dg" viewBox="0 0 380 190" role="img" aria-label="SR flip-flop symbol: inputs S and R, a clock input marked with a triangle, and outputs Q and Q prime">
<g data-hl="f-in"><path class="dg-wire" data-sig="S" d="M40 55H130"/><path class="dg-wire" data-sig="R" d="M40 135H130"/><text x="30" y="60" text-anchor="end">S</text><text x="30" y="140" text-anchor="end">R</text></g>
<g data-hl="f-clk"><path class="dg-wire" d="M40 95H130"/><text class="dg-small" x="34" y="100" text-anchor="end">CLK</text></g>
<rect class="dg-part" x="130" y="30" width="110" height="130" rx="6"/>
<g data-hl="f-tri"><path class="dg-part" style="fill:none" d="M130 83L146 95L130 107"/></g>
<text x="140" y="60">S</text><text x="140" y="140">R</text><text x="232" y="60" text-anchor="end">Q</text><text x="232" y="140" text-anchor="end">Q'</text>
<path class="dg-wire" data-sig="Qn" d="M240 55H310"/><circle class="dg-lamp" data-sig="Qn" cx="324" cy="55" r="12" stroke="#1b1d3a" stroke-width="3"/><path class="dg-wire" d="M240 135H310"/>
<text x="185" y="22" text-anchor="middle" data-val="Q" data-pre="Q now = "></text><text x="324" y="95" text-anchor="middle" data-val="Qn" data-pre="Q+ = "></text></svg>`},
  tt:{label:'Truth table (function table)',html:`<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">S</th><th scope="col">R</th><th scope="col" class="sep">Q+</th><th scope="col">Action</th></tr></thead><tbody>
<tr data-hl="t-hold"><td>0</td><td>0</td><td class="sep">Q</td><td>hold</td></tr><tr data-hl="t-reset"><td>0</td><td>1</td><td class="sep">0</td><td>reset</td></tr>
<tr data-hl="t-set"><td>1</td><td>0</td><td class="sep is-1">1</td><td>set</td></tr><tr data-hl="t-bad"><td>1</td><td>1</td><td class="sep">X</td><td>forbidden</td></tr></tbody></table></div>`},
  ct:{label:'Characteristic table',html:`<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">m</th><th scope="col">S</th><th scope="col">R</th><th scope="col">Q</th><th scope="col" class="sep">Q+</th></tr></thead><tbody>
<tr data-hl="c-hold"><td>0</td><td>0</td><td>0</td><td>0</td><td class="sep">0</td></tr><tr data-hl="c-hold"><td>1</td><td>0</td><td>0</td><td>1</td><td class="sep is-1">1</td></tr>
<tr data-hl="c-reset"><td>2</td><td>0</td><td>1</td><td>0</td><td class="sep">0</td></tr><tr data-hl="c-reset"><td>3</td><td>0</td><td>1</td><td>1</td><td class="sep">0</td></tr>
<tr data-hl="c-set"><td>4</td><td>1</td><td>0</td><td>0</td><td class="sep is-1">1</td></tr><tr data-hl="c-set"><td>5</td><td>1</td><td>0</td><td>1</td><td class="sep is-1">1</td></tr>
<tr data-hl="c-bad"><td>6</td><td>1</td><td>1</td><td>0</td><td class="sep">X</td></tr><tr data-hl="c-bad"><td>7</td><td>1</td><td>1</td><td>1</td><td class="sep">X</td></tr></tbody></table></div>
<p class="bd-eq">Q+ = Σm(1, 4, 5) + d(6, 7)</p>`},
  km:{label:'K-map of Q+',html:`<div class="kmap" style="grid-template-columns:auto repeat(4,auto)" role="img" aria-label="Karnaugh map of Q next with columns R Q 00 01 11 10 and rows S 0 and 1. Ones at m1, m4 and m5, don't-cares at m6 and m7. The whole S = 1 row is one group of four, and m1 pairs with m5.">
<span class="kmap__corner">S \\ RQ</span><span class="kmap__hd kmap__hd--col">00</span><span class="kmap__hd kmap__hd--col">01</span><span class="kmap__hd kmap__hd--col">11</span><span class="kmap__hd kmap__hd--col">10</span>
<span class="kmap__hd kmap__hd--row">0</span><span class="kcell is-0"><span class="mi">0</span>0</span><span class="kcell is-1" data-hl="k-rq"><span class="mi">1</span>1</span><span class="kcell is-0"><span class="mi">3</span>0</span><span class="kcell is-0"><span class="mi">2</span>0</span>
<span class="kmap__hd kmap__hd--row">1</span><span class="kcell is-1" data-hl="k-s"><span class="mi">4</span>1</span><span class="kcell is-1" data-hl="k-s k-rq"><span class="mi">5</span>1</span><span class="kcell is-x" data-hl="k-s"><span class="mi">7</span>X</span><span class="kcell is-x" data-hl="k-s"><span class="mi">6</span>X</span></div>
<ul class="bd-list"><li data-hl="k-s">S = 1 row, with the X cells: S</li><li data-hl="k-rq">m1 + m5: S changes: R'Q</li></ul>
<p class="bd-eq" data-hl="k-eq">Q+ = S + R'Q, with SR = 0</p>`}
 },
 rule:[['Inputs','S (set), R (reset), and a clock with a triangle'],['S R = 00','hold: Q+ = Q'],['S R = 01','reset: Q+ = 0'],['S R = 10','set: Q+ = 1'],
   ['S R = 11','forbidden: Q+ undefined, written X'],['Acts','only at the active clock edge'],['Characteristic table','S, R and Q in, Q+ out: 8 rows'],
   ['Characteristic equation','Q+ = S + R\'Q'],['Condition','SR = 0: S and R never both 1'],['K-map groups','S = 1 row with X cells: S; m1 + m5: R\'Q']],
 more:[['Truth table against characteristic table','truth table writes Q+ as Q; characteristic table adds a Q column'],
   ['Another correct form','Q+ = SQ\' + R\'Q agrees on every allowed input'],['Versus gated SR latch','same table, but it acts at the edge, not while E = 1'],
   ['Inside, S = R = 1','the latch makes Q = Q\', and the release is a race'],['Excitation table','the same facts read backwards, from Q and Q+ to S and R']],
 alt:['Think of a hall light with an on button S and an off button R, but the light only checks its buttons when the clock chimes.',
   'Between chimes, pressing does nothing. Pressing both buttons at once makes no sense, so that is simply not allowed.'],
 react:[{when:{S:1,R:1},say:'S = 1 and R = 1 is the forbidden input. The flip-flop cannot set and reset at once, so the table writes X: Q+ is undefined, and a correct design never uses it.'},
   {when:{S:1,R:0},say:'S = 1 asks for set, so at the edge Q+ = 1. Q was {Q} before, and that does not matter.'},
   {when:{S:0,R:1},say:'R = 1 asks for reset, so at the edge Q+ = 0. Q was {Q} before, and that does not matter.'},
   {when:{S:0,R:0},say:'Neither input is 1, so the flip-flop holds. Q+ = Q = {Q}.'}],
 steps:[
  {kind:'hook',show:['sr'],set:{S:0,R:0,Q:0},say:'Remember the gated SR latch: while E = 1, any change of S or R reaches Q at once. Give it a clock with a triangle instead, and you get the SR flip-flop, which obeys S and R only at the edge.'},
  {kind:'idea',hl:['f-tri'],say:'From here on, Q means the present state, the bit stored right now. Q+, said "Q next", is the state just after the next active edge. Each flip-flop rule tells you Q+ from the inputs and Q.'},
  {kind:'idea',hl:['f-in'],say:'The inputs mean what they meant in the latch: S, for set, makes Q = 1, and R, for reset, makes Q = 0. Only the timing is new: they act at the edge, and never in between.'},
  {kind:'cases',label:'S R = 00: hold',show:['sr','tt'],set:{S:0,R:0,Q:1},hl:['t-hold'],say:'Case one: S = 0 and R = 0. Nobody asks for a change, so at the edge the flip-flop holds: Q+ = Q. Here Q is 1, so it stays 1.'},
  {kind:'cases',label:'S R = 01: reset',set:{S:0,R:1,Q:1},hl:['t-reset'],say:'Case two: S = 0 and R = 1. Reset is asked for, so at the edge Q+ = 0, whatever Q was. Here the stored 1 is wiped to 0.'},
  {kind:'cases',label:'S R = 10: set',set:{S:1,R:0,Q:0},hl:['t-set'],say:'Case three: S = 1 and R = 0. Set is asked for, so at the edge Q+ = 1, whatever Q was. Here a stored 0 becomes 1.'},
  {kind:'cases',label:'S R = 11: forbidden',set:{S:1,R:1,Q:0},hl:['t-bad'],say:'Case four: S = 1 and R = 1, set and reset at once. The latch inside would make Q and Q\' equal, and what it settles to afterwards is unpredictable. So this input is forbidden.'},
  {kind:'tip',tip:{tag:'trap',note:'A clock does not cure S = R = 1. The SR flip-flop still has a forbidden input.',for:'t-bad'},say:'Here is a trap. Adding a clock only changes when the flip-flop acts, not what S = R = 1 means. The SR flip-flop still has a forbidden input, just like the SR latch.'},
  {kind:'try',label:'Try the SR flip-flop',set:{S:0,R:0,Q:0},say:'Your turn. Set Q to the bit stored now, choose S and R, and read Q+ beside the lamp. Open the table under the circuit to see all eight rows, with your row lit.'},
  {kind:'idea',show:['tt','ct'],say:'The four-row table is the truth table, also called the function table. It writes Q+ as Q for hold, so it still leans on Q. The characteristic table adds Q as an input, so every Q+ is a plain value.'},
  {kind:'see',label:'Characteristic table: hold rows',hl:['c-hold'],say:'Build it two rows at a time. With S = 0 and R = 0, Q+ copies Q: row 000 gives 0 and row 001 gives 1.'},
  {kind:'see',label:'Characteristic table: reset rows',hl:['c-reset'],say:'With S = 0 and R = 1, the flip-flop resets: rows 010 and 011 both give Q+ = 0, whatever Q was.'},
  {kind:'see',label:'Characteristic table: set rows',hl:['c-set'],say:'With S = 1 and R = 0, it sets: rows 100 and 101 both give Q+ = 1.'},
  {kind:'see',label:'Characteristic table: forbidden rows',hl:['c-bad'],say:'Rows 110 and 111 are the forbidden input. They should never happen, so we write X, a don\'t-care: the K-map may treat each one as 0 or 1, whichever helps.'},
  {kind:'see',show:['km'],hl:['k-s'],say:'Now put Q+ on a K-map with S down the side and R Q across the top. The S = 1 row holds 1, 1, X, X, so the two X cells let you circle all four as one group: S.'},
  {kind:'see',hl:['k-rq'],say:'One 1 is left: m1, where S = 0, R = 0 and Q = 1. Pair it with m5 just below. S changes inside that pair, so drop it, leaving R\'Q.'},
  {kind:'idea',hl:['k-eq'],say:'So the characteristic equation is Q+ = S + R\'Q, with the condition SR = 0, meaning S and R are never both 1. In words: set it, or keep a 1 that is not being reset.'},
  {kind:'cases',label:'Check by plugging in',show:['km','tt'],hl:['k-eq'],say:'Check it a second way. S = 1 with R = 0 gives 1, set; S = 0 with R = 1 gives 0 + 0 = 0, reset; and S = R = 0 gives Q, hold. All three match.'},
  {kind:'tip',tip:{tag:'speed',note:'Test an SR option with S R = 10 (must give 1) and 01 (must give 0). Not safe when two options agree on every allowed input.',for:'k-eq'},say:'Speed hack: plug S R = 10 into each option, which must give 1, then 01, which must give 0. Not safe when two forms agree on every allowed input, like S + R\'Q and SQ\' + R\'Q.'},
  {kind:'tip',tip:{tag:'insight',note:'Only SR has a forbidden input. JK, D and T define Q+ for every input.',for:'t-bad'},say:'Remember this for multiple choice: the SR is the only flip-flop with a forbidden input. The JK, D and T flip-flops each give a definite Q+ for every input, as you will see.'},
  {kind:'rule',show:['rule'],say:'Here is the SR flip-flop on one card: the four input cases, the characteristic table and equation, and the condition that keeps the equation honest.'},
  {kind:'check',ask:{opts:['Q+ = S + R\'Q','Q+ = S\' + RQ','Q+ = S + RQ\''],a:0,why:['Right. Set gives 1, and a 1 that is not being reset stays 1.','This is tempting because it has the same letters. But with S = 1 and R = 0 it gives 0 + 0 = 0, and set must give 1.','This is tempting because it looks balanced. But with S = 0, R = 0 and Q = 1 it gives 0, and hold must keep the 1.']},
    say:'Quick check. Which is the characteristic equation of the SR flip-flop?'},
  {kind:'check',show:['sr'],set:{S:0,R:1,Q:1},ask:{opts:['Q+ = 0','Q+ = 1','Q+ = X'],a:0,why:['Yes. R = 1 with S = 0 is reset, so Q+ = 0 whatever Q was.','This is tempting because Q is 1 now. But reset ignores the old Q and clears it.','This is tempting because X appears in the table. But X is only for S = R = 1, and here S = 0.']},
    say:'An SR flip-flop stores Q = 1. At the edge, S = 0 and R = 1. What is Q+?'},
  {kind:'more',show:['more'],say:'Some extra facts are on the board, including a second correct form of the equation and a look ahead to the excitation table.'}
 ]},

/* ------------------------------------------------------------------ */
{id:'d-ff',title:'D flip-flop',
 panels:{
  dff:{label:'D flip-flop: what happens at the edge',lab:{model:'dff',in:[{id:'D'},{id:'Q',label:'Q now'}],
    read:['D = {D}: {mode}','{eq}'],
    table:{key:'m',title:'Show all 4 rows',cols:[{k:'D'},{k:'Q'},{k:'Qn',h:'Q+',sep:true},{k:'mode',h:'action'}]}},
   fig:`<svg class="dg" viewBox="0 0 380 180" role="img" aria-label="D flip-flop symbol: input D, a clock input marked with a triangle, and outputs Q and Q prime">
<g data-hl="f-in"><path class="dg-wire" data-sig="D" d="M40 60H130"/><text x="30" y="65" text-anchor="end">D</text></g>
<g data-hl="f-clk"><path class="dg-wire" d="M40 125H130"/><text class="dg-small" x="34" y="130" text-anchor="end">CLK</text></g>
<rect class="dg-part" x="130" y="30" width="110" height="125" rx="6"/>
<g data-hl="f-tri"><path class="dg-part" style="fill:none" d="M130 113L146 125L130 137"/></g>
<text x="140" y="65">D</text><text x="232" y="65" text-anchor="end">Q</text><text x="232" y="130" text-anchor="end">Q'</text>
<g data-hl="f-out"><path class="dg-wire" data-sig="Qn" d="M240 60H310"/><circle class="dg-lamp" data-sig="Qn" cx="324" cy="60" r="12" stroke="#1b1d3a" stroke-width="3"/><path class="dg-wire" d="M240 125H310"/></g>
<text x="185" y="22" text-anchor="middle" data-val="Q" data-pre="Q now = "></text><text x="324" y="100" text-anchor="middle" data-val="Qn" data-pre="Q+ = "></text></svg>`},
  tabs:{label:'Truth table and characteristic table',html:`<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">D</th><th scope="col" class="sep">Q+</th><th scope="col">Action</th></tr></thead><tbody>
<tr data-hl="t-d0"><td>0</td><td class="sep">0</td><td>store 0 (reset)</td></tr><tr data-hl="t-d1"><td>1</td><td class="sep is-1">1</td><td>store 1 (set)</td></tr></tbody></table></div>
<div class="table-wrap" data-hl="c-all"><table class="table table--truth"><thead><tr><th scope="col">D</th><th scope="col">Q</th><th scope="col" class="sep">Q+</th></tr></thead><tbody>
<tr><td>0</td><td>0</td><td class="sep">0</td></tr><tr><td>0</td><td>1</td><td class="sep">0</td></tr><tr><td>1</td><td>0</td><td class="sep is-1">1</td></tr><tr><td>1</td><td>1</td><td class="sep is-1">1</td></tr></tbody></table></div>
<p class="bd-eq" data-hl="c-all">Q+ = D</p>`},
  delay:{label:'Positive-edge D flip-flop over six clock periods',html:`<svg class="dg" viewBox="0 0 380 150" role="img" aria-label="Timing diagram. D changes at the falling edges of the clock and once makes a short blip just after a rising edge. Q copies D at each rising edge, so it steps only at rising edges and ignores the blip.">
<g data-hl="w-edges"><path class="dg-tick" d="M98 4V128M144 4V128M190 4V128M236 4V128M282 4V128M328 4V128"/></g>
<path class="dg-wave dg-wave--clk" d="M52 10H75V30H98V10H121V30H144V10H167V30H190V10H213V30H236V10H259V30H282V10H305V30H328V10H351V30H374"/>
<g data-hl="w-d"><path class="dg-wave dg-wave--clk" style="stroke:var(--c-link)" d="M52 76H75V56H167V76H213V56H259V76H289V56H298V76H374"/></g>
<g data-hl="w-q"><path class="dg-wave dg-wave--clk" style="stroke:var(--c-link)" d="M52 122H98V102H190V122H236V102H282V122H374"/></g>
<g data-hl="w-blip"><path class="dg-edge" d="M284 50H303"/></g>
<text x="44" y="26" text-anchor="end">CLK</text><text x="44" y="72" text-anchor="end">D</text><text x="44" y="118" text-anchor="end">Q</text>
<text class="dg-small" x="98" y="144" text-anchor="middle">1</text><text class="dg-small" x="144" y="144" text-anchor="middle">2</text><text class="dg-small" x="190" y="144" text-anchor="middle">3</text><text class="dg-small" x="236" y="144" text-anchor="middle">4</text><text class="dg-small" x="282" y="144" text-anchor="middle">5</text><text class="dg-small" x="328" y="144" text-anchor="middle">6</text></svg>
<p class="bd-eq">D before edges 1 to 6: 1 1 0 1 0 0</p><p class="bd-eq">Q after edges 1 to 6: 1 1 0 1 0 0</p>`},
  reg:{label:'A 4-bit register: four D flip-flops, one clock',html:`<svg class="dg" viewBox="0 0 390 165" role="img" aria-label="Four D flip-flops side by side. Each has its own data input D3, D2, D1 or D0 on top and output Q3, Q2, Q1 or Q0 on the right. One clock line runs along the bottom into every flip-flop.">
<g data-hl="r-ff"><rect class="dg-part" x="20" y="40" width="60" height="70" rx="5"/><rect class="dg-part" x="115" y="40" width="60" height="70" rx="5"/><rect class="dg-part" x="210" y="40" width="60" height="70" rx="5"/><rect class="dg-part" x="305" y="40" width="60" height="70" rx="5"/></g>
<path class="dg-wire" d="M50 18V40M145 18V40M240 18V40M335 18V40M80 75H92M175 75H187M270 75H282M365 75H377"/>
<text class="dg-small" x="50" y="13" text-anchor="middle">D3</text><text class="dg-small" x="145" y="13" text-anchor="middle">D2</text><text class="dg-small" x="240" y="13" text-anchor="middle">D1</text><text class="dg-small" x="335" y="13" text-anchor="middle">D0</text>
<text class="dg-small" x="91" y="94" text-anchor="middle">Q3</text><text class="dg-small" x="186" y="94" text-anchor="middle">Q2</text><text class="dg-small" x="281" y="94" text-anchor="middle">Q1</text><text class="dg-small" x="376" y="94" text-anchor="middle">Q0</text>
<text x="44" y="62" text-anchor="middle">D</text><text x="139" y="62" text-anchor="middle">D</text><text x="234" y="62" text-anchor="middle">D</text><text x="329" y="62" text-anchor="middle">D</text>
<text x="72" y="80" text-anchor="end">Q</text><text x="167" y="80" text-anchor="end">Q</text><text x="262" y="80" text-anchor="end">Q</text><text x="357" y="80" text-anchor="end">Q</text>
<g data-hl="r-clk"><path class="dg-wire" d="M10 135H335M50 135V110M145 135V110M240 135V110M335 135V110"/><path class="dg-part" style="fill:none" d="M42 110L50 98L58 110M137 110L145 98L153 110M232 110L240 98L248 110M327 110L335 98L343 110"/><text class="dg-small" x="10" y="155">CLK (shared)</text></g></svg>`}
 },
 rule:[['Input','D (data), plus the clock'],['At the active edge','Q+ = D'],['D = 0','store 0 (reset)'],['D = 1','store 1 (set)'],
   ['Between edges','Q holds; changes of D are ignored'],['Characteristic table','Q+ equals D in all 4 rows'],['Characteristic equation','Q+ = D, whatever Q was'],
   ['Forbidden input','none'],['Symbol','D, CLK with a triangle, outputs Q and Q\''],['Uses','one-bit storage cell, registers, a one-clock delay']],
 more:[['Built from SR','S = D, R = D\', so S = R = 1 never happens'],['Built from JK','J = D, K = D\''],['Holding a value','feed Q back to D, or stop its clock'],
   ['Excitation','D = Q+: put on D where you want Q to go'],['Your notes say "tracks D"','it samples D at each active edge; a latch tracks'],
   ['Register','n D flip-flops sharing one clock store n bits'],['Name','D for data, or for delay']],
 alt:['Think of a ticket machine that stamps whatever time the clock shows at the moment you press. Between presses, the ticket does not change.',
   'D is the time showing, the press is the clock edge, and the stamped ticket is Q.'],
 react:[{when:{D:1,Q:0},say:'D = 1 while Q = 0. At the edge the flip-flop copies D, so Q+ = 1, and a new 1 is stored.'},
   {when:{D:0,Q:1},say:'D = 0 while Q = 1. At the edge Q+ = 0, so the stored 1 is replaced by 0. The old Q never matters.'},
   {when:{D:1,Q:1},say:'D = 1 and Q is already 1. At the edge Q+ = 1, so nothing visible changes, but the flip-flop still took D.'},
   {when:{D:0,Q:0},say:'D = 0 and Q is already 0. At the edge Q+ = 0, so Q stays 0.'}],
 steps:[
  {kind:'hook',show:['dff'],set:{D:0,Q:0},say:'Every register in a computer, such as the one holding the next instruction\'s address, stores its bits in cells that take a new value once per clock tick. The simplest such cell has one data input: the D flip-flop.'},
  {kind:'idea',hl:['f-in','f-out'],say:'D stands for data, and some books say delay. Its rule is the simplest of all: at the active clock edge, Q takes the value of D. So Q+ = D, and the old Q does not matter.'},
  {kind:'see',set:{D:1,Q:0},say:'Here D = 1 and the stored Q is 0. At the edge the flip-flop copies D, so Q+ = 1. It has stored a 1.'},
  {kind:'cases',label:'D = 0: store 0',show:['dff','tabs'],set:{D:0,Q:1},hl:['t-d0'],say:'Case one: D = 0 at the edge. Then Q+ = 0, whatever Q was, so the flip-flop stores 0. Some tables call this reset.'},
  {kind:'cases',label:'D = 1: store 1',set:{D:1,Q:0},hl:['t-d1'],say:'Case two: D = 1 at the edge. Then Q+ = 1, whatever Q was, so it stores 1. Some tables call this set.'},
  {kind:'cases',label:'Between edges: hold',say:'Case three is the quiet time between edges. D can change as often as it likes, and Q simply holds. Only the value of D just before the next active edge counts.'},
  {kind:'see',hl:['c-all'],say:'The characteristic table adds Q as an input column. Look down it: Q+ equals D in all four rows, and Q makes no difference. That is why the characteristic equation is just Q+ = D.'},
  {kind:'try',label:'Try the D flip-flop',set:{D:0,Q:0},say:'Your turn. Choose D and the stored Q, then read Q+, and try to find a row where Q+ is not equal to D. You will not find one, and the table under the circuit shows why.'},
  {kind:'idea',label:'No forbidden input',say:'A D flip-flop has no forbidden input. Think of it as an SR flip-flop with D on S and D\' on R. S and R are then always opposite, so they can never both be 1.'},
  {kind:'idea',label:'Holding a value',say:'There is a catch: a D flip-flop has no hold input. If the clock keeps ticking, Q copies D at every edge. To keep a value, you feed Q back into D, or stop that flip-flop\'s clock.'},
  {kind:'see',show:['delay'],hl:['w-edges'],say:'Here is D over six clock periods. The numbered dashed lines are the rising edges. At each one, Q copies the D that was there just before, and then holds until the next edge.'},
  {kind:'see',hl:['w-d','w-q'],say:'Read D just before each edge: 1, 1, 0, 1, 0, 0. Q after each edge is exactly the same list. So Q is D again, but moved in steps onto the clock edges, a little later.'},
  {kind:'cases',label:'A blip between edges',hl:['w-blip'],say:'Look at the short blip on D just after edge 5. It comes and goes before edge 6 arrives, so the flip-flop never sees it, and Q stays flat at 0.'},
  {kind:'tip',tip:{tag:'trap',note:'Your notes say a D flip-flop "tracks" D. It samples D once per edge; a D latch tracks.',for:'w-q'},say:'Careful with your notes, which say the D flip-flop tracks D. It does not follow D between edges: it samples D just before each active edge, then holds. Following D is what an open D latch does.'},
  {kind:'tip',tip:{tag:'insight',note:'A flip-flop uses the inputs just before the active edge. Anything between edges is invisible to it.',for:'w-edges'},say:'For timing questions: a flip-flop uses its inputs just before the active edge, and anything they do between edges is invisible to it. Exam diagrams avoid changes exactly on an edge; if one appears, state your assumption.'},
  {kind:'see',show:['reg'],hl:['r-clk'],say:'Put four D flip-flops side by side on one shared clock and you have a 4-bit register. At each edge all four bits load together. Registers inside a processor are built exactly like this.'},
  {kind:'tip',tip:{tag:'connects',note:'Register = n D flip-flops on one clock. Chain each Q to the next D: a shift register.',for:'r-clk'},say:'Chain the flip-flops instead, each Q feeding the next D, and every bit moves one place along at each edge. That is a shift register, which you will meet later in this module.'},
  {kind:'idea',label:'The symbol',show:['dff'],hl:['f-tri'],say:'The symbol is a box with D on the left, the clock below it with its triangle, and Q and Q\' on the right. A bubble before the triangle would make it a negative-edge D flip-flop.'},
  {kind:'rule',show:['rule'],say:'Here is the D flip-flop on one card: one input, one equation, no forbidden case, and what it is used for.'},
  {kind:'check',ask:{opts:['Q = 0','Q = 1','Q changes twice'],a:0,why:['Right. The flip-flop takes the D from just before the edge, which is 0. The change just after is too late for this edge.','This is tempting because Q was 1 and D ends at 1. But at the edge itself D was 0, so Q+ = 0.','This is tempting if you follow D like a latch. But a flip-flop changes at most once per edge and ignores D afterwards.']},
    say:'Quick check. A positive-edge D flip-flop stores Q = 1, and D is 0 just before a rising edge, then becomes 1 just after it. What is Q after that edge?'},
  {kind:'check',ask:{opts:['Q+ = D, whatever Q was','Q follows D while the clock is 1','D = 1 with Q = 1 is forbidden'],a:0,why:['Yes. The D flip-flop copies D at the edge and ignores the old Q.','This is tempting because it sounds like storing data. But following D while the clock is 1 is the D latch, not the flip-flop.','This is tempting if you mix it up with the SR. The D flip-flop has no forbidden input at all.']},
    say:'Which statement about the D flip-flop is true?'},
  {kind:'more',show:['more'],say:'A few extra facts are on the board, including how to build a D flip-flop from an SR or a JK.'}
 ]}
]});
})();
