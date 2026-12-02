/* Module 6B worked examples: Bit solves each example step by step on the whiteboard, then "Your turn".
   Generated examples use the calc generators in labs.js (one walk step per generator row; a walk with no say
   speaks that row's plain-words line, which always comes from the FIRST fixed calc panel). Static examples use board HTML.
   PYQ 2018 Sem1 Q6: Diagram 4 (the state table) is not in our sources, so the cycle 001 > 010 > 101 > 111 > 110 is assumed;
   it leaves exactly the unused states 000, 011 and 100 that the question names.
   2008 Sem1 Q9 (sequence 2, 3, 5, 0, 7, 1, 4) is cited in the notes but is not in docs/PYQ.md. */
(function(){
function f1(v){return Math.round(v*10)/10;}
/* state diagram: nodes [label, x, y, extra hl ids, soft], edges [from, to]; each arrow lights with a-<from>, each circle with s-<label> */
function sd(o){var r=o.r||24,P={},s='<svg class="dg" viewBox="0 0 '+o.w+' '+o.h+'" role="img" aria-label="'+o.aria+'">';
  o.nodes.forEach(function(n){P[n[0]]=n;});
  o.edges.forEach(function(e){var a=P[e[0]],b=P[e[1]],dx=b[1]-a[1],dy=b[2]-a[2],d=Math.sqrt(dx*dx+dy*dy),ux=dx/d,uy=dy/d;
    var x1=a[1]+ux*(r+2),y1=a[2]+uy*(r+2),tx=b[1]-ux*(r+2),ty=b[2]-uy*(r+2),bx=tx-ux*11,by=ty-uy*11;
    s+='<g data-hl="a-'+e[0]+'"><path class="dg-wire" d="M'+f1(x1)+' '+f1(y1)+'L'+f1(bx)+' '+f1(by)+'"/><path class="dg-arrow" d="M'+f1(tx)+' '+f1(ty)+'L'+f1(bx-uy*6)+' '+f1(by+ux*6)+'L'+f1(bx+uy*6)+' '+f1(by-ux*6)+'Z"/></g>';});
  o.nodes.forEach(function(n){s+='<g data-hl="s-'+n[0]+(n[3]?' '+n[3]:'')+'"><circle class="dg-part'+(n[4]?' dg-part--soft':'')+'" cx="'+f1(n[1])+'" cy="'+f1(n[2])+'" r="'+r+'"/><text class="dg-mono" x="'+f1(n[1])+'" y="'+f1(n[2]+5)+'" text-anchor="middle">'+n[0]+'</text></g>';});
  return s+'</svg>';}
function ring(labels,cx,cy,R){return labels.map(function(l,k){var t=(-90+k*360/labels.length)*Math.PI/180;return [l,cx+R*Math.cos(t),cy+R*Math.sin(t),'ring'];});}
var downLabels=['111','110','101','100','011','010','001','000'];
var downSD=sd({w:360,h:280,aria:'State diagram of the 3-bit down counter: eight circles in a ring, 111 to 110 to 101 to 100 to 011 to 010 to 001 to 000, and 000 back to 111.',
  nodes:ring(downLabels,180,140,105),edges:downLabels.map(function(l,k){return [l,downLabels[(k+1)%8]];})});
var q6SD=sd({w:380,h:290,aria:'Full state diagram for PYQ 2018 Sem1 Q6: the cycle 001 to 010 to 101 to 111 to 110 and back to 001, with the unused states outside: 000 goes to 111, 100 goes to 011, and 011 goes to 010.',
  nodes:[['001',190,55,'ring'],['010',280,121,'ring'],['101',246,227,'ring'],['111',134,227,'ring'],['110',100,121,'ring'],['000',42,252,'unused',1],['011',352,58,'unused',1],['100',352,200,'unused',1]],
  edges:[['001','010'],['010','101'],['101','111'],['111','110'],['110','001'],['000','111'],['100','011'],['011','010']]});

NG.lesson('m6b-ex',{order:1,concepts:[
/* ------------------------------------------------------------------ */
{id:'ex-nor',title:'Easy: trace a NOR SR latch',
 panels:{
  work:{label:'Worked example',calc:'srlatch',fixed:true,p:{kind:'nor',seq:'10 00 01 00 11 00',Q0:0}},
  chk:{label:'Second method: the gate equations',html:`<p class="bd-eq" data-hl="eq-nor">Q = (R + Q')'&nbsp;&nbsp;&nbsp;Q' = (S + Q)'</p><p class="bd-eq" data-hl="c-p2">Pair 2, Q = 1: Q' = (0 + 1)' = 0, Q = (0 + 0)' = 1</p><p class="bd-eq" data-hl="c-p4">Pair 4, Q = 0: Q' = (0 + 0)' = 1, Q = (0 + 1)' = 0</p><p class="bd-eq" data-hl="c-p5">Pair 5: Q = (1 + Q')' = 0, Q' = (1 + Q)' = 0</p>`},
  mine:{label:'Your turn',calc:'srlatch',p:{kind:'nor',seq:'11 10 00 01',Q0:0}}
 },
 steps:[
  {kind:'hook',label:'The question',show:['work'],reveal:0,say:'An SR latch is a one-bit memory made of two cross-coupled NOR gates. S means set and R means reset, and both are active-high, so 1 asks. Start at Q = 0 and trace the pairs 10, 00, 01, 00, 11, 00.'},
  {kind:'walk',label:'Pair 1: set',reveal:1},
  {kind:'walk',label:'Pair 2: hold',reveal:2},
  {kind:'walk',label:'Pair 3: reset',reveal:3},
  {kind:'walk',label:'Pair 4: hold',reveal:4},
  {kind:'walk',label:'Pair 5: forbidden',reveal:5,say:"Now S = R = 1, so both inputs ask at once. Each NOR gate has a 1 on an input, so both outputs are forced to 0. Q = Q' = 0 breaks the rule that the two outputs are opposites."},
  {kind:'walk',label:'Pair 6: after the forbidden pair',reveal:6,say:'Then both inputs drop to 0 together. Each gate now sees 0 and 0 and tries to output 1, so the faster gate wins the race. Q could end at 0 or 1, so you write it as unknown.'},
  {kind:'walk',label:'Answer',reveal:'all',say:'So Q after each pair is 1, 1, 0, 0, 0 and then unknown. The forbidden pair is not only wrong while it lasts; it also leaves the latch in an unknown state afterwards.'},
  {kind:'walk',label:'Check by the gate equations',show:['work','chk'],reveal:'all',hl:['eq-nor'],say:"Second method: work the gates themselves, using Q = (R + Q')' and Q' = (S + Q)'. Each output is the NOR of one input and the other output."},
  {kind:'walk',label:'Check the first hold',hl:['c-p2'],say:"At pair 2, with Q = 1 stored, Q' = (0 + 1)' = 0 and Q = (0 + 0)' = 1. The loop really holds 1."},
  {kind:'walk',label:'Check the rest',hl:['c-p4','c-p5'],say:"At pair 4, with Q = 0 stored, Q' = (0 + 0)' = 1 and Q = (0 + 1)' = 0, so it holds 0. At pair 5, both outputs are forced to 0. Both methods agree."},
  {kind:'turn',label:'Your turn',show:['mine'],say:'Your turn. This copy starts with the forbidden pair 11 and then a clean set, 10, so does the set make Q known again? Then type your own pairs.',turnSay:'You gave the pairs {seq} with Q starting at {Q0}.'}
 ]},
/* ------------------------------------------------------------------ */
{id:'ex-nand',title:'Easy: trace a NAND SR latch',
 panels:{
  work:{label:'Worked example',calc:'srlatch',fixed:true,p:{kind:'nand',seq:'01 11 10 00 11',Q0:0}},
  chk:{label:'Second method: the gate equations',html:`<p class="bd-eq" data-hl="eq-nand">Q = (S' · Q')'&nbsp;&nbsp;&nbsp;Q' = (R' · Q)'</p><p class="bd-eq" data-hl="c-p3">Pair 3, from Q = 1: Q' = (0 · 1)' = 1, Q = (1 · 1)' = 0</p><p class="bd-eq" data-hl="c-p4">Pair 4: Q = (0 · Q')' = 1, Q' = (0 · Q)' = 1</p>`},
  mine:{label:'Your turn',calc:'srlatch',p:{kind:'nand',seq:'01 11 10 00 11',Q0:0}}
 },
 steps:[
  {kind:'hook',label:'The question',show:['work'],reveal:0,say:"A NAND latch is built from two cross-coupled NAND gates. Its inputs are active-low, written S' and R': 0 asks and 1 rests. Start at Q = 0 and trace S' R' = 01, 11, 10, 00, 11."},
  {kind:'walk',label:'Pair 1: set',reveal:1,say:"S' R' = 01 means S' is 0, which is asking, so the latch sets: Q = 1 and Q' = 0. Do not read the 1 on R' as a request, because on a NAND latch 1 means rest."},
  {kind:'walk',label:'Pair 2: hold',reveal:2},
  {kind:'walk',label:'Pair 3: reset',reveal:3},
  {kind:'walk',label:'Pair 4: forbidden',reveal:4,say:"Now S' = R' = 0, so both inputs ask. A NAND gate with any 0 input outputs 1, so Q = Q' = 1. This is the NAND forbidden pair, the mirror of 11 on a NOR latch."},
  {kind:'walk',label:'Pair 5: after the forbidden pair',reveal:5},
  {kind:'walk',label:'Answer',reveal:'all',say:'So Q after each pair is 1, 1, 0, 1 and then unknown. Notice that the hold input here is 11, not 00, because resting means both inputs sit at 1.'},
  {kind:'walk',label:'Check by the gate equations',show:['work','chk'],reveal:'all',hl:['eq-nand','c-p3'],say:"Second method: work the gates for pair 3, starting from Q = 1 and Q' = 0. Q' = (0 · 1)' = 1, then Q = (1 · 1)' = 0. The latch resets, just as the table said."},
  {kind:'walk',label:'Check the forbidden pair',hl:['c-p4'],say:"For pair 4, each NAND gate has a 0 on one input, so each output is 1 whatever the other input is. Q = Q' = 1 again, so both methods agree."},
  {kind:'turn',label:'Your turn',show:['mine'],say:'Your turn. Switch the latch type to NOR and keep the same pairs. Watch 00 change from forbidden to hold, and 11 change from hold to forbidden.',turnSay:'You gave the pairs {seq} with Q starting at {Q0}.'}
 ]},
/* ------------------------------------------------------------------ */
{id:'ex-shift',title:'Easy: shift and rotate 11001 (PYQ 2020 Sem1 Q3)',
 panels:{
  a:{label:'(a) Rotate right four times',calc:'shift',fixed:true,p:{R:'11001',op:'ror',n:4}},
  b:{label:'(b) Logical shift left three times',calc:'shift',fixed:true,p:{R:'11001',op:'lsl',n:3}},
  c:{label:'(c) Logical shift right twice',calc:'shift',fixed:true,p:{R:'11001',op:'lsr',n:2}},
  mine:{label:'Your turn',calc:'shift',p:{R:'11001',op:'asr',n:2}}
 },
 steps:[
  {kind:'hook',label:'The question',show:['a'],reveal:0,say:'This is PYQ 2020 Sem1 Q3. A 5-bit register holds 11001. Find its value after (a) rotate right four times, (b) logical shift left three times and (c) logical shift right twice, each starting from 11001.'},
  {kind:'walk',label:'(a) Rotate 1',reveal:1},
  {kind:'walk',label:'(a) Rotate 2',reveal:2},
  {kind:'walk',label:'(a) Rotate 3',reveal:3},
  {kind:'walk',label:'(a) Rotate 4',reveal:4},
  {kind:'walk',label:'(a) Answer and check',reveal:'all',say:'Part (a) is 10011. Check: in 5 bits, rotating right 4 places is the same as rotating left 1 place. 11001 rotated left once sends its left 1 round to the right, giving 10011.'},
  {kind:'walk',label:'(b) Shift 1',show:['b'],reveal:1,say:'For (b), start again from 11001. A logical shift left moves every bit one place left, loses the left bit and puts a 0 in on the right. So 11001 becomes 10010.'},
  {kind:'walk',label:'(b) Shift 2',reveal:2,say:'Shift again: 10010 loses its left 1 and gains a 0 on the right, giving 00100.'},
  {kind:'walk',label:'(b) Shift 3',reveal:3,say:'One more time: 00100 becomes 01000. So part (b) is 01000.'},
  {kind:'walk',label:'(b) Check',reveal:'all',say:'Check by arithmetic: each left shift doubles the value, so three shifts multiply by 8. 11001 is 25, and 25 × 8 = 200, but 5 bits keep only 200 mod 32 = 8, which is 01000.'},
  {kind:'walk',label:'(c) Shift 1',show:['c'],reveal:1,say:'For (c), start from 11001 again. A logical shift right moves every bit one place right, loses the right bit and puts a 0 in on the left. So 11001 becomes 01100.'},
  {kind:'walk',label:'(c) Shift 2',reveal:2,say:'Shift again: 01100 becomes 00110. So part (c) is 00110.'},
  {kind:'walk',label:'(c) Check',reveal:'all',say:'Check by arithmetic: each right shift halves the value and drops the remainder. 25 ÷ 4 is 6 remainder 1, and 6 in 5 bits is 00110.'},
  {kind:'walk',label:'All three answers',show:['a','b','c'],reveal:'all',say:'So the answers are (a) 10011, (b) 01000 and (c) 00110, matching the past paper. A common slip is chaining the parts, but each one starts again from 11001.'},
  {kind:'turn',label:'Your turn',show:['mine'],say:'Your turn. This copy does an arithmetic shift right, which copies the sign bit in on the left instead of a 0. Compare it with part (c), then try your own register.',turnSay:'Your register is {R}, shifted {n} times.'}
 ]},
/* ------------------------------------------------------------------ */
{id:'ex-jkeq',title:'Medium: the JK characteristic equation by K-map',
 panels:{
  tt:{label:'JK characteristic table',html:`<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">m</th><th scope="col" class="sep">J</th><th scope="col">K</th><th scope="col">Q</th><th scope="col" class="sep">Q+</th><th scope="col">Mode</th></tr></thead><tbody>
<tr data-hl="r-hold"><td>0</td><td class="sep">0</td><td>0</td><td>0</td><td class="sep" data-hl="qp">0</td><td>hold</td></tr>
<tr data-hl="r-hold"><td>1</td><td class="sep">0</td><td>0</td><td class="is-1">1</td><td class="sep is-1" data-hl="qp">1</td><td>hold</td></tr>
<tr data-hl="r-reset"><td>2</td><td class="sep">0</td><td class="is-1">1</td><td>0</td><td class="sep" data-hl="qp">0</td><td>reset</td></tr>
<tr data-hl="r-reset"><td>3</td><td class="sep">0</td><td class="is-1">1</td><td class="is-1">1</td><td class="sep" data-hl="qp">0</td><td>reset</td></tr>
<tr data-hl="r-set"><td>4</td><td class="sep is-1">1</td><td>0</td><td>0</td><td class="sep is-1" data-hl="qp">1</td><td>set</td></tr>
<tr data-hl="r-set"><td>5</td><td class="sep is-1">1</td><td>0</td><td class="is-1">1</td><td class="sep is-1" data-hl="qp">1</td><td>set</td></tr>
<tr data-hl="r-tog"><td>6</td><td class="sep is-1">1</td><td class="is-1">1</td><td>0</td><td class="sep is-1" data-hl="qp">1</td><td>toggle</td></tr>
<tr data-hl="r-tog"><td>7</td><td class="sep is-1">1</td><td class="is-1">1</td><td class="is-1">1</td><td class="sep" data-hl="qp">0</td><td>toggle</td></tr></tbody></table></div><p class="bd-eq" data-hl="e-som">Q+ = Σm(1, 4, 5, 6)</p>`},
  km:{label:'K-map of Q+',html:`<div class="kmap" style="grid-template-columns:auto repeat(4,auto)" role="img" aria-label="Karnaugh map of Q next with J down the side and K Q across the top. Ones at cells 1, 4, 5 and 6, covered by the pair JQ' (cells 4 and 6, wrapping round) and the pair K'Q (cells 1 and 5)."><span class="kmap__corner">J \\ KQ</span><span class="kmap__hd kmap__hd--col">00</span><span class="kmap__hd kmap__hd--col">01</span><span class="kmap__hd kmap__hd--col">11</span><span class="kmap__hd kmap__hd--col">10</span><span class="kmap__hd kmap__hd--row">0</span><span class="kcell is-0"><span class="mi">0</span>0</span><span class="kcell is-1" data-hl="g-kq"><span class="mi">1</span>1</span><span class="kcell is-0"><span class="mi">3</span>0</span><span class="kcell is-0"><span class="mi">2</span>0</span><span class="kmap__hd kmap__hd--row">1</span><span class="kcell is-1" data-hl="g-jq g-jk"><span class="mi">4</span>1</span><span class="kcell is-1" data-hl="g-kq g-jk"><span class="mi">5</span>1</span><span class="kcell is-0"><span class="mi">7</span>0</span><span class="kcell is-1" data-hl="g-jq"><span class="mi">6</span>1</span></div><ul class="bd-list"><li data-hl="g-jq">pair 4, 6: JQ'</li><li data-hl="g-kq">pair 1, 5: K'Q</li><li data-hl="g-jk">pair 4, 5: JK' (not needed)</li></ul>`},
  eq:{label:'Characteristic equation',html:`<p class="bd-eq" data-hl="e-jk">Q+ = JQ' + K'Q</p>`},
  chk:{label:'Second method: put each mode back in',html:`<p class="bd-eq" data-hl="c-00">J K = 00: 0 + 1·Q = Q (hold)</p><p class="bd-eq" data-hl="c-01">J K = 01: 0 + 0·Q = 0 (reset)</p><p class="bd-eq" data-hl="c-10">J K = 10: Q' + Q = 1 (set)</p><p class="bd-eq" data-hl="c-11">J K = 11: Q' + 0 = Q' (toggle)</p>`},
  mine:{label:'Your turn',calc:'ffseq',p:{type:'JK',ins:'10 00 01 11',Q0:0}}
 },
 steps:[
  {kind:'hook',label:'The question',show:['tt'],say:'A characteristic table lists the next state, Q+, for every input pair and present state Q. Your job is to find the JK characteristic equation: one formula for Q+. Start from the four things a JK flip-flop does.'},
  {kind:'walk',label:'Hold rows',hl:['r-hold'],say:'J K = 00 is hold: Q+ simply copies Q. So row 000 gives 0 and row 001 gives 1.'},
  {kind:'walk',label:'Reset rows',hl:['r-reset'],say:'J K = 01 is reset: Q+ is 0 whatever Q was. So rows 010 and 011 both give 0.'},
  {kind:'walk',label:'Set rows',hl:['r-set'],say:'J K = 10 is set: Q+ is 1 whatever Q was. So rows 100 and 101 both give 1.'},
  {kind:'walk',label:'Toggle rows',hl:['r-tog'],say:'J K = 11 is toggle, which means Q+ is the opposite of Q. So row 110 gives 1 and row 111 gives 0.'},
  {kind:'walk',label:'Minterms',hl:['qp','e-som'],say:'Read down the Q+ column, numbering each row by J K Q in binary. Q+ is 1 in rows 1, 4, 5 and 6, so Q+ = Σm(1, 4, 5, 6).'},
  {kind:'walk',label:'The K-map',show:['km'],say:'Put those 1s on a K-map with J down the side and K Q across the top, in the Gray order 00, 01, 11, 10. The 1s land in cells 1, 4, 5 and 6.'},
  {kind:'walk',label:'First pair',hl:['g-jq'],say:"Cells 4 and 6 sit at the two ends of the J = 1 row, and the ends of a K-map row wrap round. Across both cells J = 1 and Q = 0 stay fixed, so this pair gives JQ'."},
  {kind:'walk',label:'Second pair',hl:['g-kq'],say:"Cells 1 and 5 form the column K Q = 01. Across both cells K = 0 and Q = 1 stay fixed, so this pair gives K'Q."},
  {kind:'walk',label:'The equation',show:['km','eq'],hl:['e-jk'],say:"Every 1 is now covered, so Q+ = JQ' + K'Q. The pair of cells 4 and 5, giving JK', is not needed, because both of its cells are already covered."},
  {kind:'walk',label:'Read it in words',hl:['e-jk'],say:"JQ' says J can switch Q on only when Q is 0. K'Q says a stored 1 survives as long as K is 0. That is set and hold, with toggle built in."},
  {kind:'walk',label:'Check: hold and reset',show:['eq','chk'],hl:['c-00','c-01'],say:'Second method: put each mode back into the equation. J K = 00 gives 0 + Q = Q, which is hold. J K = 01 gives 0 + 0 = 0, which is reset.'},
  {kind:'walk',label:'Check: set and toggle',hl:['c-10','c-11'],say:"J K = 10 gives Q' + Q = 1, which is set. J K = 11 gives Q' + 0 = Q', which is toggle. All four modes come back, so the equation is right."},
  {kind:'turn',label:'Your turn',show:['eq','mine'],say:"Your turn. Type your own J K pairs, one per clock edge. Before you read each line, work out Q+ = JQ' + K'Q yourself.",turnSay:'Your inputs are {ins}, starting from Q = {Q0}.'}
 ]},
/* ------------------------------------------------------------------ */
{id:'ex-jkseq',title:'Medium: a JK flip-flop over six clock edges',
 panels:{
  work:{label:'Worked example',calc:'ffseq',fixed:true,p:{type:'JK',ins:'10 11 11 01 00 11',Q0:0}},
  chk:{label:"Second method: Q+ = JQ' + K'Q",html:`<p class="bd-eq" data-hl="c-a">Edge 1: 1·1 + 1·0 = 1</p><p class="bd-eq" data-hl="c-a">Edge 2: 1·0 + 0·1 = 0</p><p class="bd-eq" data-hl="c-a">Edge 3: 1·1 + 0·0 = 1</p><p class="bd-eq" data-hl="c-b">Edge 4: 0·0 + 0·1 = 0</p><p class="bd-eq" data-hl="c-b">Edge 5: 0·1 + 1·0 = 0</p><p class="bd-eq" data-hl="c-b">Edge 6: 1·1 + 0·0 = 1</p>`},
  mine:{label:'Your turn',calc:'ffseq',p:{type:'JK',ins:'11 11 11 11',Q0:0}}
 },
 steps:[
  {kind:'hook',label:'The question',show:['work'],reveal:0,say:'A negative-edge JK flip-flop acts only when the clock falls from 1 to 0. It starts at Q = 0, and just before its six falling edges J K = 10, 11, 11, 01, 00 and 11. Find Q after each edge.'},
  {kind:'walk',label:'Edge 1',reveal:1},
  {kind:'walk',label:'Edge 2',reveal:2},
  {kind:'walk',label:'Edge 3',reveal:3},
  {kind:'walk',label:'Edge 4',reveal:4},
  {kind:'walk',label:'Edge 5',reveal:5},
  {kind:'walk',label:'Edge 6',reveal:6},
  {kind:'walk',label:'Answer',reveal:'all',say:'So Q after the six edges is 1, 0, 1, 0, 0, 1. Look at edges 2 and 3: with J = K = 1 the flip-flop toggles exactly once per edge, never more.'},
  {kind:'walk',label:'Check: edges 1 to 3',show:['work','chk'],reveal:'all',hl:['c-a'],say:"Second method: put the values into Q+ = JQ' + K'Q at each edge. Edge 1 gives 1·1 + 1·0 = 1, edge 2 gives 1·0 + 0·1 = 0, and edge 3 gives 1·1 + 0·0 = 1."},
  {kind:'walk',label:'Check: edges 4 to 6',hl:['c-b'],say:'Edge 4 gives 0·0 + 0·1 = 0, edge 5 gives 0·1 + 1·0 = 0, and edge 6 gives 1·1 + 0·0 = 1. The equation gives 1, 0, 1, 0, 0, 1, the same as the trace.'},
  {kind:'turn',label:'Your turn',show:['mine'],say:'Your turn. This copy holds J K = 11 for four edges, so predict Q before you look. Then switch the type to SR with the same 11 inputs and see what happens.',turnSay:'Your {type} flip-flop starts at Q = {Q0} with inputs {ins}.'}
 ]},
/* ------------------------------------------------------------------ */
{id:'ex-tdiv',title:'Medium: a T flip-flop as a divide-by-2',
 panels:{
  work:{label:'Worked example',calc:'ffseq',fixed:true,p:{type:'T',ins:'1 1 1 1 1 1',Q0:0}},
  wave:{label:'Clock and Q with T = 1',html:`<svg class="dg" viewBox="0 0 370 124" role="img" aria-label="Timing diagram: a clock with six rising edges, and Q, which rises at edges 1, 3 and 5 and falls at edges 2, 4 and 6, so Q has twice the clock period.">
<path class="dg-tick" d="M60 16V98M110 16V98M160 16V98M210 16V98M260 16V98M310 16V98"/>
<text x="38" y="38" text-anchor="end">CLK</text><text x="38" y="86" text-anchor="end">Q</text>
<g data-hl="w-clk"><path class="dg-wire" d="M44 44H60V20H85V44H110V20H135V44H160V20H185V44H210V20H235V44H260V20H285V44H310V20H335V44H360"/></g>
<g data-hl="w-q"><path class="dg-wire" d="M44 90H60V64H110V90H160V64H210V90H260V64H310V90H360"/></g>
<g data-hl="w-per"><path class="dg-wire" d="M60 106H160"/><text class="dg-small" x="110" y="120" text-anchor="middle">Q period = 2 clock periods</text></g>
<text class="dg-small" x="60" y="12" text-anchor="middle">1</text><text class="dg-small" x="110" y="12" text-anchor="middle">2</text><text class="dg-small" x="160" y="12" text-anchor="middle">3</text><text class="dg-small" x="210" y="12" text-anchor="middle">4</text><text class="dg-small" x="260" y="12" text-anchor="middle">5</text><text class="dg-small" x="310" y="12" text-anchor="middle">6</text></svg><p class="bd-eq" data-hl="w-f">8 kHz clock → 4 kHz Q</p>`},
  chk:{label:'Second method: Q+ = T ⊕ Q',html:`<p class="bd-eq" data-hl="c-t">T = 1: Q+ = 1 ⊕ Q = Q'</p><p class="bd-eq" data-hl="c-q">Q: 0 → 1 → 0 → 1 → 0 → 1 → 0</p>`},
  mine:{label:'Your turn',calc:'ffseq',p:{type:'D',ins:'1 0 0 1 1',Q0:0}}
 },
 steps:[
  {kind:'hook',label:'The question',show:['work'],reveal:0,say:'A T flip-flop toggles when T = 1 and holds when T = 0, where toggle means Q flips to its opposite. Tie T to 1, start at Q = 0, and apply six rising clock edges. What does Q do?'},
  {kind:'walk',label:'Edge 1',reveal:1},
  {kind:'walk',label:'Edge 2',reveal:2},
  {kind:'walk',label:'Edge 3',reveal:3},
  {kind:'walk',label:'Edge 4',reveal:4},
  {kind:'walk',label:'Edge 5',reveal:5},
  {kind:'walk',label:'Edge 6',reveal:6},
  {kind:'walk',label:'Answer',reveal:'all',say:'Q goes 1, 0, 1, 0, 1, 0: it flips at every edge. So Q needs two clock periods to go up and come back down.'},
  {kind:'walk',label:'Draw it',show:['work','wave'],reveal:'all',hl:['w-q'],say:'Draw it as a timing diagram. Q rises at edges 1, 3 and 5 and falls at edges 2, 4 and 6, so each full cycle of Q spans two clock periods.'},
  {kind:'walk',label:'Divide by 2',hl:['w-per','w-f'],say:'Frequency means how many cycles happen each second. Twice the period means half the frequency, so an 8 kHz clock gives a 4 kHz Q. That is why this circuit is called a divide-by-2.'},
  {kind:'walk',label:'Check by the equation',show:['wave','chk'],hl:['c-t','c-q'],say:"Second method: Q+ = T ⊕ Q, where ⊕ means XOR. With T = 1, Q+ = 1 ⊕ Q = Q', so every edge must flip Q. Six flips from 0 give 1, 0, 1, 0, 1, 0, which matches."},
  {kind:'turn',label:'Your turn',show:['mine'],say:'Your turn. This copy is a D flip-flop with D = 1, 0, 0, 1, 1 at the edges. Since Q+ = D, predict every Q first, then switch the type back to T and compare.',turnSay:'Your {type} flip-flop starts at Q = {Q0} with inputs {ins}.'}
 ]},
/* ------------------------------------------------------------------ */
{id:'ex-latchff',title:'Medium: latch versus flip-flop, with D block diagrams (PYQ 2017 Sem2 Q3a, Q3b)',
 panels:{
  vs:{label:'Latch versus flip-flop',html:`<div class="table-wrap"><table class="table table--compare"><thead><tr><th scope="col"></th><th scope="col">Latch</th><th scope="col">Flip-flop</th></tr></thead><tbody>
<tr data-hl="row-level"><th scope="row">Triggered by</th><td>level of E</td><td>edge of CLK</td></tr>
<tr data-hl="row-when"><th scope="row">Output can change</th><td>all the time E = 1</td><td>only at the edge</td></tr>
<tr data-hl="row-ctl"><th scope="row">Control input</th><td>E (enable)</td><td>CLK (clock)</td></tr>
<tr data-hl="row-sym"><th scope="row">Symbol mark</th><td>none</td><td>triangle</td></tr></tbody></table></div>`},
  blocks:{label:'Block diagrams',html:`<svg class="dg" viewBox="0 0 360 150" role="img" aria-label="Two block diagrams. Left, a D latch: a box with inputs D and E on the left and outputs Q and Q' on the right. Right, a D flip-flop: a box with inputs D and CLK on the left, a small triangle at the CLK input, and outputs Q and Q' on the right.">
<g data-hl="b-latch"><rect class="dg-part" x="40" y="20" width="90" height="100" rx="4"/><path class="dg-wire" d="M14 50H40M14 95H40M130 50H156M130 95H156"/>
<text x="48" y="55">D</text><text x="48" y="100" data-hl="b-e">E</text><text x="122" y="55" text-anchor="end">Q</text><text x="122" y="100" text-anchor="end">Q'</text></g>
<text x="85" y="142" text-anchor="middle">D latch</text>
<g data-hl="b-ff"><rect class="dg-part" x="224" y="20" width="90" height="100" rx="4"/><path class="dg-wire" d="M198 50H224M198 95H224M314 50H340M314 95H340"/>
<text x="232" y="55">D</text><g data-hl="b-tri"><path class="dg-part" d="M224 86L237 95L224 104"/></g><text class="dg-small" x="241" y="100">CLK</text><text x="306" y="55" text-anchor="end">Q</text><text x="306" y="100" text-anchor="end">Q'</text></g>
<text x="269" y="142" text-anchor="middle">D flip-flop</text></svg>`},
  tm:{label:'Same D and clock, Q0 = 0',html:`<div class="table-wrap"><table class="table table--state"><thead><tr><th scope="col">Slot</th><th scope="col" data-hl="t-1">1</th><th scope="col" data-hl="t-1">2</th><th scope="col" data-hl="t-3">3</th><th scope="col" data-hl="t-4">4</th><th scope="col" data-hl="t-5">5</th><th scope="col" data-hl="t-5">6</th><th scope="col" data-hl="t-7">7</th><th scope="col" data-hl="t-8">8</th></tr></thead><tbody>
<tr><th scope="row">CLK</th><td data-hl="t-1">0</td><td data-hl="t-1">0</td><td class="is-1" data-hl="t-3">1 ↑</td><td class="is-1" data-hl="t-4">1</td><td data-hl="t-5">0</td><td data-hl="t-5">0</td><td class="is-1" data-hl="t-7">1 ↑</td><td class="is-1" data-hl="t-8">1</td></tr>
<tr><th scope="row">D</th><td data-hl="t-1">0</td><td class="is-1" data-hl="t-1">1</td><td class="is-1" data-hl="t-3">1</td><td data-hl="t-4">0</td><td data-hl="t-5">0</td><td data-hl="t-5">0</td><td data-hl="t-7">0</td><td class="is-1" data-hl="t-8">1</td></tr>
<tr data-hl="row-l"><th scope="row">Latch Q</th><td data-hl="t-1">0</td><td data-hl="t-1">0</td><td class="is-1" data-hl="t-3">1</td><td data-hl="t-4">0</td><td data-hl="t-5">0</td><td data-hl="t-5">0</td><td data-hl="t-7">0</td><td class="is-1" data-hl="t-8">1</td></tr>
<tr data-hl="row-f"><th scope="row">FF Q</th><td data-hl="t-1">0</td><td data-hl="t-1">0</td><td class="is-1" data-hl="t-3">1</td><td class="is-1" data-hl="t-4">1</td><td class="is-1" data-hl="t-5">1</td><td class="is-1" data-hl="t-5">1</td><td data-hl="t-7">0</td><td data-hl="t-8">0</td></tr></tbody></table></div>`}
 },
 steps:[
  {kind:'hook',label:'The question',show:['vs'],say:'This is PYQ 2017 Sem2 Q3, parts a and b. Part a asks for the difference between a latch and a flip-flop. Part b asks you to draw a D latch and a D flip-flop, labelling every input and output.'},
  {kind:'walk',label:'Latch: level-triggered',hl:['row-level'],say:'Both store one bit. A latch is level-triggered: while its enable E is 1 it is transparent, which means Q follows the input for as long as E stays high.'},
  {kind:'walk',label:'Flip-flop: edge-triggered',hl:['row-when'],say:'A flip-flop is edge-triggered. It looks at its input only at the instant the clock changes level, called an edge, and ignores the input the rest of the time.'},
  {kind:'walk',label:'Answer to part a',hl:['row-level','row-when'],say:'So for part a, write: a latch is level-sensitive and can change whenever its enable is active, while a flip-flop is edge-triggered and changes only at a clock edge.'},
  {kind:'walk',label:'D latch block',show:['vs','blocks'],hl:['b-latch'],say:"For part b, draw the D latch as a box with two inputs, D for data and E for enable, and two outputs, Q and its complement Q'."},
  {kind:'walk',label:'D flip-flop block',hl:['b-ff','row-ctl'],say:'The D flip-flop box looks almost the same, but its control input is the clock, CLK. That input carries a small triangle, the mark of an edge-triggered input.'},
  {kind:'walk',label:'The triangle and the bubble',hl:['b-tri','row-sym'],say:'A triangle alone means it acts on the rising edge, from 0 to 1. For the falling edge you add a small circle, called a bubble, in front of the triangle.'},
  {kind:'walk',label:'A timing table',show:['blocks','tm'],hl:['t-1'],say:'To see the difference, feed the same D and clock to both. The clock is low in slots 1, 2, 5 and 6 and high in slots 3, 4, 7 and 8, and both start at 0.'},
  {kind:'walk',label:'Slot 3: rising edge',hl:['t-3'],say:'At the start of slot 3 the clock rises. The latch opens and copies D = 1, and the flip-flop samples D = 1 at the edge. Both become 1.'},
  {kind:'walk',label:'Slot 4: they split',hl:['t-4'],say:'In slot 4 the clock is still high and D falls to 0. The latch is still open, so it follows D down to 0. The flip-flop ignores the change and keeps 1.'},
  {kind:'walk',label:'Slots 5 and 6',hl:['t-5'],say:'In slots 5 and 6 the clock is low, so both hold what they have: the latch keeps 0 and the flip-flop keeps 1.'},
  {kind:'walk',label:'Slot 7: rising edge',hl:['t-7'],say:'At slot 7 the clock rises with D = 0, so the flip-flop finally takes 0, and the open latch copies 0 too.'},
  {kind:'walk',label:'Slot 8: they split again',hl:['t-8'],say:'In slot 8, D rises while the clock is still high. The latch follows it up to 1, but the flip-flop stays 0 until its next edge.'},
  {kind:'walk',label:'Check each rule',hl:['row-l','row-f'],say:'Check each output by its own rule. The flip-flop row only takes D from just before each rising edge: 1, then 0. The latch row copies D in every high slot and stays flat in every low one.'}
 ]},
/* ------------------------------------------------------------------ */
{id:'ex-conv-d',title:'Medium: a D flip-flop from a JK flip-flop',
 panels:{
  work:{label:'Worked example',calc:'conv',fixed:true,p:{want:'D',have:'JK'}},
  chk:{label:'Second method: substitute',html:`<p class="bd-eq" data-hl="c-sub">Q+ = JQ' + K'Q, with J = D, K = D'</p><p class="bd-eq" data-hl="c-res">Q+ = DQ' + DQ = D(Q' + Q) = D</p>`},
  mine:{label:'Your turn',calc:'conv',p:{want:'T',have:'JK'}}
 },
 steps:[
  {kind:'hook',label:'The question',show:['work'],reveal:0,say:'Suppose you only have JK flip-flops but your design needs a D flip-flop. You add gates in front of the JK so that, from outside, it behaves exactly like a D. The same method works for any pair of types.'},
  {kind:'walk',label:'Want table',reveal:1,say:'Start with the D flip-flop you want. Its rule is Q+ = D, so the rows D Q = 00, 01, 10 and 11 give Q+ = 0, 0, 1 and 1.'},
  {kind:'walk',label:'Excitation',reveal:2,say:"Now ask, row by row, which J and K make the JK do that move. From the excitation table, 0 to 0 needs 0X, 1 to 0 needs X1, 0 to 1 needs 1X and 1 to 1 needs X0."},
  {kind:'walk',label:'What X means',reveal:2,say:'X is a don\'t-care: a value that does not matter. For 0 to 1, set (J K = 10) and toggle (J K = 11) both work, so K can be either.'},
  {kind:'walk',label:'J equation',reveal:3,say:'J must be 1 only in row 10 and is X in rows 01 and 11. Row 10 joins the X in row 11, and both have D = 1, so J = D.'},
  {kind:'walk',label:'K equation',reveal:4,say:"K must be 1 only in row 01 and is X in rows 00 and 10. Row 01 joins the X in row 00, and both have D = 0, so K = D'."},
  {kind:'walk',label:'Circuit',reveal:5,say:'So wire D straight to J, and through a NOT gate to K. The JK then only ever sees 10, which sets, or 01, which resets.'},
  {kind:'walk',label:'Answer and check',show:['work','chk'],reveal:'all',hl:['c-sub','c-res'],say:"The answer is J = D and K = D'. Check by putting them into Q+ = JQ' + K'Q: you get DQ' + DQ = D(Q' + Q) = D, exactly the D rule."},
  {kind:'turn',label:'Your turn',show:['mine'],say:'Your turn: pick any pair of flip-flops. This copy builds a T from a JK, where you should find J = K = T. Then try a D from a T.',turnSay:'You are building a {want} flip-flop from a {have}.'}
 ]},
/* ------------------------------------------------------------------ */
{id:'ex-conv-jk',title:'Hard: a JK flip-flop from a T flip-flop',
 panels:{
  work:{label:'Worked example',calc:'conv',fixed:true,p:{want:'JK',have:'T'}},
  sim:{label:"Second method: simulate T = JQ' + KQ",html:`<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">J</th><th scope="col">K</th><th scope="col">Q</th><th scope="col" class="sep">JQ'</th><th scope="col">KQ</th><th scope="col" class="sep">T</th><th scope="col">T ⊕ Q</th><th scope="col" class="sep">JK wants</th></tr></thead><tbody>
<tr data-hl="s-lo"><td>0</td><td>0</td><td>0</td><td class="sep">0</td><td>0</td><td class="sep">0</td><td>0</td><td class="sep">0</td></tr>
<tr data-hl="s-lo"><td>0</td><td>0</td><td class="is-1">1</td><td class="sep">0</td><td>0</td><td class="sep">0</td><td class="is-1">1</td><td class="sep is-1">1</td></tr>
<tr data-hl="s-lo"><td>0</td><td class="is-1">1</td><td>0</td><td class="sep">0</td><td>0</td><td class="sep">0</td><td>0</td><td class="sep">0</td></tr>
<tr data-hl="s-lo"><td>0</td><td class="is-1">1</td><td class="is-1">1</td><td class="sep">0</td><td class="is-1">1</td><td class="sep is-1">1</td><td>0</td><td class="sep">0</td></tr>
<tr data-hl="s-hi"><td class="is-1">1</td><td>0</td><td>0</td><td class="sep is-1">1</td><td>0</td><td class="sep is-1">1</td><td class="is-1">1</td><td class="sep is-1">1</td></tr>
<tr data-hl="s-hi"><td class="is-1">1</td><td>0</td><td class="is-1">1</td><td class="sep">0</td><td>0</td><td class="sep">0</td><td class="is-1">1</td><td class="sep is-1">1</td></tr>
<tr data-hl="s-hi"><td class="is-1">1</td><td class="is-1">1</td><td>0</td><td class="sep is-1">1</td><td>0</td><td class="sep is-1">1</td><td class="is-1">1</td><td class="sep is-1">1</td></tr>
<tr data-hl="s-hi"><td class="is-1">1</td><td class="is-1">1</td><td class="is-1">1</td><td class="sep">0</td><td class="is-1">1</td><td class="sep is-1">1</td><td>0</td><td class="sep">0</td></tr></tbody></table></div><p class="bd-eq" data-hl="s-split">Q = 0: T = J&nbsp;&nbsp;&nbsp;Q = 1: T = K</p>`},
  mine:{label:'Your turn',calc:'conv',p:{want:'SR',have:'T'}}
 },
 steps:[
  {kind:'hook',label:'The question',show:['work'],reveal:0,say:'Now the harder direction: you only have T flip-flops and you need a JK. The JK table has three columns to read, J, K and Q, so this time you need a 3-variable K-map.'},
  {kind:'walk',label:'Want table',reveal:1,say:'Write the JK characteristic table: 8 rows of J K Q. Rows 000 and 001 hold, 010 and 011 reset to 0, 100 and 101 set to 1, and 110 and 111 toggle.'},
  {kind:'walk',label:'Excitation',reveal:2,say:'A T flip-flop changes only when T = 1, so T = Q ⊕ Q+: 1 exactly when Q must change. Row by row, that gives T = 0, 0, 0, 1, 1, 0, 1, 1.'},
  {kind:'walk',label:'T equation',reveal:3,say:"So T = Σm(3, 4, 6, 7). On the K-map, cells 4 and 6 wrap round to give JQ', and cells 3 and 7 give KQ. There are no don't-cares this time."},
  {kind:'walk',label:'Circuit',reveal:4,say:"Build it with two AND gates and one OR gate: J AND Q', K AND Q, then OR them into T. The Q and Q' come back from the T flip-flop's own outputs."},
  {kind:'walk',label:'Answer',reveal:'all',say:"The answer is T = JQ' + KQ. The generator lists the two terms the other way round, KQ + JQ', which is the same thing because OR does not care about order."},
  {kind:'walk',label:'Check: J = 0 rows',show:['work','sim'],reveal:'all',hl:['s-lo'],say:"Second method: simulate all 8 rows. When J = 0, JQ' is 0, so T = KQ, which flips Q only when K = 1 and Q = 1: the reset of a stored 1. Rows 0 to 3 match."},
  {kind:'walk',label:'Check: J = 1 rows',hl:['s-hi'],say:'When J = 1, rows 4 and 6 have Q = 0, so T = 1 and Q rises to 1. Row 5 holds its 1, and row 7 flips 1 to 0, the toggle. All 8 rows match the JK table.'},
  {kind:'walk',label:'A quicker way',hl:['s-split'],say:"A third way splits on Q. When Q = 0, only J can change it, so T = J; when Q = 1, only K can change it, so T = K. Together, T = JQ' + KQ."},
  {kind:'turn',label:'Your turn',show:['mine'],say:"Your turn. This copy builds an SR from a T, where you should find T = SQ' + RQ. Notice that the SR rows with S = R = 1 become don't-cares.",turnSay:'You are building a {want} flip-flop from a {have}.'}
 ]},
/* ------------------------------------------------------------------ */
{id:'ex-ms',title:'Hard: master-slave JK with J = K = 1',
 panels:{
  tbl:{label:'J = K = 1, three clock pulses',html:`<div class="table-wrap"><table class="table table--state"><thead><tr><th scope="col">Phase</th><th scope="col" class="sep">CLK</th><th scope="col" class="sep">Master Qm</th><th scope="col">Slave Q</th><th scope="col" class="sep">Action</th></tr></thead><tbody>
<tr data-hl="r0"><td>Start</td><td class="sep">0</td><td class="sep">0</td><td data-hl="qc">0</td><td class="sep">hold</td></tr>
<tr data-hl="r1"><td>Pulse 1 high</td><td class="sep is-1">1</td><td class="sep is-1">1</td><td data-hl="qc">0</td><td class="sep">master sets</td></tr>
<tr data-hl="r2"><td>Pulse 1 falls</td><td class="sep">0</td><td class="sep is-1">1</td><td class="is-1" data-hl="qc">1</td><td class="sep">slave copies</td></tr>
<tr data-hl="r3"><td>Pulse 2 high</td><td class="sep is-1">1</td><td class="sep">0</td><td class="is-1" data-hl="qc">1</td><td class="sep">master resets</td></tr>
<tr data-hl="r4"><td>Pulse 2 falls</td><td class="sep">0</td><td class="sep">0</td><td data-hl="qc">0</td><td class="sep">slave copies</td></tr>
<tr data-hl="r5"><td>Pulse 3 high</td><td class="sep is-1">1</td><td class="sep is-1">1</td><td data-hl="qc">0</td><td class="sep">master sets</td></tr>
<tr data-hl="r6"><td>Pulse 3 falls</td><td class="sep">0</td><td class="sep is-1">1</td><td class="is-1" data-hl="qc">1</td><td class="sep">slave copies</td></tr></tbody></table></div>`},
  why:{label:'Plain JK latch, J = K = 1, clock held high',html:`<p class="bd-eq" data-hl="race">Q: 0 → 1 → 0 → 1 → ... ?</p><p class="bd-note">one flip per loop delay</p>`}
 },
 steps:[
  {kind:'hook',label:'The problem',show:['why'],hl:['race'],say:'A plain level-triggered JK with J = K = 1 keeps toggling while the clock stays high, because each new Q races back round to its own inputs. This is called race-around, and the final value is a gamble.'},
  {kind:'walk',label:'Two halves',show:['tbl'],say:"A master-slave JK fixes it with two latches in a row. The master listens while the clock is high, and the slave copies the master when the clock goes low. The feedback comes from the slave's Q."},
  {kind:'walk',label:'Start',hl:['r0'],say:'Start with the clock low, Qm = 0 and Q = 0. J and K stay at 1 for the whole trace. Let us follow three clock pulses.'},
  {kind:'walk',label:'Pulse 1 high',hl:['r1'],say:'The clock goes high, so the master opens. Q = 0, so only the J side is enabled, and the master sets: Qm = 1. The slave is closed, so Q stays 0.'},
  {kind:'walk',label:'Pulse 1 falls',hl:['r2'],say:'The clock falls. The master closes holding 1, and the slave opens and copies it, so Q = 1. That is one toggle, made at the falling edge.'},
  {kind:'walk',label:'Why no race',hl:['r1','r2'],say:'While the clock was high, Q was frozen at 0 because the slave was closed. So the master saw the same Q the whole time and could change only once.'},
  {kind:'walk',label:'Pulse 2 high',hl:['r3'],say:'Second pulse. Now Q = 1, so only the K side is enabled and the master resets: Qm = 0. Q stays 1 while the clock is high.'},
  {kind:'walk',label:'Pulse 2 falls',hl:['r4'],say:'The clock falls and the slave copies the master, so Q = 0. That is the second toggle.'},
  {kind:'walk',label:'Pulse 3',hl:['r5','r6'],say:'Third pulse: the master sets to Qm = 1 while the clock is high, and the slave copies it when the clock falls, so Q = 1.'},
  {kind:'walk',label:'Answer',hl:['qc'],say:'So Q after the three pulses is 1, 0, 1: exactly one toggle per pulse, each at a falling edge. Qm always runs half a pulse ahead of Q.'},
  {kind:'walk',label:'Check another way',hl:['qc'],say:'Second method: J = K = 1 is the toggle input, and a working flip-flop toggles once per clock pulse. Starting from 0, three toggles give 1, 0, 1, which matches the trace.'}
 ]},
/* ------------------------------------------------------------------ */
{id:'ex-prclr',title:'Hard: preset and clear on a timing diagram',
 panels:{
  pri:{label:'Priority',html:`<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">PR'</th><th scope="col">CLR'</th><th scope="col" class="sep">Q</th></tr></thead><tbody>
<tr data-hl="p-pre"><td>0</td><td>1</td><td class="sep is-1">1 at once</td></tr><tr data-hl="p-clr"><td>1</td><td>0</td><td class="sep">0 at once</td></tr><tr data-hl="p-clk"><td>1</td><td>1</td><td class="sep">D at a rising edge</td></tr><tr data-hl="p-bad"><td>0</td><td>0</td><td class="sep">forbidden</td></tr></tbody></table></div>`},
  ev:{label:'Rising-edge D flip-flop, Q starts at 0',html:`<div class="table-wrap"><table class="table table--state"><thead><tr><th scope="col">Event</th><th scope="col" class="sep">D</th><th scope="col">PR'</th><th scope="col">CLR'</th><th scope="col" class="sep">Q</th><th scope="col">Why</th></tr></thead><tbody>
<tr data-hl="e0"><td>Start</td><td class="sep is-1">1</td><td class="is-1">1</td><td class="is-1">1</td><td class="sep" data-hl="qc">0</td><td>start</td></tr>
<tr data-hl="e1"><td>Edge 1</td><td class="sep is-1">1</td><td class="is-1">1</td><td class="is-1">1</td><td class="sep is-1" data-hl="qc">1</td><td>clocked</td></tr>
<tr data-hl="c0"><td>CLR' falls</td><td class="sep is-1">1</td><td class="is-1">1</td><td>0</td><td class="sep" data-hl="qc">0</td><td>clear</td></tr>
<tr data-hl="c1"><td>CLR' rises</td><td class="sep">0</td><td class="is-1">1</td><td class="is-1">1</td><td class="sep" data-hl="qc">0</td><td>hold</td></tr>
<tr data-hl="e2"><td>Edge 2</td><td class="sep">0</td><td class="is-1">1</td><td class="is-1">1</td><td class="sep" data-hl="qc">0</td><td>clocked</td></tr>
<tr data-hl="p0"><td>PR' falls</td><td class="sep">0</td><td>0</td><td class="is-1">1</td><td class="sep is-1" data-hl="qc">1</td><td>preset</td></tr>
<tr data-hl="e3"><td>Edge 3</td><td class="sep">0</td><td>0</td><td class="is-1">1</td><td class="sep is-1" data-hl="qc">1</td><td>preset wins</td></tr>
<tr data-hl="p1"><td>PR' rises</td><td class="sep">0</td><td class="is-1">1</td><td class="is-1">1</td><td class="sep is-1" data-hl="qc">1</td><td>hold</td></tr>
<tr data-hl="e4"><td>Edge 4</td><td class="sep">0</td><td class="is-1">1</td><td class="is-1">1</td><td class="sep" data-hl="qc">0</td><td>clocked</td></tr>
<tr data-hl="e5"><td>Edge 5</td><td class="sep is-1">1</td><td class="is-1">1</td><td class="is-1">1</td><td class="sep is-1" data-hl="qc">1</td><td>clocked</td></tr></tbody></table></div>`}
 },
 steps:[
  {kind:'hook',label:'The question',show:['pri'],say:'Preset and clear are extra inputs that force Q at once, without waiting for the clock, so they are called asynchronous. Here both are active-low, written PR\' and CLR\', so 0 forces.'},
  {kind:'walk',label:'Priority rule',hl:['p-pre','p-clr','p-clk'],say:"CLR' = 0 forces Q = 0, and PR' = 0 forces Q = 1, straight away. Only when both are 1 does the clock matter, and then a rising edge copies D into Q."},
  {kind:'walk',label:'Edge 1',show:['pri','ev'],hl:['e0','e1'],say:'Trace a rising-edge D flip-flop that starts at Q = 0. At edge 1, PR\' and CLR\' are both 1, so it works normally. D = 1, so Q becomes 1.'},
  {kind:'walk',label:'Clear',hl:['c0','p-clr'],say:"Between edges, CLR' drops to 0. Q falls to 0 straight away, without waiting for any edge."},
  {kind:'walk',label:'Clear released',hl:['c1'],say:"CLR' goes back to 1. Nothing forces Q now and no edge has arrived, so Q stays 0."},
  {kind:'walk',label:'Edge 2',hl:['e2'],say:'At edge 2, D = 0, so Q stays 0.'},
  {kind:'walk',label:'Preset',hl:['p0','p-pre'],say:"Now PR' drops to 0, and Q jumps to 1 at once."},
  {kind:'walk',label:'Edge 3',hl:['e3'],say:"Edge 3 arrives while PR' is still 0. D = 0, but the preset wins over the clock, so Q stays 1. This is the step people most often get wrong."},
  {kind:'walk',label:'Preset released',hl:['p1'],say:"PR' returns to 1. Q keeps its 1 until the next edge."},
  {kind:'walk',label:'Edge 4',hl:['e4'],say:'At edge 4 both control inputs are 1 again and D = 0, so Q becomes 0.'},
  {kind:'walk',label:'Edge 5',hl:['e5'],say:'D rises to 1 before edge 5, so at that edge Q becomes 1.'},
  {kind:'walk',label:'Answer',hl:['qc'],say:"So Q reads 0, 1, 0, 0, 0, 1, 1, 1, 0, 1 down the table. Its clocked changes are at edges 1, 4 and 5, and its forced changes come when CLR' and then PR' fall."},
  {kind:'walk',label:'Check by stretches',hl:['qc','p-pre','p-clr'],say:"Second method: check stretches of time, not events. While CLR' = 0, Q must be 0; while PR' = 0, Q must be 1; elsewhere Q changes only at rising edges, to D. The table obeys all three."},
  {kind:'walk',label:'The forbidden pair',hl:['p-bad'],say:"One case never appears here: PR' and CLR' both 0. That asks for Q = 1 and Q = 0 at the same time, so it is forbidden, like S = R = 1 on a latch."}
 ]},
/* ------------------------------------------------------------------ */
{id:'ex-down',title:'Exam: 3-bit synchronous down counter with JK flip-flops (PYQ 2017 Sem2 Q3c)',
 panels:{
  work:{label:'Worked example',calc:'counter',fixed:true,p:{seq:'7 6 5 4 3 2 1 0',n:'3',ff:'JK',names:'Q'}},
  sd:{label:'State diagram',html:downSD},
  tbl:{label:'Excitation table',html:`<div class="table-wrap"><table class="table table--state"><thead><tr><th scope="col">Q2 Q1 Q0</th><th scope="col">Next</th><th scope="col" class="sep" data-hl="k2">J2 K2</th><th scope="col" class="sep" data-hl="k1">J1 K1</th><th scope="col" class="sep" data-hl="k0">J0 K0</th></tr></thead><tbody>
<tr><td>111</td><td>110</td><td class="sep" data-hl="k2">X 0</td><td class="sep" data-hl="k1">X 0</td><td class="sep" data-hl="k0">X 1</td></tr>
<tr><td>110</td><td>101</td><td class="sep" data-hl="k2">X 0</td><td class="sep" data-hl="k1">X 1</td><td class="sep" data-hl="k0">1 X</td></tr>
<tr><td>101</td><td>100</td><td class="sep" data-hl="k2">X 0</td><td class="sep" data-hl="k1">0 X</td><td class="sep" data-hl="k0">X 1</td></tr>
<tr data-hl="r100"><td>100</td><td>011</td><td class="sep" data-hl="k2">X 1</td><td class="sep" data-hl="k1">1 X</td><td class="sep" data-hl="k0">1 X</td></tr>
<tr><td>011</td><td>010</td><td class="sep" data-hl="k2">0 X</td><td class="sep" data-hl="k1">X 0</td><td class="sep" data-hl="k0">X 1</td></tr>
<tr><td>010</td><td>001</td><td class="sep" data-hl="k2">0 X</td><td class="sep" data-hl="k1">X 1</td><td class="sep" data-hl="k0">1 X</td></tr>
<tr><td>001</td><td>000</td><td class="sep" data-hl="k2">0 X</td><td class="sep" data-hl="k1">0 X</td><td class="sep" data-hl="k0">X 1</td></tr>
<tr data-hl="r000"><td>000</td><td>111</td><td class="sep" data-hl="k2">1 X</td><td class="sep" data-hl="k1">1 X</td><td class="sep" data-hl="k0">1 X</td></tr></tbody></table></div>`},
  chk:{label:'Second method: the toggle rule',html:`<p class="bd-eq" data-hl="t0">Q0 flips every pulse: T0 = 1</p><p class="bd-eq" data-hl="t1">Q1 flips when Q0 = 0: T1 = Q0'</p><p class="bd-eq" data-hl="t2">Q2 flips when Q1 = Q0 = 0: T2 = Q1'Q0'</p><p class="bd-eq" data-hl="tjk">J = K = T for each flip-flop</p><p class="bd-eq" data-hl="spot">100 → 011: 4 − 1 = 3</p>`},
  mine:{label:'Your turn',calc:'counter',p:{seq:'0 1 2 3 4 5 6 7',n:'3',ff:'JK',names:'Q'}}
 },
 steps:[
  {kind:'hook',label:'The question',show:['work'],reveal:0,say:'This is PYQ 2017 Sem2 Q3c. Design a 3-bit binary synchronous down counter using JK flip-flops, and draw its state diagram. Synchronous means all the flip-flops share one clock.'},
  {kind:'walk',label:'State diagram',show:['work','sd'],reveal:0,hl:['ring'],say:'A down counter counts 7, 6, 5, 4, 3, 2, 1, 0 and then wraps back to 7. In the state diagram each circle is a state Q2 Q1 Q0, and each arrow is one clock pulse.'},
  {kind:'walk',label:'State table',show:['work'],reveal:1},
  {kind:'walk',label:'Excitation table',show:['work','tbl'],reveal:1,say:'Now look at each bit before and after every move, and read the JK excitation table: 0 to 0 needs 0X, 0 to 1 needs 1X, 1 to 0 needs X1 and 1 to 1 needs X0.'},
  {kind:'walk',label:'Flip-flop Q2',reveal:2,hl:['k2'],say:"Q2 changes only on the moves 100 to 011 and 000 to 111, the two where Q1 = Q0 = 0. Everywhere else J2 and K2 are 0 or X, so J2 = K2 = Q1'Q0'."},
  {kind:'walk',label:'Flip-flop Q1',reveal:3,hl:['k1'],say:"Q1 changes on every move that starts with Q0 = 0, and holds whenever Q0 = 1. The K-maps give J1 = K1 = Q0'."},
  {kind:'walk',label:'Flip-flop Q0',reveal:4,hl:['k0'],say:'Q0 changes on every single move, so every J0 entry is 1 or X, and so is every K0 entry. So J0 = K0 = 1.'},
  {kind:'walk',label:'Circuit',reveal:5,say:"Wire J0 = K0 = 1, J1 = K1 = Q0', and one AND gate fed by Q1' and Q0' for J2 = K2. All three flip-flops take the same clock."},
  {kind:'walk',label:'Answer',reveal:'all',say:"So J0 = K0 = 1, J1 = K1 = Q0' and J2 = K2 = Q1'Q0', the same as the past-paper answer. There are no unused states, because all 8 three-bit patterns are in the count."},
  {kind:'walk',label:'Check: the toggle rule',show:['work','chk'],reveal:'all',hl:['t0','t1','t2'],say:'Second method: counting down, a bit flips exactly when every bit below it is 0, because it has to borrow. So Q0 always flips, Q1 flips when Q0 = 0, and Q2 flips when Q1 = Q0 = 0.'},
  {kind:'walk',label:'Check: same equations',hl:['tjk'],say:"A JK with J = K acts as a T flip-flop: it toggles when both are 1 and holds when both are 0. So the toggle rule gives J1 = K1 = Q0' and J2 = K2 = Q1'Q0' again."},
  {kind:'walk',label:'Spot check',hl:['spot'],say:'Spot check from 100, which is 4. J2 = K2 = 1, J1 = K1 = 1 and J0 = K0 = 1, so all three bits toggle, giving 011, which is 3. Four minus one is three.'},
  {kind:'turn',label:'Your turn',show:['mine'],say:"Your turn. This copy counts up instead. Compare its equations with the down counter: you should see Q0 and Q1Q0 where the down counter had Q0' and Q1'Q0'.",turnSay:'Your sequence is {seq} with {ff} flip-flops.'}
 ]},
/* ------------------------------------------------------------------ */
{id:'ex-arb',title:'Exam: counter for 2, 3, 5, 0, 7, 1, 4 with JK flip-flops (2008 Sem1 Q9, from the notes)',
 panels:{
  work:{label:'Worked example',calc:'counter',fixed:true,p:{seq:'2 3 5 0 7 1 4',n:'3',ff:'JK',names:'A'}},
  tbl:{label:'Excitation table',html:`<div class="table-wrap"><table class="table table--state"><thead><tr><th scope="col">A B C</th><th scope="col">Next</th><th scope="col" class="sep">JA KA</th><th scope="col" class="sep">JB KB</th><th scope="col" class="sep">JC KC</th></tr></thead><tbody>
<tr data-hl="x0"><td>000</td><td>111</td><td class="sep">1 X</td><td class="sep">1 X</td><td class="sep">1 X</td></tr>
<tr><td>001</td><td>100</td><td class="sep">1 X</td><td class="sep">0 X</td><td class="sep">X 1</td></tr>
<tr><td>010</td><td>011</td><td class="sep">0 X</td><td class="sep">X 0</td><td class="sep">1 X</td></tr>
<tr><td>011</td><td>101</td><td class="sep">1 X</td><td class="sep">X 1</td><td class="sep">X 0</td></tr>
<tr><td>100</td><td>010</td><td class="sep">X 1</td><td class="sep">1 X</td><td class="sep">0 X</td></tr>
<tr><td>101</td><td>000</td><td class="sep">X 1</td><td class="sep">0 X</td><td class="sep">X 1</td></tr>
<tr data-hl="x6"><td>110</td><td>unused</td><td class="sep">X X</td><td class="sep">X X</td><td class="sep">X X</td></tr>
<tr><td>111</td><td>001</td><td class="sep">X 1</td><td class="sep">X 1</td><td class="sep">X 0</td></tr></tbody></table></div>`},
  run:{label:'Second method: run the equations',html:`<div class="table-wrap"><table class="table table--state"><thead><tr><th scope="col">A B C</th><th scope="col" class="sep">JA KA</th><th scope="col" class="sep">JB KB</th><th scope="col" class="sep">JC KC</th><th scope="col" class="sep">Next</th></tr></thead><tbody>
<tr data-hl="g1"><td>010 (2)</td><td class="sep">0 1</td><td class="sep">1 0</td><td class="sep">1 0</td><td class="sep">011 (3)</td></tr>
<tr data-hl="g1"><td>011 (3)</td><td class="sep">1 1</td><td class="sep">0 1</td><td class="sep">1 0</td><td class="sep">101 (5)</td></tr>
<tr data-hl="g2"><td>101 (5)</td><td class="sep">1 1</td><td class="sep">0 1</td><td class="sep">0 1</td><td class="sep">000 (0)</td></tr>
<tr data-hl="g2"><td>000 (0)</td><td class="sep">1 1</td><td class="sep">1 0</td><td class="sep">1 1</td><td class="sep">111 (7)</td></tr>
<tr data-hl="g2"><td>111 (7)</td><td class="sep">1 1</td><td class="sep">0 1</td><td class="sep">0 0</td><td class="sep">001 (1)</td></tr>
<tr data-hl="g2"><td>001 (1)</td><td class="sep">1 1</td><td class="sep">0 1</td><td class="sep">1 1</td><td class="sep">100 (4)</td></tr>
<tr data-hl="g2"><td>100 (4)</td><td class="sep">1 1</td><td class="sep">1 0</td><td class="sep">0 1</td><td class="sep">010 (2)</td></tr>
<tr data-hl="g6"><td>110 (6)</td><td class="sep">0 1</td><td class="sep">1 0</td><td class="sep">0 0</td><td class="sep">010 (2)</td></tr></tbody></table></div>`},
  mine:{label:'Your turn',calc:'counter',p:{seq:'2 3 5 0 7 1 4',n:'3',ff:'T',names:'A'}}
 },
 steps:[
  {kind:'hook',label:'The question',show:['work'],reveal:0,say:'This comes from your notes, 2008 Sem1 Q9, not your past-paper file. Design a synchronous counter with JK flip-flops A, B and C (A is the most significant bit) that repeats 2, 3, 5, 0, 7, 1, 4.'},
  {kind:'walk',label:'How many flip-flops',reveal:0,say:'Seven states need three flip-flops, because two flip-flops make only four patterns. Three make eight, so one pattern, 6, which is 110, is never used.'},
  {kind:'walk',label:'State table',reveal:1,say:"Write each present state with its next state: 010 goes to 011, 011 goes to 101, and the last state, 100, wraps back to 010. State 110 has no next state, so all its inputs are don't-cares."},
  {kind:'walk',label:'Fill the table',show:['work','tbl'],reveal:1,hl:['x0','x6'],say:'Now fill the excitation columns one bit at a time. For example, 000 goes to 111: every bit moves 0 to 1, so each J = 1 and each K = X.'},
  {kind:'walk',label:'JA',reveal:2,say:"JA is 1 in rows 0, 1 and 3, 0 in row 2, and X wherever A is already 1. The groups C and B' cover all three 1s but not row 2, so JA = C + B'."},
  {kind:'walk',label:'KA',reveal:2,say:'KA is 1 in rows 4, 5 and 7, the only rows where A starts at 1, and X in every other row. With no 0s to avoid, KA = 1.'},
  {kind:'walk',label:'B',reveal:3,say:"For B, JB is 1 in rows 0 and 4 and 0 in rows 1 and 5, so JB = C'. KB is 1 in rows 3 and 7 and 0 in row 2, so KB = C."},
  {kind:'walk',label:'C',reveal:4,say:"For C, JC is 1 in rows 0 and 2 and 0 in row 4, so JC = A'. KC is 1 in rows 1 and 5 and 0 in rows 3 and 7, so KC = B'."},
  {kind:'walk',label:'The unused state',reveal:5,say:"Now put 110 into the equations. JA = 0 + 0 = 0 and KA = 1, so A resets, and JB = 1 and KB = 0, so B sets."},
  {kind:'walk',label:'Where 110 goes',reveal:5,say:'JC = 0 and KC = 0, so C holds 0. So 110 goes to 010, which is 2.'},
  {kind:'walk',label:'Self-starting',reveal:5,say:'State 2 is in the cycle, so even if the counter powers up in 110, it joins the count after one pulse. A counter like that is called self-starting.'},
  {kind:'walk',label:'Circuit',reveal:6},
  {kind:'walk',label:'Answer',reveal:'all',say:"So JA = C + B', KA = 1, JB = C', KB = C, JC = A' and KC = B'. The unused state 110 goes to 010, so the counter is self-starting."},
  {kind:'walk',label:'Check: first moves',show:['work','run'],reveal:'all',hl:['g1'],say:'Second method: run the equations once round the cycle. From 010, A resets, B sets and C sets, giving 011, which is 3. From 011, A toggles to 1, B resets and C sets, giving 101, which is 5.'},
  {kind:'walk',label:'Check: the rest',hl:['g2'],say:'From 101 you get 000, from 000 you get 111, from 111 you get 001, from 001 you get 100, and from 100 you get 010 again. That is 0, 7, 1, 4 and back to 2.'},
  {kind:'walk',label:'Check: state 6',hl:['g6'],say:'The last row repeats the unused state by the same method: 110 goes to 010. Both methods give the same equations, the same cycle and the same escape route.'},
  {kind:'turn',label:'Your turn',show:['mine'],say:'Your turn. This copy keeps the same sequence with T flip-flops. Compare how many gates it needs, then switch to D, or type your own order of states.',turnSay:'Your sequence is {seq} with {ff} flip-flops.'}
 ]},
/* ------------------------------------------------------------------ */
{id:'ex-pyq2018',title:'Exam: JK equations, unused states and the full state diagram (PYQ 2018 Sem1 Q6)',
 panels:{
  work:{label:'Worked example',calc:'counter',fixed:true,p:{seq:'1 2 5 7 6',n:'3',ff:'JK',names:'A'}},
  st:{label:'Assumed state table (Diagram 4 is missing)',html:`<div class="table-wrap"><table class="table table--state"><thead><tr><th scope="col">A B C</th><th scope="col">Next</th><th scope="col" class="sep">JA KA</th><th scope="col" class="sep">JB KB</th><th scope="col" class="sep">JC KC</th></tr></thead><tbody>
<tr><td>001</td><td>010</td><td class="sep">0 X</td><td class="sep">1 X</td><td class="sep">X 1</td></tr>
<tr data-hl="x2"><td>010</td><td>101</td><td class="sep">1 X</td><td class="sep">X 1</td><td class="sep">1 X</td></tr>
<tr><td>101</td><td>111</td><td class="sep">X 0</td><td class="sep">1 X</td><td class="sep">X 0</td></tr>
<tr><td>111</td><td>110</td><td class="sep">X 0</td><td class="sep">X 0</td><td class="sep">X 1</td></tr>
<tr><td>110</td><td>001</td><td class="sep">X 1</td><td class="sep">X 1</td><td class="sep">1 X</td></tr>
<tr data-hl="xu"><td>000</td><td>unused</td><td class="sep">X X</td><td class="sep">X X</td><td class="sep">X X</td></tr>
<tr data-hl="xu"><td>011</td><td>unused</td><td class="sep">X X</td><td class="sep">X X</td><td class="sep">X X</td></tr>
<tr data-hl="xu"><td>100</td><td>unused</td><td class="sep">X X</td><td class="sep">X X</td><td class="sep">X X</td></tr></tbody></table></div>`},
  sd:{label:'Full state diagram',html:q6SD},
  sub:{label:"Second method: JA = KA = C', JB = 1, KB = C', JC = 1, KC = A' + B",html:`<div class="table-wrap"><table class="table table--state"><thead><tr><th scope="col">A B C</th><th scope="col" class="sep">JA KA</th><th scope="col" class="sep">JB KB</th><th scope="col" class="sep">JC KC</th><th scope="col" class="sep">Next</th></tr></thead><tbody>
<tr data-hl="h1"><td>001</td><td class="sep">0 0</td><td class="sep">1 0</td><td class="sep">1 1</td><td class="sep">010</td></tr>
<tr data-hl="h1"><td>010</td><td class="sep">1 1</td><td class="sep">1 1</td><td class="sep">1 1</td><td class="sep">101</td></tr>
<tr data-hl="h2"><td>101</td><td class="sep">0 0</td><td class="sep">1 0</td><td class="sep">1 0</td><td class="sep">111</td></tr>
<tr data-hl="h2"><td>111</td><td class="sep">0 0</td><td class="sep">1 0</td><td class="sep">1 1</td><td class="sep">110</td></tr>
<tr data-hl="h2"><td>110</td><td class="sep">1 1</td><td class="sep">1 1</td><td class="sep">1 1</td><td class="sep">001</td></tr>
<tr data-hl="u0"><td>000</td><td class="sep">1 1</td><td class="sep">1 1</td><td class="sep">1 1</td><td class="sep">111</td></tr>
<tr data-hl="u3"><td>011</td><td class="sep">0 0</td><td class="sep">1 0</td><td class="sep">1 1</td><td class="sep">010</td></tr>
<tr data-hl="u4"><td>100</td><td class="sep">1 1</td><td class="sep">1 1</td><td class="sep">1 0</td><td class="sep">011</td></tr></tbody></table></div>`},
  mine:{label:'Your turn',calc:'counter',p:{seq:'1 2 5 7 6',n:'3',ff:'T',names:'A'}}
 },
 steps:[
  {kind:'hook',label:'The question',show:['work'],reveal:0,say:'This is PYQ 2018 Sem1 Q6. From the state table in Diagram 4, find the JK equations, then the next states of the unused states 000, 011 and 100, and then draw the full state diagram.'},
  {kind:'walk',label:'The missing table',reveal:0,say:'Diagram 4 is missing from our copy, so we assume the cycle 001, 010, 101, 111, 110 and back to 001. It leaves exactly 000, 011 and 100 unused, the three states the question names.'},
  {kind:'walk',label:'State table',reveal:1,say:"Write each move: 001 to 010, 010 to 101, 101 to 111, 111 to 110, and 110 back to 001. The three unused states become don't-cares on every K-map."},
  {kind:'walk',label:'Excitation columns',show:['work','st'],reveal:1,hl:['x2','xu'],say:'Fill the JK columns from the excitation table. For example, 010 to 101: A goes 0 to 1, so 1X; B goes 1 to 0, so X1; C goes 0 to 1, so 1X.'},
  {kind:'walk',label:'Flip-flop A',reveal:2,say:"JA is 1 in row 2 and 0 in row 1. KA is 1 in row 6 and 0 in rows 5 and 7. Both fit the group C', the four cells with C = 0, so JA = KA = C'."},
  {kind:'walk',label:'Flip-flop B',reveal:3,say:"JB is 1 in rows 1 and 5 and never 0, so JB = 1. KB is 1 in rows 2 and 6 and 0 in row 7, so KB = C'."},
  {kind:'walk',label:'Flip-flop C',reveal:4,say:"JC is 1 in rows 2 and 6 and never 0, so JC = 1. KC is 1 in rows 1 and 7 and 0 in row 5, so KC = A' + B, which keeps row 5, 101, at 0."},
  {kind:'walk',label:'Part b: 000',show:['work','sub'],reveal:5,hl:['u0'],say:'Part b: put each unused state into the equations. In 000, C = 0, so A, B and C all get J = K = 1 and all three toggle. So 000 goes to 111.'},
  {kind:'walk',label:'Part b: 011',hl:['u3'],say:'In 011, A gets J = K = 0 and holds 0, and B gets J = 1, K = 0 and stays 1. C gets J = K = 1 and toggles to 0, so 011 goes to 010.'},
  {kind:'walk',label:'Part b: 100',hl:['u4'],say:'In 100, A and B both get J = K = 1, so A falls to 0 and B rises to 1. C gets J = 1 and K = 0 + 0 = 0 and sets, so 100 goes to 011.'},
  {kind:'walk',label:'Self-starting',reveal:5,hl:['u3','u4'],say:'From 100 the counter reaches 011 and then 010, which is in the cycle, and 000 goes straight to 111. Every unused state finds its way into the count, so the counter is self-starting.'},
  {kind:'walk',label:'Part c: the diagram',show:['work','sd'],reveal:5,hl:['ring'],say:'Part c: draw all 8 states. The five-state ring is the count, and each arrow is one clock pulse.'},
  {kind:'walk',label:'Part c: unused states',hl:['unused','a-000','a-100','a-011'],say:'The three unused states sit outside the ring with one arrow each: 000 to 111, 100 to 011, and 011 to 010.'},
  {kind:'walk',label:'Answer',reveal:'all',say:"So JA = KA = C', JB = 1, KB = C', JC = 1 and KC = A' + B. The unused states go 000 to 111, 011 to 010 and 100 to 011."},
  {kind:'walk',label:'Check: first moves',show:['work','sub'],reveal:'all',hl:['h1'],say:'Second method: substitute every cycle state by hand. From 001, A holds, B sets and C toggles to 0, giving 010. From 010, A, B and C all toggle, giving 101.'},
  {kind:'walk',label:'Check: the rest',hl:['h2'],say:'From 101, A holds 1, B sets and C sets, giving 111. From 111, C toggles to 0, giving 110. From 110 all three toggle, giving 001, so the cycle closes.'},
  {kind:'turn',label:'Your turn',show:['mine'],say:'Your turn. This copy uses T flip-flops for the same five states. Check whether the unused states still lead back into the count, then try a cycle of your own.',turnSay:'Your sequence is {seq} with {ff} flip-flops.'}
 ]}
]});
})();
