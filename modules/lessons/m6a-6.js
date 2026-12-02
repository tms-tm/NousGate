/* Module 6A lesson, part 6: encoders, priority encoders and magnitude comparators.
   Format: see DESIGN.md, "Teacher-led lessons". Every bubble is 1 to 3 full sentences, 40 words or fewer. */
NG.lesson('m6a',{order:6,concepts:[

/* ------------------------------------------------------------------ */
{id:'encoder',title:'Encoder',
 panels:{
  enc:{label:'8-to-3 encoder: three OR gates',lab:{model:'enc8',in:[{id:'D0'},{id:'D1'},{id:'D2'},{id:'D3'},{id:'D4'},{id:'D5'},{id:'D6'},{id:'D7'}],
    read:['A2 = D4 + D5 + D6 + D7 = {A2}','A1 = D2 + D3 + D6 + D7 = {A1}','A0 = D1 + D3 + D5 + D7 = {A0}','A2 A1 A0 = {A2}{A1}{A0} = {code}','{note}'],
    table:{key:'Input at 1',title:'Show the one-input rows',cols:[{k:'A2',sep:true},{k:'A1'},{k:'A0'},{k:'code',h:'number',sep:true}],
     rows:[{label:'none',set:{D0:0,D1:0,D2:0,D3:0,D4:0,D5:0,D6:0,D7:0}},{label:'D0',set:{D0:1,D1:0,D2:0,D3:0,D4:0,D5:0,D6:0,D7:0}},
      {label:'D1',set:{D0:0,D1:1,D2:0,D3:0,D4:0,D5:0,D6:0,D7:0}},{label:'D2',set:{D0:0,D1:0,D2:1,D3:0,D4:0,D5:0,D6:0,D7:0}},
      {label:'D3',set:{D0:0,D1:0,D2:0,D3:1,D4:0,D5:0,D6:0,D7:0}},{label:'D4',set:{D0:0,D1:0,D2:0,D3:0,D4:1,D5:0,D6:0,D7:0}},
      {label:'D5',set:{D0:0,D1:0,D2:0,D3:0,D4:0,D5:1,D6:0,D7:0}},{label:'D6',set:{D0:0,D1:0,D2:0,D3:0,D4:0,D5:0,D6:1,D7:0}},
      {label:'D7',set:{D0:0,D1:0,D2:0,D3:0,D4:0,D5:0,D6:0,D7:1}}]}},
   fig:`<svg class="dg" viewBox="0 0 400 240" role="img" aria-label="8-to-3 encoder: eight input lines D0 to D7 run down the left. OR gate A2 takes D4, D5, D6 and D7; OR gate A1 takes D2, D3, D6 and D7; OR gate A0 takes D1, D3, D5 and D7. D0 is wired to no gate.">
<g data-hl="g-in"><path class="dg-wire" data-sig="D1" d="M62 28V180"/><path class="dg-wire" data-sig="D2" d="M88 28V110"/><path class="dg-wire" data-sig="D3" d="M114 28V190"/><path class="dg-wire" data-sig="D4" d="M140 28V40"/><path class="dg-wire" data-sig="D5" d="M166 28V200"/><path class="dg-wire" data-sig="D6" d="M192 28V130"/><path class="dg-wire" data-sig="D7" d="M218 28V210"/>
<text x="62" y="20" text-anchor="middle">D1</text><text x="88" y="20" text-anchor="middle">D2</text><text x="114" y="20" text-anchor="middle">D3</text><text x="140" y="20" text-anchor="middle">D4</text><text x="166" y="20" text-anchor="middle">D5</text><text x="192" y="20" text-anchor="middle">D6</text><text x="218" y="20" text-anchor="middle">D7</text></g>
<g data-hl="g-d0"><path class="dg-wire" data-sig="D0" d="M36 28V200"/><text x="36" y="20" text-anchor="middle">D0</text><text class="dg-small" x="30" y="226">D0: no gate</text></g>
<g data-hl="g-a2"><path class="dg-wire" data-sig="D4" d="M140 40H270"/><path class="dg-wire" data-sig="D5" d="M166 50H270"/><path class="dg-wire" data-sig="D6" d="M192 60H270"/><path class="dg-wire" data-sig="D7" d="M218 70H270"/>
<circle class="dg-node" cx="140" cy="40" r="4.5"/><circle class="dg-node" cx="166" cy="50" r="4.5"/><circle class="dg-node" cx="192" cy="60" r="4.5"/><circle class="dg-node" cx="218" cy="70" r="4.5"/>
<path class="dg-part" d="M262 29Q278 55 262 81Q302 81 322 55Q302 29 262 29Z"/><path class="dg-wire" data-sig="A2" d="M322 55H340"/><text x="344" y="60" data-val="A2" data-pre="A2 = "></text></g>
<g data-hl="g-a1"><path class="dg-wire" data-sig="D2" d="M88 110H270"/><path class="dg-wire" data-sig="D3" d="M114 120H270"/><path class="dg-wire" data-sig="D6" d="M192 130H270"/><path class="dg-wire" data-sig="D7" d="M218 140H270"/>
<circle class="dg-node" cx="88" cy="110" r="4.5"/><circle class="dg-node" cx="114" cy="120" r="4.5"/><circle class="dg-node" cx="192" cy="130" r="4.5"/><circle class="dg-node" cx="218" cy="140" r="4.5"/>
<path class="dg-part" d="M262 99Q278 125 262 151Q302 151 322 125Q302 99 262 99Z"/><path class="dg-wire" data-sig="A1" d="M322 125H340"/><text x="344" y="130" data-val="A1" data-pre="A1 = "></text></g>
<g data-hl="g-a0"><path class="dg-wire" data-sig="D1" d="M62 180H270"/><path class="dg-wire" data-sig="D3" d="M114 190H270"/><path class="dg-wire" data-sig="D5" d="M166 200H270"/><path class="dg-wire" data-sig="D7" d="M218 210H270"/>
<circle class="dg-node" cx="62" cy="180" r="4.5"/><circle class="dg-node" cx="114" cy="190" r="4.5"/><circle class="dg-node" cx="166" cy="200" r="4.5"/><circle class="dg-node" cx="218" cy="210" r="4.5"/>
<path class="dg-part" d="M262 169Q278 195 262 221Q302 221 322 195Q302 169 262 169Z"/><path class="dg-wire" data-sig="A0" d="M322 195H340"/><text x="344" y="200" data-val="A0" data-pre="A0 = "></text></g></svg>`},
  inv:{label:'Decoder and encoder',html:`<div class="bd-row" data-hl="i-dec"><span class="bd-chip">Decoder</span><span class="bd-eq">n inputs → 2ⁿ outputs</span></div>
<div class="bd-row" data-hl="i-enc"><span class="bd-chip">Encoder</span><span class="bd-eq">2ⁿ inputs → n outputs</span></div>
<p class="bd-note">8-to-3: 2³ = 8 inputs, 3 outputs</p>`},
  tt:{label:'8-to-3 encoder: one input at 1',html:`<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">Input at 1</th><th scope="col" class="sep">A2</th><th scope="col">A1</th><th scope="col">A0</th></tr></thead><tbody>
<tr data-hl="r0"><td>D0</td><td class="sep">0</td><td>0</td><td>0</td></tr>
<tr data-hl="r1"><td>D1</td><td class="sep">0</td><td>0</td><td class="is-1" data-hl="c-a0">1</td></tr>
<tr data-hl="r2"><td>D2</td><td class="sep">0</td><td class="is-1" data-hl="c-a1">1</td><td>0</td></tr>
<tr data-hl="r3"><td>D3</td><td class="sep">0</td><td class="is-1" data-hl="c-a1">1</td><td class="is-1" data-hl="c-a0">1</td></tr>
<tr data-hl="r4"><td>D4</td><td class="sep is-1" data-hl="c-a2">1</td><td>0</td><td>0</td></tr>
<tr data-hl="r5"><td>D5</td><td class="sep is-1" data-hl="c-a2">1</td><td>0</td><td class="is-1" data-hl="c-a0">1</td></tr>
<tr data-hl="r6"><td>D6</td><td class="sep is-1" data-hl="c-a2">1</td><td class="is-1" data-hl="c-a1">1</td><td>0</td></tr>
<tr data-hl="r7"><td>D7</td><td class="sep is-1" data-hl="c-a2">1</td><td class="is-1" data-hl="c-a1">1</td><td class="is-1" data-hl="c-a0">1</td></tr></tbody></table></div>`},
  eqs:{label:'One OR gate per output bit',html:`<p class="bd-eq" data-hl="e-a2">A2 = D4 + D5 + D6 + D7</p><p class="bd-eq" data-hl="e-a1">A1 = D2 + D3 + D6 + D7</p><p class="bd-eq" data-hl="e-a0">A0 = D1 + D3 + D5 + D7</p>
<ul class="bd-list"><li data-hl="e-a2">A2: 4, 5, 6, 7 have a 1 in the fours place</li><li data-hl="e-a1">A1: 2, 3, 6, 7 have a 1 in the twos place</li><li data-hl="e-a0">A0: 1, 3, 5, 7 are odd</li></ul>`},
  bad:{label:'When the one-input rule breaks',html:`<ul class="bd-list"><li data-hl="b-two">D3 + D6: 011 OR 110 = 111, reads as D7</li><li data-hl="b-none">No input: 000, same as D0</li></ul>
<p class="bd-eq" data-hl="e-v">V = D0 + D1 + D2 + D3 + D4 + D5 + D6 + D7</p><p class="bd-note">V = 1: code is real. V = 0: ignore the code.</p>`}
 },
 rule:[['Encoder','2ⁿ input lines in, n-bit code out'],['Inverse of','a decoder (n-bit code in, 2ⁿ lines out)'],['8-to-3, octal to binary','8 inputs D0 to D7, outputs A2 A1 A0'],
   ['A2','D4 + D5 + D6 + D7'],['A1','D2 + D3 + D6 + D7'],['A0','D1 + D3 + D5 + D7'],['Why those inputs','Aᵢ ORs every input whose number has bit i = 1'],
   ['D0','wired to no gate; its code is 000'],['Assumption','exactly one input is 1 at a time'],['Two inputs at 1','codes ORed together: D3 + D6 gives 111, wrong'],
   ['No input at 1','000, the same as D0'],['Valid output','V = OR of all inputs; V = 0 means ignore the code']],
 more:[['Other names','outputs are often called x, y, z, with x = A2 and z = A0'],['Gate count','8-to-3 needs three 4-input OR gates'],
   ['4-to-2 encoder','A1 = D2 + D3, A0 = D1 + D3'],['Decimal to BCD encoder','10 inputs, 4 outputs, same OR idea'],['Fix for two inputs','a priority encoder, the next concept']],
 alt:['Think of a hotel reception board with eight room lights. When one lights up, the receptionist does not describe where the light is. She simply reads out the room number.',
   'An encoder is that receptionist. It looks at which one of its 2ⁿ input lines is on and says that line\'s number as an n-bit binary code.'],
 react:[{when:{n:0},say:'No input is on, so every OR gate gives 0 and the output is 000. That looks exactly like D0, which is why a valid output is needed.'},
   {when:{n:1},say:'One input is on, and the outputs read {A2}{A1}{A0}, which is {code} in binary. With exactly one input on, the encoder is always right.'},
   {when:{n:2},say:'Two inputs are on, so each OR gate fires if either one feeds it. The output {A2}{A1}{A0} is just the two codes ORed together, so you cannot trust it.'},
   {say:'{n} inputs are on at once. The outputs read {A2}{A1}{A0}, a mix of all their codes, so the encoder\'s one-input rule is broken.'}],
 steps:[
  {kind:'hook',show:['enc'],set:{D0:0,D1:0,D2:0,D3:0,D4:0,D5:0,D6:0,D7:0},say:'Picture a lift with eight floor buttons, numbered 0 to 7. The lift\'s controller does not want eight separate wires. It wants the number of the pressed button as a short binary code.'},
  {kind:'idea',show:['inv'],hl:['i-enc'],say:'A circuit that does this is called an encoder. It is the inverse of a decoder: a decoder turns an n-bit code into one active line, and an encoder turns one active line back into its code.'},
  {kind:'idea',hl:['i-dec','i-enc'],say:'So a decoder has n inputs and 2ⁿ outputs, and an encoder has 2ⁿ inputs and n outputs. With 8 inputs you need 3 output bits, because 2 times 2 times 2 is 8.'},
  {kind:'idea',show:['tt'],say:'This is an 8-to-3 encoder, also called an octal to binary encoder, because its 8 inputs stand for the octal digits 0 to 7. Each row\'s output is simply the input\'s number in binary.'},
  {kind:'see',show:['enc','tt'],set:{D0:0,D1:0,D2:0,D3:0,D4:0,D5:1,D6:0,D7:0},hl:['r5'],say:'Watch the board. I have switched on only D5. Five in binary is 101, so the outputs read A2 = 1, A1 = 0 and A0 = 1, exactly row D5 of the table.'},
  {kind:'cases',label:'Why A2 ORs D4 to D7',show:['tt','eqs'],hl:['c-a2','e-a2'],say:'Now look down the A2 column. It is 1 only on the rows for 4, 5, 6 and 7, the numbers with a 1 in the fours place. So A2 = D4 + D5 + D6 + D7.'},
  {kind:'cases',label:'Why A1 ORs D2, D3, D6, D7',hl:['c-a1','e-a1'],say:'The A1 column is 1 on the rows for 2, 3, 6 and 7, the numbers with a 1 in the twos place. So A1 = D2 + D3 + D6 + D7, one OR gate with four inputs.'},
  {kind:'cases',label:'Why A0 ORs the odd inputs',hl:['c-a0','e-a0'],say:'The A0 column is 1 on the rows for 1, 3, 5 and 7. Those are the odd numbers, and every odd number ends in 1 in binary. So A0 = D1 + D3 + D5 + D7.'},
  {kind:'cases',label:'D0 needs no wire',show:['enc'],set:{D0:1,D1:0,D2:0,D3:0,D4:0,D5:0,D6:0,D7:0},hl:['g-d0'],say:'Did you notice that D0 is in none of the equations? Its code is 000, so it never needs to turn an output on. When D0 alone is on, every OR gate simply stays at 0.'},
  {kind:'try',label:'Try the encoder',set:{D0:0,D1:0,D2:0,D3:0,D4:0,D5:0,D6:0,D7:0},say:'Your turn. Switch on one input at a time and check that the three outputs spell its number in binary. Can you make the encoder output 110?',
   goal:{when:{A2:1,A1:1,A0:0,n:1},say:'You switched on D6 alone, and the outputs read 110, which is six. D6 feeds the A2 and A1 gates but not the A0 gate, so that is exactly right.'}},
  {kind:'idea',label:'The one-input assumption',say:'This plain encoder relies on one assumption: exactly one input is 1 at a time. Let us see what goes wrong when that is not true. There are two separate problems.'},
  {kind:'cases',label:'Problem 1: two inputs at once',show:['enc','bad'],set:{D0:0,D1:0,D2:0,D3:1,D4:0,D5:0,D6:1,D7:0},hl:['b-two'],say:'Problem one: switch on D3 and D6 together. D6 turns on A2 and A1, and D3 turns on A1 and A0, so the output is 111. That claims D7 was pressed, which is wrong.'},
  {kind:'cases',label:'Problem 2: no input at all',set:{D0:0,D1:0,D2:0,D3:0,D4:0,D5:0,D6:0,D7:0},hl:['b-none'],say:'Problem two: switch everything off. Every OR gate gives 0, so the output is 000, exactly the same as when D0 is on. The controller cannot tell no button from button 0.'},
  {kind:'cases',label:'The fix: a valid output V',hl:['e-v'],say:'The fix for problem two is an extra output V, called the valid output. V is the OR of all eight inputs, so V = 1 means a real input is present and V = 0 means ignore the code.'},
  {kind:'tip',tip:{tag:'trap',note:'A plain encoder ORs the codes of all active inputs. Two inputs at 1 give a wrong code.',for:'b-two'},say:'Watch out for this in exams. A plain encoder has no idea which input matters more, so two active inputs give a mix of both codes. The priority encoder, coming next, fixes that.'},
  {kind:'tip',show:['eqs'],tip:{tag:'hook',note:'A0: the odd inputs. A2: the top half, D4 to D7. A1: pairs 2, 3 and 6, 7.',for:'e-a0'},say:'A quick way to rebuild the equations in an exam: A0 collects the odd inputs, A2 collects the top half, and A1 collects the pairs 2, 3 and 6, 7.'},
  {kind:'rule',show:['rule'],say:'Here is the whole encoder on one card: what it does, the three equations and why they hold, and the two problems with the fix for each one.'},
  {kind:'check',ask:{opts:['110','011','111'],a:0,why:['Right. Six is 110 in binary. D6 feeds the A2 and A1 gates but not the A0 gate, so A2 A1 A0 = 110.',
     'This is tempting if you read the bits from A0 up to A2. But the code is written A2 A1 A0, and 011 would be three, not six.',
     'This is tempting because D6 sits near the top. But D6 appears in only two equations, A2 and A1, so A0 stays 0.']},
    say:'Quick check. Only D6 is 1. What does the 8-to-3 encoder output as A2 A1 A0?'},
  {kind:'check',ask:{opts:['101','111','011'],a:1,why:['This is tempting because D5 is the higher input. But a plain encoder has no priority logic. It just ORs, and D3 also turns on A1.',
     'Right. D5 turns on A2 and A0, and D3 turns on A1 and A0, so all three outputs are 1. That wrongly claims D7.',
     'This is the code for D3 alone. It forgets that D5 also feeds the A2 gate, which turns A2 on.']},
    say:'One more. In a plain 8-to-3 encoder, D3 and D5 are both 1. What does it output?'},
  {kind:'more',show:['more'],say:'A few extra facts are on the board, including other names for the outputs and the smaller 4-to-2 encoder. They are handy for multiple choice questions.'}
 ]},

/* ------------------------------------------------------------------ */
{id:'priority-encoder',title:'Priority encoder',
 panels:{
  pe:{label:'4-to-2 priority encoder, D3 highest',lab:{model:'prio4',in:[{id:'D3'},{id:'D2'},{id:'D1'},{id:'D0'}],
    read:['{note}','Table: x y = {x} {y}, V = {V}',"Gates: x = D2 + D3 = {xe}, y = D3 + D1D2' = {ye}"],
    table:{key:'m',title:'Show all 16 rows',cols:[{k:'D3'},{k:'D2'},{k:'D1'},{k:'D0'},{k:'x',sep:true},{k:'y'},{k:'V'},{k:'xe',h:'x gates',sep:true},{k:'ye',h:'y gates'}]}},
   fig:`<svg class="dg" viewBox="0 0 390 220" role="img" aria-label="Priority encoder circuit: x is an OR of D3 and D2. y is an OR of D3 and an AND gate that takes D1 and D2 inverted. V is an OR of all four inputs.">
<g data-hl="g-in"><path class="dg-wire" data-sig="D3" d="M36 28V170"/><path class="dg-wire" data-sig="D2" d="M62 28V180"/><path class="dg-wire" data-sig="D1" d="M88 28V190"/><path class="dg-wire" data-sig="D0" d="M114 28V200"/>
<text x="36" y="20" text-anchor="middle">D3</text><text x="62" y="20" text-anchor="middle">D2</text><text x="88" y="20" text-anchor="middle">D1</text><text x="114" y="20" text-anchor="middle">D0</text></g>
<g data-hl="g-x"><path class="dg-wire" data-sig="D3" d="M36 37H270"/><path class="dg-wire" data-sig="D2" d="M62 53H270"/><circle class="dg-node" cx="36" cy="37" r="4.5"/><circle class="dg-node" cx="62" cy="53" r="4.5"/>
<path class="dg-part" d="M262 25Q276 45 262 65Q300 65 318 45Q300 25 262 25Z"/><path class="dg-wire" data-sig="xe" d="M318 45H334"/><text x="338" y="50" data-val="xe" data-pre="x = "></text></g>
<g data-hl="g-y"><path class="dg-wire" data-sig="D3" d="M36 88H270"/><circle class="dg-node" cx="36" cy="88" r="4.5"/>
<path class="dg-wire" data-sig="D1" d="M88 104H202"/><circle class="dg-node" cx="88" cy="104" r="4.5"/>
<path class="dg-wire" data-sig="D2" d="M62 124H146"/><circle class="dg-node" cx="62" cy="124" r="4.5"/>
<g data-hl="g-not"><path class="dg-part" d="M146 116L164 124L146 132Z"/><circle class="dg-part" cx="168" cy="124" r="4"/></g><path class="dg-wire" data-sig="nD2" d="M172 124H202"/>
<g data-hl="g-and"><path class="dg-part" d="M200 98H214A16 16 0 0 1 214 130H200Z"/></g><path class="dg-wire" data-sig="D1nD2" d="M230 114H246V104H270"/>
<path class="dg-part" d="M262 76Q276 96 262 116Q300 116 318 96Q300 76 262 76Z"/><path class="dg-wire" data-sig="ye" d="M318 96H334"/><text x="338" y="101" data-val="ye" data-pre="y = "></text>
<text class="dg-small" x="146" y="148">D2'</text><text class="dg-small" x="232" y="140">D1D2'</text></g>
<g data-hl="g-v"><path class="dg-wire" data-sig="D3" d="M36 170H270"/><path class="dg-wire" data-sig="D2" d="M62 180H270"/><path class="dg-wire" data-sig="D1" d="M88 190H270"/><path class="dg-wire" data-sig="D0" d="M114 200H270"/>
<path class="dg-part" d="M262 159Q278 185 262 211Q302 211 322 185Q302 159 262 159Z"/><path class="dg-wire" data-sig="V" d="M322 185H338"/><text x="342" y="190" data-val="V" data-pre="V = "></text></g></svg>`},
  ptt:{label:'Truth table, D3 highest (X = don\'t-care)',html:`<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">D3</th><th scope="col">D2</th><th scope="col">D1</th><th scope="col">D0</th><th scope="col" class="sep">x</th><th scope="col">y</th><th scope="col">V</th></tr></thead><tbody>
<tr data-hl="r-0"><td>0</td><td>0</td><td>0</td><td>0</td><td class="sep is-x">X</td><td class="is-x">X</td><td>0</td></tr>
<tr data-hl="r-1"><td>0</td><td>0</td><td>0</td><td>1</td><td class="sep">0</td><td>0</td><td class="is-1">1</td></tr>
<tr data-hl="r-2"><td>0</td><td>0</td><td>1</td><td class="is-x">X</td><td class="sep">0</td><td class="is-1">1</td><td class="is-1">1</td></tr>
<tr data-hl="r-3"><td>0</td><td>1</td><td class="is-x">X</td><td class="is-x">X</td><td class="sep is-1">1</td><td>0</td><td class="is-1">1</td></tr>
<tr data-hl="r-4"><td>1</td><td class="is-x">X</td><td class="is-x">X</td><td class="is-x">X</td><td class="sep is-1">1</td><td class="is-1">1</td><td class="is-1">1</td></tr></tbody></table></div>`},
  kx:{label:'K-map for x',html:`<div class="kmap" style="grid-template-columns:auto repeat(4,auto)" role="img" aria-label="Karnaugh map of x with rows D3 D2 equal to 00, 01, 11, 10 and columns D1 D0 equal to 00, 01, 11, 10. Row 00 holds a don't-care at m0 and zeros elsewhere. Rows 01, 11 and 10 are all ones, grouped as the D2 rows and the D3 rows.">
<span class="kmap__corner">D3D2 \\ D1D0</span><span class="kmap__hd kmap__hd--col">00</span><span class="kmap__hd kmap__hd--col">01</span><span class="kmap__hd kmap__hd--col">11</span><span class="kmap__hd kmap__hd--col">10</span>
<span class="kmap__hd kmap__hd--row">00</span><span class="kcell is-x"><span class="mi">0</span>X</span><span class="kcell is-0"><span class="mi">1</span>0</span><span class="kcell is-0"><span class="mi">3</span>0</span><span class="kcell is-0"><span class="mi">2</span>0</span>
<span class="kmap__hd kmap__hd--row">01</span><span class="kcell is-1" data-hl="kx-d2"><span class="mi">4</span>1</span><span class="kcell is-1" data-hl="kx-d2"><span class="mi">5</span>1</span><span class="kcell is-1" data-hl="kx-d2"><span class="mi">7</span>1</span><span class="kcell is-1" data-hl="kx-d2"><span class="mi">6</span>1</span>
<span class="kmap__hd kmap__hd--row">11</span><span class="kcell is-1" data-hl="kx-d2 kx-d3"><span class="mi">12</span>1</span><span class="kcell is-1" data-hl="kx-d2 kx-d3"><span class="mi">13</span>1</span><span class="kcell is-1" data-hl="kx-d2 kx-d3"><span class="mi">15</span>1</span><span class="kcell is-1" data-hl="kx-d2 kx-d3"><span class="mi">14</span>1</span>
<span class="kmap__hd kmap__hd--row">10</span><span class="kcell is-1" data-hl="kx-d3"><span class="mi">8</span>1</span><span class="kcell is-1" data-hl="kx-d3"><span class="mi">9</span>1</span><span class="kcell is-1" data-hl="kx-d3"><span class="mi">11</span>1</span><span class="kcell is-1" data-hl="kx-d3"><span class="mi">10</span>1</span></div>
<ul class="bd-list"><li data-hl="kx-d2">rows 01 + 11 (D2 = 1): D2</li><li data-hl="kx-d3">rows 11 + 10 (D3 = 1): D3</li><li>x = D2 + D3</li></ul>`},
  ky:{label:'K-map for y',html:`<div class="kmap" style="grid-template-columns:auto repeat(4,auto)" role="img" aria-label="Karnaugh map of y with rows D3 D2 equal to 00, 01, 11, 10 and columns D1 D0 equal to 00, 01, 11, 10. Ones fill rows 11 and 10, grouped as D3, and cells m3, m2, m11 and m10 form a wrap-around quad D1 D2 prime. Row 01 is all zeros and m0 is a don't-care.">
<span class="kmap__corner">D3D2 \\ D1D0</span><span class="kmap__hd kmap__hd--col">00</span><span class="kmap__hd kmap__hd--col">01</span><span class="kmap__hd kmap__hd--col">11</span><span class="kmap__hd kmap__hd--col">10</span>
<span class="kmap__hd kmap__hd--row">00</span><span class="kcell is-x"><span class="mi">0</span>X</span><span class="kcell is-0"><span class="mi">1</span>0</span><span class="kcell is-1" data-hl="ky-d1"><span class="mi">3</span>1</span><span class="kcell is-1" data-hl="ky-d1"><span class="mi">2</span>1</span>
<span class="kmap__hd kmap__hd--row">01</span><span class="kcell is-0"><span class="mi">4</span>0</span><span class="kcell is-0"><span class="mi">5</span>0</span><span class="kcell is-0"><span class="mi">7</span>0</span><span class="kcell is-0"><span class="mi">6</span>0</span>
<span class="kmap__hd kmap__hd--row">11</span><span class="kcell is-1" data-hl="ky-d3"><span class="mi">12</span>1</span><span class="kcell is-1" data-hl="ky-d3"><span class="mi">13</span>1</span><span class="kcell is-1" data-hl="ky-d3"><span class="mi">15</span>1</span><span class="kcell is-1" data-hl="ky-d3"><span class="mi">14</span>1</span>
<span class="kmap__hd kmap__hd--row">10</span><span class="kcell is-1" data-hl="ky-d3"><span class="mi">8</span>1</span><span class="kcell is-1" data-hl="ky-d3"><span class="mi">9</span>1</span><span class="kcell is-1" data-hl="ky-d3 ky-d1"><span class="mi">11</span>1</span><span class="kcell is-1" data-hl="ky-d3 ky-d1"><span class="mi">10</span>1</span></div>
<ul class="bd-list"><li data-hl="ky-d3">rows 11 + 10 (D3 = 1): D3</li><li data-hl="ky-d1">m3, m2, m11, m10 (D1 = 1, D2 = 0): D1D2'</li><li>y = D3 + D1D2'</li></ul>`},
  peq:{label:'Priority encoder equations, D3 highest',html:`<p class="bd-eq" data-hl="e-x">x = D2 + D3</p><p class="bd-eq" data-hl="e-y">y = D3 + D1D2'</p><p class="bd-eq" data-hl="e-v">V = D0 + D1 + D2 + D3</p>
<ul class="bd-list"><li data-hl="e-y">D1 wins: D1D2'D3', and D3' drops out</li><li data-hl="e-v">V = 0 only when every input is 0</li></ul>`},
  low:{label:'Truth table, D0 highest',html:`<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">D3</th><th scope="col">D2</th><th scope="col">D1</th><th scope="col">D0</th><th scope="col" class="sep">x</th><th scope="col">y</th><th scope="col">V</th></tr></thead><tbody>
<tr data-hl="lr-0"><td>0</td><td>0</td><td>0</td><td>0</td><td class="sep is-x">X</td><td class="is-x">X</td><td>0</td></tr>
<tr data-hl="lr-1"><td class="is-x">X</td><td class="is-x">X</td><td class="is-x">X</td><td>1</td><td class="sep">0</td><td>0</td><td class="is-1">1</td></tr>
<tr data-hl="lr-2"><td class="is-x">X</td><td class="is-x">X</td><td>1</td><td>0</td><td class="sep">0</td><td class="is-1">1</td><td class="is-1">1</td></tr>
<tr data-hl="lr-3"><td class="is-x">X</td><td>1</td><td>0</td><td>0</td><td class="sep is-1">1</td><td>0</td><td class="is-1">1</td></tr>
<tr data-hl="lr-4"><td>1</td><td>0</td><td>0</td><td>0</td><td class="sep is-1">1</td><td class="is-1">1</td><td class="is-1">1</td></tr></tbody></table></div>`},
  loweq:{label:'Equations, D0 highest',html:`<p class="bd-eq" data-hl="le-x">x = D0'D1'D2 + D0'D1'D2'D3 = D0'D1'(D2 + D3)</p><p class="bd-eq" data-hl="le-y">y = D0'D1 + D0'D1'D2'D3 = D0'D1 + D0'D2'D3</p><p class="bd-eq" data-hl="le-v">V = D0 + D1 + D2 + D3</p>
<div class="bd-row" data-hl="le-ex"><span class="bd-chip">0110</span><span class="bd-eq">D3 highest: D2 wins, 10</span><span class="bd-eq">D0 highest: D1 wins, 01</span></div>`}
 },
 rule:[['Priority encoder','several inputs at 1: the highest-priority one wins'],['Scan','from the top-priority input down; stop at the first 1'],
   ['Table (D3 highest)','0000: X X, V = 0'],['Other rows','0001: 00, 001X: 01, 01XX: 10, 1XXX: 11; V = 1'],
   ['x','D2 + D3'],['y',"D3 + D1D2'"],['V','D0 + D1 + D2 + D3'],['No input','V = 0, x and y are don\'t-cares'],['X in an input column','that input can be 0 or 1'],
   ['D0 highest: x',"D0'D1'(D2 + D3)"],['D0 highest: y',"D0'D1 + D0'D2'D3"],['D0 highest: V','unchanged, D0 + D1 + D2 + D3']],
 more:[['Bigger versions','8-to-3 priority: scan from D7 down, same idea'],['Gates, D3 highest','x: one OR. y: NOT, AND, OR. V: one 4-input OR'],
   ['K-map don\'t-care','m0, the no-input row, is X for x and y'],['Gates output for no input','x y = 00, but V = 0 says ignore it'],['Used in','keyboards and interrupt handling, where requests can clash']],
 alt:['Think of a hospital emergency room. If a heart attack and a sprained ankle arrive together, the doctor sees the heart attack first, whoever walked in first.',
   'A priority encoder is that triage nurse. It looks at every active input and reports only the most urgent one, ignoring the rest completely.'],
 react:[{when:{V:0},say:'Nothing is on, so V = 0. The gates still show x y = {xe}{ye}, but V = 0 tells everyone not to read the code.'},
   {when:{win:3},say:'D3 = 1, so D3 wins whatever the others say. Both x = D2 + D3 and y = D3 + D1D2\' contain D3 itself, so the code is 11.'},
   {when:{win:2},say:'D3 is 0 and D2 is 1, so D2 wins and the code is 10. The term D1D2\' is 0 because D2\' is 0, even though D1 = {D1}.'},
   {when:{win:1},say:'D3 and D2 are 0, so the scan reaches D1 and it wins. x = 0, and the term D1D2\' makes y = 1, so the code is 01.'},
   {when:{win:0},say:'Only D0 is on, so the code is 00. V = 1 is what tells you this really is D0 and not an empty input.'}],
 steps:[
  {kind:'hook',show:['pe'],set:{D3:0,D2:0,D1:0,D0:0},say:'Back to the lift: what if two people press buttons at the same moment? The controller must still pick one. A priority encoder settles it with a simple rule: the highest-numbered active input wins.'},
  {kind:'idea',say:'Here is a 4-to-2 priority encoder with inputs D3, D2, D1 and D0, where D3 has the highest priority. Its outputs are the code x y of the winning input, plus V, the valid output.'},
  {kind:'see',set:{D3:0,D2:1,D1:0,D0:1},hl:['g-x','g-y'],say:'Watch: D2 and D0 are both 1. Scan from D3 down: D3 is 0, then D2 is 1, so D2 wins and you stop looking. The code is x y = 10, and D0 is simply ignored.'},
  {kind:'idea',show:['ptt'],say:'Because lower inputs stop mattering once a higher one is on, the truth table needs only five rows. An X in an input column means don\'t-care: that input can be 0 or 1 and the output stays the same.'},
  {kind:'cases',label:'Row 1: no input',show:['pe','ptt'],set:{D3:0,D2:0,D1:0,D0:0},hl:['r-0'],say:'Row one: every input is 0. There is no winner, so V = 0, and x and y are don\'t-cares, written X. The gates actually give 00, but V = 0 says to ignore it.'},
  {kind:'cases',label:'Row 2: D0 alone',set:{D3:0,D2:0,D1:0,D0:1},hl:['r-1'],say:'Row two: only D0 is 1. D0 wins because nothing above it is on, so x y = 00 and V = 1. Now V = 1 is what tells this 00 apart from row one.'},
  {kind:'cases',label:'Row 3: D1 wins',set:{D3:0,D2:0,D1:1,D0:1},hl:['r-2'],say:'Row three: D3 and D2 are 0, and D1 is 1. D1 wins whatever D0 is, so D0 is an X in this row. The code is 01 and V = 1.'},
  {kind:'cases',label:'Row 4: D2 wins',set:{D3:0,D2:1,D1:1,D0:0},hl:['r-3'],say:'Row four: D3 is 0 and D2 is 1. D2 wins, so D1 and D0 are both don\'t-cares here. The code is 10 and V = 1.'},
  {kind:'cases',label:'Row 5: D3 wins',set:{D3:1,D2:1,D1:1,D0:1},hl:['r-4'],say:'Row five: D3 is 1. It has top priority, so the other three inputs do not matter at all. The code is 11 and V = 1, even with every input switched on.'},
  {kind:'idea',label:'Equation for x',show:['ptt','kx'],hl:['kx-d2','kx-d3'],say:'Now the equations. x is the top bit of the code, so it is 1 when D2 or D3 wins. In the K-map those 1s fill the D2 rows and the D3 rows, so x = D2 + D3.'},
  {kind:'cases',label:'y: the D3 term',show:['ptt','ky'],hl:['ky-d3'],say:'y is the low bit of the code, so it is 1 when D3 wins, code 11, or when D1 wins, code 01. D3 wins whenever D3 = 1, which gives the term D3.'},
  {kind:'cases',label:"y: the D1D2' term",hl:['ky-d1'],say:"D1 wins when D1 = 1, D2 = 0 and D3 = 0: D1D2'D3'. The D3' can go, because the D3 term already covers D3 = 1. So y = D3 + D1D2', the wrap-around quad on the map."},
  {kind:'cases',label:'Equation for V',show:['peq'],hl:['e-v'],say:'V is 1 whenever at least one input is 1, so V = D0 + D1 + D2 + D3, a single OR gate. It is 0 only in the no-input row.'},
  {kind:'see',label:'Check all 16 inputs',show:['pe','peq'],set:{D3:0,D2:0,D1:0,D0:0},say:'Let us check the equations by brute force. Open Show all 16 rows: the x and y columns follow the scanning rule, and the gates columns come from the equations. They match on all 15 rows where V = 1.'},
  {kind:'try',label:'Try the priority encoder',show:['pe'],set:{D3:0,D2:0,D1:0,D0:0},say:'Your turn. Switch on several inputs at once and predict the winner before you look. Can you make D1 win while D0 is also on?',
   goal:{when:{win:1,D0:1},say:'D1 wins with D0 also on. D3 and D2 are 0, so the scan stops at D1, the code is 01, and D0 is ignored completely.'}},
  {kind:'tip',tip:{tag:'trap',note:'With no input, x and y are don\'t-cares, not 00. Only V = 0 says "no input".',for:'g-v'},say:'Here is a trap. If you write x y = 00 for the no-input row, it looks like D0 won. Write X X and V = 0 instead.'},
  {kind:'idea',label:'D0 highest priority',show:['low'],say:'Some designs flip the order, so D0 has the highest priority and D3 the lowest, the way ticket number 1 is served first. Now you scan from D0 upward, and the table changes.'},
  {kind:'cases',label:'D0 first: the table',hl:['lr-1','lr-4'],say:'The don\'t-cares move to the left side. When D0 = 1 it wins, so D3, D2 and D1 are all X. D3 now wins only when D0, D1 and D2 are all 0.'},
  {kind:'cases',label:'D0 first: same input, new winner',show:['low','loweq'],hl:['le-ex'],say:'Take 0110. With D3 highest, D2 wins and the code is 10. With D0 highest, scan up from D0: D0 is 0 and D1 is 1, so D1 wins and the code is 01.'},
  {kind:'cases',label:'D0 first: x',hl:['le-x'],say:"x is 1 when D2 wins, D0'D1'D2, or when D3 wins, D0'D1'D2'D3. Factor out D0'D1' and the D2' drops out, just like before. So x = D0'D1'(D2 + D3)."},
  {kind:'cases',label:'D0 first: y',hl:['le-y'],say:"y is 1 when D1 wins, D0'D1, or when D3 wins, D0'D1'D2'D3. The D1' can go, because the first term already covers D1 = 1. So y = D0'D1 + D0'D2'D3."},
  {kind:'cases',label:'D0 first: V and the check',hl:['le-v'],say:'V does not change, because being valid does not depend on the order. I checked both new equations against all 16 inputs, and they agree with scanning from D0 every time.'},
  {kind:'tip',tip:{tag:'insight',note:'Read which input has the highest priority before you scan. The equations depend on it.',for:'le-ex'},say:'Exam questions usually say which input has priority. Read that first, because the same inputs can give a different code.'},
  {kind:'rule',show:['rule'],say:'Here is the priority encoder on one card: the scanning rule, all five rows, the three equations, and the equations for the D0-first version too.'},
  {kind:'check',show:['ptt'],ask:{opts:['x y = 01, V = 1','x y = 00, V = 1','x y = 11, V = 1','x y = 01, V = 0'],a:0,why:['Right. D3 and D2 are 0, so the scan stops at D1. The code of D1 is 01, and V = 1 because an input is on.',
     'This is tempting because D0 is on. But D1 is also on and has higher priority, so D0 is ignored.',
     'This is tempting because the inputs end in 11. But x y is the winner\'s number, not the last two input bits, and the winner is D1.',
     'The code is right, but V is 0 only when no input is on. Here two inputs are on, so V = 1.']},
    say:'Quick check. D3 has the highest priority, and D3 D2 D1 D0 = 0011. What are x, y and V?'},
  {kind:'check',ask:{opts:['Don\'t-cares, with V = 0','00, the code of D0','11, the code of D3'],a:0,why:['Right. With no input there is no winner, so the code means nothing and is marked X. V = 0 tells the reader to ignore it.',
     'This is tempting because the gates really do give 00 then. But the table marks x and y as X, and V = 0 is what separates this row from D0.',
     'This is tempting if you think an empty input counts as the top one. But no input means no winner at all, so V = 0.']},
    say:'One more. In the no-input row of a priority encoder, what are x and y?'},
  {kind:'more',show:['more'],say:'A few extra details are on the board, including the gate count and where priority encoders are used. They can turn up in multiple choice questions.'}
 ]},

/* ------------------------------------------------------------------ */
{id:'comparator',title:'Magnitude comparator',
 panels:{
  c1:{label:'1-bit comparator',lab:{model:'cmp4',in:[{id:'A',kind:'word',bits:1},{id:'B',kind:'word',bits:1}],
    read:["A > B = AB' = {GT}","A < B = A'B = {LT}","A = B = (A ⊕ B)' = {EQ}"],
    table:{key:'A B',title:'Show all 4 rows',cols:[{k:'GT',h:'A > B',sep:true},{k:'EQ',h:'A = B'},{k:'LT',h:'A < B'}],
     rows:[{label:'0 0',set:{A:0,B:0}},{label:'0 1',set:{A:0,B:1}},{label:'1 0',set:{A:1,B:0}},{label:'1 1',set:{A:1,B:1}}]}},
   fig:`<svg class="dg" viewBox="0 0 390 190" role="img" aria-label="1-bit comparator: an AND gate takes A and B inverted to give A greater than B. A second AND gate takes A inverted and B to give A less than B. A NOR gate of those two outputs gives A equals B.">
<g data-hl="g-in"><path class="dg-wire" data-sig="A" d="M20 40H142"/><path class="dg-wire" data-sig="B" d="M20 150H142"/><text x="12" y="45" text-anchor="middle">A</text><text x="12" y="155" text-anchor="middle">B</text></g>
<g data-hl="g-gt"><path class="dg-wire" data-sig="B" d="M54 150V60H66"/><circle class="dg-node" cx="54" cy="150" r="4.5"/><path class="dg-part" d="M66 50L84 60L66 70Z"/><circle class="dg-part" cx="88" cy="60" r="4"/><path class="dg-wire" data-sig="nB0" d="M92 60H142"/>
<path class="dg-part" d="M140 30H158A20 20 0 0 1 158 70H140Z"/><path class="dg-wire" data-sig="GT" d="M178 50H300"/><text class="dg-small" x="150" y="22" text-anchor="middle">AB'</text><text class="dg-small" x="306" y="55" data-val="GT" data-pre="A &gt; B = "></text></g>
<g data-hl="g-lt"><path class="dg-wire" data-sig="A" d="M40 40V130H66"/><circle class="dg-node" cx="40" cy="40" r="4.5"/><path class="dg-part" d="M66 120L84 130L66 140Z"/><circle class="dg-part" cx="88" cy="130" r="4"/><path class="dg-wire" data-sig="nA0" d="M92 130H142"/>
<path class="dg-part" d="M140 120H158A20 20 0 0 1 158 160H140Z"/><path class="dg-wire" data-sig="LT" d="M178 140H300"/><text class="dg-small" x="150" y="178" text-anchor="middle">A'B</text><text class="dg-small" x="306" y="145" data-val="LT" data-pre="A &lt; B = "></text></g>
<g data-hl="g-eq"><path class="dg-wire" data-sig="GT" d="M200 50V87H226"/><circle class="dg-node" cx="200" cy="50" r="4.5"/><path class="dg-wire" data-sig="LT" d="M200 140V103H226"/><circle class="dg-node" cx="200" cy="140" r="4.5"/>
<path class="dg-part" d="M220 79Q231 95 220 111Q250 111 266 95Q250 79 220 79Z"/><circle class="dg-part" cx="271" cy="95" r="5"/><path class="dg-wire" data-sig="EQ" d="M276 95H300"/><text class="dg-small" x="243" y="72" text-anchor="middle">NOR</text><text class="dg-small" x="306" y="100" data-val="EQ" data-pre="A = B = "></text></g></svg>`},
  c1tt:{label:'1-bit comparator: all 4 cases',html:`<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">A</th><th scope="col">B</th><th scope="col" class="sep">A &gt; B</th><th scope="col">A = B</th><th scope="col">A &lt; B</th></tr></thead><tbody>
<tr data-hl="r00"><td>0</td><td>0</td><td class="sep">0</td><td class="is-1">1</td><td>0</td></tr>
<tr data-hl="r01"><td>0</td><td>1</td><td class="sep">0</td><td>0</td><td class="is-1">1</td></tr>
<tr data-hl="r10"><td>1</td><td>0</td><td class="sep is-1">1</td><td>0</td><td>0</td></tr>
<tr data-hl="r11"><td>1</td><td>1</td><td class="sep">0</td><td class="is-1">1</td><td>0</td></tr></tbody></table></div>
<p class="bd-eq" data-hl="q-gt">A &gt; B = AB'</p><p class="bd-eq" data-hl="q-lt">A &lt; B = A'B</p><p class="bd-eq" data-hl="q-eq">A = B = (A ⊕ B)' = AB + A'B'</p>`},
  c4:{label:'4-bit comparator',lab:{model:'cmp4',in:[{id:'A',kind:'word',bits:4},{id:'B',kind:'word',bits:4}],
    read:['x3 x2 x1 x0 = {x3} {x2} {x1} {x0}','A = B: x3x2x1x0 = {EQ}',"A > B: A3B3' + x3A2B2' + x3x2A1B1' + x3x2x1A0B0' = {g3} + {g2} + {g1} + {g0} = {GT}",
      "A < B: A3'B3 + x3A2'B2 + x3x2A1'B1 + x3x2x1A0'B0 = {l3} + {l2} + {l1} + {l0} = {LT}",'{note}'],
    table:{key:'A vs B',title:'Show the lesson examples',cols:[{k:'A',f:'b4'},{k:'B',f:'b4'},{k:'x3',sep:true},{k:'x2'},{k:'x1'},{k:'x0'},{k:'GT',h:'A > B',sep:true},{k:'EQ',h:'A = B'},{k:'LT',h:'A < B'}],
     rows:[{label:'8 vs 7',set:{A:8,B:7}},{label:'6 vs 9',set:{A:6,B:9}},{label:'10 vs 10',set:{A:10,B:10}},{label:'5 vs 6',set:{A:5,B:6}},{label:'11 vs 10',set:{A:11,B:10}}]}},
   fig:`<svg class="dg" viewBox="0 0 360 175" role="img" aria-label="Column view of the 4-bit comparison: bits 3 to 0 of A and B sit in four columns, with the equality signal x for each column underneath. Comparison starts at bit 3 on the left.">
<text class="dg-small" x="40" y="30" text-anchor="middle">bit</text><text x="40" y="75" text-anchor="middle">A</text><text x="40" y="110" text-anchor="middle">B</text><text x="40" y="145" text-anchor="middle">x</text>
<g data-hl="b3"><rect class="dg-part dg-part--soft" x="96" y="46" width="48" height="112" rx="10"/><text class="dg-small" x="120" y="30" text-anchor="middle">3</text><text class="dg-mono" x="120" y="75" text-anchor="middle" data-val="A3"></text><text class="dg-mono" x="120" y="110" text-anchor="middle" data-val="B3"></text><text class="dg-mono" x="120" y="145" text-anchor="middle" data-val="x3"></text></g>
<g data-hl="b2"><rect class="dg-part dg-part--soft" x="156" y="46" width="48" height="112" rx="10"/><text class="dg-small" x="180" y="30" text-anchor="middle">2</text><text class="dg-mono" x="180" y="75" text-anchor="middle" data-val="A2"></text><text class="dg-mono" x="180" y="110" text-anchor="middle" data-val="B2"></text><text class="dg-mono" x="180" y="145" text-anchor="middle" data-val="x2"></text></g>
<g data-hl="b1"><rect class="dg-part dg-part--soft" x="216" y="46" width="48" height="112" rx="10"/><text class="dg-small" x="240" y="30" text-anchor="middle">1</text><text class="dg-mono" x="240" y="75" text-anchor="middle" data-val="A1"></text><text class="dg-mono" x="240" y="110" text-anchor="middle" data-val="B1"></text><text class="dg-mono" x="240" y="145" text-anchor="middle" data-val="x1"></text></g>
<g data-hl="b0"><rect class="dg-part dg-part--soft" x="276" y="46" width="48" height="112" rx="10"/><text class="dg-small" x="300" y="30" text-anchor="middle">0</text><text class="dg-mono" x="300" y="75" text-anchor="middle" data-val="A0"></text><text class="dg-mono" x="300" y="110" text-anchor="middle" data-val="B0"></text><text class="dg-mono" x="300" y="145" text-anchor="middle" data-val="x0"></text></g>
<text class="dg-small" x="210" y="172" text-anchor="middle">start at bit 3, move right while equal</text></svg>`},
  c4eq:{label:'4-bit comparator equations',html:`<p class="bd-eq" data-hl="e-x">xᵢ = AᵢBᵢ + Aᵢ'Bᵢ'</p><p class="bd-eq" data-hl="e-eq">(A = B) = x3x2x1x0</p>
<p class="bd-eq" data-hl="e-gt">(A &gt; B) = A3B3' + x3A2B2' + x3x2A1B1' + x3x2x1A0B0'</p><p class="bd-eq" data-hl="e-lt">(A &lt; B) = A3'B3 + x3A2'B2 + x3x2A1'B1 + x3x2x1A0'B0</p>
<p class="bd-note">xᵢ = 1: bit i of A equals bit i of B</p>`}
 },
 rule:[['Magnitude comparator','compares A and B; outputs A > B, A = B, A < B'],['Exactly one output','is 1 at any time'],
   ['1-bit: A > B',"AB'"],['1-bit: A < B',"A'B"],['1-bit: A = B',"(A ⊕ B)', the XNOR, = AB + A'B'"],
   ['Bit equality',"xᵢ = AᵢBᵢ + Aᵢ'Bᵢ'"],['4-bit: A = B','x3x2x1x0'],['4-bit: A > B',"A3B3' + x3A2B2' + x3x2A1B1' + x3x2x1A0B0'"],
   ['4-bit: A < B',"A3'B3 + x3A2'B2 + x3x2A1'B1 + x3x2x1A0'B0"],['Method','start at the MSB; the first bit that differs decides']],
 more:[['n-bit comparator','same pattern: one term per bit, each needs all higher x = 1'],['Shortcut','A = B is a NOR of A > B and A < B'],
   ['Lower bits','cannot change a result already decided higher up'],['Other route','subtract A − B and look at the borrow']],
 alt:['Think of comparing two prices, 1299 and 1250. You read from the left: the thousands match, the hundreds match, and the tens decide it. The last digits never matter.',
   'A magnitude comparator reads binary numbers the same way. It starts at the most significant bit, and the first place the two numbers differ decides the answer.'],
 react:[{when:{EQ:1},say:'A = {A} and B = {B} match in every bit, so only the A = B output is 1. The greater and smaller outputs are both 0.'},
   {when:{GT:1},say:'A = {A} is bigger than B = {B}, so only the A > B output is 1. The other two outputs are 0.'},
   {when:{LT:1},say:'A = {A} is smaller than B = {B}, so only the A < B output is 1. The other two outputs are 0.'}],
 steps:[
  {kind:'hook',show:['c1'],set:{A:0,B:0},say:'How does a computer decide whether 9 is bigger than 6? It cannot glance at the numbers the way you do. It needs a circuit that compares two binary numbers and says bigger, equal or smaller.'},
  {kind:'idea',say:'That circuit is a magnitude comparator, and magnitude just means size. It has three outputs, A > B, A = B and A < B, and exactly one of them is 1 at any time.'},
  {kind:'idea',label:'Start with one bit',show:['c1','c1tt'],hl:['q-gt','q-lt'],say:"With single bits, A > B only when A = 1 and B = 0, so A > B = AB'. And A < B only when A = 0 and B = 1, so A < B = A'B."},
  {kind:'see',label:'Equal is the XNOR',hl:['q-eq','g-eq'],say:"A = B when both bits match, both 0 or both 1. That is the XNOR, written (A ⊕ B)'. The circuit builds it with a NOR gate, because equal means neither greater nor smaller."},
  {kind:'cases',label:'Case A = 0, B = 0',set:{A:0,B:0},hl:['r00'],say:'Case one: A = 0 and B = 0. The bits match, so both AND gates give 0, the NOR gives 1, and A = B is 1.'},
  {kind:'cases',label:'Case A = 0, B = 1',set:{A:0,B:1},hl:['r01','g-lt'],say:"Case two: A = 0 and B = 1. B is bigger, so the A'B gate fires and A < B is 1. The other two outputs are 0."},
  {kind:'cases',label:'Case A = 1, B = 0',set:{A:1,B:0},hl:['r10','g-gt'],say:"Case three: A = 1 and B = 0. Now A is bigger, so the AB' gate fires and A > B is 1. The NOR sees a 1, so A = B is 0."},
  {kind:'cases',label:'Case A = 1, B = 1',set:{A:1,B:1},hl:['r11','g-eq'],say:'Case four: A = 1 and B = 1. The bits match again, so neither AND gate fires, the NOR gives 1, and A = B is 1.'},
  {kind:'try',label:'Try the 1-bit comparator',show:['c1'],set:{A:0,B:0},say:'Flip A and B yourself and watch exactly one output light up each time. Which pair of inputs lights A > B?'},
  {kind:'idea',label:'Four bits',show:['c4','c4eq'],set:{A:0,B:0},say:'Now compare two 4-bit numbers. You do it the way you compare prices: start at the most significant bit (MSB), which is bit 3, and move right only while the bits are equal.'},
  {kind:'idea',label:'Equality for each bit',hl:['e-x'],say:"Each bit position i gets an equality signal xi = AiBi + Ai'Bi'. It is 1 when bit i of A matches bit i of B, both 1 or both 0, so it is their XNOR."},
  {kind:'cases',label:'The A = B output',hl:['e-eq'],say:'A = B needs every position to match, so (A = B) = x3x2x1x0, an AND of all four x signals. One mismatch anywhere makes it 0.'},
  {kind:'cases',label:'The A > B output',hl:['e-gt'],say:"A > B has one term per bit. A3B3' says A wins at bit 3. x3A2B2' says bit 3 matched and A wins at bit 2, and each later term needs every bit above it to match."},
  {kind:'cases',label:'The A < B output',hl:['e-lt'],say:"A < B is the mirror image: swap the roles of A and B in every term. So A < B = A3'B3 + x3A2'B2 + x3x2A1'B1 + x3x2x1A0'B0."},
  {kind:'see',label:'A > B: 8 and 7',show:['c4'],set:{A:8,B:7},hl:['b3'],say:"Example: A = 1000, eight, and B = 0111, seven. Bit 3 differs at once, A3 = 1 and B3 = 0, so the term A3B3' makes A > B = 1. B's three lower 1s cannot save it."},
  {kind:'cases',label:'A < B: 6 and 9',set:{A:6,B:9},hl:['b3'],say:"Next, A = 0110, six, and B = 1001, nine. Again bit 3 decides straight away: A3 = 0 and B3 = 1, so the term A3'B3 makes A < B = 1."},
  {kind:'cases',label:'A = B: 10 and 10',set:{A:10,B:10},hl:['b3','b2','b1','b0'],say:'Now A and B are both 1010, ten. Every column matches, so x3, x2, x1 and x0 are all 1. Their AND gives A = B = 1, and every greater and smaller term is 0.'},
  {kind:'cases',label:'Top bits equal: 5 and 6',set:{A:5,B:6},hl:['b1'],say:"A closer race: A = 0101, five, and B = 0110, six. Bits 3 and 2 match, so x3 = x2 = 1. At bit 1, A1 = 0 and B1 = 1, so x3x2A1'B1 makes A < B."},
  {kind:'cases',label:'Down to bit 0: 11 and 10',set:{A:11,B:10},hl:['b0'],say:"The longest race: A = 1011, eleven, and B = 1010, ten. Bits 3, 2 and 1 all match, so only the last term, x3x2x1A0B0', can decide. A0 = 1 and B0 = 0, so A > B."},
  {kind:'try',label:'Try the 4-bit comparator',set:{A:0,B:0},say:'Your turn. Tap the bits of A and B and watch which term fires. Can you make A > B where bit 0 is the only bit that differs?',
   react:[{when:{EQ:1},say:'A = {A} and B = {B} match in every column, so all four x signals are 1 and A = B is 1.'},
     {when:{GT:1},say:'Bit {first} is the first place they differ, and A has the 1 there. So A = {A} is bigger than B = {B}, whatever the lower bits say.'},
     {when:{LT:1},say:'Bit {first} is the first place they differ, and B has the 1 there. So A = {A} is smaller than B = {B}, whatever the lower bits say.'}],
   goal:{when:{GT:1,first:0},say:'Bits 3, 2 and 1 all match, so x3, x2 and x1 are 1, and A0 = 1 with B0 = 0 decides it. Only the longest term of A > B fired.'}},
  {kind:'tip',show:['c4','c4eq'],tip:{tag:'trap',note:'Never compare from bit 0 up. The first difference from the MSB down decides.',for:'e-gt'},say:'A common slip is to start at the right-hand bit. In 1000 against 0111, bit 0 favours B, but bit 3 already settled it, so always start at the MSB.'},
  {kind:'tip',tip:{tag:'insight',note:'Exactly one output is 1, so A = B is also a NOR of A > B and A < B.',for:'e-eq'},say:'Here is a useful fact. Exactly one output is 1, so A = B is simply a NOR of the other two outputs. The 1-bit circuit used that same trick.'},
  {kind:'rule',show:['rule'],say:'Here is the whole comparator on one card: the 1-bit equations, the equality signal for each bit, and the three 4-bit outputs with the method behind them.'},
  {kind:'check',show:['c4eq'],ask:{opts:['A > B','A < B','A = B'],a:0,why:["Right. Bit 3 matches, so look lower. At bit 2, A has 1 and B has 0, so the term x3A2B2' fires: twelve is bigger than ten.",
     'This is tempting because B has a 1 at bit 1 where A has 0. But bit 2 decides first, and A has the 1 there.',
     'This is tempting because both start with 1. But equality needs every bit to match, and bits 2 and 1 differ.']},
    say:'Quick check. Compare A = 1100 and B = 1010. Which output is 1?'},
  {kind:'check',ask:{opts:["x3x2x1A0B0'","A3B3'","x3A2B2'"],a:0,why:['Right. Bits 3, 2 and 1 all match, so x3, x2 and x1 are 1, and bit 0 decides with A0 = 1 and B0 = 0.',
     'This term needs A3 = 1 and B3 = 0. It is tempting because it is the first term, but both numbers start with 0, so bit 3 decides nothing.',
     'This is tempting because both numbers have a 1 at bit 2. But the term needs B2 = 0, and B2 is 1, so bit 2 matches instead.']},
    say:'One more. A = 0111 and B = 0110. Which term of the A > B equation is the one that fires?'},
  {kind:'more',show:['more'],say:'A few extra facts are on the board, such as how the pattern grows to more bits. They are useful for multiple choice questions.'}
 ]}
]});
