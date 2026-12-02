/* Module 6B lesson, part 2: the SR latch with NOR gates and with NAND gates, the gated SR latch and the D latch
   (PYQ 2017 Sem2 Q3a and Q3b, 2012 Sem1 Q3a).
   Format: see DESIGN.md, "Teacher-led lessons". Every bubble is 1 to 3 full sentences, 40 words or fewer. */
NG.lesson('m6b',{order:2,concepts:[

/* ------------------------------------------------------------------ */
{id:'sr-nor',title:'SR latch with NOR gates',
 panels:{
  nor:{label:'SR latch: two cross-coupled NOR gates',lab:{model:'srnor',in:[{id:'S'},{id:'R'},{id:'Q',label:'Q now'}],
    read:["Upper gate: Q = (R + Q')' = {Qn}","Lower gate: Q' = (S + Q)' = {Qbn}",'{note}'],
    table:{key:'m',title:'Show all 8 rows',cols:[{k:'S'},{k:'R'},{k:'Q'},{k:'Qn',h:'Q+',sep:true},{k:'Qbn',h:"Q'+"},{k:'mode',sep:true}]}},
   fig:`<svg class="dg" viewBox="0 0 400 230" role="img" aria-label="SR latch made of two cross-coupled NOR gates. R enters the upper gate, whose output is Q. S enters the lower gate, whose output is Q prime. Each output is fed back into an input of the other gate.">
<g data-hl="in-r"><path class="dg-wire" data-sig="R" d="M30 55H192"/><text x="16" y="60" text-anchor="middle">R</text></g>
<g data-hl="in-s"><path class="dg-wire" data-sig="S" d="M30 195H192"/><text x="16" y="200" text-anchor="middle">S</text></g>
<g data-hl="fb"><path class="dg-wire" data-sig="Qn" d="M300 75V105L165 130V155H192"/><path class="dg-wire" data-sig="Qbn" d="M320 175V145L160 120V95H192"/><circle class="dg-node" data-sig="Qn" cx="300" cy="75" r="4.5"/><circle class="dg-node" data-sig="Qbn" cx="320" cy="175" r="4.5"/></g>
<g data-hl="g-top"><path class="dg-part" d="M185 40Q202 75 185 110Q230 110 255 75Q230 40 185 40Z"/><circle class="dg-part" cx="260" cy="75" r="5"/><text class="dg-small" x="218" y="80" text-anchor="middle">NOR</text></g>
<g data-hl="g-bot"><path class="dg-part" d="M185 140Q202 175 185 210Q230 210 255 175Q230 140 185 140Z"/><circle class="dg-part" cx="260" cy="175" r="5"/><text class="dg-small" x="218" y="180" text-anchor="middle">NOR</text></g>
<path class="dg-wire" data-sig="Qn" d="M265 75H346"/><path class="dg-wire" data-sig="Qbn" d="M265 175H346"/>
<circle class="dg-lamp" data-sig="Qn" cx="360" cy="75" r="12" stroke="#1b1d3a" stroke-width="3"/><circle class="dg-lamp" data-sig="Qbn" cx="360" cy="175" r="12" stroke="#1b1d3a" stroke-width="3"/>
<text x="360" y="50" text-anchor="middle" data-val="Qn" data-pre="Q = "></text><text x="360" y="212" text-anchor="middle" data-val="Qbn" data-pre="Q' = "></text></svg>`},
  eqs:{label:'Gate equations',html:`<p class="bd-eq" data-hl="e1">Q = (R + Q')'</p><p class="bd-eq" data-hl="e2">Q' = (S + Q)'</p>
<ul class="bd-list"><li data-hl="e3">NOR: any 1 in gives 0 out</li><li data-hl="e3">NOR: 0, 0 in gives 1 out</li></ul>`},
  tt:{label:'NOR latch: the four cases',html:`<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">S</th><th scope="col">R</th><th scope="col" class="sep">Q+</th><th scope="col">Q'+</th><th scope="col" class="sep">Action</th></tr></thead><tbody>
<tr data-hl="r-hold"><td>0</td><td>0</td><td class="sep">Q</td><td>Q'</td><td class="sep">hold</td></tr>
<tr data-hl="r-reset"><td>0</td><td>1</td><td class="sep">0</td><td class="is-1">1</td><td class="sep">reset</td></tr>
<tr data-hl="r-set"><td>1</td><td>0</td><td class="sep is-1">1</td><td>0</td><td class="sep">set</td></tr>
<tr data-hl="r-forb"><td>1</td><td>1</td><td class="sep">0</td><td>0</td><td class="sep">forbidden</td></tr></tbody></table></div>`},
  ct:{label:'Characteristic table (with Q)',html:`<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">S</th><th scope="col">R</th><th scope="col">Q</th><th scope="col" class="sep">Q+</th><th scope="col" class="sep">Action</th></tr></thead><tbody>
<tr data-hl="ct-hold"><td>0</td><td>0</td><td>0</td><td class="sep">0</td><td class="sep">hold</td></tr><tr data-hl="ct-hold"><td>0</td><td>0</td><td>1</td><td class="sep is-1">1</td><td class="sep">hold</td></tr>
<tr data-hl="ct-reset"><td>0</td><td>1</td><td>0</td><td class="sep">0</td><td class="sep">reset</td></tr><tr data-hl="ct-reset"><td>0</td><td>1</td><td>1</td><td class="sep">0</td><td class="sep">reset</td></tr>
<tr data-hl="ct-set"><td>1</td><td>0</td><td>0</td><td class="sep is-1">1</td><td class="sep">set</td></tr><tr data-hl="ct-set"><td>1</td><td>0</td><td>1</td><td class="sep is-1">1</td><td class="sep">set</td></tr>
<tr data-hl="ct-forb"><td>1</td><td>1</td><td>0</td><td class="sep is-x">X</td><td class="sep">forbidden</td></tr><tr data-hl="ct-forb"><td>1</td><td>1</td><td>1</td><td class="sep is-x">X</td><td class="sep">forbidden</td></tr></tbody></table></div>`},
  race:{label:'Why S = R = 1 is forbidden',html:`<ul class="bd-list"><li data-hl="w1">Q = Q' = 0: Q' is not the opposite of Q</li><li data-hl="w2">both released together: race, unpredictable</li><li data-hl="w3">released one at a time: the last one decides</li></ul>`}
 },
 rule:[['Built from','two cross-coupled NOR gates'],['Gate equations',"Q = (R + Q')', Q' = (S + Q)'"],
   ['S = 0, R = 0','hold: Q+ = Q'],['S = 0, R = 1','reset: Q+ = 0'],['S = 1, R = 0','set: Q+ = 1'],['S = 1, R = 1',"forbidden: Q = Q' = 0"],
   ['Why forbidden',"Q' not opposite Q; releasing both together causes a race"],['Inputs','active-high: act at 1, rest at 0'],
   ['Clock','none: asynchronous, reacts at once']],
 more:[['Other names for forbidden','invalid, not allowed, indeterminate'],['Set and reset state','Q = 1 is the set state; Q = 0 is reset (or clear)'],
   ['Released one at a time','the input released last decides the final state'],['Equation (preview)',"Q+ = S + R'Q, valid only while SR = 0"],
   ['Where it hides','inside every flip-flop and every SRAM memory cell']],
 alt:['Think of a stair light with two push buttons. Pressing set turns it on, pressing reset turns it off, and pressing neither leaves it as it was.',
   "Pressing both at once asks for on and off together, which makes no sense. The NOR latch shows that by making Q and Q' both 0."],
 react:[{when:{mode:'forbidden'},say:"S = 1 and R = 1 force both NOR gates to 0, so Q = Q' = 0. The two outputs are no longer opposites, which is why this input is forbidden."},
   {when:{mode:'set',Q:0},say:"S = 1 forces Q' to 0, and then the upper gate sees two 0s, so Q+ = 1. The latch was storing 0 and is now set."},
   {when:{mode:'set'},say:"Q was already 1, so set changes nothing you can see: Q+ = 1 and Q' = 0. Now let S go back to 0."},
   {when:{mode:'reset',Q:1},say:"R = 1 forces the upper gate to 0, so Q+ = 0. Then the lower gate sees two 0s and gives Q' = 1. The latch is reset."},
   {when:{mode:'reset'},say:"Q was already 0, so reset keeps Q+ = 0 and Q' = 1."},
   {when:{mode:'hold'},say:'S = R = 0, so neither gate is forced. The loop feeds the stored bit around, and Q+ stays {Q}. This is hold.'}],
 steps:[
  {kind:'hook',show:['nor'],set:{S:0,R:0,Q:0},say:'In the last lesson, a loop of two gates kept a bit with nobody pressing anything. Let us open that loop up. It is called the SR latch, and it is the simplest memory there is.'},
  {kind:'idea',label:'Recall the NOR gate',show:['nor','eqs'],hl:['e3'],say:'It is built from NOR gates. A NOR gate outputs 1 only when both its inputs are 0. So a single 1 on any input forces a NOR output to 0.'},
  {kind:'idea',label:'Cross-coupled',hl:['fb'],say:'Two NOR gates are wired so that each output feeds back into one input of the other. This crossed wiring is called cross-coupled, and it is the feedback loop that remembers.'},
  {kind:'idea',label:'Inputs and outputs',hl:['in-s','in-r'],say:"The latch has two inputs. S, for set, makes Q = 1, and R, for reset, makes Q = 0. The outputs are Q and Q', which are normally opposites of each other."},
  {kind:'idea',label:'Gate equations',hl:['e1','e2'],say:"Write each gate as an equation: the upper gate gives Q = (R + Q')', and the lower gate gives Q' = (S + Q)'. So R feeds the gate that makes Q, and S feeds the gate that makes Q'."},
  {kind:'cases',label:'Set: S = 1, R = 0',show:['nor'],set:{S:1,R:0,Q:0},hl:['g-bot'],say:"Case one, set. S = 1 enters the lower gate and forces Q' to 0. The upper gate now sees R = 0 and Q' = 0, two 0s, so Q becomes 1."},
  {kind:'cases',label:'Hold after set',set:{S:0,R:0,Q:1},hl:['fb'],say:"Case two, hold: let S go back to 0, with Q = 1 stored. The lower gate sees S = 0 and Q = 1, so Q' stays 0, and the upper gate keeps Q = 1. The latch remembers."},
  {kind:'cases',label:'Reset: S = 0, R = 1',set:{S:0,R:1,Q:1},hl:['g-top'],say:"Case three, reset. R = 1 enters the upper gate and forces Q to 0. The lower gate then sees S = 0 and Q = 0, so Q' becomes 1."},
  {kind:'cases',label:'Hold after reset',set:{S:0,R:0,Q:0},hl:['fb'],say:'When R goes back to 0, both inputs are 0 again, so the latch holds, and this time it keeps Q = 0. So S = R = 0 means hold: Q+ = Q, whatever Q was.'},
  {kind:'cases',label:'Forbidden: S = R = 1',set:{S:1,R:1,Q:0},hl:['g-top','g-bot'],say:"Case four, S = 1 and R = 1. Each gate has a 1 on an input, so both are forced to 0. Now Q = 0 and Q' = 0 at the same time."},
  {kind:'try',label:'Try the NOR latch',set:{S:0,R:0,Q:0},say:'Your turn. Walk the latch through set, hold, reset and hold again. After each change, copy Q+ into Q now, because that is the bit the latch would then be storing.'},
  {kind:'idea',label:'Active-high inputs',hl:['in-s','in-r'],say:'Notice when the inputs do their job: at 1. They rest at 0 and act at 1, so we call them active-high. Keep that word in mind, because the NAND latch is the opposite.'},
  {kind:'see',label:'The four cases in a table',show:['tt'],hl:['r-hold','r-reset','r-set','r-forb'],say:'Here are the four cases in one table. Read it top to bottom: 00 holds, 01 resets, 10 sets, and 11 is forbidden.'},
  {kind:'idea',label:'Characteristic table',show:['ct'],hl:['ct-hold'],say:'A characteristic table lists the next state Q+ for every input and every present state Q. With S = R = 0, Q+ simply copies Q: 0 stays 0 and 1 stays 1.'},
  {kind:'see',label:'Reading the other rows',hl:['ct-set','ct-reset','ct-forb'],say:'With S = 1 the next state is 1 whatever Q was, and with R = 1 it is 0. The forbidden rows get an X, meaning this input is not allowed.'},
  {kind:'idea',label:'Why forbidden: equal outputs',show:['race','tt'],hl:['w1','r-forb'],say:"Why is S = R = 1 forbidden? First, Q = Q' = 0 breaks the promise that Q' is the opposite of Q. Any circuit that reads Q' as not Q now gets a wrong value."},
  {kind:'idea',label:'Why forbidden: the race',hl:['w2'],say:'Second, think about releasing both inputs at once. Both gates see 0 and 0 and try to output 1 together. This is called a race: the slightly faster gate wins, so the result is unpredictable.'},
  {kind:'cases',label:'Released one at a time',hl:['w3'],say:'If you release them one at a time, the input released last decides. Releasing R last leaves the latch reset, and releasing S last leaves it set. So the outcome depends on timing you do not control.'},
  {kind:'idea',label:'No clock: asynchronous',say:'One more thing: this latch has no clock. It reacts the instant S or R changes, so it is an asynchronous circuit, the kind you met in the first lesson.'},
  {kind:'tip',tip:{tag:'trap',note:"WRONG WAY: NOR latch, S = R = 1 gives Q = Q' = 1. RIGHT WAY: a 1 forces NOR to 0, so Q = Q' = 0.",for:'r-forb'},say:'Here is a trap. Both inputs on sounds as if both outputs should be on. Ask what a 1 does to a NOR gate instead: it forces the output to 0.'},
  {kind:'tip',tip:{tag:'insight',note:"Forbidden means two problems: Q = Q', and an unpredictable race when both inputs are released.",for:'w2'},say:'When an exam asks why S = R = 1 is forbidden, give both reasons: the outputs are equal, and releasing both inputs together causes a race. One reason alone may lose you a mark.'},
  {kind:'tip',show:['tt'],tip:{tag:'hook',note:'Count 00, 01, 10: Hold, Reset, Set. Never 11.',for:'r-hold'},say:'An easy way to remember the rows: counting 00, 01, 10 gives hold, reset, set. The last row, 11, is the one you never use.'},
  {kind:'rule',show:['rule'],say:'Here is the NOR latch on one card: how it is built, the gate equations, all four cases, why the last one is forbidden, and what kind of inputs it has.'},
  {kind:'check',show:['nor'],ask:{opts:['0','1','Forbidden'],a:0,why:['Right. R = 1 forces the upper gate to 0, so Q+ = 0. That is the reset case.','1 is tempting because the latch was storing 1, and latches remember. But R = 1 is an order to reset, and it wins over the stored bit.','Forbidden is tempting because an input is 1. Only S = 1 and R = 1 together are forbidden; one active input is a normal set or reset.']},
    say:'Quick check. A NOR latch holds Q = 1, and you apply S = 0 and R = 1. What is Q+?'},
  {kind:'check',ask:{opts:["Q = Q' = 1, which wastes power","Q = Q' = 0, and releasing both inputs gives an unpredictable result",'Q toggles to the opposite value'],a:1,why:["Q = Q' = 1 is tempting because both inputs are 1, but that is the NAND latch's forbidden output. A 1 forces a NOR gate to 0.",'Yes. The outputs stop being opposites, and if both inputs are released together the gates race, so the final state cannot be predicted.','Toggling is tempting because a JK flip-flop toggles on 11, which you will meet later. A plain SR latch has no toggle.']},
    say:'Which is the full reason that S = R = 1 is not allowed in a NOR latch?'},
  {kind:'more',show:['more'],say:'A few extra facts are on the board, including the characteristic equation you will meet again with the SR flip-flop.'}
 ]},

/* ------------------------------------------------------------------ */
{id:'sr-nand',title:'SR latch with NAND gates',
 panels:{
  nand:{label:"S'R' latch: two cross-coupled NAND gates",lab:{model:'srnand',in:[{id:'Sb',label:"S'",v:1},{id:'Rb',label:"R'",v:1},{id:'Q',label:'Q now'}],
    read:["Upper gate: Q = (S'Q')' = {Qn}","Lower gate: Q' = (R'Q)' = {Qbn}",'{note}'],
    table:{key:'m',title:'Show all 8 rows',cols:[{k:'Sb',h:"S'"},{k:'Rb',h:"R'"},{k:'Q'},{k:'Qn',h:'Q+',sep:true},{k:'Qbn',h:"Q'+"},{k:'mode',sep:true}]}},
   fig:`<svg class="dg" viewBox="0 0 400 230" role="img" aria-label="S prime R prime latch made of two cross-coupled NAND gates. S prime enters the upper gate, whose output is Q. R prime enters the lower gate, whose output is Q prime. Each output is fed back into an input of the other gate.">
<g data-hl="in-s"><path class="dg-wire" data-sig="Sb" d="M30 55H187"/><text x="16" y="60" text-anchor="middle">S'</text></g>
<g data-hl="in-r"><path class="dg-wire" data-sig="Rb" d="M30 195H187"/><text x="16" y="200" text-anchor="middle">R'</text></g>
<g data-hl="fb"><path class="dg-wire" data-sig="Qn" d="M300 75V105L165 130V155H187"/><path class="dg-wire" data-sig="Qbn" d="M320 175V145L160 120V95H187"/><circle class="dg-node" data-sig="Qn" cx="300" cy="75" r="4.5"/><circle class="dg-node" data-sig="Qbn" cx="320" cy="175" r="4.5"/></g>
<g data-hl="g-top"><path class="dg-part" d="M185 40H220A35 35 0 0 1 220 110H185Z"/><circle class="dg-part" cx="260" cy="75" r="5"/><text class="dg-small" x="216" y="80" text-anchor="middle">NAND</text></g>
<g data-hl="g-bot"><path class="dg-part" d="M185 140H220A35 35 0 0 1 220 210H185Z"/><circle class="dg-part" cx="260" cy="175" r="5"/><text class="dg-small" x="216" y="180" text-anchor="middle">NAND</text></g>
<path class="dg-wire" data-sig="Qn" d="M265 75H346"/><path class="dg-wire" data-sig="Qbn" d="M265 175H346"/>
<circle class="dg-lamp" data-sig="Qn" cx="360" cy="75" r="12" stroke="#1b1d3a" stroke-width="3"/><circle class="dg-lamp" data-sig="Qbn" cx="360" cy="175" r="12" stroke="#1b1d3a" stroke-width="3"/>
<text x="360" y="50" text-anchor="middle" data-val="Qn" data-pre="Q = "></text><text x="360" y="212" text-anchor="middle" data-val="Qbn" data-pre="Q' = "></text></svg>`},
  eqs:{label:'Gate equations',html:`<p class="bd-eq" data-hl="e1">Q = (S'Q')'</p><p class="bd-eq" data-hl="e2">Q' = (R'Q)'</p>
<ul class="bd-list"><li data-hl="e3">NAND: any 0 in gives 1 out</li><li data-hl="e3">NAND: 1, 1 in gives 0 out</li></ul>`},
  tt:{label:'NAND latch: the four cases',html:`<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">S'</th><th scope="col">R'</th><th scope="col" class="sep">Q+</th><th scope="col">Q'+</th><th scope="col" class="sep">Action</th></tr></thead><tbody>
<tr data-hl="n-forb"><td>0</td><td>0</td><td class="sep is-1">1</td><td class="is-1">1</td><td class="sep">forbidden</td></tr>
<tr data-hl="n-set"><td>0</td><td>1</td><td class="sep is-1">1</td><td>0</td><td class="sep">set</td></tr>
<tr data-hl="n-reset"><td>1</td><td>0</td><td class="sep">0</td><td class="is-1">1</td><td class="sep">reset</td></tr>
<tr data-hl="n-hold"><td>1</td><td>1</td><td class="sep">Q</td><td>Q'</td><td class="sep">hold</td></tr></tbody></table></div>`},
  cmp:{label:'NOR latch against NAND latch',html:`<div class="table-wrap"><table class="table table--compare"><thead><tr><th scope="col"></th><th scope="col">NOR latch</th><th scope="col">NAND latch</th></tr></thead><tbody>
<tr data-hl="c-act"><th scope="row">Inputs</th><td>active-high S, R</td><td>active-low S', R'</td></tr>
<tr data-hl="c-act"><th scope="row">Rest at</th><td>0</td><td>1</td></tr>
<tr data-hl="c-row"><th scope="row">Hold</th><td>S = R = 0</td><td>S' = R' = 1</td></tr>
<tr data-hl="c-row"><th scope="row">Set</th><td>S = 1, R = 0</td><td>S' = 0, R' = 1</td></tr>
<tr data-hl="c-row"><th scope="row">Reset</th><td>S = 0, R = 1</td><td>S' = 1, R' = 0</td></tr>
<tr data-hl="c-forb"><th scope="row">Forbidden input</th><td>S = R = 1</td><td>S' = R' = 0</td></tr>
<tr data-hl="c-forb"><th scope="row">Forbidden outputs</th><td>Q = Q' = 0</td><td>Q = Q' = 1</td></tr>
<tr data-hl="c-gate"><th scope="row">S input drives</th><td>the Q' gate</td><td>the Q gate</td></tr></tbody></table></div>`}
 },
 rule:[['Built from','two cross-coupled NAND gates'],['Gate equations',"Q = (S'Q')', Q' = (R'Q)'"],['Inputs',"active-low S', R': act at 0, rest at 1"],
   ["S' = 1, R' = 1",'hold: Q+ = Q'],["S' = 0, R' = 1",'set: Q+ = 1'],["S' = 1, R' = 0",'reset: Q+ = 0'],["S' = 0, R' = 0","forbidden: Q = Q' = 1"],
   ['NOR against NAND','NOR forbids 11 (gives 00); NAND forbids 00 (gives 11)']],
 more:[['Other names',"S'R' latch, S-bar R-bar latch"],['Which gate S drives',"NOR latch: the Q' gate; NAND latch: the Q gate"],
   ['Same behaviour','activate S to set, R to reset, neither to hold'],['Released one at a time','the input released last decides, as for NOR'],
   ['Clock','none: asynchronous, like the NOR latch']],
 alt:['Think of a smoke alarm that stays quiet while its wire carries 1 and reacts when the wire drops to 0. An input that works like that is active-low.',
   "The NAND latch is the NOR latch with every input level flipped. Set is S' = 0, reset is R' = 0, hold is both at 1, and both at 0 is forbidden."],
 react:[{when:{mode:'forbidden'},say:"S' = 0 and R' = 0 force both NAND gates to 1, so Q = Q' = 1. The outputs are equal, so this input is forbidden."},
   {when:{mode:'set'},say:"S' = 0 is the active input, so the upper gate is forced to 1 and Q+ = 1. On a NAND latch, a 0 means do it."},
   {when:{mode:'reset'},say:"R' = 0 is the active input, so the lower gate gives Q' = 1, and then Q+ = 0. The latch is reset."},
   {when:{mode:'hold'},say:"S' = R' = 1, so neither input is active. The loop keeps the stored bit, and Q+ stays {Q}."}],
 steps:[
  {kind:'hook',show:['nand'],set:{Sb:1,Rb:1,Q:0},say:'Chip makers love NAND gates, because every other gate can be built from them, as you saw in Module 5. Can we build the same one-bit memory from two NAND gates? We can, with one twist.'},
  {kind:'idea',label:'Recall the NAND gate',show:['nand','eqs'],hl:['e3'],say:'Recall the NAND gate. It outputs 0 only when both its inputs are 1. So a single 0 on any input forces a NAND output to 1.'},
  {kind:'idea',label:'Cross-coupled NAND gates',hl:['fb'],say:'Wire two NAND gates cross-coupled, exactly like the NOR latch, with each output feeding back into the other gate. Because a 0 does the forcing here, the inputs act when they are 0.'},
  {kind:'idea',label:'Active-low inputs',hl:['in-s','in-r'],say:"An input that does its job at 0 and rests at 1 is called active-low. We mark it with a prime, as S' and R', or with a bar or a small bubble on the drawing."},
  {kind:'idea',label:'Gate equations',hl:['e1','e2'],say:"The equations are Q = (S'Q')' for the upper gate and Q' = (R'Q)' for the lower one. Notice the swap from the NOR latch: here S' feeds the gate that makes Q."},
  {kind:'cases',label:"Hold: S' = R' = 1",show:['nand'],set:{Sb:1,Rb:1,Q:1},hl:['fb'],say:"Case one, hold. With S' = 1 and R' = 1, neither input is active. The upper gate sees S' = 1 and Q' = 0, so it keeps Q = 1."},
  {kind:'cases',label:"Set: S' = 0, R' = 1",set:{Sb:0,Rb:1,Q:0},hl:['g-top'],say:"Case two, set. S' = 0 forces the upper gate to 1, so Q = 1. The lower gate then sees R' = 1 and Q = 1, so Q' = 0."},
  {kind:'cases',label:"Reset: S' = 1, R' = 0",set:{Sb:1,Rb:0,Q:1},hl:['g-bot'],say:"Case three, reset. R' = 0 forces the lower gate to 1, so Q' = 1. The upper gate then sees S' = 1 and Q' = 1, so Q = 0."},
  {kind:'cases',label:"Forbidden: S' = R' = 0",set:{Sb:0,Rb:0,Q:0},hl:['g-top','g-bot'],say:"Case four, S' = 0 and R' = 0. Both gates are forced to 1, so Q = Q' = 1. Again the outputs are equal, and releasing both together causes a race."},
  {kind:'try',label:'Try the NAND latch',set:{Sb:1,Rb:1,Q:0},goal:{when:{mode:'set'},say:"You pulled S' down to 0, and Q+ = 1. On a NAND latch an input acts at 0, so a 0 on S' means set."},
    say:'Your turn. The latch is storing 0 and holding, so make it set, with Q+ = 1. Think about which input to change, and to what value, before you press.'},
  {kind:'see',label:'The four cases in a table',show:['tt'],hl:['n-forb','n-set','n-reset','n-hold'],say:'Here is the NAND latch table. Read the rows: 00 is forbidden, 01 sets, 10 resets and 11 holds. It is the NOR table read from the bottom up.'},
  {kind:'tip',tip:{tag:'trap',note:"WRONG WAY: S' = 1, R' = 0 sets, because S is 1. RIGHT WAY: R' = 0 is active, so it resets: Q = 0.",for:'n-reset'},say:"A common trap: after the NOR latch, a 1 feels like do it. Look for the prime. It tells you a 0 does the job, so R' = 0 means reset."},
  {kind:'idea',label:'NOR against NAND',show:['cmp'],hl:['c-act'],say:'Now compare the two latches side by side. They do the same job, but every input level is flipped: the NOR latch is active-high and the NAND latch is active-low.'},
  {kind:'cases',label:'Hold, set and reset compared',hl:['c-row'],say:'Read the hold, set and reset rows across. Each NAND value is the NOR value with every bit flipped, so the NOR latch\'s 00, 10 and 01 become 11, 01 and 10.'},
  {kind:'cases',label:'The forbidden rows compared',hl:['c-forb'],say:'Look at the forbidden rows. The NOR latch forbids 11 and gives outputs 00, while the NAND latch forbids 00 and gives outputs 11. In both, the forbidden input and its outputs are opposites.'},
  {kind:'cases',label:'Which gate S drives',hl:['c-gate'],say:"One wiring detail differs too. In the NOR latch S drives the gate that makes Q', but in the NAND latch S' drives the gate that makes Q."},
  {kind:'idea',label:'Same job, different level',hl:['c-act','c-row'],say:'Think in terms of active inputs and the two latches match exactly. Activate S to set, activate R to reset, activate neither to hold, and never activate both.'},
  {kind:'tip',tip:{tag:'speed',note:'Forbidden: NOR 11 gives 00, NAND 00 gives 11. Not safe for a gated NAND latch, where S = R = 1 is forbidden.',for:'c-forb'},say:'Speed hack: the forbidden input and the outputs it gives are always opposites. It is not safe for a gated NAND latch, whose extra input gates flip the levels back.'},
  {kind:'tip',show:['tt'],tip:{tag:'trick',note:'NAND latch inputs named S and R without primes? If row 11 holds, they are really active-low.',for:'n-hold'},say:'A trick for exam tables: if a NAND latch table calls its inputs S and R without primes, check row 11. If 11 holds, the inputs are active-low anyway.'},
  {kind:'rule',show:['rule'],say:'Here is the NAND latch on one card, with a last row that compares it with the NOR latch.'},
  {kind:'check',show:['nand'],ask:{opts:['Q = 1, set','Q = 0, reset',"Q = Q' = 1"],a:1,why:["Set is tempting because S' = 1 looks like S switched on. But NAND inputs act at 0, and here it is R' that is 0.","Right. R' = 0 is the active input, so the lower gate is forced to 1, Q' = 1, and then Q = 0.","Q = Q' = 1 is tempting because it is a NAND latch answer, but it needs both inputs at 0. Here only R' is 0."]},
    say:"Quick check. A NAND latch has S' = 1 and R' = 0. What does Q become?"},
  {kind:'check',ask:{opts:["S' = R' = 1","S' = R' = 0","S' = 0, R' = 1"],a:1,why:["1, 1 is tempting because it is the NOR latch's forbidden pattern. On a NAND latch both inputs at 1 means neither is active, so it holds.","Yes. Both inputs at 0 force both NAND gates to 1, so Q = Q' = 1, and releasing them together causes a race.","This one is tempting because S' is at 0, which looks risky. But only S' is active, so it is a normal set."]},
    say:'Which input is forbidden for a NAND latch?'},
  {kind:'more',show:['more'],say:'A few extra details are on the board. They help when an exam names the NAND latch differently.'}
 ]},

/* ------------------------------------------------------------------ */
{id:'gated-sr',title:'Gated SR latch',
 panels:{
  gsr:{label:'Gated SR latch: AND gates in front of a NOR latch',lab:{model:'gsr',in:[{id:'E'},{id:'S'},{id:'R'},{id:'Q',label:'Q now'}],
    read:['S · E = {SE}, R · E = {RE}','{note}',"Q+ = {Qn}, Q'+ = {Qbn}"],
    table:{key:'m',title:'Show all 16 rows',cols:[{k:'E'},{k:'S'},{k:'R'},{k:'Q'},{k:'SE',h:'S·E',sep:true},{k:'RE',h:'R·E'},{k:'Qn',h:'Q+',sep:true},{k:'mode'}]}},
   fig:`<svg class="dg" viewBox="0 0 400 230" role="img" aria-label="Gated SR latch. R and E enter an AND gate whose output goes to the upper NOR gate, which makes Q. S and E enter another AND gate whose output goes to the lower NOR gate, which makes Q prime. The two NOR gates are cross-coupled.">
<path class="dg-wire" data-sig="R" d="M24 40H102"/><text x="12" y="45" text-anchor="middle">R</text>
<path class="dg-wire" data-sig="S" d="M24 210H102"/><text x="12" y="215" text-anchor="middle">S</text>
<g data-hl="w-e"><path class="dg-wire" data-sig="E" d="M24 125H74V70H102"/><path class="dg-wire" data-sig="E" d="M74 125V180H102"/><circle class="dg-node" data-sig="E" cx="74" cy="125" r="4.5"/><text x="12" y="130" text-anchor="middle">E</text></g>
<g data-hl="g-and"><path class="dg-part" d="M100 30H125A25 25 0 0 1 125 80H100Z"/><path class="dg-part" d="M100 170H125A25 25 0 0 1 125 220H100Z"/></g>
<path class="dg-wire" data-sig="RE" d="M150 55H192"/><path class="dg-wire" data-sig="SE" d="M150 195H192"/>
<text class="dg-small" x="168" y="24" text-anchor="middle" data-val="RE" data-pre="RE = "></text><text class="dg-small" x="168" y="224" text-anchor="middle" data-val="SE" data-pre="SE = "></text>
<path class="dg-wire" data-sig="Qn" d="M300 75V105L165 130V155H192"/><path class="dg-wire" data-sig="Qbn" d="M320 175V145L160 120V95H192"/><circle class="dg-node" data-sig="Qn" cx="300" cy="75" r="4.5"/><circle class="dg-node" data-sig="Qbn" cx="320" cy="175" r="4.5"/>
<g data-hl="g-latch"><path class="dg-part" d="M185 40Q202 75 185 110Q230 110 255 75Q230 40 185 40Z"/><circle class="dg-part" cx="260" cy="75" r="5"/><text class="dg-small" x="218" y="80" text-anchor="middle">NOR</text>
<path class="dg-part" d="M185 140Q202 175 185 210Q230 210 255 175Q230 140 185 140Z"/><circle class="dg-part" cx="260" cy="175" r="5"/><text class="dg-small" x="218" y="180" text-anchor="middle">NOR</text></g>
<path class="dg-wire" data-sig="Qn" d="M265 75H346"/><path class="dg-wire" data-sig="Qbn" d="M265 175H346"/>
<circle class="dg-lamp" data-sig="Qn" cx="360" cy="75" r="12" stroke="#1b1d3a" stroke-width="3"/><circle class="dg-lamp" data-sig="Qbn" cx="360" cy="175" r="12" stroke="#1b1d3a" stroke-width="3"/>
<text x="360" y="50" text-anchor="middle" data-val="Qn" data-pre="Q = "></text><text x="360" y="212" text-anchor="middle" data-val="Qbn" data-pre="Q' = "></text></svg>`},
  tt:{label:'Gated SR latch table',html:`<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">E</th><th scope="col">S</th><th scope="col">R</th><th scope="col" class="sep">Q+</th><th scope="col" class="sep">Action</th></tr></thead><tbody>
<tr data-hl="t0"><td>0</td><td>X</td><td>X</td><td class="sep">Q</td><td class="sep">hold (closed)</td></tr>
<tr data-hl="t1"><td>1</td><td>0</td><td>0</td><td class="sep">Q</td><td class="sep">hold</td></tr>
<tr data-hl="t2"><td>1</td><td>0</td><td>1</td><td class="sep">0</td><td class="sep">reset</td></tr>
<tr data-hl="t3"><td>1</td><td>1</td><td>0</td><td class="sep is-1">1</td><td class="sep">set</td></tr>
<tr data-hl="t4"><td>1</td><td>1</td><td>1</td><td class="sep is-x">X</td><td class="sep">forbidden</td></tr></tbody></table></div>
<p class="bd-note">X in S, R: don't care. X in Q+: not allowed.</p>`}
 },
 rule:[['Inputs','S, R and enable E (also C, G or clock)'],['Inside','S·E and R·E feed an SR latch'],['E = 0','hold, whatever S and R are'],
   ['E = 1, S = R = 0','hold: Q+ = Q'],['E = 1, S = 0, R = 1','reset: Q+ = 0'],['E = 1, S = 1, R = 0','set: Q+ = 1'],
   ['E = 1, S = R = 1','forbidden: still not allowed'],['Triggering','level-triggered: listens the whole time E = 1']],
 more:[['Other names','clocked SR latch, SR latch with enable'],['NAND version',"four NAND gates; its forbidden outputs are Q = Q' = 1"],
   ['E falls while S = R = 1','both latch inputs released together: race, unpredictable'],['X in a table',"don't care: either value gives the same result"]],
 alt:['Think of a post box with a flap. Letters, which are S and R, can only drop in while the flap is open, which is E = 1.',
   'While the flap is shut, E = 0, nothing you push at it gets in, so the box keeps whatever it already holds.'],
 react:[{when:{E:0},say:'E = 0, so both AND gates output 0 and the latch sees hold. Q+ stays {Q}, whatever S = {S} and R = {R} say.'},
   {when:{mode:'forbidden'},say:"E = 1 lets S = 1 and R = 1 through together, so Q = Q' = 0. The enable did not remove the forbidden case."},
   {when:{mode:'set'},say:'E = 1 lets S = 1 through, so the latch is set and Q+ = 1.'},
   {when:{mode:'reset'},say:'E = 1 lets R = 1 through, so the latch is reset and Q+ = 0.'},
   {when:{mode:'hold'},say:'E = 1, but S = R = 0, so the latch holds and Q+ stays {Q}.'}],
 steps:[
  {kind:'hook',show:['gsr'],set:{E:0,S:0,R:0,Q:0},say:'A plain SR latch reacts the instant S or R changes, even to a tiny unwanted blip. Often you want it to listen only when you say so, like a door with a doorman.'},
  {kind:'idea',label:'The enable input',hl:['w-e'],say:'So we add a third input, the enable, written E. It is also called C, G or the clock input. While E = 0 the latch ignores S and R, and while E = 1 it listens.'},
  {kind:'idea',label:'AND gates in front',hl:['g-and'],say:'Here is how. S and R each pass through an AND gate with E before they reach the NOR latch. So the latch receives S·E and R·E instead of S and R.'},
  {kind:'see',label:'E = 0 blocks S',set:{E:0,S:1,R:0,Q:0},hl:['g-and'],say:'Watch with E = 0. S = 1, but the AND gate gives S·E = 1 · 0 = 0. The latch sees 0 and 0, which is hold, so Q stays 0.'},
  {kind:'cases',label:'E = 0: hold',set:{E:0,S:0,R:1,Q:1},hl:['w-e'],say:'Case one: the latch is closed. With E = 0 both AND gates give 0, whatever S and R are. Here R = 1, yet Q stays 1, because E = 0 means hold.'},
  {kind:'cases',label:'E = 1, S = R = 0: hold',set:{E:1,S:0,R:0,Q:1},hl:['g-latch'],say:'Case two: E = 1 opens the latch, and S = R = 0. Both AND gates pass 0, so the latch holds, and Q stays 1.'},
  {kind:'cases',label:'E = 1, S = 1: set',set:{E:1,S:1,R:0,Q:0},hl:['g-and','g-latch'],say:'Case three: E = 1 with S = 1 and R = 0. The AND gate passes the 1 to the latch, so it is set and Q+ = 1.'},
  {kind:'cases',label:'E = 1, R = 1: reset',set:{E:1,S:0,R:1,Q:1},hl:['g-and','g-latch'],say:'Case four: E = 1 with S = 0 and R = 1. Now R reaches the latch, so it resets and Q+ = 0.'},
  {kind:'cases',label:'E = 1, S = R = 1: forbidden',set:{E:1,S:1,R:1,Q:0},hl:['g-latch'],say:"Case five: E = 1 with S = 1 and R = 1. Both 1s reach the NOR latch, so Q = Q' = 0. The forbidden case is still here."},
  {kind:'cases',label:'E falls while S = R = 1',hl:['g-and'],say:'It gets worse if E drops to 0 while S = R = 1. Both AND outputs fall to 0 together, which releases both latch inputs at once: a race, so the result is unpredictable.'},
  {kind:'try',label:'Try the gated latch',set:{E:0,S:0,R:0,Q:0},goal:{when:{E:0,S:1,Qn:0},say:'S is 1, but E = 0 blocks it at the AND gate, so the latch holds and Q+ = 0. Now set E = 1 to let S through.'},
    say:'Your turn. With E = 0, try to set the latch by pressing S. Then open the latch with E = 1 and watch what changes.'},
  {kind:'see',label:'The table: E = 0',show:['tt'],hl:['t0'],say:"Here is the full table. In the S and R columns, X means don't care: when E = 0, S and R can be anything, and the latch holds."},
  {kind:'see',label:'The table: E = 1',hl:['t1','t2','t3','t4'],say:'The four rows with E = 1 are the SR latch\'s four cases again: hold, reset, set and forbidden. The enable simply decides whether those rows apply.'},
  {kind:'idea',label:'Level-triggered',show:['gsr'],set:{E:1,S:0,R:0,Q:0},say:'Notice that the latch listens for the whole time E = 1. If S or R change during that time, Q follows them. That makes the gated latch level-triggered, as you saw with the clock.'},
  {kind:'idea',label:'The NAND version',say:"Books often build it from four NAND gates instead. Two input NAND gates make S' and R' only while E = 1; with E = 0 they both output 1, which is the NAND latch's hold."},
  {kind:'cases',label:'NAND version: same table',say:"From outside, the NAND version follows the same table: S and R are active-high again. The one difference is its forbidden outputs, Q = Q' = 1, because the latch inside is a NAND latch."},
  {kind:'tip',show:['tt'],tip:{tag:'trap',note:'An enable does not remove the forbidden case: E = 1 with S = R = 1 is still not allowed.',for:'t4'},say:'Trap: students often think the enable fixes the SR latch. It only decides when the latch listens. While E = 1, S = R = 1 is just as forbidden as before.'},
  {kind:'tip',show:['gsr'],tip:{tag:'hook',note:'E is the doorman: E = 0, nobody gets in; E = 1, S and R walk through.',for:'g-and'},say:'Picture E as a doorman standing at the AND gates. With E = 0 nobody gets in, and with E = 1 the set and reset signals walk straight through.'},
  {kind:'rule',show:['rule'],say:'Here is the gated SR latch on one card: what E does, all five rows of its table, and how it is triggered.'},
  {kind:'check',show:['gsr'],ask:{opts:['1, because S = 1 sets it','0, because E = 0 holds','Forbidden'],a:1,why:['Set is tempting because S = 1 is the set input. But with E = 0 the AND gate turns S into 0 before it reaches the latch.','Right. E = 0 makes both AND gates output 0, so the latch holds its 0, whatever S says.','Forbidden is tempting when you see a 1 on an input. It needs E = 1 with S = R = 1, but here R = 0 and E = 0.']},
    say:'Quick check. A gated SR latch has E = 0, S = 1, R = 0, and it stores Q = 0. What is Q+?'},
  {kind:'check',ask:{opts:['E = 0, S = 1, R = 1','E = 1, S = 1, R = 1','E = 1, S = 0, R = 0'],a:1,why:['This is tempting because S = R = 1 appears. But E = 0 blocks both, so the latch just holds, which is allowed.',"Yes. With E = 1 both 1s reach the latch, giving Q = Q' = 0, and when E falls the result is unpredictable.",'This is tempting because nothing seems to happen. But S = R = 0 with E = 1 is simply hold, a normal case.']},
    say:'Which input combination is still not allowed on a gated SR latch?'},
  {kind:'more',show:['more'],say:'A few extra details are on the board, including what happens in the four-NAND version of this latch.'}
 ]},

/* ------------------------------------------------------------------ */
{id:'d-latch',title:'D latch',
 panels:{
  dl:{label:"D latch: S = D, R = D'",lab:{model:'dlatch',in:[{id:'E'},{id:'D'},{id:'Q',label:'Q now'}],
    read:["S = D · E = {SE}, R = D' · E = {RE}",'{note}',"Q+ = {Qn}, Q'+ = {Qbn}"],
    table:{key:'m',title:'Show all 8 rows',cols:[{k:'E'},{k:'D'},{k:'Q'},{k:'nD',h:"D'",sep:true},{k:'SE',h:'S'},{k:'RE',h:'R'},{k:'Qn',h:'Q+',sep:true},{k:'mode'}]}},
   fig:`<svg class="dg" viewBox="0 0 400 230" role="img" aria-label="D latch. D goes to the lower AND gate on the S side, and through an inverter, as D prime, to the upper AND gate on the R side. The enable E goes to both AND gates. The AND outputs drive a cross-coupled NOR latch with outputs Q and Q prime.">
<g data-hl="w-d"><path class="dg-wire" data-sig="D" d="M24 210H102"/><text x="12" y="215" text-anchor="middle">D</text><circle class="dg-node" data-sig="D" cx="34" cy="210" r="4.5"/></g>
<g data-hl="g-inv"><path class="dg-wire" data-sig="D" d="M34 210V40H46"/><path class="dg-part" d="M46 28L66 40L46 52Z"/><circle class="dg-part" cx="70" cy="40" r="4"/><path class="dg-wire" data-sig="nD" d="M74 40H102"/><text class="dg-small" x="86" y="22" text-anchor="middle" data-val="nD" data-pre="D' = "></text></g>
<g data-hl="w-e"><path class="dg-wire" data-sig="E" d="M62 125H78V70H102"/><path class="dg-wire" data-sig="E" d="M78 125V180H102"/><circle class="dg-node" data-sig="E" cx="78" cy="125" r="4.5"/><text x="52" y="130" text-anchor="middle">E</text></g>
<g data-hl="g-and"><path class="dg-part" d="M100 30H125A25 25 0 0 1 125 80H100Z"/><path class="dg-part" d="M100 170H125A25 25 0 0 1 125 220H100Z"/></g>
<path class="dg-wire" data-sig="RE" d="M150 55H192"/><path class="dg-wire" data-sig="SE" d="M150 195H192"/>
<text class="dg-small" x="168" y="24" text-anchor="middle" data-val="RE" data-pre="R = "></text><text class="dg-small" x="168" y="224" text-anchor="middle" data-val="SE" data-pre="S = "></text>
<path class="dg-wire" data-sig="Qn" d="M300 75V105L165 130V155H192"/><path class="dg-wire" data-sig="Qbn" d="M320 175V145L160 120V95H192"/><circle class="dg-node" data-sig="Qn" cx="300" cy="75" r="4.5"/><circle class="dg-node" data-sig="Qbn" cx="320" cy="175" r="4.5"/>
<g data-hl="g-latch"><path class="dg-part" d="M185 40Q202 75 185 110Q230 110 255 75Q230 40 185 40Z"/><circle class="dg-part" cx="260" cy="75" r="5"/><text class="dg-small" x="218" y="80" text-anchor="middle">NOR</text>
<path class="dg-part" d="M185 140Q202 175 185 210Q230 210 255 175Q230 140 185 140Z"/><circle class="dg-part" cx="260" cy="175" r="5"/><text class="dg-small" x="218" y="180" text-anchor="middle">NOR</text></g>
<path class="dg-wire" data-sig="Qn" d="M265 75H346"/><path class="dg-wire" data-sig="Qbn" d="M265 175H346"/>
<circle class="dg-lamp" data-sig="Qn" cx="360" cy="75" r="12" stroke="#1b1d3a" stroke-width="3"/><circle class="dg-lamp" data-sig="Qbn" cx="360" cy="175" r="12" stroke="#1b1d3a" stroke-width="3"/>
<text x="360" y="50" text-anchor="middle" data-val="Qn" data-pre="Q = "></text><text x="360" y="212" text-anchor="middle" data-val="Qbn" data-pre="Q' = "></text></svg>`},
  dt:{label:'D latch table',html:`<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">E</th><th scope="col">D</th><th scope="col" class="sep">Q+</th><th scope="col" class="sep">Action</th></tr></thead><tbody>
<tr data-hl="d0"><td>0</td><td>X</td><td class="sep">Q</td><td class="sep">hold (latched)</td></tr>
<tr data-hl="d1"><td>1</td><td>0</td><td class="sep">0</td><td class="sep">store 0 (reset)</td></tr>
<tr data-hl="d2"><td>1</td><td>1</td><td class="sep is-1">1</td><td class="sep">store 1 (set)</td></tr></tbody></table></div>
<p class="bd-eq" data-hl="d-eq">Q+ = ED + E'Q</p>`},
  block:{label:'Block diagrams (2017 Sem2 Q3b)',html:`<svg class="dg" viewBox="0 0 400 195" role="img" aria-label="Block diagrams. Left: a D latch box with inputs D and E on the left and outputs Q and Q prime on the right; the E input is plain. Right: a D flip-flop box with inputs D and CLK, where the clock input has a small triangle, and outputs Q and Q prime.">
<g data-hl="blk-l"><rect class="dg-part" x="55" y="25" width="90" height="110" rx="4"/><text x="100" y="160" text-anchor="middle">D latch</text></g>
<g data-hl="blk-d"><path class="dg-wire" d="M15 55H55"/><text x="64" y="60">D</text></g>
<g data-hl="blk-e"><path class="dg-wire" d="M15 105H55"/><text x="64" y="110">E</text></g>
<g data-hl="blk-q"><path class="dg-wire" d="M145 55H185"/><path class="dg-wire" d="M145 105H185"/><text x="137" y="60" text-anchor="end">Q</text><text x="137" y="110" text-anchor="end">Q'</text></g>
<g data-hl="blk-f"><rect class="dg-part" x="255" y="25" width="90" height="110" rx="4"/><text x="300" y="160" text-anchor="middle">D flip-flop</text>
<path class="dg-wire" d="M215 55H255"/><path class="dg-wire" d="M215 105H255"/><path class="dg-wire" d="M345 55H385"/><path class="dg-wire" d="M345 105H385"/>
<text x="264" y="60">D</text><text x="337" y="60" text-anchor="end">Q</text><text x="337" y="110" text-anchor="end">Q'</text></g>
<g data-hl="blk-tri"><path class="dg-edge" d="M255 95L268 105L255 115"/><text class="dg-small" x="272" y="110">CLK</text></g>
<text class="dg-small" x="100" y="184" text-anchor="middle">level: no triangle</text><text class="dg-small" x="300" y="184" text-anchor="middle">edge: triangle</text></svg>`}
 },
 rule:[['Inputs','data D and enable E'],['Inside',"gated SR latch with S = D and R = D'"],['E = 1','transparent: Q+ = D, so Q follows D'],
   ['E = 0','hold (latched): Q+ = Q'],['Equation',"Q+ = ED + E'Q"],['Forbidden input','none: S and R are never both 1'],
   ['Block diagram',"D, E in; Q, Q' out; plain E, no triangle"],['Triggering','level-triggered, because it is a latch']],
 more:[['Other names','data latch, delay latch, transparent latch'],['Gates inside','2 AND, 2 NOR and 1 NOT (or 4 NAND and 1 NOT)'],
   ['D flip-flop','same pins, but the clock input has a triangle: acts at the edge'],
   ['Uses','holding data steady, and as the building block of flip-flops'],['Past papers','2017 Sem2 Q3a and Q3b, 2012 Sem1 Q3a']],
 alt:['Think of a window with a blind. While the blind is up, E = 1, you see everything outside as it happens: that is Q following D.',
   'When the blind comes down, E = 0, you keep the last picture you saw, however the view outside changes.'],
 react:[{when:{mode:'transparent',D:1},say:"E = 1, so the latch is transparent. S = D = 1 and R = D' = 0, so Q+ = 1: Q copies D."},
   {when:{mode:'transparent'},say:"E = 1, so the latch is transparent. S = D = 0 and R = D' = 1, so Q+ = 0: Q copies D."},
   {when:{mode:'hold'},say:'E = 0, so both AND gates give 0 and the latch holds. Q+ stays {Q}, whatever D = {D} says.'}],
 steps:[
  {kind:'hook',show:['dl'],set:{E:0,D:0,Q:0},say:'The gated SR latch still has a forbidden input, and it needs two wires, S and R, to store a single bit. Would one data wire, which simply says what to store, not be simpler?'},
  {kind:'idea',label:'One data input',say:'That is the D latch, where D stands for data. It has one data input D and the enable E: while E = 1, Q copies D, and while E = 0, Q holds what it had.'},
  {kind:'idea',label:"Built from a gated SR latch",hl:['g-inv'],say:"It is built from the gated SR latch. D goes straight to the S side, and through a NOT gate, called an inverter, to the R side. So S = D and R = D'."},
  {kind:'idea',label:'No forbidden case',hl:['g-and'],say:'Because R is always the opposite of S, they can never both be 1. The forbidden case S = R = 1 simply cannot happen, so the D latch has no forbidden input.'},
  {kind:'cases',label:'E = 1, D = 1: store 1',set:{E:1,D:1,Q:0},hl:['g-and','g-latch'],say:'Case one: E = 1 and D = 1. Then S = 1 and R = 0, so the latch is set and Q+ = 1. Q has copied D.'},
  {kind:'cases',label:'E = 1, D = 0: store 0',set:{E:1,D:0,Q:1},hl:['g-inv','g-latch'],say:"Case two: E = 1 and D = 0. Now S = 0 and R = D' = 1, so the latch resets and Q+ = 0. Again Q has copied D."},
  {kind:'cases',label:'E = 0, D = 1: hold',set:{E:0,D:1,Q:0},hl:['w-e'],say:'Case three: E = 0 and D = 1. Both AND gates give 0, so the latch holds. Q stays 0, even though D is 1.'},
  {kind:'cases',label:'E = 0, D = 0: hold',set:{E:0,D:0,Q:1},hl:['w-e'],say:'Case four: E = 0 and D = 0. The latch is closed again, so Q holds its 1, even though D is 0.'},
  {kind:'idea',label:'Transparent while E = 1',set:{E:1,D:1,Q:1},hl:['w-d'],say:'While E = 1, every change of D passes straight through to Q, after a tiny gate delay. It is as if Q looked through a window at D, so the D latch is called a transparent latch.'},
  {kind:'see',label:'Latched when E falls',set:{E:0,D:1,Q:1},hl:['w-e'],say:'When E falls to 0, the window shuts. Whatever D was at that moment is kept, or latched, and later changes of D are ignored until E = 1 again.'},
  {kind:'try',label:'Try the D latch',set:{E:1,D:0,Q:0},goal:{when:{E:0,D:0,Qn:1},say:'There it is: D = 0, but E = 0 shut the window, so Q+ holds 1. The latch remembers the last D it saw while it was open.'},
    say:'Your turn: store a 1 in the latch, then close it and change D, copying Q+ into Q now as you go. Can you reach D = 0 while Q+ still shows 1?'},
  {kind:'see',label:'The D latch table',show:['dt'],hl:['d0','d1','d2'],say:"Here is the D latch table. With E = 0 the next state is Q, and with E = 1 it is D. In one equation: Q+ = ED + E'Q."},
  {kind:'idea',label:'No hold value on D',hl:['d1','d2'],say:'Notice that D itself has no hold value: D = 0 stores 0 and D = 1 stores 1. The only way to keep the old value is E = 0.'},
  {kind:'idea',label:'Draw it as a block',show:['block'],hl:['blk-l','blk-d','blk-e','blk-q'],say:"Exams ask you to draw the D latch as a block, as in 2017 Semester 2, Question 3b. Draw a box with D and E on the left, and Q and Q' on the right."},
  {kind:'see',label:'The enable pin',hl:['blk-e'],say:'The enable pin is drawn plain, with no triangle, because a latch listens to a level. Some books label it C or G instead of E.'},
  {kind:'tip',tip:{tag:'insight',note:"Show and label all four pins: D, E, Q and Q'. The outputs earn marks too.",for:'blk-q'},say:"The past paper's model answer lists only the inputs, D and E. The question says label all inputs and outputs, so always draw Q and Q' as well."},
  {kind:'tip',tip:{tag:'connects',note:'D flip-flop: same box, but CLK has a triangle. It takes D only at the clock edge.',for:'blk-tri'},say:'Look at the second box. A D flip-flop has the same pins, but its clock input carries a triangle, meaning it copies D only at the clock edge. That is the next lesson.'},
  {kind:'tip',show:['dl'],tip:{tag:'trap',note:'WRONG WAY: draw a latch Q changing only at edges of E. RIGHT WAY: while E = 1, Q copies every change of D.',for:'w-d'},say:'When you draw timing diagrams later, do not treat a latch like a flip-flop. While E = 1 its Q copies every change of D, not just the value at an edge.'},
  {kind:'rule',show:['rule'],say:'Here is the D latch on one card: how it is built, its two behaviours, its equation, and how to draw its block.'},
  {kind:'check',ask:{opts:['Q follows it: 0, then 1, then 0','Q changes once, at the end','Q stays at its old value'],a:0,why:['Right. While E = 1 the latch is transparent, so Q copies every change of D.','Changing once is tempting if you think of a flip-flop, which samples only at an edge. A latch listens for the whole time E = 1.','Staying put is what happens when E = 0. With E = 1 the window is open, so D gets through.']},
    say:'Quick check. E stays at 1 while D goes 0, then 1, then 0. What does Q do?'},
  {kind:'check',ask:{opts:["An inverter makes R = D', so S and R are never both 1",'The enable E blocks S = R = 1','Its NOR gates cannot output 0 together'],a:0,why:["Yes. S = D and R = D' are always opposites, so S = R = 1 is impossible.",'This is tempting because E does block inputs, but only while E = 0. In a gated SR latch, E = 1 still lets S = R = 1 through.','This is tempting if you forget the NOR latch. NOR gates can both output 0; that is exactly the forbidden state. The inverter is what prevents it.']},
    say:'Why can a D latch never reach the forbidden SR state?'},
  {kind:'more',show:['more'],say:'A few extra facts are on the board, including the other names for the D latch that multiple choice questions like to use.'}
 ]}
]});
