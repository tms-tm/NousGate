/* Module 6A lesson, part 4: the multiplexer, functions on a MUX, and bigger MUXes from smaller ones.
   Format: see DESIGN.md, "Teacher-led lessons". Every bubble is 1 to 3 full sentences, 40 words or fewer.
   Method names match the Worked examples page (labs.js C.muxfn): Method 1 = all variables on the selects,
   Method 2 = last variable on the data inputs, Method 3 = first variable (A) on the data inputs. */
NG.lesson('m6a',{order:4,concepts:[

/* ------------------------------------------------------------------ */
{id:'mux',title:'Multiplexer',
 panels:{
  cams:{label:'One broadcast, four cameras',html:`<div class="table-wrap"><table class="table table--compare"><thead><tr><th scope="col">Football broadcast</th><th scope="col">MUX</th></tr></thead><tbody>
<tr data-hl="n-in"><th scope="row">4 cameras</th><td>data inputs I0 to I3</td></tr>
<tr data-hl="n-sel"><th scope="row">director's 2 switches</th><td>select lines S1 S0</td></tr>
<tr data-hl="n-out"><th scope="row">1 broadcast</th><td>output Y</td></tr></tbody></table></div>`},
  mux:{label:'4:1 MUX',lab:{model:'mux4',in:[{id:'S1'},{id:'S0'},{id:'I0'},{id:'I1'},{id:'I2'},{id:'I3'}],
    read:['S1 S0 = {S1}{S0}, the number {k}, so the MUX picks I{k}','Y = I{k} = {Y}']},
   fig:`<svg class="dg" viewBox="0 0 380 280" role="img" aria-label="A 4-to-1 multiplexer. Data inputs I0 to I3 enter on the left, select lines S1 and S0 enter at the bottom, and the dashed path chosen by the selects joins one data input to the output Y on the right.">
<text class="dg-small" x="195" y="20" text-anchor="middle">4:1 MUX</text>
<polygon class="dg-part" points="140,30 250,65 250,195 140,230"/>
<g data-hl="in0"><path class="dg-wire" data-sig="I0" d="M44 60H140"/><text x="34" y="65" text-anchor="end">I0</text></g>
<g data-hl="in1"><path class="dg-wire" data-sig="I1" d="M44 100H140"/><text x="34" y="105" text-anchor="end">I1</text></g>
<g data-hl="in2"><path class="dg-wire" data-sig="I2" d="M44 140H140"/><text x="34" y="145" text-anchor="end">I2</text></g>
<g data-hl="in3"><path class="dg-wire" data-sig="I3" d="M44 180H140"/><text x="34" y="185" text-anchor="end">I3</text></g>
<path class="dg-wire" data-sig="p0" style="stroke-dasharray:6 5" d="M140 60L250 130"/><path class="dg-wire" data-sig="p1" style="stroke-dasharray:6 5" d="M140 100L250 130"/>
<path class="dg-wire" data-sig="p2" style="stroke-dasharray:6 5" d="M140 140L250 130"/><path class="dg-wire" data-sig="p3" style="stroke-dasharray:6 5" d="M140 180L250 130"/>
<g data-hl="out"><path class="dg-wire" data-sig="Y" d="M250 130H320"/><circle class="dg-lamp" data-sig="Y" cx="334" cy="130" r="12" stroke="#1b1d3a" stroke-width="3"/><text x="334" y="166" text-anchor="middle" data-val="Y" data-pre="Y = "></text></g>
<g data-hl="sel"><path class="dg-wire" data-sig="S1" d="M180 250V217"/><path class="dg-wire" data-sig="S0" d="M215 250V206"/><text x="180" y="270" text-anchor="middle">S1</text><text x="215" y="270" text-anchor="middle">S0</text></g>
<text class="dg-small" x="300" y="250" text-anchor="middle" data-val="k" data-pre="picks I"></text></svg>`},
  two:{label:'2:1 MUX: one select line',html:`<p class="bd-eq">Y = S'I0 + SI1</p>
<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">S</th><th scope="col">S'</th><th scope="col" class="sep">Y</th></tr></thead><tbody>
<tr data-hl="s0"><td>0</td><td>1</td><td class="sep">I0</td></tr><tr data-hl="s1"><td>1</td><td>0</td><td class="sep">I1</td></tr></tbody></table></div>`},
  eq4:{label:'4:1 MUX equation',html:`<p class="bd-eq">Y = <span data-hl="c0">S1'S0'I0</span> + <span data-hl="c1">S1'S0I1</span> + <span data-hl="c2">S1S0'I2</span> + <span data-hl="c3">S1S0I3</span></p>
<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">S1</th><th scope="col">S0</th><th scope="col">product = 1</th><th scope="col" class="sep">Y</th></tr></thead><tbody>
<tr data-hl="c0"><td>0</td><td>0</td><td>S1'S0'</td><td class="sep">I0</td></tr><tr data-hl="c1"><td>0</td><td>1</td><td>S1'S0</td><td class="sep">I1</td></tr>
<tr data-hl="c2"><td>1</td><td>0</td><td>S1S0'</td><td class="sep">I2</td></tr><tr data-hl="c3"><td>1</td><td>1</td><td>S1S0</td><td class="sep">I3</td></tr></tbody></table></div>`},
  size:{label:'How many select lines?',html:`<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">MUX</th><th scope="col">data inputs</th><th scope="col" class="sep">select lines</th></tr></thead><tbody>
<tr data-hl="r2"><td>2:1</td><td>2 = 2¹</td><td class="sep">1</td></tr><tr data-hl="r4"><td>4:1</td><td>4 = 2²</td><td class="sep">2</td></tr>
<tr data-hl="r8"><td>8:1</td><td>8 = 2³</td><td class="sep">3</td></tr><tr data-hl="r16"><td>16:1</td><td>16 = 2⁴</td><td class="sep">4</td></tr></tbody></table></div>
<p class="bd-eq">2ⁿ data inputs ↔ n select lines</p>`},
  en:{label:'Enable input E',html:`<p class="bd-eq">Y = E(S1'S0'I0 + S1'S0I1 + S1S0'I2 + S1S0I3)</p>
<ul class="bd-list"><li data-hl="e0">E = 0: Y = 0, whatever the selects and data</li><li data-hl="e1">E = 1: Y = the selected input</li></ul>`},
  gates:{label:'Inside a 4:1 MUX',lab:{model:'mux4',in:[{id:'S1'},{id:'S0'},{id:'I0'},{id:'I1'},{id:'I2'},{id:'I3'}],
    read:['S1 S0 = {S1}{S0}: only minterm m{k} is 1','T0 T1 T2 T3 = {T0} {T1} {T2} {T3}','Y = T0 + T1 + T2 + T3 = {Y}']},
   fig:`<svg class="dg" viewBox="0 0 400 300" role="img" aria-label="Inside a 4-to-1 multiplexer: four AND gates each combine one data input with one minterm of the select lines, S1'S0', S1'S0, S1S0' and S1S0, and an OR gate joins their outputs T0 to T3 into Y.">
<g data-hl="and0"><path class="dg-wire" data-sig="I0" d="M62 30H152"/><path class="dg-wire" data-sig="p0" d="M62 50H152"/><path class="dg-part" d="M150 20H175A20 20 0 0 1 175 60H150Z"/><text x="54" y="35" text-anchor="end">I0</text><text class="dg-small" x="54" y="55" text-anchor="end">S1'S0'</text></g>
<g data-hl="and1"><path class="dg-wire" data-sig="I1" d="M62 100H152"/><path class="dg-wire" data-sig="p1" d="M62 120H152"/><path class="dg-part" d="M150 90H175A20 20 0 0 1 175 130H150Z"/><text x="54" y="105" text-anchor="end">I1</text><text class="dg-small" x="54" y="125" text-anchor="end">S1'S0</text></g>
<g data-hl="and2"><path class="dg-wire" data-sig="I2" d="M62 170H152"/><path class="dg-wire" data-sig="p2" d="M62 190H152"/><path class="dg-part" d="M150 160H175A20 20 0 0 1 175 200H150Z"/><text x="54" y="175" text-anchor="end">I2</text><text class="dg-small" x="54" y="195" text-anchor="end">S1S0'</text></g>
<g data-hl="and3"><path class="dg-wire" data-sig="I3" d="M62 240H152"/><path class="dg-wire" data-sig="p3" d="M62 260H152"/><path class="dg-part" d="M150 230H175A20 20 0 0 1 175 270H150Z"/><text x="54" y="245" text-anchor="end">I3</text><text class="dg-small" x="54" y="265" text-anchor="end">S1S0</text></g>
<path class="dg-wire" data-sig="T0" d="M195 40H225V125H255"/><path class="dg-wire" data-sig="T1" d="M195 110H237V137H258"/><path class="dg-wire" data-sig="T2" d="M195 180H237V153H258"/><path class="dg-wire" data-sig="T3" d="M195 250H225V165H255"/>
<g data-hl="or"><path class="dg-part" d="M250 115Q266 145 250 175Q295 175 315 145Q295 115 250 115Z"/><text class="dg-small" x="282" y="106" text-anchor="middle">OR</text></g>
<path class="dg-wire" data-sig="Y" d="M315 145H340"/><text x="346" y="150" data-val="Y" data-pre="Y = "></text></svg>`},
  xortt:{label:'Data inputs fixed at 0, 1, 1, 0',html:`<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">S1</th><th scope="col">S0</th><th scope="col">picks</th><th scope="col" class="sep">Y</th><th scope="col" class="sep">S1 ⊕ S0</th></tr></thead><tbody>
<tr data-hl="x00"><td>0</td><td>0</td><td>I0</td><td class="sep">0</td><td class="sep">0</td></tr><tr data-hl="x01"><td>0</td><td>1</td><td>I1</td><td class="sep is-1">1</td><td class="sep is-1">1</td></tr>
<tr data-hl="x10"><td>1</td><td>0</td><td>I2</td><td class="sep is-1">1</td><td class="sep is-1">1</td></tr><tr data-hl="x11"><td>1</td><td>1</td><td>I3</td><td class="sep">0</td><td class="sep">0</td></tr></tbody></table></div>
<p class="bd-eq" data-hl="xeq">Y = S1'S0(1) + S1S0'(1) = S1'S0 + S1S0' = S1 ⊕ S0</p>`}
 },
 rule:[['MUX','data selector: 2ⁿ data inputs, n select lines, 1 output'],['2:1 MUX',"Y = S'I0 + SI1"],['4:1 MUX',"Y = S1'S0'I0 + S1'S0I1 + S1S0'I2 + S1S0I3"],
   ['Which input','selects read as a binary number k pick Ik'],['Select lines','2:1 has 1, 4:1 has 2, 8:1 has 3, 16:1 has 4'],
   ['Enable E','E = 0 forces Y = 0'],['Sum of minterms','Y = Σ mk Ik, mk = minterm k of the selects'],['Data inputs 0, 1, 1, 0','Y = S1 ⊕ S0 (XOR)']],
 more:[['Other name','data selector; a DEMUX is the opposite, a data distributor'],['Gates inside a 4:1','four 3-input ANDs, one 4-input OR, two NOTs'],
   ['Enable','also called strobe; only mention it if the question does'],['Odd sizes','N data inputs need log₂N select lines, rounded up']],
 alt:['Think of a railway junction where four tracks merge into one main line. The signal box has two levers, and only the train on the chosen track gets through.',
   'The tracks are the data inputs, the levers are the select lines, and the main line is the output. The levers never carry a train themselves; they only choose.'],
 react:[{when:{Y:1},say:'S1 S0 = {S1}{S0}, which is the number {k}, so the MUX passes I{k}. I{k} is 1, so Y = 1.'},
   {when:{Y:0},say:'S1 S0 = {S1}{S0} picks I{k}, and I{k} is 0 right now, so Y = 0. The other data inputs make no difference.'}],
 steps:[
  {kind:'hook',show:['cams'],say:'Picture a football match filmed by four cameras. The broadcast can show only one camera at a time, so the director flips two switches to choose which. A multiplexer, or MUX, does exactly this job with bits.'},
  {kind:'idea',hl:['n-in','n-sel','n-out'],say:'In a MUX, the cameras are the data inputs, I0 to I3. The director\'s switches are the select lines, S1 and S0, and the broadcast is the one output, Y. So a MUX is also called a data selector.'},
  {kind:'see',show:['mux'],set:{S1:1,S0:0,I0:0,I1:0,I2:1,I3:0},hl:['in2','out'],say:'Look at the board. The select lines read S1 S0 = 10, which is the number 2, so the MUX joins input I2 to the output. I2 is 1, so Y = 1.'},
  {kind:'see',set:{I0:1,I1:1,I2:0,I3:1},hl:['in2','out'],say:'Now I have set I2 to 0 and every other data input to 1. The selects still say 2, so Y follows I2 down to 0. Inputs that are not selected are simply ignored.'},
  {kind:'try',label:'Try the MUX',goal:{when:{k:3,Y:1},say:'You set S1 S0 = 11, the number 3, and I3 is 1, so Y = 1. The dashed path on the board runs from I3 straight to the output.'},
    say:'Your turn. Set the data switches to any pattern, then change S1 and S0 and watch the dashed path move. Can you make Y = 1 by selecting I3?'},
  {kind:'idea',show:['two'],say:'Start with the smallest one, the 2:1 MUX, which has two data inputs and one output. Two inputs need only one select line, S. Its equation is Y = S\'I0 + SI1.'},
  {kind:'cases',label:'2:1 with S = 0',hl:['s0'],say:'The prime mark means NOT, so S\' is 1 when S is 0. With S = 0 the first term becomes I0, and the second is 0 times I1, which is 0. So Y = I0.'},
  {kind:'cases',label:'2:1 with S = 1',hl:['s1'],say:'With S = 1, S\' is 0, so the first term vanishes. The second term becomes 1 times I1, so Y = I1. One select line is enough to choose between two inputs.'},
  {kind:'idea',show:['eq4','mux'],set:{S1:0,S0:0,I0:1,I1:0,I2:1,I3:0},say:'A 4:1 MUX needs two select lines, because two bits can count 00, 01, 10 and 11. Its equation has one term for each pattern: Y = S1\'S0\'I0 + S1\'S0I1 + S1S0\'I2 + S1S0I3.'},
  {kind:'cases',label:'Selects 00',set:{S1:0,S0:0},hl:['c0','in0'],say:'Case 00: S1 = 0 and S0 = 0, so S1\'S0\' = 1 and the other three products are 0. Only the first term survives, so Y = I0.'},
  {kind:'cases',label:'Selects 01',set:{S1:0,S0:1},hl:['c1','in1'],say:'Case 01: S1 = 0 and S0 = 1. Now only S1\'S0 equals 1, so only the second term survives and Y = I1. The binary number 01 is 1, and the input picked is I1.'},
  {kind:'cases',label:'Selects 10',set:{S1:1,S0:0},hl:['c2','in2'],say:'Case 10: S1 = 1 and S0 = 0. Only S1S0\' equals 1, so Y = I2. Read as a binary number, 10 is 2.'},
  {kind:'cases',label:'Selects 11',set:{S1:1,S0:1},hl:['c3','in3'],say:'Case 11: both selects are 1, so only S1S0 equals 1 and Y = I3. In every case exactly one term is awake, the one whose number matches the selects.'},
  {kind:'tip',hl:['sel'],tip:{tag:'trap',note:'S1 is the most significant bit: S1 S0 = 10 means 2, so it picks I2, not I1.',for:'sel'},say:'Here is a trap. S1 is the most significant bit, or MSB, the one worth 2, so S1 S0 = 10 means 2 and picks I2. Read the selects backwards and you pick the wrong input.'},
  {kind:'idea',show:['size'],say:'How many select lines does a bigger MUX need? Each extra select line doubles the number of patterns it can count. So n select lines can choose between 2 to the power n data inputs.'},
  {kind:'cases',label:'2:1',hl:['r2'],say:'A 2:1 MUX has 2 data inputs. 2 is 2 to the power 1, so it needs 1 select line.'},
  {kind:'cases',label:'4:1',hl:['r4'],say:'A 4:1 MUX has 4 data inputs. 4 is 2 to the power 2, so it needs 2 select lines, S1 and S0.'},
  {kind:'cases',label:'8:1',hl:['r8'],say:'An 8:1 MUX has 8 data inputs. 8 is 2 to the power 3, so it needs 3 select lines, S2, S1 and S0.'},
  {kind:'cases',label:'16:1',hl:['r16'],say:'A 16:1 MUX has 16 data inputs. 16 is 2 to the power 4, so it needs 4 select lines, S3 down to S0.'},
  {kind:'tip',tip:{tag:'speed',note:'Select lines = log₂(data inputs): 32 inputs need 5. Not safe when the count is not a power of 2: round up.',for:'r16'},say:'A quick way to count: ask how many times you double 1 to reach the number of inputs. That is not safe when the count is not a power of 2; then you round up.'},
  {kind:'cases',label:'Enable off',show:['en'],hl:['e0'],say:'Some MUX chips also have an enable input, E, which multiplies the whole equation. When the enable is off, E = 0, the output is forced to 0 whatever the selects and data say.'},
  {kind:'cases',label:'Enable on',hl:['e1'],say:'When E = 1, the MUX works normally and passes the selected input. Only bring the enable up when a question mentions enable or strobe, because a MUX does not need one.'},
  {kind:'idea',show:['gates'],set:{S1:0,S0:1,I0:1,I1:1,I2:0,I3:1},say:'Now look inside a 4:1 MUX. Each select pattern is a minterm, an AND of all the select variables that is 1 for exactly one pattern. Each minterm is ANDed with its own data input.'},
  {kind:'see',hl:['and1','or'],say:'Here S1 S0 = 01, so only the minterm S1\'S0 is 1. Its AND gate passes I1 = 1, the other three AND gates give 0, and the OR gate outputs Y = 1.'},
  {kind:'tip',tip:{tag:'connects',note:'Y = Σ mk Ik: a MUX holds every minterm of its select lines.',for:'or'},say:'So a MUX is a sum of minterms of its select lines, each ANDed with a data input. The data inputs decide which minterms count, and that is how a MUX can make any function.'},
  {kind:'idea',show:['mux'],set:{S1:0,S0:0,I0:0,I1:1,I2:1,I3:0},say:'Let us test that idea. Instead of changing signals, tie each data input to a fixed 0 or 1, here 0, 1, 1 and 0. Now Y depends only on the select lines.'},
  {kind:'try',label:'Read the MUX',say:'Leave the data switches alone and step S1 and S0 through 00, 01, 10 and 11. Note Y each time. Which gate gives the same four answers?',
    react:[{when:{S1:0,S0:0,I0:0,I1:1,I2:1,I3:0},say:'S1 S0 = 00 picks I0, which is tied to 0, so Y = 0. Notice that the two selects are equal here.'},
     {when:{S1:0,S0:1,I0:0,I1:1,I2:1,I3:0},say:'S1 S0 = 01 picks I1, which is tied to 1, so Y = 1. This time the two selects are different.'},
     {when:{S1:1,S0:0,I0:0,I1:1,I2:1,I3:0},say:'S1 S0 = 10 picks I2, which is tied to 1, so Y = 1. Again the selects are different.'},
     {when:{S1:1,S0:1,I0:0,I1:1,I2:1,I3:0},say:'S1 S0 = 11 picks I3, which is tied to 0, so Y = 0. The selects are equal again, and Y is 0 again.'},
     {say:'You changed a data switch, so the inputs no longer read 0, 1, 1, 0. Set I0 to I3 back to 0, 1, 1, 0 to finish the experiment.'}]},
  {kind:'see',show:['mux','xortt'],hl:['x01','x10'],say:'Here are the four answers: Y = 0, 1, 1, 0. Y is 1 exactly when S1 and S0 are different, which is the exclusive OR, or XOR. So this MUX computes Y = S1 XOR S0.'},
  {kind:'cases',label:'Check by the equation',hl:['xeq'],say:'Check it a second way with the equation. Only the terms whose data input is 1 survive, so Y = S1\'S0 + S1S0\'. That is exactly the XOR formula.'},
  {kind:'rule',show:['rule'],say:'Here is the whole multiplexer on one card: what it does, both equations, how many select lines, the enable, and why it is a sum of minterms.'},
  {kind:'check',ask:{opts:['5','16','32'],a:0,why:['Right. 2 to the power 5 is 32, so five select lines can number all 32 inputs.','16 is tempting because it is half of 32. But each select line doubles the count rather than adding to it, so five lines already reach 32.','32 is tempting if you think each input needs its own select line. But the selects work together as one binary number, and 5 bits can count to 32.']},
    say:'Quick check. A MUX has 32 data inputs. How many select lines does it need?'},
  {kind:'check',show:['mux'],set:{S1:1,S0:0,I0:0,I1:1,I2:0,I3:1},ask:{opts:['Y = 0','Y = 1'],a:0,why:['Right. S1 is the MSB, so 10 is the number 2, and the MUX passes I2, which is 0.','This is tempting if you read the selects backwards as 01, which would pick I1 = 1. But S1 is the MSB, so 10 means 2 and the MUX picks I2 = 0.']},
    say:'One more. The board shows I0 = 0, I1 = 1, I2 = 0, I3 = 1 and S1 S0 = 10. Before you look at the lamp, what is Y?'},
  {kind:'more',show:['more'],say:'A few extra facts are on the board, including the gates inside a 4:1 MUX. They are handy for multiple choice questions.'}
 ]},

/* ------------------------------------------------------------------ */
{id:'mux-functions',title:'Functions on a MUX',
 panels:{
  m1:{label:'Method 1: F = Σm(1, 3, 5, 6) on an 8:1 MUX',html:`<p class="bd-eq" data-hl="m1sel">A → S2, B → S1, C → S0</p>
<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">m</th><th scope="col">A B C</th><th scope="col" class="sep">F</th><th scope="col" class="sep">data input</th></tr></thead><tbody>
<tr><td>0</td><td>0 0 0</td><td class="sep">0</td><td class="sep">I0 = 0</td></tr><tr data-hl="m1on"><td>1</td><td>0 0 1</td><td class="sep is-1">1</td><td class="sep">I1 = 1</td></tr>
<tr><td>2</td><td>0 1 0</td><td class="sep">0</td><td class="sep">I2 = 0</td></tr><tr data-hl="m1on"><td>3</td><td>0 1 1</td><td class="sep is-1">1</td><td class="sep">I3 = 1</td></tr>
<tr><td>4</td><td>1 0 0</td><td class="sep">0</td><td class="sep">I4 = 0</td></tr><tr data-hl="m1on"><td>5</td><td>1 0 1</td><td class="sep is-1">1</td><td class="sep">I5 = 1</td></tr>
<tr data-hl="m1on"><td>6</td><td>1 1 0</td><td class="sep is-1">1</td><td class="sep">I6 = 1</td></tr><tr><td>7</td><td>1 1 1</td><td class="sep">0</td><td class="sep">I7 = 0</td></tr></tbody></table></div>`},
  pairs:{label:'Method 2: F = Σm(1, 3, 5, 6) on a 4:1 MUX',html:`<p class="bd-eq">A → S1, B → S0, C → data inputs</p>
<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">input</th><th scope="col">A B</th><th scope="col">rows</th><th scope="col" class="sep">F, C = 0</th><th scope="col">F, C = 1</th><th scope="col" class="sep">data</th></tr></thead><tbody>
<tr data-hl="p0"><td>I0</td><td>0 0</td><td>m0, m1</td><td class="sep">0</td><td class="is-1">1</td><td class="sep">C</td></tr>
<tr data-hl="p1"><td>I1</td><td>0 1</td><td>m2, m3</td><td class="sep">0</td><td class="is-1">1</td><td class="sep">C</td></tr>
<tr data-hl="p2"><td>I2</td><td>1 0</td><td>m4, m5</td><td class="sep">0</td><td class="is-1">1</td><td class="sep">C</td></tr>
<tr data-hl="p3"><td>I3</td><td>1 1</td><td>m6, m7</td><td class="sep is-1">1</td><td>0</td><td class="sep">C'</td></tr></tbody></table></div>`},
  prule:{label:'The pair rule',html:`<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">F, C = 0</th><th scope="col">F, C = 1</th><th scope="col" class="sep">data input</th></tr></thead><tbody>
<tr data-hl="pr00"><td>0</td><td>0</td><td class="sep">0</td></tr><tr data-hl="pr11"><td class="is-1">1</td><td class="is-1">1</td><td class="sep">1</td></tr>
<tr data-hl="pr01"><td>0</td><td class="is-1">1</td><td class="sep">C</td></tr><tr data-hl="pr10"><td class="is-1">1</td><td>0</td><td class="sep">C'</td></tr></tbody></table></div>`},
  fn:{label:'Live: A on S1, B on S0, C on the data inputs',lab:{model:'muxfn',in:[{id:'A'},{id:'B'},{id:'C'},{id:'F',label:'F',kind:'fn',x:true,v:[0,1,0,1,0,1,1,0]}],
    read:['F = Σm({on})','C on the data inputs: I0 to I3 = {list}','A on the data inputs instead: {listA}','Row {m}: A B = {A}{B} picks {sel}, so Y = {Y}; F = {F}, {ok}'],
    table:{in:['A','B','C'],key:'m',title:'Show all 8 rows',cols:[{k:'A'},{k:'B'},{k:'C'},{k:'sel',h:'picks',sep:true},{k:'Y'},{k:'F',sep:true}]}},
   fig:`<svg class="dg" viewBox="0 0 380 280" role="img" aria-label="A 4-to-1 multiplexer used as a function: A drives select S1, B drives select S0, each data input I0 to I3 is labelled with what it is tied to, 0, 1, C or C prime, and the selected path joins one of them to the output Y.">
<text class="dg-small" x="195" y="20" text-anchor="middle">4:1 MUX</text>
<polygon class="dg-part" points="140,30 250,65 250,195 140,230"/>
<g data-hl="fin0"><path class="dg-wire" d="M82 60H140"/><text x="8" y="65" data-val="I0" data-pre="I0 = "></text></g>
<g data-hl="fin1"><path class="dg-wire" d="M82 100H140"/><text x="8" y="105" data-val="I1" data-pre="I1 = "></text></g>
<g data-hl="fin2"><path class="dg-wire" d="M82 140H140"/><text x="8" y="145" data-val="I2" data-pre="I2 = "></text></g>
<g data-hl="fin3"><path class="dg-wire" d="M82 180H140"/><text x="8" y="185" data-val="I3" data-pre="I3 = "></text></g>
<path class="dg-wire" data-sig="p0" style="stroke-dasharray:6 5" d="M140 60L250 130"/><path class="dg-wire" data-sig="p1" style="stroke-dasharray:6 5" d="M140 100L250 130"/>
<path class="dg-wire" data-sig="p2" style="stroke-dasharray:6 5" d="M140 140L250 130"/><path class="dg-wire" data-sig="p3" style="stroke-dasharray:6 5" d="M140 180L250 130"/>
<g data-hl="fout"><path class="dg-wire" data-sig="Y" d="M250 130H320"/><circle class="dg-lamp" data-sig="Y" cx="334" cy="130" r="12" stroke="#1b1d3a" stroke-width="3"/><text x="334" y="166" text-anchor="middle" data-val="Y" data-pre="Y = "></text></g>
<g data-hl="fsel"><path class="dg-wire" data-sig="A" d="M180 250V217"/><path class="dg-wire" data-sig="B" d="M215 250V206"/><text x="180" y="270" text-anchor="middle">A</text><text x="215" y="270" text-anchor="middle">B</text></g>
<text class="dg-small" x="310" y="236" text-anchor="middle" data-val="m" data-pre="row "></text><text class="dg-small" x="310" y="256" text-anchor="middle" data-val="F" data-pre="F = "></text></svg>`},
  dc:{label:'Don\'t-cares: F = Σm(2, 6, 7) + d(1, 3, 4)',html:`<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">input</th><th scope="col">rows</th><th scope="col" class="sep">F, C = 0</th><th scope="col">F, C = 1</th><th scope="col" class="sep">X taken as</th><th scope="col" class="sep">data</th></tr></thead><tbody>
<tr data-hl="dc0"><td>I0</td><td>m0, m1</td><td class="sep">0</td><td class="is-x">X</td><td class="sep">0</td><td class="sep">0</td></tr>
<tr data-hl="dc1"><td>I1</td><td>m2, m3</td><td class="sep is-1">1</td><td class="is-x">X</td><td class="sep">1</td><td class="sep">1</td></tr>
<tr data-hl="dc2"><td>I2</td><td>m4, m5</td><td class="sep is-x">X</td><td>0</td><td class="sep">0</td><td class="sep">0</td></tr>
<tr data-hl="dc3"><td>I3</td><td>m6, m7</td><td class="sep is-1">1</td><td class="is-1">1</td><td class="sep">no X</td><td class="sep">1</td></tr></tbody></table></div>
<p class="bd-eq" data-hl="dcres">Good choice: 0, 1, 0, 1, so F = B</p><p class="bd-eq" data-hl="dcbad">Every X as 0: 0, C', 0, 1</p>`},
  alist:{label:'Method 3: A on the data inputs, F = Σm(1, 2, 5, 6)',html:`<p class="bd-eq">B → S1, C → S0, A → data inputs</p>
<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col"></th><th scope="col">I0</th><th scope="col">I1</th><th scope="col">I2</th><th scope="col">I3</th></tr></thead><tbody>
<tr><th scope="row">A = 0</th><td data-hl="ac0">m0</td><td class="is-1" data-hl="ac1">m1</td><td class="is-1" data-hl="ac2">m2</td><td data-hl="ac3">m3</td></tr>
<tr><th scope="row">A = 1</th><td data-hl="ac0">m4</td><td class="is-1" data-hl="ac1">m5</td><td class="is-1" data-hl="ac2">m6</td><td data-hl="ac3">m7</td></tr>
<tr><th scope="row">data</th><td data-hl="ac0">0</td><td data-hl="ac1">1</td><td data-hl="ac2">1</td><td data-hl="ac3">0</td></tr></tbody></table></div>
<ul class="bd-list" data-hl="arule"><li>neither → 0, both → 1</li><li>only the A = 1 row → A, only the A = 0 row → A'</li></ul>
<p class="bd-eq" data-hl="acmp">Method 2, C on the data inputs: C, C', C, C'</p>`},
  four:{label:'4 variables on an 8:1 MUX: F = Σm(1, 3, 4, 11, 12, 13, 14, 15)',html:`<p class="bd-eq">A → S2, B → S1, C → S0, D → data inputs</p>
<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">input</th><th scope="col">rows</th><th scope="col" class="sep">F, D = 0</th><th scope="col">F, D = 1</th><th scope="col" class="sep">data</th></tr></thead><tbody>
<tr data-hl="fa"><td>I0</td><td>m0, m1</td><td class="sep">0</td><td class="is-1">1</td><td class="sep">D</td></tr>
<tr data-hl="fa"><td>I1</td><td>m2, m3</td><td class="sep">0</td><td class="is-1">1</td><td class="sep">D</td></tr>
<tr data-hl="fa fchk"><td>I2</td><td>m4, m5</td><td class="sep is-1">1</td><td>0</td><td class="sep">D'</td></tr>
<tr data-hl="fa"><td>I3</td><td>m6, m7</td><td class="sep">0</td><td>0</td><td class="sep">0</td></tr>
<tr data-hl="fb"><td>I4</td><td>m8, m9</td><td class="sep">0</td><td>0</td><td class="sep">0</td></tr>
<tr data-hl="fb"><td>I5</td><td>m10, m11</td><td class="sep">0</td><td class="is-1">1</td><td class="sep">D</td></tr>
<tr data-hl="fb"><td>I6</td><td>m12, m13</td><td class="sep is-1">1</td><td class="is-1">1</td><td class="sep">1</td></tr>
<tr data-hl="fb"><td>I7</td><td>m14, m15</td><td class="sep is-1">1</td><td class="is-1">1</td><td class="sep">1</td></tr></tbody></table></div>`},
  pyq:{label:'PYQ 2012 Sem2 Q3: full adder on 4:1 MUXes, A → S1, B → S0',html:`<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">input</th><th scope="col">A B</th><th scope="col">rows</th><th scope="col" class="sep">Cout, Cin = 0 1</th><th scope="col">Cout data</th><th scope="col" class="sep">S, Cin = 0 1</th><th scope="col">S data</th></tr></thead><tbody>
<tr><td>I0</td><td>0 0</td><td>m0, m1</td><td class="sep" data-hl="qc">0 0</td><td data-hl="qc">0</td><td class="sep" data-hl="qs">0 1</td><td data-hl="qs">Cin</td></tr>
<tr><td>I1</td><td>0 1</td><td>m2, m3</td><td class="sep" data-hl="qc">0 1</td><td data-hl="qc">Cin</td><td class="sep" data-hl="qs">1 0</td><td data-hl="qs">Cin'</td></tr>
<tr><td>I2</td><td>1 0</td><td>m4, m5</td><td class="sep" data-hl="qc">0 1</td><td data-hl="qc">Cin</td><td class="sep" data-hl="qs">1 0</td><td data-hl="qs">Cin'</td></tr>
<tr><td>I3</td><td>1 1</td><td>m6, m7</td><td class="sep" data-hl="qc">1 1</td><td data-hl="qc">1</td><td class="sep" data-hl="qs">0 1</td><td data-hl="qs">Cin</td></tr></tbody></table></div>
<p class="bd-eq" data-hl="qc">Cout = Σm(3, 5, 6, 7) → 0, Cin, Cin, 1</p><p class="bd-eq" data-hl="qs">S = Σm(1, 2, 4, 7) → Cin, Cin', Cin', Cin</p>`}
 },
 rule:[['Method 1','n variables on a 2ⁿ:1 MUX; data inputs = truth table column'],['Method 2','n − 1 variables on the selects, last variable on the data inputs'],
   ['Pairs (Method 2)','Ik covers rows 2k and 2k + 1'],['Pair rule',"00 → 0, 11 → 1, 01 → C, 10 → C'"],
   ['Don\'t-care X','take 0 or 1, whichever gives the simplest data input'],['Method 3 (A on data)',"Ik covers rows k and k + 4; gives 0, 1, A, A'"],
   ['Select order','first variable on the most significant select'],['4 variables','8:1 MUX, A B C on the selects, D on the data inputs'],
   ['Full adder (PYQ 2012)',"Cout: 0, Cin, Cin, 1; S: Cin, Cin', Cin', Cin"]],
 more:[['Parts needed','Method 2 uses one MUX and at most one NOT gate'],['Your notes call it','variables on the selects, "residues or constants" on the data inputs'],
   ['Why any function works','the MUX already holds every minterm of its selects'],['XOR on a 4:1','data inputs 0, 1, 1, 0 with the two variables on the selects'],
   ['Which variable on data','use the one the question names; say which you chose']],
 alt:['Think of a vending machine with four buttons. You decide what goes in each slot: always a drink, never a drink, or a drink only when the last switch is up.',
   'The two front buttons are the select lines, and each slot is a data input. Filling the slots with 0, 1, C or C\' is how you program the machine.'],
 react:[{when:{F:'X'},say:'Row {m} is a don\'t-care, so F may be either value there. A B = {A}{B} picks {sel}, giving Y = {Y}, which is allowed. The data inputs now read {list}.'},
   {say:'Row {m}: A B = {A}{B} picks {sel}, so with C = {C} the output is Y = {Y}. F is {F} on this row. The data inputs now read {list}.'}],
 steps:[
  {kind:'hook',show:['m1'],say:'Suppose a design needs some function F of A, B and C, but the parts drawer holds only multiplexers. Good news: a MUX can make any function at all, because the data inputs choose which minterms count.'},
  {kind:'idea',hl:['m1sel'],say:'Method 1 is the direct way. Take a MUX with one select line per variable, which for three variables is an 8:1. Put A, B and C on S2, S1 and S0.'},
  {kind:'see',hl:['m1on'],say:'Then copy F\'s truth table column onto the data inputs. F = Σm(1, 3, 5, 6) lists the rows where F is 1, so you tie I1, I3, I5 and I6 to 1 and the rest to 0.'},
  {kind:'cases',label:'Why Method 1 works',hl:['m1on'],say:'Why does this work? The selects spell the row number k, so the MUX passes Ik, and Ik holds F\'s value on row k. No gates are needed, only the constants 0 and 1.'},
  {kind:'tip',tip:{tag:'trap',note:'First variable on the top select: A → S2. Swap them and the rows no longer match.',for:'m1sel'},say:'Watch the order. A must go on S2, the most significant select, so that A B C spells the same number as S2 S1 S0. Swap them and every data input lands on the wrong row.'},
  {kind:'idea',show:['pairs'],say:'Method 1 wastes a big MUX. Method 2 uses one half the size, a 4:1 for three variables. Put A and B on S1 and S0, and feed the last variable, C, into the data inputs.'},
  {kind:'see',hl:['p0','p1','p2','p3'],say:'Now each select pattern covers two rows that differ only in C. I0 looks after rows 0 and 1, I1 after rows 2 and 3, I2 after rows 4 and 5, and I3 after rows 6 and 7.'},
  {kind:'idea',show:['prule','pairs'],say:'For each pair, ask one question: what does F do as C goes from 0 to 1? There are only four possible answers, so a data input is always 0, 1, C or C\'.'},
  {kind:'cases',label:'Pair 0 0',hl:['pr00'],say:'Pair 0 0: F is 0 whether C is 0 or 1. C makes no difference, so you tie that data input to 0.'},
  {kind:'cases',label:'Pair 1 1',hl:['pr11'],say:'Pair 1 1: F is 1 for both values of C. Again C makes no difference, so you tie that data input to 1.'},
  {kind:'cases',label:'Pair 0 1',hl:['pr01'],say:'Pair 0 1: F is 0 when C is 0 and 1 when C is 1. F simply copies C, so you connect C itself to that data input.'},
  {kind:'cases',label:'Pair 1 0',hl:['pr10'],say:'Pair 1 0: F is 1 when C is 0 and 0 when C is 1. F is the opposite of C, so you connect C\', which is C passed through a NOT gate.'},
  {kind:'see',show:['pairs'],hl:['p0','p1','p2','p3'],say:'Apply it to F = Σm(1, 3, 5, 6). The first three pairs all read 0 1, so I0, I1 and I2 are C. The last pair, rows 6 and 7, reads 1 0, so I3 = C\'.'},
  {kind:'cases',label:'Check a row',hl:['p3'],say:'Check one row a second way. Row 6 is A B C = 110, so the selects 11 pick I3 = C\'. C is 0, so C\' = 1, and 6 is in the list, as it should be.'},
  {kind:'tip',tip:{tag:'speed',note:'List pairs 0-1, 2-3, 4-5, 6-7: both → 1, neither → 0, odd → C, even → C\'. Not safe with A on the data inputs.',for:'p0'},
    say:'A shortcut: skip the table and read the minterm list in pairs. Both rows listed gives 1, neither gives 0, only the odd row gives C, and only the even row gives C\'.'},
  {kind:'try',label:'Try your own function',show:['fn'],set:{A:1,B:1,C:0,F:[0,1,0,1,0,1,1,0]},goal:{when:{list:'C, C, C, C'},say:'All four data inputs read C, so F = 1 exactly on rows 1, 3, 5 and 7. That is just F = C, and the select lines no longer matter.'},
    say:'Here is that circuit, live. Flip A, B and C to test rows, and press the F cells to invent your own function. Can you make all four data inputs read C?'},
  {kind:'idea',show:['dc'],say:'Sometimes a row can never happen, so nobody cares what F does there. That row is a don\'t-care, marked X. You may treat each X as 0 or as 1, whichever makes the data input simplest.'},
  {kind:'cases',label:'Pairs with one X',hl:['dc0','dc1'],say:'In F = Σm(2, 6, 7) + d(1, 3, 4), d lists the don\'t-care rows. Pair 0 X: call the X a 0, and 0 0 gives 0. Pair 1 X: call it a 1, and 1 1 gives 1.'},
  {kind:'cases',label:'The other two pairs',hl:['dc2','dc3'],say:'Pair X 0: call the X a 0, and 0 0 gives 0. The last pair is 1 1 with no X at all, so it gives 1. The data inputs are 0, 1, 0, 1.'},
  {kind:'cases',label:'Why the choice matters',hl:['dcres','dcbad'],say:'If you had treated every X as 0, I1 would be C\', which needs a NOT gate. Choosing each X well gave 0, 1, 0, 1, which is simply F = B, with no gates at all.'},
  {kind:'try',label:'Don\'t-cares live',show:['fn'],set:{A:0,B:1,C:1,F:[0,'X',1,'X','X',0,1,1]},say:'In the live circuit, press a cell until it shows X to mark a don\'t-care. I have loaded this function, so check that the data inputs read 0, 1, 0, 1.'},
  {kind:'idea',show:['alist'],say:'C is the usual choice for the data inputs, but any variable can go there. The Worked examples page calls this Method 3: A goes on the data inputs, and B and C go on the selects.'},
  {kind:'see',hl:['ac0','ac1','ac2','ac3'],say:'Now each data input covers two rows that differ only in A: row k and row k + 4. Write rows 0 to 3 on top for A = 0 and rows 4 to 7 below, then read each column.'},
  {kind:'cases',label:'The rule with A',hl:['arule'],say:'The same four answers appear with a new letter. Neither row listed gives 0, both give 1, only the A = 1 row gives A, and only the A = 0 row gives A\'.'},
  {kind:'cases',label:'When A helps',hl:['acmp','ac1','ac2'],say:'For F = Σm(1, 2, 5, 6), C on the data inputs gives C, C\', C, C\', which needs a NOT gate. A on the data inputs gives 0, 1, 1, 0: constants only, no gates.'},
  {kind:'see',label:'Both answers live',show:['fn','alist'],set:{A:0,B:1,C:0,F:[0,1,1,0,0,1,1,0]},say:'The live circuit works out both answers. With F = Σm(1, 2, 5, 6) loaded, the readout gives C, C\', C, C\' with C on the data inputs, and 0, 1, 1, 0 with A.'},
  {kind:'cases',label:'Which variable to use',show:['alist'],hl:['acmp'],say:'So which should you use? If the question names the variable for the data inputs, use it. Otherwise try both, keep the one with fewer NOT gates, and always say which variable you chose.'},
  {kind:'idea',show:['four'],say:'The method grows with the function. Four variables, A, B, C and D, fit on an 8:1 MUX: A, B and C go on S2, S1 and S0, and D goes on the data inputs.'},
  {kind:'see',hl:['fa'],say:'Input Ik covers rows 2k and 2k + 1, which differ only in D. The first four pairs read 0 1, 0 1, 1 0 and 0 0, so I0 to I3 are D, D, D\' and 0.'},
  {kind:'see',hl:['fb'],say:'The last four pairs read 0 0, 0 1, 1 1 and 1 1, so I4 to I7 are 0, D, 1 and 1. The whole function needs one 8:1 MUX and one NOT gate.'},
  {kind:'cases',label:'Check row 4',hl:['fchk'],say:'Check row 4 a second way. A B C D = 0100, so the selects read 010 and pick I2 = D\'. D is 0, so Y = 1, and 4 is in the list, as it should be.'},
  {kind:'idea',show:['pyq'],say:'Now a past-year question (PYQ), 2012 Semester 2, Question 3. A full adder adds A, B and a carry in, Cin. Build its carry out, Cout, on a 4:1 MUX with A and B on the selects.'},
  {kind:'cases',label:'Carry out Cout',hl:['qc'],say:'Cout is 1 on rows 3, 5, 6 and 7. The pairs read 0 0, 0 1, 0 1 and 1 1, so the data inputs are 0, Cin, Cin and 1. That matches the exam answer.'},
  {kind:'cases',label:'Sum S',hl:['qs'],say:'The sum S is 1 on rows 1, 2, 4 and 7. The exam used a decoder for S, but a MUX works too: pairs 0 1, 1 0, 1 0 and 0 1 give Cin, Cin\', Cin\' and Cin.'},
  {kind:'try',label:'Check the PYQ live',show:['fn','pyq'],set:{A:0,B:0,C:0,F:[0,0,0,1,0,1,1,1]},goal:{when:{list:"C, C', C', C"},say:'You loaded the sum. The data inputs read C, C\', C\', C, which is Cin, Cin\', Cin\', Cin, exactly what the pairs predicted.'},
    say:'Cout is loaded, with C playing the part of Cin. Step A, B and C through all eight rows and check that Y matches F. Then press cells to load S = Σm(1, 2, 4, 7).'},
  {kind:'rule',show:['rule'],say:'Here is every way to put a function on a MUX, on one card: the three methods, the pair rule, don\'t-cares, four variables and the past-year question.'},
  {kind:'check',ask:{opts:['1, 0, 0, C\'','1, 0, 0, C','0, 1, 1, C'],a:0,why:['Right. Rows 0 and 1 are both 1, so I0 = 1, and rows 2 to 5 are all 0, giving 0 and 0. Rows 6 and 7 read 1 then 0, the opposite of C, so I3 = C\'.','This is tempting because row 6 is in the list, so C seems to belong. But F = 1 when C = 0 and F = 0 when C = 1, which is the opposite of C: C\'.','This is tempting if you write 1 for pairs missing from the list. A pair with no listed rows means F = 0 on both rows, so that data input is 0.']},
    say:'Quick check. F = Σm(0, 1, 6) goes on a 4:1 MUX with A and B on the selects and C on the data inputs. What are I0 to I3?'},
  {kind:'check',ask:{opts:['4:1','8:1','16:1'],a:1,why:['4:1 is tempting because it is smaller. But two select lines hold only two variables, leaving C and D for the data inputs, and the pair rule handles only one variable.','Right. Three variables go on the three select lines, and the fourth goes on the data inputs as 0, 1, D or D\'.','16:1 works with Method 1, which is why it is tempting. But it is not the smallest: Method 2 halves the MUX by moving one variable onto the data inputs.']},
    say:'One more. What is the smallest single MUX that can make any function of four variables, using at most one NOT gate?'},
  {kind:'more',show:['more'],say:'Some extra details are on the board, including how your notes describe this method. They often turn up in multiple choice questions.'}
 ]},

/* ------------------------------------------------------------------ */
{id:'mux-trees',title:'Bigger MUXes from smaller ones',
 panels:{
  need:{label:'The job',html:`<p class="bd-big">Need: one 8:1 MUX</p><p class="bd-note">In the drawer:</p><div class="bd-row"><span class="bd-chip">4:1</span><span class="bd-chip">4:1</span><span class="bd-chip">2:1</span></div>`},
  tree:{label:'8:1 MUX from two 4:1 and one 2:1',lab:{model:'muxtree',in:[{id:'S2'},{id:'S1'},{id:'S0'}],
    read:['S1 S0 = {S1}{S0}: the top 4:1 passes {up}, the bottom 4:1 passes {lo}','S2 = {S2} on the 2:1, so Y = {Y}','S2 S1 S0 = {S2}{S1}{S0} = {idx}, and Y is I{idx}'],
    table:{key:'m',title:'Show all 8 select patterns',cols:[{k:'up',h:'top 4:1'},{k:'lo',h:'bottom 4:1'},{k:'Y',sep:true}]}},
   fig:`<svg class="dg" viewBox="0 0 400 340" role="img" aria-label="An 8-to-1 multiplexer built as a tree. The top 4-to-1 MUX takes I0 to I3 and the bottom 4-to-1 MUX takes I4 to I7, both selected by S1 and S0. Their outputs go to a 2-to-1 MUX selected by S2, whose output is Y.">
<g data-hl="top4"><text class="dg-small" x="145" y="13" text-anchor="middle">4:1 on S1 S0</text><polygon class="dg-part" points="110,20 180,45 180,135 110,160"/>
<path class="dg-wire" d="M44 40H110"/><path class="dg-wire" d="M44 73H110"/><path class="dg-wire" d="M44 107H110"/><path class="dg-wire" d="M44 140H110"/>
<text x="38" y="45" text-anchor="end">I0</text><text x="38" y="78" text-anchor="end">I1</text><text x="38" y="112" text-anchor="end">I2</text><text x="38" y="145" text-anchor="end">I3</text>
<path class="dg-wire" data-sig="u0" style="stroke-dasharray:6 5" d="M110 40L180 90"/><path class="dg-wire" data-sig="u1" style="stroke-dasharray:6 5" d="M110 73L180 90"/><path class="dg-wire" data-sig="u2" style="stroke-dasharray:6 5" d="M110 107L180 90"/><path class="dg-wire" data-sig="u3" style="stroke-dasharray:6 5" d="M110 140L180 90"/></g>
<g data-hl="bot4"><text class="dg-small" x="145" y="334" text-anchor="middle">4:1 on S1 S0</text><polygon class="dg-part" points="110,175 180,200 180,290 110,315"/>
<path class="dg-wire" d="M44 195H110"/><path class="dg-wire" d="M44 228H110"/><path class="dg-wire" d="M44 262H110"/><path class="dg-wire" d="M44 295H110"/>
<text x="38" y="200" text-anchor="end">I4</text><text x="38" y="233" text-anchor="end">I5</text><text x="38" y="267" text-anchor="end">I6</text><text x="38" y="300" text-anchor="end">I7</text>
<path class="dg-wire" data-sig="l0" style="stroke-dasharray:6 5" d="M110 195L180 245"/><path class="dg-wire" data-sig="l1" style="stroke-dasharray:6 5" d="M110 228L180 245"/><path class="dg-wire" data-sig="l2" style="stroke-dasharray:6 5" d="M110 262L180 245"/><path class="dg-wire" data-sig="l3" style="stroke-dasharray:6 5" d="M110 295L180 245"/></g>
<path class="dg-wire" data-sig="top" d="M180 90H230V150H270"/><path class="dg-wire" data-sig="bot" d="M180 245H230V190H270"/>
<text class="dg-small" x="186" y="82" data-val="up"></text><text class="dg-small" x="186" y="237" data-val="lo"></text>
<g data-hl="mux2"><text class="dg-small" x="290" y="120" text-anchor="middle">2:1</text><polygon class="dg-part" points="270,130 310,150 310,190 270,210"/><text class="dg-small" x="276" y="155">0</text><text class="dg-small" x="276" y="195">1</text></g>
<g data-hl="s2"><path class="dg-wire" data-sig="S2" d="M290 250V200"/><text x="290" y="268" text-anchor="middle">S2</text></g>
<path class="dg-wire" d="M310 170H338"/><text x="342" y="175" data-val="Y" data-pre="Y = "></text></svg>`},
  t16:{label:'16:1 MUX from five 4:1',html:`<svg class="dg" viewBox="0 0 360 260" role="img" aria-label="A 16-to-1 multiplexer from five 4-to-1 multiplexers. Four 4-to-1 MUXes on S1 and S0 take I0 to I3, I4 to I7, I8 to I11 and I12 to I15. Their four outputs go to a fifth 4-to-1 MUX on S3 and S2, whose output is Y.">
<g data-hl="lvl1"><rect class="dg-part" x="80" y="10" width="60" height="44" rx="6"/><rect class="dg-part" x="80" y="70" width="60" height="44" rx="6"/><rect class="dg-part" x="80" y="130" width="60" height="44" rx="6"/><rect class="dg-part" x="80" y="190" width="60" height="44" rx="6"/>
<text x="110" y="37" text-anchor="middle">4:1</text><text x="110" y="97" text-anchor="middle">4:1</text><text x="110" y="157" text-anchor="middle">4:1</text><text x="110" y="217" text-anchor="middle">4:1</text>
<text class="dg-small" x="72" y="37" text-anchor="end">I0 to I3</text><text class="dg-small" x="72" y="97" text-anchor="end">I4 to I7</text><text class="dg-small" x="72" y="157" text-anchor="end">I8 to I11</text><text class="dg-small" x="72" y="217" text-anchor="end">I12 to I15</text>
<text class="dg-small" x="110" y="254" text-anchor="middle">level 1: S1 S0</text></g>
<path class="dg-wire" d="M140 32H170V95H230"/><path class="dg-wire" d="M140 92H190V115H230"/><path class="dg-wire" d="M140 152H190V135H230"/><path class="dg-wire" d="M140 212H170V155H230"/>
<g data-hl="lvl2"><rect class="dg-part" x="230" y="80" width="60" height="90" rx="6"/><text x="260" y="130" text-anchor="middle">4:1</text><text class="dg-small" x="260" y="190" text-anchor="middle">level 2: S3 S2</text></g>
<path class="dg-wire" d="M290 125H325"/><text x="332" y="130">Y</text></svg>
<p class="bd-eq" data-hl="t16n">4 + 1 = 5 MUXes</p>`},
  t4:{label:'4:1 MUX from three 2:1',html:`<svg class="dg" viewBox="0 0 320 190" role="img" aria-label="A 4-to-1 multiplexer from three 2-to-1 multiplexers. One 2-to-1 on S0 picks between I0 and I1, another picks between I2 and I3, and a third 2-to-1 on S1 picks between their outputs to give Y.">
<g data-hl="t4a"><rect class="dg-part" x="60" y="15" width="50" height="50" rx="6"/><rect class="dg-part" x="60" y="105" width="50" height="50" rx="6"/>
<text x="85" y="45" text-anchor="middle">2:1</text><text x="85" y="135" text-anchor="middle">2:1</text>
<path class="dg-wire" d="M36 30H60"/><path class="dg-wire" d="M36 50H60"/><path class="dg-wire" d="M36 120H60"/><path class="dg-wire" d="M36 140H60"/>
<text x="30" y="35" text-anchor="end">I0</text><text x="30" y="55" text-anchor="end">I1</text><text x="30" y="125" text-anchor="end">I2</text><text x="30" y="145" text-anchor="end">I3</text>
<text class="dg-small" x="85" y="178" text-anchor="middle">level 1: S0</text></g>
<path class="dg-wire" d="M110 40H150V72H190"/><path class="dg-wire" d="M110 130H150V98H190"/>
<g data-hl="t4b"><rect class="dg-part" x="190" y="55" width="50" height="60" rx="6"/><text x="215" y="90" text-anchor="middle">2:1</text><text class="dg-small" x="215" y="135" text-anchor="middle">level 2: S1</text></g>
<path class="dg-wire" d="M240 85H280"/><text x="288" y="90">Y</text></svg>
<p class="bd-eq" data-hl="t4n">2 + 1 = 3 MUXes</p>`},
  count:{label:'Counting the small MUXes, level by level',html:`<ol class="bd-steps"><li data-hl="k1">Level 1: inputs ÷ size of the small MUX</li><li data-hl="k2">Next level: that count ÷ size again</li><li data-hl="k3">Stop at 1 MUX; add up the levels</li></ol>
<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">build</th><th scope="col" class="sep">levels</th><th scope="col" class="sep">total</th></tr></thead><tbody>
<tr data-hl="c8"><td>8:1 from 4:1</td><td class="sep">2 + 1 (a 2:1)</td><td class="sep">3</td></tr>
<tr data-hl="c-two"><td>8:1 from 2:1</td><td class="sep">4 + 2 + 1</td><td class="sep">7</td></tr>
<tr data-hl="c-two"><td>16:1 from 2:1</td><td class="sep">8 + 4 + 2 + 1</td><td class="sep">15</td></tr>
<tr data-hl="c64"><td>64:1 from 4:1</td><td class="sep">16 + 4 + 1</td><td class="sep">21</td></tr>
<tr data-hl="c32"><td>32:1 from 4:1</td><td class="sep">8 + 2 + 1 (a 2:1)</td><td class="sep">11</td></tr></tbody></table></div>`}
 },
 rule:[['8:1 from 4:1','two 4:1 on S1 S0, one 2:1 on S2'],['16:1 from 4:1','four 4:1 on S1 S0, one 4:1 on S3 S2: 5'],['4:1 from 2:1','two 2:1 on S0, one 2:1 on S1: 3'],
   ['Select bits','lowest bits on the first level, highest bit on the last'],['Counting','divide by the small size level by level, then add'],['From 2:1 only','a 2ⁿ:1 MUX needs 2ⁿ − 1 of them'],
   ['Left-over lines','fewer lines than a small MUX takes: use a 2:1, or leave inputs spare']],
 more:[['32:1 from 4:1','8 + 2 + 1 = 11, with a 2:1 on the last level'],['64:1 from 4:1','16 + 4 + 1 = 21'],['16:1 another way','two 8:1 and one 2:1, with S3 on the 2:1'],
   ['Quick count','(N − 1) ÷ (k − 1), rounded up']],
 alt:['Think of a sports knockout. Eight teams play in two groups of four, and each group sends one winner to the final. The final picks the champion.',
   'The low select bits decide the winner inside each group, and the top bit decides the final. Every small MUX is one match.'],
 react:[{say:'S2 S1 S0 = {S2}{S1}{S0}, which is {idx}. S1 S0 make the 4:1s pass {up} and {lo}, and S2 = {S2} sends {Y} to the output.'}],
 steps:[
  {kind:'hook',show:['need'],say:'Suppose a design needs an 8:1 MUX, but the parts drawer holds only 4:1 and 2:1 MUXes. You do not need a new chip. You can build the big MUX as a tree of small ones.'},
  {kind:'idea',show:['tree'],set:{S2:0,S1:0,S0:0},hl:['top4','bot4'],say:'Split the eight inputs into two groups of four. The top 4:1 takes I0 to I3 and the bottom 4:1 takes I4 to I7. Both share the low select lines, S1 and S0.'},
  {kind:'idea',hl:['mux2','s2'],say:'Each 4:1 now offers one candidate. A 2:1 MUX at the end picks between them, and its select is the top bit, S2: S2 = 0 picks the top group and S2 = 1 picks the bottom.'},
  {kind:'see',set:{S2:1,S1:1,S0:0},hl:['top4','bot4','s2'],say:'Try S2 S1 S0 = 110, which is 6. S1 S0 = 10 makes both 4:1s pass their input number 2: I2 on top and I6 below. Then S2 = 1 picks the bottom one, so Y = I6.'},
  {kind:'try',label:'Try the tree',goal:{when:{idx:5},say:'You set S2 S1 S0 = 101, which is 5. S1 S0 = 01 makes the 4:1s pass I1 and I5, and S2 = 1 picks I5. Exactly right.'},
    say:'Your turn. Set any pattern on S2, S1 and S0 and check that Y is always the input whose number they spell. Can you send I5 to the output?'},
  {kind:'tip',tip:{tag:'trap',note:'Low select bits go on the first level. S2, the top bit, drives the last MUX.',for:'s2'},say:'A common slip is to put S2 on the first level. The low bits choose a position inside each group and the top bit chooses the group, so S2 drives the last MUX.'},
  {kind:'cases',label:'16:1, level 1',show:['t16'],hl:['lvl1'],say:'Now a 16:1 MUX from 4:1s. Sixteen inputs make four groups of four, so the first level needs four 4:1 MUXes, all driven by S1 and S0.'},
  {kind:'cases',label:'16:1, level 2',hl:['lvl2','t16n'],say:'That leaves four candidates, which is exactly one more 4:1. Its selects are the top two bits, S3 and S2. In total that is 4 + 1 = 5 MUXes.'},
  {kind:'see',label:'16:1, check',hl:['lvl1','lvl2'],say:'Check it with S3 S2 S1 S0 = 1101, which is 13. S1 S0 = 01 makes level 1 pass I1, I5, I9 and I13. Then S3 S2 = 11 picks the fourth of those, I13.'},
  {kind:'cases',label:'4:1 from 2:1',show:['t4'],hl:['t4a','t4b','t4n'],say:'The same idea builds a 4:1 from 2:1s. Two 2:1s on S0 choose between I0 and I1, and between I2 and I3. A third 2:1 on S1 chooses between those results: three in total.'},
  {kind:'see',label:'4:1, check',hl:['t4a','t4b'],say:'Check S1 S0 = 10. S0 = 0 makes level 1 pass I0 and I2, and S1 = 1 picks the second of those, I2. That is input number 2, as it should be.'},
  {kind:'idea',show:['count'],hl:['k1','k2','k3'],say:'To count the small MUXes, go level by level. Divide the number of inputs by the size of the small MUX, divide again for the next level until one MUX is left, then add the levels.'},
  {kind:'cases',label:'8:1 from 4:1',hl:['c8'],say:'8:1 from 4:1s: level 1 needs 8 divided by 4, which is 2. Level 2 has only 2 lines left, so a 2:1 does the job, or a 4:1 with two inputs unused. Total 3.'},
  {kind:'cases',label:'From 2:1 only',hl:['c-two'],say:'With 2:1s only, each level halves the lines. An 8:1 needs 4 + 2 + 1 = 7, and a 16:1 needs 8 + 4 + 2 + 1 = 15: always one fewer than the number of inputs.'},
  {kind:'cases',label:'64:1 from 4:1',hl:['c64'],say:'64:1 from 4:1s: 64 divided by 4 is 16, then 16 divided by 4 is 4, then 4 divided by 4 is 1. That is 16 + 4 + 1 = 21 MUXes.'},
  {kind:'cases',label:'32:1 from 4:1',hl:['c32'],say:'32:1 from 4:1s does not divide evenly at the end. 32 lines need 8 MUXes, 8 lines need 2, and the last 2 lines need a 2:1. That is 8 + 2 + 1 = 11.'},
  {kind:'tip',tip:{tag:'speed',note:'A 2ⁿ:1 from 2:1s always needs 2ⁿ − 1. Not safe for 4:1 trees: count level by level.',for:'c-two'},say:'Here is a shortcut for 2:1 trees: the count is always one less than the number of inputs. It is not safe for 4:1 trees, so count those level by level.'},
  {kind:'rule',show:['rule'],say:'Here are all the tree rules on one card: the three standard builds, where each select bit goes, and how to count the small MUXes.'},
  {kind:'check',ask:{opts:['4','5','8'],a:1,why:['4 is tempting because 16 divided by 4 is 4. But those four make only the first level, and you need one more 4:1 to choose among their four outputs.','Right. Four 4:1s on S1 S0 make the first level, and one more 4:1 on S3 S2 picks among them: 4 + 1 = 5.','8 is tempting if you split 16 into pairs, but pairs need 2:1 MUXes. With 4:1s each level divides by 4, giving 4 + 1 = 5.']},
    say:'Quick check. How many 4:1 MUXes does it take to build a 16:1 MUX?'},
  {kind:'check',show:['tree'],ask:{opts:['S0','S1','S2'],a:2,why:['S0 is tempting because it is the first select line, but it is the least significant bit. It only chooses a position inside each group of four, so it belongs on the 4:1s.','S1 is tempting as the middle bit, but S1 and S0 together choose the position inside each group. Both go to the two 4:1s.','Right. S2 is the most significant bit, so it chooses between the group I0 to I3 and the group I4 to I7.']},
    say:'One more. In an 8:1 MUX built from two 4:1s and one 2:1, which select line drives the 2:1?'},
  {kind:'more',show:['more'],say:'A few more counts are on the board, including a quick formula you can use to check your level-by-level answer.'}
 ]}
]});
