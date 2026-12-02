/* Module 6B lesson, part 6: race-around, the master-slave JK flip-flop, asynchronous preset and clear,
   and reading and drawing timing diagrams.
   Format: see DESIGN.md, "Teacher-led lessons". Every bubble is 1 to 3 full sentences, 40 words or fewer. */
NG.lesson('m6b',{order:6,concepts:[

/* ------------------------------------------------------------------ */
{id:'race-around',title:'The race-around condition',
 panels:{
  lvl:{label:'JK latch: Q and Q\' fed back',html:`<svg class="dg" viewBox="0 0 380 190" role="img" aria-label="A level-triggered JK latch. J, the clock and the fed-back Q' enter the top AND gate, which drives S of an SR latch. K, the clock and the fed-back Q enter the bottom AND gate, which drives R.">
<g data-hl="g-en"><path class="dg-wire" d="M40 95H90V62H122"/><path class="dg-wire" d="M90 95V128H122"/><circle class="dg-node" cx="90" cy="95" r="4.5"/><text x="34" y="100" text-anchor="end">CLK</text></g>
<path class="dg-wire" d="M40 50H122"/><text x="34" y="55" text-anchor="end">J</text><path class="dg-wire" d="M40 140H122"/><text x="34" y="145" text-anchor="end">K</text>
<g data-hl="g-gates"><path class="dg-part" d="M120 26H150A24 24 0 0 1 150 74H120Z"/><path class="dg-part" d="M120 116H150A24 24 0 0 1 150 164H120Z"/></g>
<path class="dg-wire" d="M174 50H220"/><path class="dg-wire" d="M174 140H220"/>
<rect class="dg-part" x="220" y="30" width="80" height="130"/><text x="260" y="92" text-anchor="middle">SR</text><text class="dg-small" x="260" y="110" text-anchor="middle">latch</text>
<text class="dg-small" x="228" y="55">S</text><text class="dg-small" x="228" y="145">R</text>
<path class="dg-wire" d="M300 50H350"/><text x="356" y="55">Q</text><path class="dg-wire" d="M300 140H320"/><text class="dg-small" x="306" y="132">Q'</text>
<g data-hl="g-fb"><path class="dg-wire" d="M330 50V180H100V152H122"/><circle class="dg-node" cx="330" cy="50" r="4.5"/><path class="dg-wire" d="M320 140V12H100V38H122"/></g></svg>`},
  race:{label:'J = K = 1: pulse width in loop delays',lab:{model:'race',in:[{id:'J'},{id:'K'},{id:'Q',label:'Q before'},{id:'w',label:'Pulse width',kind:'digit',plain:true,min:0,max:6}],
    read:['J = {J}, K = {K}, Q before = {Q}, pulse = {w} loop delays','{note}','Q when the clock falls = {Qn}'],
    table:{key:'m',title:'Show all 8 input rows',cols:[{k:'J'},{k:'K'},{k:'Q'},{k:'toggles',h:'Toggles',sep:true},{k:'Qn',h:'Q at the end'}]}},
   fig:`<svg class="dg" viewBox="0 0 380 165" role="img" aria-label="Clock pulse and output Q for a JK latch with J = K = 1 starting at Q = 0. Q toggles once per loop delay while the clock is high. A highlighted line marks where the pulse ends.">
<path class="dg-wire" d="M40 45H70V20H358"/><text x="34" y="40" text-anchor="end">CLK</text>
<path class="dg-wire" d="M40 100H118V70H166V100H214V70H262V100H310V70H358V100"/><text x="34" y="90" text-anchor="end">Q</text>
<path class="dg-wire" data-sig="t1" d="M118 14V112"/><path class="dg-wire" data-sig="t2" d="M166 14V112"/><path class="dg-wire" data-sig="t3" d="M214 14V112"/>
<path class="dg-wire" data-sig="t4" d="M262 14V112"/><path class="dg-wire" data-sig="t5" d="M310 14V112"/><path class="dg-wire" data-sig="t6" d="M358 14V112"/>
<text class="dg-small" x="118" y="130" text-anchor="middle">1</text><text class="dg-small" x="166" y="130" text-anchor="middle">2</text><text class="dg-small" x="214" y="130" text-anchor="middle">3</text>
<text class="dg-small" x="262" y="130" text-anchor="middle">4</text><text class="dg-small" x="310" y="130" text-anchor="middle">5</text><text class="dg-small" x="358" y="130" text-anchor="middle">6</text>
<text x="40" y="158" data-val="toggles" data-pre="toggles = "></text><text x="220" y="158" data-val="Qn" data-pre="Q at the end = "></text></svg>`},
  cures:{label:'Condition and cures',html:`<p class="bd-eq" data-hl="cond">J = K = 1, level-triggered, t<sub>pw</sub> &gt; t<sub>pd</sub></p><p class="bd-note">t<sub>pw</sub>: pulse width; t<sub>pd</sub>: loop delay</p>
<ol class="bd-steps"><li data-hl="cu1">Edge triggering</li><li data-hl="cu2">Master-slave flip-flop</li><li data-hl="cu3">t<sub>pw</sub> &lt; t<sub>pd</sub> (impractical)</li></ol>`}
 },
 rule:[['Race-around','Q toggles again and again during one clock pulse'],['Needs','J = K = 1, a level-triggered JK, a long pulse'],['Condition','pulse width tpw longer than loop delay tpd'],
   ['Result','Q ends at an unpredictable value'],['Cure 1','edge triggering'],['Cure 2','master-slave flip-flop'],['Cure 3','pulse narrower than the loop delay (impractical)']],
 more:[['Even or odd','an even number of toggles leaves Q where it started'],['T latch','races too with T = 1, since it is a JK with J = K'],
   ['Propagation delay','time for a change to pass through gates: a few nanoseconds'],['SR and D latches','no race: they never ask the output to toggle']],
 alt:['Imagine a ball that bounces every time it lands, on a floor that stays springy for as long as a button is held. Hold the button long and it bounces many times.',
   'Where the ball is when you let go is anyone\'s guess. An edge-triggered flip-flop lets the floor be springy for one instant only, so it bounces exactly once.'],
 react:[{when:{w:0},say:'The clock has not gone high yet, so nothing has happened. Q is still {Q}.'},
   {when:{J:1,K:1,w:1},say:'Only one trip round the loop fits inside the pulse, so Q toggles once, cleanly, to {Qn}. That is what a working flip-flop should do.'},
   {when:{J:1,K:1},say:'The pulse lasts {w} loop delays, so Q toggles {toggles} times and is left at {Qn}. Change the width by one and the final value flips.'},
   {say:'J and K are not both 1, so after one change the gates keep asking for the same value. Q settles at {Qn}, whatever the pulse width.'}],
 steps:[
  {kind:'hook',show:['race'],set:{J:1,K:1,Q:0,w:1},say:'Picture a switch wired so that every time it flips, it presses itself again. Hold your finger on it and the light flickers on, off, on, off. A JK latch with J = K = 1 can do exactly that.'},
  {kind:'idea',show:['lvl'],hl:['g-fb'],say:'Remember that J = K = 1 means toggle: the output flips to its opposite. In a JK built from a latch, Q and Q\' are fed back to the input gates, so the gates always know the present state.'},
  {kind:'idea',hl:['g-en'],say:'A latch is level-triggered: it acts for the whole time its enable, here the clock, stays high, not just at one instant. So the gates keep listening for as long as the clock pulse lasts.'},
  {kind:'see',label:'Follow the loop',hl:['g-fb','g-gates'],say:'Now follow the loop. The clock goes high and Q toggles from 0 to 1. The new Q travels back round the feedback wires, and the clock is still high, so the gates see toggle again.'},
  {kind:'see',label:'Again and again',hl:['g-fb'],say:'After one more trip round the loop Q flips back to 0, then to 1 again. Each trip takes one propagation delay, the small time a change needs to pass through the gates.'},
  {kind:'idea',label:'Race-around',say:'This repeated toggling during a single clock pulse is called the race-around condition. When the clock finally falls, Q stops at whatever value it happened to reach, so the result is unpredictable.'},
  {kind:'see',label:'Five loop delays',show:['race'],set:{J:1,K:1,Q:0,w:5},say:'Watch the board. The pulse lasts five loop delays, so Q toggles five times and ends at 1. One loop delay longer, and it would end at 0 instead.'},
  {kind:'try',label:'Try the pulse width',set:{J:1,K:1,Q:0,w:1},say:'Your turn. Change the pulse width with the stepper, and switch J and K too. Count the toggles, and notice which widths leave Q at 0 and which leave it at 1.'},
  {kind:'cases',label:'Condition 1: J = K = 1',set:{J:1,K:0,Q:0,w:4},say:'Race-around needs three things at once. First, J = K = 1. With any other inputs the latch sets, resets or holds, and doing that again changes nothing, so it settles after one change.'},
  {kind:'cases',label:'Condition 2: level-triggered',say:'Second, the flip-flop must be level-triggered, acting for the whole high level of the clock. An edge-triggered flip-flop acts only at the instant the clock changes, so it toggles once.'},
  {kind:'cases',label:'Condition 3: pulse longer than the delay',show:['race','cures'],set:{J:1,K:1,Q:0,w:3},hl:['cond'],say:'Third, the clock pulse must last longer than one trip round the loop. In symbols, t pw is greater than t pd, where t pw is the pulse width and t pd the propagation delay.'},
  {kind:'idea',label:'Three cures',hl:['cu1','cu2','cu3'],say:'There are three ways to stop it. Each one breaks the condition, so that the output toggles exactly once per clock pulse.'},
  {kind:'cases',label:'Cure 1: edge triggering',hl:['cu1'],say:'Cure one is edge triggering. The flip-flop samples its inputs only at the instant the clock changes, which is far shorter than the loop delay, so the new Q arrives too late to act again.'},
  {kind:'cases',label:'Cure 2: master-slave',hl:['cu2'],say:'Cure two is a master-slave flip-flop: two latches with opposite clocks. The feedback comes from the second latch, which is frozen while the first one listens. That is the next concept.'},
  {kind:'cases',label:'Cure 3: a very narrow pulse',set:{J:1,K:1,Q:0,w:1},hl:['cu3'],say:'Cure three is a clock pulse narrower than the loop delay, so it ends before the new Q gets round. It works in theory, but gate delays are tiny and vary, so it is impractical.'},
  {kind:'tip',tip:{tag:'trap',note:'WRONG WAY: an edge-triggered JK with J = K = 1 races. RIGHT WAY: only a level-triggered JK latch races.',for:'cu1'},say:'A common trap: race-around belongs to level-triggered JK latches only. Edge-triggered and master-slave JK flip-flops toggle exactly once per clock, even with J = K = 1.'},
  {kind:'tip',tip:{tag:'insight',note:'A T latch with T = 1 races too: it is a JK with J = K.',for:'cond'},say:'The same happens to a T flip-flop built as a latch, because it is a JK with J and K tied together. With T = 1 and a long pulse, it races around too.'},
  {kind:'rule',show:['rule'],say:'Here is race-around on one card: what it is, the three things it needs, and the three cures.'},
  {kind:'check',show:['cures'],ask:{opts:['A level-triggered JK latch','A negative-edge JK flip-flop','A master-slave JK flip-flop'],a:0,why:['Right. Its gates listen for the whole high level, so with J = K = 1 the fed-back Q keeps toggling it.','Tempting, because J = K = 1 sounds dangerous. But it acts only at the falling instant, so it toggles once.','Tempting, because it contains latches. But its feedback comes from the frozen slave, so the master changes only once per pulse.']},
    say:'Quick check. With J = K = 1 and a wide clock pulse, which one suffers race-around?'},
  {kind:'check',show:['race'],ask:{opts:['Q = 0','Q = 1'],a:0,why:['Yes. Four toggles take Q through 1, 0, 1 and back to 0. An even number of flips ends where it started.','Tempting, because one toggle from 0 gives 1. But the latch keeps toggling for four loop delays, and an even count ends where it began.']},
    say:'A JK latch has J = K = 1, starts at Q = 0, and its clock pulse lasts exactly four loop delays. What is Q when the pulse ends?'},
  {kind:'more',show:['more'],say:'A few extra facts are on the board, including which other latches can and cannot race.'}
 ]},

/* ------------------------------------------------------------------ */
{id:'master-slave',title:'Master-slave JK flip-flop',
 panels:{
  ms:{label:'Master-slave JK',lab:{model:'msjk',in:[{id:'J'},{id:'K'},{id:'Q',label:'Q before'}],
    read:['J K = {J}{K}, Q before = {Q}: {mode}','{mnote}','{snote}'],
    table:{key:'m',title:'Show all 8 rows',cols:[{k:'J'},{k:'K'},{k:'Q'},{k:'Qm',h:'Master',sep:true},{k:'Qn',h:'Q after the fall'},{k:'mode'}]},
    steps:[{label:'Before the pulse',sig:[]},{label:'Clock high: master follows J and K',sig:['Qm','mnote']},{label:'Clock falls: slave copies master',sig:['Qn','snote']}]},
   fig:`<svg class="dg" viewBox="0 0 380 200" role="img" aria-label="Master-slave JK flip-flop. J and K enter the master latch, enabled while the clock is 1. The master's output Qm drives the slave latch, enabled while the clock is 0 through a NOT gate. The slave's output Q is fed back to the master.">
<path class="dg-wire" data-sig="J" d="M40 55H100"/><text x="34" y="60" text-anchor="end">J</text><path class="dg-wire" data-sig="K" d="M40 105H100"/><text x="34" y="110" text-anchor="end">K</text>
<g data-hl="g-master"><rect class="dg-part" x="100" y="30" width="80" height="100"/><text x="140" y="74" text-anchor="middle">Master</text><text class="dg-small" x="140" y="96" text-anchor="middle">on CLK = 1</text></g>
<path class="dg-wire" data-sig="Qm" d="M180 55H230"/><text class="dg-small" x="205" y="48" text-anchor="middle">Qm</text><path class="dg-wire" d="M180 105H230"/>
<g data-hl="g-slave"><rect class="dg-part" x="230" y="30" width="80" height="100"/><text x="270" y="74" text-anchor="middle">Slave</text><text class="dg-small" x="270" y="96" text-anchor="middle">on CLK = 0</text></g>
<path class="dg-wire" data-sig="Qn" d="M310 55H358"/><text x="362" y="60">Q</text><path class="dg-wire" d="M310 105H358"/><text x="362" y="110">Q'</text>
<g data-hl="w-fb"><path class="dg-wire" data-sig="Q" d="M335 55V18H140V30"/><circle class="dg-node" cx="335" cy="55" r="4.5"/><text class="dg-small" x="238" y="13" text-anchor="middle">feedback: Q</text></g>
<g data-hl="g-clk"><path class="dg-wire" d="M40 165H190"/><path class="dg-wire" d="M140 165V130"/><circle class="dg-node" cx="140" cy="165" r="4.5"/><text x="34" y="170" text-anchor="end">CLK</text>
<path class="dg-part" d="M190 155L210 165L190 175Z"/><circle class="dg-part" cx="214" cy="165" r="4"/><path class="dg-wire" d="M218 165H270V130"/></g>
<text class="dg-small" x="205" y="148" text-anchor="middle" data-val="Qm" data-pre="Qm = "></text><text class="dg-small" x="334" y="85" text-anchor="middle" data-val="Qn" data-pre="Q = "></text></svg>`},
  phases:{label:'One clock pulse, phase by phase',html:`<div class="table-wrap"><table class="table table--compare"><thead><tr><th scope="col">Phase</th><th scope="col">Master</th><th scope="col">Slave</th><th scope="col">Q</th></tr></thead><tbody>
<tr data-hl="ph1"><th scope="row">Clock rises</th><td>opens: reads J, K, Q</td><td>closes</td><td>unchanged</td></tr>
<tr data-hl="ph2"><th scope="row">Clock high</th><td>settles once</td><td>frozen</td><td>unchanged</td></tr>
<tr data-hl="ph3"><th scope="row">Clock falls</th><td>closes: Qm frozen</td><td>opens: copies Qm</td><td>changes to Qm</td></tr>
<tr data-hl="ph0"><th scope="row">Clock low</th><td>frozen</td><td>open, input steady</td><td>steady</td></tr></tbody></table></div>`},
  trace:{label:'J = K = 1 for three pulses',html:`<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">Moment</th><th scope="col" class="sep">Qm</th><th scope="col">Q</th></tr></thead><tbody>
<tr><td>start, clock low</td><td class="sep">0</td><td>0</td></tr>
<tr data-hl="tr"><td>rise 1</td><td class="sep is-1">1</td><td>0</td></tr><tr data-hl="tf"><td>fall 1</td><td class="sep is-1">1</td><td class="is-1">1</td></tr>
<tr data-hl="tr"><td>rise 2</td><td class="sep">0</td><td class="is-1">1</td></tr><tr data-hl="tf"><td>fall 2</td><td class="sep">0</td><td>0</td></tr>
<tr data-hl="tr"><td>rise 3</td><td class="sep is-1">1</td><td>0</td></tr><tr data-hl="tf"><td>fall 3</td><td class="sep is-1">1</td><td class="is-1">1</td></tr></tbody></table></div>`}
 },
 rule:[['Built from','two latches in a row: master, then slave'],['Clocks','master on CLK = 1, slave on CLK = 0 through a NOT gate'],
   ['Clock high','master follows J and K, using the slave\'s Q'],['Clock high','slave frozen, so Q is unchanged'],['Clock falls','slave copies the master: Q = Qm'],
   ['Clock low','master frozen, Q steady'],['Output changes','once per pulse, at the falling edge'],['Feedback','from the slave, so no race-around'],['J and K','hold them steady while the clock is high']],
 more:[['Ones catching','a short glitch on J or K while high is kept'],['Pulse-triggered','another name: inputs are read over the whole high level'],
   ['Edge-triggered D','two D latches with opposite enables work the same way'],['Symbol','drawn like a negative-edge flip-flop']],
 alt:['Think of a relay race. The first runner takes the baton while the whistle is held, and the second runner may only take it from her once the whistle stops.',
   'The baton moves forward once per whistle, never twice, because the second runner never hands anything back while the first is still running.'],
 react:[{when:{mode:'toggle'},say:'J = K = 1 is toggle. While the clock is high the master flips to {Qm}, using the frozen Q = {Q}. When the clock falls, the slave copies it, so Q = {Qn}.'},
   {when:{mode:'set'},say:'J = 1 and K = 0 is set. The master becomes 1 while the clock is high, and the slave copies that 1 when the clock falls.'},
   {when:{mode:'reset'},say:'J = 0 and K = 1 is reset. The master becomes 0 while the clock is high, and the slave copies that 0 when the clock falls.'},
   {when:{mode:'hold'},say:'J = K = 0 is hold. The master keeps {Qm}, the same as Q, so the falling edge copies the same value and nothing visibly changes.'}],
 steps:[
  {kind:'hook',show:['ms'],set:{J:1,K:1,Q:0},stage:0,say:'Think of a canal lock with two gates. Water never rushes straight through, because one gate opens only while the other is shut. A master-slave flip-flop moves a bit through two latches in the same way.'},
  {kind:'idea',hl:['g-master','g-slave'],say:'A master-slave flip-flop is two latches in a row. The first, the master, takes in J and K. The second, the slave, drives the output Q.'},
  {kind:'idea',hl:['g-clk'],say:'Their clocks are opposite, because a NOT gate sits on the slave\'s clock. So the master is open, or enabled, while the clock is high, and the slave is open while the clock is low. They are never open together.'},
  {kind:'idea',hl:['w-fb'],say:'One wire decides everything: the feedback to the master\'s gates comes from the slave\'s output Q, not from the master itself. Keep an eye on that wire.'},
  {kind:'see',label:'Before the pulse',stage:0,say:'Let us step through one clock pulse with J = K = 1 and Q = 0. Before the pulse the clock is low: the master is shut and holding, and the slave simply shows Q = 0.'},
  {kind:'see',label:'Clock is high: master follows',stage:1,hl:['g-master'],say:'The clock goes high, so the master opens and reads J, K and the fed-back Q = 0. Toggling a 0 gives 1, so the master becomes 1. The slave is shut, so Q still shows 0.'},
  {kind:'see',label:'Why the master stops',stage:1,hl:['w-fb'],say:'While the clock is high, could the master toggle again? No. Its feedback comes from the slave, which is frozen at Q = 0, so the master keeps seeing the same thing and stays at 1.'},
  {kind:'see',label:'Clock falls: slave copies',stage:2,hl:['g-slave'],say:'Now the clock falls. The master shuts, freezing its 1, and the slave opens and copies it, so Q becomes 1. This falling edge is the only moment the output changes.'},
  {kind:'see',label:'Clock low again',say:'While the clock stays low, the master is shut, so the slave\'s input is steady and Q stays at 1. The flip-flop changed exactly once in the whole pulse.'},
  {kind:'see',label:'Watch a whole pulse',set:{J:1,K:1,Q:1},anim:true,say:'Watch a whole pulse again, now starting from Q = 1. The master goes to 0 while the clock is high, and the slave copies that 0 when the clock falls.'},
  {kind:'try',label:'Try the master-slave',set:{J:1,K:0,Q:0},say:'Your turn. Set J, K and Q, then use the stage buttons under the circuit to step through the pulse. Check that Q changes only at the last stage, when the clock falls.'},
  {kind:'cases',label:'Phase 1: clock rises',show:['phases'],hl:['ph1'],say:'Here is the story as a table, one phase per row. When the clock rises, the master opens and reads J, K and Q, and the slave closes. Q does not change.'},
  {kind:'cases',label:'Phase 2: clock is high',hl:['ph2'],say:'While the clock is high, the master settles to its new value just once, because its feedback comes from the frozen slave. Q still does not change.'},
  {kind:'cases',label:'Phase 3: clock falls',hl:['ph3'],say:'When the clock falls, the master closes and freezes, and the slave opens and copies it. This is the moment Q changes.'},
  {kind:'cases',label:'Phase 4: clock is low',hl:['ph0'],say:'While the clock is low, the master is closed, so nothing reaching the slave changes. Q stays steady until the next falling edge.'},
  {kind:'see',label:'Three pulses with J = K = 1',show:['trace'],hl:['tf'],say:'Hold J = K = 1 for three pulses. Q goes 0, 1, 0, 1: one toggle per pulse, each at a falling edge. The master is always half a cycle ahead of Q.'},
  {kind:'tip',show:['phases','trace'],tip:{tag:'insight',note:'Master-slave output changes when the slave opens: the falling edge, with the master on clock high.',for:'ph3'},say:'Exams ask when a master-slave output changes. The answer is when the slave is enabled. With the master on clock high, that is the falling edge, so it behaves like a negative-edge flip-flop.'},
  {kind:'tip',tip:{tag:'trap',note:'Hold J and K steady while the clock is high, or a glitch is kept (ones catching).',for:'ph2'},say:'One catch: the master is a latch, open for the whole high level. A brief glitch on J while Q = 0 sets it, and it cannot undo that within the pulse. This is called ones catching.'},
  {kind:'tip',tip:{tag:'hook',note:'The master listens while the clock is high; the slave speaks when it falls.',for:'ph1'},say:'An easy way to remember it: the master listens while the clock is high, and the slave speaks when the clock falls.'},
  {kind:'rule',show:['rule'],say:'Here is the master-slave flip-flop on one card: how it is built, what each phase does, and the one rule it asks of you.'},
  {kind:'check',show:['ms'],ask:{opts:['When the clock falls','When the clock rises','Whenever J or K changes while the clock is high'],a:0,why:['Right. The slave opens when the clock falls and copies the master, so that is the only moment Q changes.','Tempting, because the master acts when the clock rises. But the slave is shut then, so Q does not move yet.','Tempting, because the master is a latch while the clock is high. But the slave is shut, so Q cannot change then.']},
    say:'Quick check. In a master-slave JK with the master enabled on clock high, when does the output Q change?'},
  {kind:'check',ask:{opts:['Its feedback comes from the slave, which is frozen while the master listens','Its clock pulse is shorter than the gate delay','It ignores J and K when both are 1'],a:0,why:['Yes. The master only ever sees the old Q, so it changes once and then waits.','Tempting, because that is one cure. But a master-slave flip-flop works with an ordinary wide pulse.','Tempting, but J = K = 1 still toggles. It just toggles exactly once per pulse.']},
    say:'Why does a master-slave JK not race around when J = K = 1?'},
  {kind:'more',show:['more'],say:'A few more facts are on the board, including the other name for this flip-flop and how its symbol is drawn.'}
 ]},

/* ------------------------------------------------------------------ */
{id:'preset-clear',title:'Asynchronous preset and clear',
 panels:{
  pc:{label:'D flip-flop with PR\' and CLR\'',lab:{model:'pcff',in:[{id:'PRb',label:'PR\'',v:1},{id:'CLRb',label:'CLR\'',v:1},{id:'D'},{id:'Q',label:'Q before'},{id:'C',label:'Clock edge'}],
    read:['PR\' = {PRb}, CLR\' = {CLRb}: {mode}','{note}','Q = {Qn}, Q\' = {Qbn}'],
    table:{key:'Case',title:'Show the five cases',rows:[{set:{PRb:0,CLRb:1},label:'Preset'},{set:{PRb:1,CLRb:0},label:'Clear'},{set:{PRb:0,CLRb:0},label:'Both'},{set:{PRb:1,CLRb:1,C:1},label:'Edge'},{set:{PRb:1,CLRb:1,C:0},label:'No edge'}],
      cols:[{k:'PRb',h:'PR\''},{k:'CLRb',h:'CLR\''},{k:'C',h:'Edge'},{k:'Qn',h:'Q',sep:true},{k:'Qbn',h:'Q\''},{k:'mode'}]}},
   fig:`<svg class="dg" viewBox="0 0 380 200" role="img" aria-label="A D flip-flop with an active-low preset input PR' on top and an active-low clear input CLR' at the bottom, both drawn with bubbles. D and the clock enter on the left; Q and Q' leave on the right.">
<rect class="dg-part" x="140" y="45" width="100" height="110"/><text class="dg-small" x="148" y="80">D</text><text class="dg-small" x="232" y="80" text-anchor="end">Q</text><text class="dg-small" x="232" y="135" text-anchor="end">Q'</text>
<g data-hl="g-d"><path class="dg-wire" data-sig="D" d="M40 75H140"/><text x="34" y="80" text-anchor="end">D</text></g>
<g data-hl="g-clk"><path class="dg-wire" data-sig="C" d="M40 130H140"/><path class="dg-part" style="fill:none" d="M140 122L152 130L140 138"/><text x="34" y="135" text-anchor="end">CLK</text></g>
<g data-hl="g-pr"><path class="dg-wire" data-sig="PRb" d="M190 12V37"/><circle class="dg-part" cx="190" cy="41" r="4"/><text x="200" y="24">PR'</text></g>
<g data-hl="g-clr"><path class="dg-wire" data-sig="CLRb" d="M190 188V163"/><circle class="dg-part" cx="190" cy="159" r="4"/><text x="200" y="185">CLR'</text></g>
<path class="dg-wire" data-sig="Qn" d="M240 75H296"/><circle class="dg-lamp" data-sig="Qn" cx="308" cy="75" r="10" stroke="#1b1d3a" stroke-width="3"/><text x="324" y="80" data-val="Qn" data-pre="Q = "></text>
<path class="dg-wire" data-sig="Qbn" d="M240 130H296"/><circle class="dg-lamp" data-sig="Qbn" cx="308" cy="130" r="10" stroke="#1b1d3a" stroke-width="3"/><text x="324" y="135" data-val="Qbn" data-pre="Q' = "></text></svg>`},
  tbl:{label:'Who wins',html:`<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">PR'</th><th scope="col">CLR'</th><th scope="col" class="sep">Q</th><th scope="col">Meaning</th></tr></thead><tbody>
<tr data-hl="r-pr"><td>0</td><td>1</td><td class="sep is-1">1</td><td>preset at once</td></tr>
<tr data-hl="r-clr"><td>1</td><td>0</td><td class="sep">0</td><td>clear at once</td></tr>
<tr data-hl="r-both"><td>0</td><td>0</td><td class="sep">?</td><td>not allowed</td></tr>
<tr data-hl="r-norm"><td>1</td><td>1</td><td class="sep">clocked</td><td>normal: D at the edge</td></tr></tbody></table></div>`},
  seq:{label:'Positive-edge D, Q starts at 0',html:`<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">Event</th><th scope="col">Inputs</th><th scope="col" class="sep">Q</th></tr></thead><tbody>
<tr data-hl="s-e1"><td>edge 1</td><td>D = 1</td><td class="sep is-1">1</td></tr>
<tr data-hl="s-clr"><td>CLR' → 0</td><td>between edges</td><td class="sep">0 at once</td></tr>
<tr data-hl="s-rel"><td>CLR' → 1</td><td>released</td><td class="sep">stays 0</td></tr>
<tr data-hl="s-e2"><td>edge 2</td><td>D = 0</td><td class="sep">0</td></tr>
<tr data-hl="s-pr"><td>PR' → 0</td><td>between edges</td><td class="sep is-1">1 at once</td></tr>
<tr data-hl="s-pr"><td>edge 3</td><td>D = 0, PR' still 0</td><td class="sep is-1">stays 1</td></tr>
<tr data-hl="s-rel"><td>PR' → 1</td><td>released</td><td class="sep is-1">stays 1</td></tr>
<tr data-hl="s-end"><td>edge 4</td><td>D = 0</td><td class="sep">0</td></tr>
<tr data-hl="s-end"><td>edge 5</td><td>D = 1</td><td class="sep is-1">1</td></tr></tbody></table></div>`}
 },
 rule:[['Preset (PR\')','forces Q = 1 at once'],['Clear (CLR\')','forces Q = 0 at once'],['Asynchronous','act immediately, overriding the clock and the inputs'],
   ['Active-low','act at 0, rest at 1 (bubble and prime)'],['PR\' = CLR\' = 0','not allowed'],['PR\' = CLR\' = 1','normal clocked operation'],
   ['Released','Q keeps its value; the next clock edge takes over'],['Edge while one is active','ignored'],['Use','start a circuit in a known state at power-up']],
 more:[['Other names','direct set (SD) and direct reset (RD)'],['Synchronous inputs','J, K, D, T, S and R: they act only at the edge'],
   ['Both 0 on a NAND chip','Q = Q\' = 1, then unpredictable after release'],['Other uses','load a starting value; cut a ripple counter short (mod-N)']],
 alt:['Think of the school bell and the fire alarm. Lessons change only when the bell rings, but the fire alarm empties the building the moment it sounds, whatever the timetable says.',
   'The clock edge is the bell. Preset and clear are the fire alarm, and while it rings, the bell is ignored.'],
 react:[{when:{mode:'forbidden'},say:'Both PR\' and CLR\' are 0, so the chip is told to make Q = 1 and Q = 0 at once. Both outputs go to 1, which is why this pair is not allowed.'},
   {when:{mode:'preset'},say:'PR\' = 0, so preset is active and Q = 1 at once. D = {D} and the clock edge switch do not matter while preset is held.'},
   {when:{mode:'clear'},say:'CLR\' = 0, so clear is active and Q = 0 at once. D = {D} and the clock edge switch do not matter while clear is held.'},
   {when:{mode:'clocked'},say:'Both are 1, so they are inactive, and a clock edge arrives. The flip-flop works normally: Q takes D = {D}.'},
   {when:{mode:'hold'},say:'Both are 1 and no edge arrives, so nothing happens. Q holds {Q}, whatever D is.'}],
 steps:[
  {kind:'hook',show:['pc'],set:{PRb:1,CLRb:1,D:0,Q:0,C:0},say:'When you switch on a games console, every counter inside should start from zero. But flip-flops power up holding random values, so we need a way to force them to a known value, right now.'},
  {kind:'idea',say:'So far, every input you have met, J, K, D, T, S and R, waits for the clock edge. These are called synchronous inputs, which means they act in step with the clock.'},
  {kind:'idea',hl:['g-pr','g-clr'],say:'Most flip-flop chips add two more inputs. Preset forces Q = 1, and clear forces Q = 0. Both are asynchronous: they act immediately, without waiting for any clock edge.'},
  {kind:'idea',say:'Preset and clear also override everything else. While one of them is active, the clock and the D input are simply ignored.'},
  {kind:'idea',label:'Active-low',hl:['g-pr'],say:'They are usually active-low: they do their job when the input is 0, and rest at 1. The bubble on the symbol and the prime in PR\' and CLR\' both tell you this.'},
  {kind:'see',label:'Preset',show:['pc','tbl'],set:{PRb:0,CLRb:1,D:0,Q:0,C:0},hl:['r-pr'],say:'Watch. I pull PR\' down to 0. Q jumps to 1 at once, even though no clock edge arrived and D = 0.'},
  {kind:'see',label:'Clear beats the clock',set:{PRb:1,CLRb:0,D:1,Q:1,C:1},hl:['r-clr'],say:'Now CLR\' goes to 0 while a clock edge arrives with D = 1. The edge is ignored, because clear wins, so Q = 0.'},
  {kind:'see',label:'Normal operation',set:{PRb:1,CLRb:1,D:1,Q:0,C:1},hl:['r-norm'],say:'With PR\' and CLR\' both at 1, they are inactive and the flip-flop works normally. A clock edge arrives with D = 1, so Q becomes 1.'},
  {kind:'see',label:'No edge: hold',set:{PRb:1,CLRb:1,D:1,Q:0,C:0},hl:['r-norm'],say:'With both inactive and no clock edge, nothing happens: Q holds 0, even though D = 1. Only preset and clear can act between edges.'},
  {kind:'try',label:'Try preset and clear',set:{PRb:1,CLRb:1,D:0,Q:0,C:0},say:'Your turn. Play with PR\', CLR\', D and the clock edge switch. Try to change Q without any clock edge, and find out which input wins when they disagree.'},
  {kind:'cases',label:'Both active: not allowed',set:{PRb:0,CLRb:0,D:0,Q:0,C:0},hl:['r-both'],say:'What if PR\' and CLR\' are both 0? That asks for Q = 1 and Q = 0 at once. On a typical NAND-based chip both Q and Q\' go to 1, so this case is not allowed.'},
  {kind:'cases',label:'Releasing both',hl:['r-both'],say:'Worse, releasing both at the same moment leaves an unpredictable state, just like the forbidden input of an SR latch. So never drive both active at once.'},
  {kind:'cases',label:'Release: the clock takes over',show:['seq','tbl'],hl:['s-rel'],say:'When you release preset or clear back to 1, Q does not change. It keeps the forced value until the next clock edge, where the normal inputs take over again.'},
  {kind:'see',label:'Timing example: clear',hl:['s-e1','s-clr'],say:'Here is a full example on a positive-edge D flip-flop starting at Q = 0. Edge 1 stores D = 1. Then CLR\' drops to 0 between edges, and Q drops to 0 straight away.'},
  {kind:'see',label:'Timing example: preset',hl:['s-pr'],say:'Later, PR\' drops to 0 and Q jumps to 1. Edge 3 arrives while PR\' is still 0, with D = 0, but Q stays 1 because preset is still winning.'},
  {kind:'see',label:'Timing example: back to normal',hl:['s-end'],say:'After PR\' returns to 1, edge 4 sees D = 0, so Q becomes 0, and edge 5 sees D = 1, so Q becomes 1. Normal clocked behaviour is back.'},
  {kind:'idea',label:'Why: a known start',say:'This is how a circuit starts in a known state at power-up. One reset line pulls every CLR\' to 0 for a moment, so a whole register or counter starts at zero together.'},
  {kind:'tip',tip:{tag:'trap',note:'WRONG WAY: Q drops at the next edge after CLR\' = 0. RIGHT WAY: Q drops the moment CLR\' = 0.',for:'r-clr'},say:'Here is the trap in timing diagrams. Everything else waits for the clock, so students wait for it here too. Preset and clear change Q the moment they go active.'},
  {kind:'tip',tip:{tag:'hook',note:'Preset and clear are the fire alarm: they ignore the timetable.',for:'s-pr'},say:'Think of the clock as the school bell, and preset and clear as the fire alarm. The alarm acts the moment it sounds, whatever the timetable says.'},
  {kind:'rule',show:['rule'],say:'Here is everything about preset and clear on one card: what each does, when they act, the pair that is not allowed, and what they are for.'},
  {kind:'check',show:['tbl'],ask:{opts:['Immediately','At the next rising edge','Never, because D = 0'],a:0,why:['Right. Preset is asynchronous, so Q becomes 1 the moment PR\' goes to 0.','Tempting, because everything else waits for the clock. But preset does not wait for any edge.','Tempting, because D = 0 asks for 0. But preset overrides D completely while it is active.']},
    say:'Quick check. A positive-edge D flip-flop has Q = 0 and D = 0, and PR\' goes to 0 halfway between two edges. When does Q become 1?'},
  {kind:'check',ask:{opts:['PR\' = 0, CLR\' = 0','PR\' = 1, CLR\' = 1','PR\' = 0, CLR\' = 1'],a:0,why:['Yes. That asks for Q = 1 and Q = 0 together, and releasing both leaves Q unpredictable.','Tempting if you read the inputs as active-high. Both at 1 means both are resting, which is normal clocked operation.','Tempting, but that is simply preset: Q = 1 at once. It is perfectly allowed.']},
    say:'Which pair of values on PR\' and CLR\' is not allowed?'},
  {kind:'more',show:['more'],say:'A few more facts are on the board, including other names for these inputs and other uses for them.'}
 ]},

/* ------------------------------------------------------------------ */
{id:'timing',title:'Reading and drawing timing diagrams',
 panels:{
  rules:{label:'Four steps',html:`<ol class="bd-steps"><li data-hl="t1">Mark the active edges</li><li data-hl="t2">Read inputs just before each edge</li><li data-hl="t3">Apply the table: Q before → Q after</li><li data-hl="t4">Draw Q flat between edges</li></ol>`},
  wave:{label:'Negative-edge JK flip-flop',lab:{model:'ffwave',in:[{id:'kind',label:'Flip-flop',kind:'choice',options:['D','T','JK','SR'],v:2},
      {id:'X',label:'J',kind:'fn',v:[1,0,1,1,0,1,0,1],cell:'J',cell1:true},{id:'Y',label:'K',kind:'fn',v:[0,0,1,1,1,0,0,1],cell:'K',cell1:true},
      {id:'k',label:'Edge',kind:'digit',plain:true,min:0,max:8},{id:'Q0',label:'Q at start'}],
    read:['Edge {k}: J = {Xk}, K = {Yk} just before it','{note}','Q in intervals 0 to 8: {Qseq}']},
   fig:NG.labs.waveFig({slots:9,rows:[{label:'CLK',clock:'fall'},{label:'J',sig:'X',n:8,span:8},{label:'K',sig:'Y',n:8,span:8},{label:'Q',sig:'Q',n:9}],cursor:true,
     aria:'Timing diagram of a negative-edge JK flip-flop: the clock falls on each slot line, J and K are drawn in the slot before each edge, and Q steps only at the falling edges.'})},
  tbl:{label:'Solve as a table first',html:`<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">Edge</th><th scope="col">J K</th><th scope="col" class="sep">Q before</th><th scope="col">Action</th><th scope="col" class="sep">Q after</th></tr></thead><tbody>
<tr data-hl="e1"><td>1</td><td>1 0</td><td class="sep">0</td><td>set</td><td class="sep is-1">1</td></tr>
<tr data-hl="e2"><td>2</td><td>0 0</td><td class="sep">1</td><td>hold</td><td class="sep is-1">1</td></tr>
<tr data-hl="e3"><td>3</td><td>1 1</td><td class="sep">1</td><td>toggle</td><td class="sep">0</td></tr>
<tr data-hl="e4"><td>4</td><td>1 1</td><td class="sep">0</td><td>toggle</td><td class="sep is-1">1</td></tr>
<tr data-hl="e5"><td>5</td><td>0 1</td><td class="sep">1</td><td>reset</td><td class="sep">0</td></tr>
<tr data-hl="e6"><td>6</td><td>1 0</td><td class="sep">0</td><td>set</td><td class="sep is-1">1</td></tr>
<tr data-hl="e7"><td>7</td><td>0 0</td><td class="sep">1</td><td>hold</td><td class="sep is-1">1</td></tr>
<tr data-hl="e8"><td>8</td><td>1 1</td><td class="sep">1</td><td>toggle</td><td class="sep">0</td></tr></tbody></table></div>
<p class="bd-eq">Q+ = JQ' + K'Q</p>`},
  wave2:{label:'Positive-edge D or T flip-flop',lab:{model:'ffwave',in:[{id:'kind',label:'Flip-flop',kind:'choice',options:['D','T'],v:0},
      {id:'X',label:'D or T',kind:'fn',v:[0,1,0,0,1,1,0,1],cell:'',cell1:true},{id:'k',label:'Edge',kind:'digit',plain:true,min:0,max:8},{id:'Q0',label:'Q at start'}],
    read:['Edge {k}: input just before it = {Xk}','{note}','Q in intervals 0 to 8: {Qseq}']},
   fig:NG.labs.waveFig({slots:9,left:60,rows:[{label:'CLK',clock:'rise'},{label:'D or T',sig:'X',n:8,span:8},{label:'Q',sig:'Q',n:9}],cursor:true,
     aria:'Timing diagram of a positive-edge D or T flip-flop: the clock rises on each slot line, the input is drawn in the slot before each edge, and Q steps only at the rising edges.'})}
 },
 rule:[['Active edges','triangle: rising; bubble and triangle: falling'],['Read the inputs','just before each active edge'],['Apply','the flip-flop table to those inputs and Q before'],
   ['Q','changes only at active edges, flat in between'],['JK','00 hold, 01 reset, 10 set, 11 toggle'],['D','Q after the edge = D just before it'],
   ['T','T = 1 flips Q, T = 0 holds it'],['Start value','given, or state your assumption (usually 0)'],['Q\'','the mirror image of Q'],['Method','one table row per edge, then draw']],
 more:[['Latch','Q copies the input all the time it is enabled'],['Preset and clear','change Q between edges, at once'],
   ['Propagation delay','Q really changes just after the edge; usually not drawn'],['Setup and hold times','inputs must be steady just before and just after the edge']],
 alt:['Think of a photographer at a race who takes one photo each time a bell rings. Whatever the runners do between bells never makes it into the album.',
   'The flip-flop is the photographer, the active edge is the bell, and Q is the latest photo, which stays on show until the next bell.'],
 react:[{when:{k:0},say:'The cursor sits before the first edge, where Q = {Qk}. Step the edge number up to follow Q one edge at a time.'},
   {when:{kind:'JK'},say:'At edge {k}, J = {Xk} and K = {Yk} just before it, so Q becomes {Qk}. The rest of Q redraws itself from your inputs.'},
   {when:{kind:'SR'},say:'At edge {k}, S = {Xk} and R = {Yk} just before it, so Q becomes {Qk}. If both are 1, that edge is not allowed and Q becomes unknown.'},
   {when:{kind:'D'},say:'At edge {k}, D = {Xk} just before it, so Q becomes {Qk}. A D flip-flop simply copies D at each active edge.'},
   {when:{kind:'T'},say:'At edge {k}, T = {Xk} just before it, so Q becomes {Qk}. T = 1 flips Q and T = 0 keeps it.'}],
 steps:[
  {kind:'hook',show:['wave'],set:{kind:2,X:[1,0,1,1,0,1,0,1],Y:[0,0,1,1,1,0,0,1],k:0,Q0:0},say:'Exams often hand you a clock and some input waveforms, and ask you to draw Q. A timing diagram draws every signal against the same time line, with high meaning 1 and low meaning 0.'},
  {kind:'idea',label:'Step 1: active edges',show:['rules'],hl:['t1'],say:'An edge is the instant the clock changes level, rising from 0 to 1 or falling from 1 to 0. A triangle on the clock input means rising edges, and a bubble with a triangle means falling edges.'},
  {kind:'idea',label:'Step 2: just before',hl:['t2'],say:'Next, read the inputs just before each active edge. Whatever the inputs do between edges is invisible to the flip-flop, so you can ignore it.'},
  {kind:'idea',label:'Step 3: apply the table',hl:['t3'],say:'Then apply the flip-flop\'s table to those inputs and to Q just before the edge. That gives Q just after the edge.'},
  {kind:'idea',label:'Step 4: flat between edges',hl:['t4'],say:'Finally, draw Q flat between edges. A flip-flop\'s Q changes only at an active edge, never in between.'},
  {kind:'see',label:'The JK example',show:['wave'],set:{k:0},say:'Here is a JK flip-flop that acts on falling, or negative, edges, which sit on the dashed lines. Each J and K value is drawn in the slot just before its edge. Q starts at 0.'},
  {kind:'see',label:'Edge 1: set',set:{k:1},say:'Edge 1: just before it, J = 1 and K = 0. That is set, so Q becomes 1, and it stays there until the next falling edge.'},
  {kind:'see',label:'Edge 2: hold',set:{k:2},say:'Edge 2: J = 0 and K = 0, which is hold. Q stays 1.'},
  {kind:'see',label:'Edge 3: toggle',set:{k:3},say:'Edge 3: J = 1 and K = 1, which is toggle. Q was 1, so it flips to 0.'},
  {kind:'see',label:'Edge 4: toggle',set:{k:4},say:'Edge 4: J = K = 1 again, so Q toggles again, from 0 back to 1.'},
  {kind:'see',label:'Edge 5: reset',set:{k:5},say:'Edge 5: J = 0 and K = 1, which is reset. Q becomes 0.'},
  {kind:'see',label:'Edges 6 to 8',set:{k:8},say:'Edges 6, 7 and 8 work the same way: set to 1, hold at 1, then toggle to 0. So after edges 1 to 8, Q reads 1, 1, 0, 1, 0, 1, 1, 0.'},
  {kind:'tip',show:['wave','tbl'],tip:{tag:'trick',note:'Solve as a table, then draw: one row per edge. Not for latches or preset and clear, which act between edges.',for:'e3'},say:'Here is a trick that saves marks. Before drawing, write one row per edge: the inputs, Q before and Q after. The drawing is then just copying, and the examiner sees your reasoning.'},
  {kind:'see',label:'Check with the equation',hl:['e3','e8'],say:'Check by a second method: put each row into Q+ = JQ\' + K\'Q. At edge 3, J = K = 1 and Q = 1, so 1 times 0 plus 0 times 1 gives 0. Every row agrees.'},
  {kind:'try',label:'Try editing J and K',show:['wave'],set:{kind:2,X:[0,0,0,0,0,0,0,0],Y:[0,0,0,0,0,0,0,0],k:0,Q0:0},
    goal:{when:{Qseq:'0 1 0 1 0 1 0 1 0'},say:'You did it: J = K = 1 before every edge makes Q toggle each time. Q now changes at half the rate of the clock.'},
    say:'Your turn. Press the J and K cells to change the inputs before each edge, and step the edge number to follow Q. Can you make Q toggle at every single edge?'},
  {kind:'cases',label:'D flip-flop',show:['wave2'],set:{kind:0,X:[0,1,0,0,1,1,0,1],k:0,Q0:0},say:'Now a D flip-flop on rising edges. Its rule is the simplest of all: after each rising edge, Q equals the D that was there just before it.'},
  {kind:'cases',label:'D, edge by edge',set:{k:8},say:'Reading D before edges 1 to 8 gives 0, 1, 0, 0, 1, 1, 0, 1, and that list is exactly Q after each edge. Q is D, delayed until the next edge.'},
  {kind:'cases',label:'T flip-flop',set:{kind:1,X:[1,1,0,1,0,0,1,1],k:0,Q0:0},say:'Now a T flip-flop. Before each edge, ask one question: is T = 1? If it is, Q flips; if not, Q holds.'},
  {kind:'cases',label:'T, edge by edge',set:{k:8},say:'With T = 1, 1, 0, 1, 0, 0, 1, 1, Q goes 1, 0, 0, 1, 1, 1, 0, 1. Check it: Q is 1 whenever the number of 1s on T so far is odd.'},
  {kind:'tip',show:['wave2','rules'],tip:{tag:'trap',note:'WRONG WAY: use the input value just after the edge. RIGHT WAY: use the value just before it.',for:'t2'},say:'The classic trap: an input changes just after an edge, and on paper it sits right beside the edge line. The flip-flop used the value from just before, so that change counts only at the next edge.'},
  {kind:'tip',tip:{tag:'speed',note:'Q changes at most once per active edge, never between. Not safe with preset, clear or latches.',for:'t4'},say:'Speed hack for multiple choice: count the active edges. An option with more changes than edges, or a change between edges, is wrong. Not safe with preset, clear or a latch.'},
  {kind:'idea',label:'Latches are different',say:'One warning before the rule card. A latch has no edges to wait for: while it is enabled, Q copies the inputs continuously. Use this edge-by-edge method only for flip-flops.'},
  {kind:'rule',show:['rule'],say:'Here is the whole method on one card, with the table for each flip-flop type you will meet in timing questions.'},
  {kind:'check',show:['rules'],ask:{opts:['Q = 0','Q = 1'],a:0,why:['Right. The flip-flop used D from just before the edge, which was 0. The new 1 will be stored at the next rising edge.','Tempting, because the 1 appears right beside the edge on paper. But it arrived after the edge, too late for this one.']},
    say:'Quick check. A positive-edge D flip-flop holds Q = 0, and D rises from 0 to 1 just after a rising edge. What is Q right after that edge?'},
  {kind:'check',ask:{opts:['0, 0, 1','0, 1, 1','1, 0, 1'],a:0,why:['Yes. 11 toggles the 1 to 0, 01 resets it to 0, and 10 sets it to 1.','Tempting if you read 01 as set. But J K = 01 means J = 0 and K = 1, which is reset.','Tempting if 11 is read as hold. But J = K = 1 toggles, so the 1 flips to 0.']},
    say:'A negative-edge JK starts at Q = 1. Just before the next three falling edges, J K = 11, then 01, then 10. What is Q after each edge?'},
  {kind:'more',show:['more'],say:'A few more facts are on the board, including how latches, preset and clear change the picture.'}
 ]}
]});
