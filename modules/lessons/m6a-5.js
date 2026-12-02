/* Module 6A lesson, part 5: decoders, demultiplexers, functions on a decoder, and bigger decoders.
   Format: see DESIGN.md, "Teacher-led lessons". Every bubble is 1 to 3 full sentences, 40 words or fewer. */
NG.lesson('m6a',{order:5,concepts:[

/* ------------------------------------------------------------------ */
{id:'decoder',title:'Decoder',
 panels:{
  dec38:{label:'3-to-8 decoder',lab:{model:'dec',
    in:[{id:'A2'},{id:'A1'},{id:'A0'},{id:'E',label:'E pin'},{id:'OL',label:'Outputs',kind:'choice',options:['Active-high','Active-low']},{id:'EL',label:'Enable',kind:'choice',options:['Active-high E','Active-low E\'']}],
    read:['A2 A1 A0 = {A2}{A1}{A0}, which is {k} in decimal','Decoder {state}','Y0 to Y7 = {levels}','Outputs: {idle}'],
    table:{key:'m',title:'Show all 8 rows',in:['A2','A1','A0'],cols:[{k:'A2'},{k:'A1'},{k:'A0'},{k:'Y0',sep:true},{k:'Y1'},{k:'Y2'},{k:'Y3'},{k:'Y4'},{k:'Y5'},{k:'Y6'},{k:'Y7'}]}},
   fig:`<svg class="dg" viewBox="0 0 380 260" role="img" aria-label="A 3-to-8 decoder block. Code inputs A2, A1 and A0 and the enable E enter on the left. Eight outputs Y0 to Y7 leave on the right, each with a lamp that lights when that output is the active one.">
<rect class="dg-part" x="110" y="12" width="110" height="236" rx="6"/><text x="165" y="124" text-anchor="middle">3-to-8</text><text class="dg-small" x="165" y="142" text-anchor="middle">decoder</text>
<g data-hl="g-in"><path class="dg-wire" data-sig="A2" d="M40 45H110"/><path class="dg-wire" data-sig="A1" d="M40 80H110"/><path class="dg-wire" data-sig="A0" d="M40 115H110"/>
<text x="30" y="50" text-anchor="end">A2</text><text x="30" y="85" text-anchor="end">A1</text><text x="30" y="120" text-anchor="end">A0</text></g>
<g data-hl="g-en"><path class="dg-wire" data-sig="E" d="M40 205H110"/><text x="30" y="210" text-anchor="end">E</text><text class="dg-small" x="20" y="232" data-val="en" data-pre="enabled = "></text></g>
<text class="dg-small" x="345" y="10" text-anchor="middle">active</text>
<g data-hl="g-out">
<g data-hl="o0"><text class="dg-small" x="214" y="31" text-anchor="end">0</text><path class="dg-wire" data-sig="Y0" d="M220 27H262"/><text class="dg-small" x="268" y="32" data-val="Y0" data-pre="Y0 = "></text><circle class="dg-lamp" data-sig="act0" cx="345" cy="27" r="7" style="stroke:var(--c-line);stroke-width:2.5"/></g>
<g data-hl="o1"><text class="dg-small" x="214" y="60" text-anchor="end">1</text><path class="dg-wire" data-sig="Y1" d="M220 56H262"/><text class="dg-small" x="268" y="61" data-val="Y1" data-pre="Y1 = "></text><circle class="dg-lamp" data-sig="act1" cx="345" cy="56" r="7" style="stroke:var(--c-line);stroke-width:2.5"/></g>
<g data-hl="o2"><text class="dg-small" x="214" y="89" text-anchor="end">2</text><path class="dg-wire" data-sig="Y2" d="M220 85H262"/><text class="dg-small" x="268" y="90" data-val="Y2" data-pre="Y2 = "></text><circle class="dg-lamp" data-sig="act2" cx="345" cy="85" r="7" style="stroke:var(--c-line);stroke-width:2.5"/></g>
<g data-hl="o3"><text class="dg-small" x="214" y="118" text-anchor="end">3</text><path class="dg-wire" data-sig="Y3" d="M220 114H262"/><text class="dg-small" x="268" y="119" data-val="Y3" data-pre="Y3 = "></text><circle class="dg-lamp" data-sig="act3" cx="345" cy="114" r="7" style="stroke:var(--c-line);stroke-width:2.5"/></g>
<g data-hl="o4"><text class="dg-small" x="214" y="147" text-anchor="end">4</text><path class="dg-wire" data-sig="Y4" d="M220 143H262"/><text class="dg-small" x="268" y="148" data-val="Y4" data-pre="Y4 = "></text><circle class="dg-lamp" data-sig="act4" cx="345" cy="143" r="7" style="stroke:var(--c-line);stroke-width:2.5"/></g>
<g data-hl="o5"><text class="dg-small" x="214" y="176" text-anchor="end">5</text><path class="dg-wire" data-sig="Y5" d="M220 172H262"/><text class="dg-small" x="268" y="177" data-val="Y5" data-pre="Y5 = "></text><circle class="dg-lamp" data-sig="act5" cx="345" cy="172" r="7" style="stroke:var(--c-line);stroke-width:2.5"/></g>
<g data-hl="o6"><text class="dg-small" x="214" y="205" text-anchor="end">6</text><path class="dg-wire" data-sig="Y6" d="M220 201H262"/><text class="dg-small" x="268" y="206" data-val="Y6" data-pre="Y6 = "></text><circle class="dg-lamp" data-sig="act6" cx="345" cy="201" r="7" style="stroke:var(--c-line);stroke-width:2.5"/></g>
<g data-hl="o7"><text class="dg-small" x="214" y="234" text-anchor="end">7</text><path class="dg-wire" data-sig="Y7" d="M220 230H262"/><text class="dg-small" x="268" y="235" data-val="Y7" data-pre="Y7 = "></text><circle class="dg-lamp" data-sig="act7" cx="345" cy="230" r="7" style="stroke:var(--c-line);stroke-width:2.5"/></g>
</g></svg>`},
  /* The 2-to-4 decoder runs on the demux model: Yk = D · mk is exactly Yk = E · mk, so D plays E, S1 plays A1, S0 plays A0. */
  dec24:{label:'Inside a 2-to-4 decoder: one AND gate per output',lab:{model:'demux',
    in:[{id:'S1',label:'A1'},{id:'S0',label:'A0'},{id:'D',label:'E (enable)'}],
    read:['A1 A0 = {S1}{S0}, which is {k} in decimal','E = {D}','Y0 Y1 Y2 Y3 = {Y0} {Y1} {Y2} {Y3}'],
    table:{key:'m',title:'Show all 4 rows',in:['S1','S0'],cols:[{k:'S1',h:'A1'},{k:'S0',h:'A0'},{k:'Y0',sep:true},{k:'Y1'},{k:'Y2'},{k:'Y3'}]}},
   fig:`<svg class="dg" viewBox="0 0 380 250" role="img" aria-label="Inside a 2-to-4 decoder: four three-input AND gates. Gate 0 takes A1', A0' and E, gate 1 takes A1', A0 and E, gate 2 takes A1, A0' and E, gate 3 takes A1, A0 and E. Their outputs are Y0 to Y3, the minterms m0 to m3.">
<g data-hl="g-y0"><path class="dg-wire" d="M104 23H152"/><path class="dg-wire" d="M104 35H152"/><path class="dg-wire" data-hl="g-e" data-sig="D" d="M104 47H152"/>
<text class="dg-small" x="98" y="27" text-anchor="end">A1'</text><text class="dg-small" x="98" y="39" text-anchor="end">A0'</text><text class="dg-small" x="98" y="51" text-anchor="end">E</text>
<path class="dg-part" d="M150 15H170A20 20 0 0 1 170 55H150Z"/></g>
<g data-hl="g-y1"><path class="dg-wire" d="M104 83H152"/><path class="dg-wire" d="M104 95H152"/><path class="dg-wire" data-hl="g-e" data-sig="D" d="M104 107H152"/>
<text class="dg-small" x="98" y="87" text-anchor="end">A1'</text><text class="dg-small" x="98" y="99" text-anchor="end">A0</text><text class="dg-small" x="98" y="111" text-anchor="end">E</text>
<path class="dg-part" d="M150 75H170A20 20 0 0 1 170 115H150Z"/></g>
<g data-hl="g-y2"><path class="dg-wire" d="M104 143H152"/><path class="dg-wire" d="M104 155H152"/><path class="dg-wire" data-hl="g-e" data-sig="D" d="M104 167H152"/>
<text class="dg-small" x="98" y="147" text-anchor="end">A1</text><text class="dg-small" x="98" y="159" text-anchor="end">A0'</text><text class="dg-small" x="98" y="171" text-anchor="end">E</text>
<path class="dg-part" d="M150 135H170A20 20 0 0 1 170 175H150Z"/></g>
<g data-hl="g-y3"><path class="dg-wire" d="M104 203H152"/><path class="dg-wire" d="M104 215H152"/><path class="dg-wire" data-hl="g-e" data-sig="D" d="M104 227H152"/>
<text class="dg-small" x="98" y="207" text-anchor="end">A1</text><text class="dg-small" x="98" y="219" text-anchor="end">A0</text><text class="dg-small" x="98" y="231" text-anchor="end">E</text>
<path class="dg-part" d="M150 195H170A20 20 0 0 1 170 235H150Z"/></g>
<path class="dg-wire" data-sig="Y0" d="M190 35H262"/><path class="dg-wire" data-sig="Y1" d="M190 95H262"/><path class="dg-wire" data-sig="Y2" d="M190 155H262"/><path class="dg-wire" data-sig="Y3" d="M190 215H262"/>
<text class="dg-small" x="226" y="28" text-anchor="middle">m0</text><text class="dg-small" x="226" y="88" text-anchor="middle">m1</text><text class="dg-small" x="226" y="148" text-anchor="middle">m2</text><text class="dg-small" x="226" y="208" text-anchor="middle">m3</text>
<circle class="dg-lamp" data-sig="Y0" cx="274" cy="35" r="9" style="stroke:var(--c-line);stroke-width:2.5"/><circle class="dg-lamp" data-sig="Y1" cx="274" cy="95" r="9" style="stroke:var(--c-line);stroke-width:2.5"/><circle class="dg-lamp" data-sig="Y2" cx="274" cy="155" r="9" style="stroke:var(--c-line);stroke-width:2.5"/><circle class="dg-lamp" data-sig="Y3" cx="274" cy="215" r="9" style="stroke:var(--c-line);stroke-width:2.5"/>
<text class="dg-small" x="290" y="40" data-val="Y0" data-pre="Y0 = "></text><text class="dg-small" x="290" y="100" data-val="Y1" data-pre="Y1 = "></text><text class="dg-small" x="290" y="160" data-val="Y2" data-pre="Y2 = "></text><text class="dg-small" x="290" y="220" data-val="Y3" data-pre="Y3 = "></text></svg>`},
  tt24:{label:'2-to-4 decoder, active-high',html:`<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">E</th><th scope="col">A1</th><th scope="col">A0</th><th scope="col" class="sep">Y0</th><th scope="col">Y1</th><th scope="col">Y2</th><th scope="col">Y3</th><th scope="col" class="sep">active</th></tr></thead><tbody>
<tr data-hl="row-off"><td>0</td><td class="is-x">X</td><td class="is-x">X</td><td class="sep">0</td><td>0</td><td>0</td><td>0</td><td class="sep">none</td></tr>
<tr data-hl="eq-0"><td>1</td><td>0</td><td>0</td><td class="sep is-1">1</td><td>0</td><td>0</td><td>0</td><td class="sep">m0 = A1'A0'</td></tr>
<tr data-hl="eq-1"><td>1</td><td>0</td><td>1</td><td class="sep">0</td><td class="is-1">1</td><td>0</td><td>0</td><td class="sep">m1 = A1'A0</td></tr>
<tr data-hl="eq-2"><td>1</td><td>1</td><td>0</td><td class="sep">0</td><td>0</td><td class="is-1">1</td><td>0</td><td class="sep">m2 = A1A0'</td></tr>
<tr data-hl="eq-3"><td>1</td><td>1</td><td>1</td><td class="sep">0</td><td>0</td><td>0</td><td class="is-1">1</td><td class="sep">m3 = A1A0</td></tr></tbody></table></div>
<p class="bd-eq" data-hl="eq-all">Yk = E · mk</p>`},
  tt38:{label:'3-to-8 decoder, enabled, active-high',html:`<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">A2</th><th scope="col">A1</th><th scope="col">A0</th><th scope="col" class="sep">Y0</th><th scope="col">Y1</th><th scope="col">Y2</th><th scope="col">Y3</th><th scope="col">Y4</th><th scope="col">Y5</th><th scope="col">Y6</th><th scope="col">Y7</th></tr></thead><tbody>
<tr data-hl="r0"><td>0</td><td>0</td><td>0</td><td class="sep is-1">1</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
<tr data-hl="r1"><td>0</td><td>0</td><td>1</td><td class="sep">0</td><td class="is-1">1</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
<tr data-hl="r2"><td>0</td><td>1</td><td>0</td><td class="sep">0</td><td>0</td><td class="is-1">1</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
<tr data-hl="r3"><td>0</td><td>1</td><td>1</td><td class="sep">0</td><td>0</td><td>0</td><td class="is-1">1</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
<tr data-hl="r4"><td>1</td><td>0</td><td>0</td><td class="sep">0</td><td>0</td><td>0</td><td>0</td><td class="is-1">1</td><td>0</td><td>0</td><td>0</td></tr>
<tr data-hl="r5"><td>1</td><td>0</td><td>1</td><td class="sep">0</td><td>0</td><td>0</td><td>0</td><td>0</td><td class="is-1">1</td><td>0</td><td>0</td></tr>
<tr data-hl="r6"><td>1</td><td>1</td><td>0</td><td class="sep">0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td class="is-1">1</td><td>0</td></tr>
<tr data-hl="r7"><td>1</td><td>1</td><td>1</td><td class="sep">0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td class="is-1">1</td></tr></tbody></table></div>
<p class="bd-eq">Yk = mk, for example Y5 = m5 = A2A1'A0</p>`},
  lv:{label:'Input A2 A1 A0 = 101',html:`<p class="bd-eq" data-hl="lv-hi">Enabled, active-high: Y0 to Y7 = 0 0 0 0 0 <b>1</b> 0 0</p>
<p class="bd-eq" data-hl="lv-lo">Enabled, active-low: Y0 to Y7 = 1 1 1 1 1 <b>0</b> 1 1</p>
<p class="bd-eq" data-hl="lv-off-hi">Disabled, active-high: 0 0 0 0 0 0 0 0</p>
<p class="bd-eq" data-hl="lv-off-lo">Disabled, active-low: 1 1 1 1 1 1 1 1</p>`},
  en:{label:'Enable pin',html:`<div class="table-wrap"><table class="table table--compare"><thead><tr><th scope="col">Enable type</th><th scope="col">pin = 0</th><th scope="col">pin = 1</th></tr></thead><tbody>
<tr data-hl="en-hi"><th scope="row">active-high E</th><td>off</td><td>on</td></tr>
<tr data-hl="en-lo"><th scope="row">active-low E'</th><td>on</td><td>off</td></tr></tbody></table></div>
<p class="bd-eq">off: no output active</p>`}
 },
 rule:[['Decoder','n code inputs, 2ⁿ outputs, exactly one active'],['Output k','Yk = E · mk, the minterm of the input code'],
   ['2-to-4','Y0 = A1\'A0\', Y1 = A1\'A0, Y2 = A1A0\', Y3 = A1A0'],['Inputs are called','code (address) inputs, not select lines'],
   ['Active-high outputs','chosen output 1, all others 0'],['Active-low outputs','chosen output 0, all others 1'],
   ['Active-high enable E','pin = 1 turns the decoder on'],['Active-low enable E\'','pin = 0 turns the decoder on'],
   ['Disabled','no output active: all 0 if active-high, all 1 if active-low']],
 more:[['Other names','n-to-2ⁿ decoder, n × 2ⁿ decoder, minterm generator'],['Gates inside','2ⁿ AND gates and n NOT gates; the enable adds one AND input'],
   ['Few to many','n lines in, 2ⁿ lines out; an encoder goes the other way'],['Exam wording','"3 × 8 decoder" and "3-to-8 decoder" mean the same thing']],
 alt:['Think of a building with eight doorbells but only three switches at the gate. Set the switches to a flat number in binary, and exactly that flat\'s bell rings.',
   'The enable is the master switch for the whole panel. With it off, no bell rings at all, whatever number you set.'],
 steps:[
  {kind:'hook',show:['dec38'],set:{A2:1,A1:0,A0:1,E:1,OL:0,EL:0},say:'Picture a hotel corridor with eight rooms, numbered 0 to 7. The front desk sends a room number as three bits, and exactly one room\'s light must switch on. The circuit that does this is a decoder.'},
  {kind:'idea',hl:['g-out'],say:'A decoder takes n input bits and has 2ⁿ outputs, one for every input pattern. Exactly one output is active at a time: the one whose number matches the input. Here the input 101 is five, so Y5 lights.'},
  {kind:'tip',hl:['g-in'],tip:{tag:'trap',note:'Decoder inputs are code (address) inputs. Select lines belong to a MUX or DEMUX.',for:'g-in'},
    say:'The three inputs carry a code, a binary number, so they are called code inputs or address inputs. Your notes call them select inputs, but select lines belong to a multiplexer, which picks one of several data inputs.'},
  {kind:'see',show:['dec24','tt24'],set:{S1:0,S0:0,D:1},hl:['g-e'],say:'Inside, a 2-to-4 decoder is four AND gates, one per output. Each gate gets a different mix of A1, A0 and their opposites, plus E, an on switch we will meet soon. Keep E = 1 for now.'},
  {kind:'cases',label:'Input 00',set:{S1:0,S0:0,D:1},hl:['g-y0','eq-0'],say:'A1 = 0 and A0 = 0. The top gate takes A1\' and A0\', which are both 1, so Y0 = 1. That product A1\'A0\' is minterm m0, the term that is 1 only on row 0.'},
  {kind:'cases',label:'Input 01',set:{S1:0,S0:1,D:1},hl:['g-y1','eq-1'],say:'Now A1 = 0 and A0 = 1. Only the second gate, fed A1\' and A0, sees all 1s, so Y1 = 1 and the rest are 0. Y1 is minterm m1 = A1\'A0.'},
  {kind:'cases',label:'Input 10',set:{S1:1,S0:0,D:1},hl:['g-y2','eq-2'],say:'A1 = 1 and A0 = 0 is two in binary. The gate fed A1 and A0\' fires, so Y2 = 1. Y2 is minterm m2 = A1A0\'.'},
  {kind:'cases',label:'Input 11',set:{S1:1,S0:1,D:1},hl:['g-y3','eq-3'],say:'A1 = 1 and A0 = 1 is three. The bottom gate, fed A1 and A0, fires, so Y3 = 1. Every row lights a different output, and never two at once.'},
  {kind:'try',label:'Try the 2-to-4 decoder',say:'Your turn. Flip A1 and A0 and check that the lit gate always matches the row in the table. Then set E = 0 and see what happens to all four outputs.',
    react:[{when:{D:0},say:'E is 0, so every AND gate has a 0 on its enable input, and all four outputs are 0. The code on A1 A0 is ignored.'},
      {when:{D:1},say:'A1 A0 = {k:b2}, which is {k}. Only the gate for minterm m{k} sees three 1s, so Y{k} = 1 and the other three outputs are 0.'}]},
  {kind:'tip',hl:['eq-all'],tip:{tag:'insight',note:'Output k of a decoder is minterm mk. A decoder is a minterm generator.',for:'eq-all'},
    say:'So output k is simply minterm mk of the inputs. Because a decoder hands you every minterm on its own wire, it is often called a minterm generator. That idea is the key to building functions later.'},
  {kind:'see',show:['dec38','tt38'],set:{A2:1,A1:0,A0:1,E:1,OL:0,EL:0},hl:['r5','o5'],say:'A 3-to-8 decoder works the same way with three inputs and eight AND gates. Its truth table is a diagonal of 1s. Input 101 is five, so only Y5 = 1, and Y5 is m5 = A2A1\'A0.'},
  {kind:'try',label:'Try the 3-to-8 decoder',show:['dec38'],set:{E:1,OL:0,EL:0},say:'Your turn. Flip A2, A1 and A0 and watch which output lights. Can you predict the output number before you flip, by reading the three bits as a binary number?',
    react:[{when:{k:7,en:1,OL:0},say:'All three inputs are 1, which is seven, so Y7 is the active output. That is the bottom row of the truth table.'},
      {when:{en:0,OL:1},say:'The decoder is off and the outputs are active-low, so every output rests at 1. Nothing is chosen.'},
      {when:{en:0},say:'The decoder is off, so all eight outputs rest at 0 and the code on A2 A1 A0 is ignored.'},
      {when:{OL:1},say:'These outputs are active-low. The code is {k}, so Y{k} drops to 0 while the other seven sit at 1.'},
      {when:{en:1},say:'The code is {k:b3}, which is {k} in decimal, so Y{k} goes to 1 and the other seven stay at 0.'}]},
  {kind:'cases',label:'Active-high outputs',show:['dec38','lv'],set:{A2:1,A1:0,A0:1,E:1,OL:0,EL:0},hl:['lv-hi'],say:'Active means doing its job, here saying that this output is the chosen one. With active-high outputs, the chosen output shows 1 and every other output rests at 0. That is what you have seen so far.'},
  {kind:'cases',label:'Active-low outputs',set:{A2:1,A1:0,A0:1,E:1,OL:1,EL:0},hl:['lv-lo'],say:'Many real decoder chips have active-low outputs instead. Then the chosen output shows 0 and every other output rests at 1. For input 101, Y5 drops to 0 while the other seven sit at 1.'},
  {kind:'idea',label:'The enable',show:['dec38','en'],set:{OL:0,E:1,EL:0},hl:['g-en'],say:'Now the extra pin E, called the enable. It is an on switch for the whole decoder. When it is off, the code inputs are ignored and no output is active.'},
  {kind:'cases',label:'Active-high enable, on',set:{E:1,EL:0},hl:['en-hi','g-en'],say:'An active-high enable switches the decoder on with a 1. Here E = 1, so the decoder works normally and Y5 is active for input 101.'},
  {kind:'cases',label:'Active-high enable, off',set:{E:0,EL:0},hl:['en-hi','g-out'],say:'Set E = 0 and the decoder is off. Every AND gate inside now has a 0 on its enable input, so all eight outputs are 0, whatever A2, A1 and A0 say.'},
  {kind:'cases',label:'Active-low enable, on',set:{E:0,EL:1},hl:['en-lo','g-en'],say:'Some decoders have an active-low enable, written E\' or drawn with a small circle. It switches the decoder on with a 0. So here the pin is 0 and the decoder works: Y5 is active.'},
  {kind:'cases',label:'Active-low enable, off',set:{E:1,EL:1},hl:['en-lo','g-out'],say:'With an active-low enable, a 1 on the pin switches the decoder off. Now no output is active: these outputs are active-high, so all eight rest at 0.'},
  {kind:'cases',label:'Off, active-low outputs',show:['dec38','lv'],set:{E:1,EL:1,OL:1},hl:['lv-off-lo','g-out'],
    tip:{tag:'trap',note:'A disabled decoder with active-low outputs shows all 1s, not all 0s.',for:'lv-off-lo'},
    say:'Here is the case people miss. When a decoder with active-low outputs is switched off, every output rests at 1, not 0. Inactive means the resting level, and for active-low outputs that level is 1.'},
  {kind:'rule',show:['rule'],say:'Here is the whole decoder on one card: what it does, the minterm on each output, the right name for its inputs, and every combination of output type and enable type.'},
  {kind:'check',ask:{opts:['0 0 0 1 0 0 0 0','1 1 1 0 1 1 1 1','1 1 1 1 1 1 0 1'],a:1,why:['This would be right for active-high outputs, where the chosen output shows 1. These outputs are active-low, so the chosen one shows 0 and the rest show 1.','Yes. 011 is three, so Y3 is chosen. Active-low means the chosen output shows 0 while all the others rest at 1.','This is tempting if you read the bits from the right, as 110, which is six. But A2 is the leftmost bit, so 011 is three, and the 0 belongs on Y3.']},
    say:'Quick check: an enabled 3-to-8 decoder has active-low outputs, and the input A2 A1 A0 is 011. What are Y0 to Y7?'},
  {kind:'check',ask:{opts:['All 0','All 1','The chosen output 0, the rest 1'],a:1,why:['All 0 is tempting, because switched off sounds like 0. But off means every output rests, and for active-low outputs the resting level is 1.','Right. E = 0 switches an active-high enable off, so no output is active, and active-low outputs rest at 1.','That is what an enabled active-low decoder shows. With E = 0 the decoder is off, so no output is chosen at all.']},
    say:'One more. A decoder with active-low outputs has an active-high enable, and E = 0. What do its outputs show?'},
  {kind:'more',show:['more'],say:'A few extra facts are on the board, including other names for a decoder and how many gates it takes to build one.'}
 ]},

/* ------------------------------------------------------------------ */
{id:'demux',title:'Demultiplexer',
 panels:{
  dmx:{label:'1-to-4 demultiplexer (DEMUX)',lab:{model:'demux',in:[{id:'D',label:'Data D'},{id:'S1'},{id:'S0'}],
    read:['S1 S0 = {S1}{S0}, which is {k}, so D goes to Y{k}','D = {D}','Y0 Y1 Y2 Y3 = {Y0} {Y1} {Y2} {Y3}'],
    table:{key:'m',title:'Show all 8 rows',in:['D','S1','S0'],cols:[{k:'D'},{k:'S1'},{k:'S0'},{k:'Y0',sep:true},{k:'Y1'},{k:'Y2'},{k:'Y3'}]}},
   fig:`<svg class="dg" viewBox="0 0 380 250" role="img" aria-label="A 1-to-4 demultiplexer: the data input D enters on the left, the select lines S1 and S0 enter from below, and four outputs Y0 to Y3 with lamps leave on the right.">
<path class="dg-part" d="M140 62L220 30L220 190L140 158Z"/><text class="dg-small" x="180" y="108" text-anchor="middle">DEMUX</text><text class="dg-small" x="180" y="126" text-anchor="middle">1-to-4</text>
<g data-hl="g-d"><path class="dg-wire" data-sig="D" d="M40 110H140"/><text x="30" y="115" text-anchor="end">D</text></g>
<g data-hl="g-sel"><path class="dg-wire" data-sig="S1" d="M165 222V168"/><path class="dg-wire" data-sig="S0" d="M195 222V180"/><text x="165" y="242" text-anchor="middle">S1</text><text x="195" y="242" text-anchor="middle">S0</text>
<text class="dg-small" x="236" y="240" data-val="k" data-pre="chosen: Y"></text></g>
<g data-hl="g-out">
<g data-hl="o0"><text class="dg-small" x="214" y="54" text-anchor="end">0</text><path class="dg-wire" data-sig="Y0" d="M220 50H280"/><circle class="dg-lamp" data-sig="Y0" cx="292" cy="50" r="9" style="stroke:var(--c-line);stroke-width:2.5"/><text class="dg-small" x="308" y="55" data-val="Y0" data-pre="Y0 = "></text></g>
<g data-hl="o1"><text class="dg-small" x="214" y="94" text-anchor="end">1</text><path class="dg-wire" data-sig="Y1" d="M220 90H280"/><circle class="dg-lamp" data-sig="Y1" cx="292" cy="90" r="9" style="stroke:var(--c-line);stroke-width:2.5"/><text class="dg-small" x="308" y="95" data-val="Y1" data-pre="Y1 = "></text></g>
<g data-hl="o2"><text class="dg-small" x="214" y="134" text-anchor="end">2</text><path class="dg-wire" data-sig="Y2" d="M220 130H280"/><circle class="dg-lamp" data-sig="Y2" cx="292" cy="130" r="9" style="stroke:var(--c-line);stroke-width:2.5"/><text class="dg-small" x="308" y="135" data-val="Y2" data-pre="Y2 = "></text></g>
<g data-hl="o3"><text class="dg-small" x="214" y="174" text-anchor="end">3</text><path class="dg-wire" data-sig="Y3" d="M220 170H280"/><circle class="dg-lamp" data-sig="Y3" cx="292" cy="170" r="9" style="stroke:var(--c-line);stroke-width:2.5"/><text class="dg-small" x="308" y="175" data-val="Y3" data-pre="Y3 = "></text></g>
</g></svg>`},
  eqs:{label:'1-to-4 DEMUX equations',html:`<p class="bd-eq" data-hl="eq-0">Y0 = D S1'S0' = D · m0</p><p class="bd-eq" data-hl="eq-1">Y1 = D S1'S0 = D · m1</p><p class="bd-eq" data-hl="eq-2">Y2 = D S1S0' = D · m2</p><p class="bd-eq" data-hl="eq-3">Y3 = D S1S0 = D · m3</p>
<p class="bd-eq bd-big" data-hl="eq-k">Yk = D · mk</p>`},
  same:{label:'A DEMUX is a decoder with an enable',html:`<p class="bd-eq" data-hl="sm-dec">decoder: Yk = E · mk</p><p class="bd-eq" data-hl="sm-dmx">DEMUX: Yk = D · mk</p>
<ul class="bd-list" data-hl="sm-wire"><li>data D → enable E</li><li>select S1 S0 → code inputs A1 A0</li><li>1-to-2ⁿ DEMUX = n-to-2ⁿ decoder with enable</li></ul>`},
  vsmux:{label:'MUX and DEMUX',html:`<div class="table-wrap"><table class="table table--compare"><thead><tr><th scope="col"></th><th scope="col">MUX</th><th scope="col">DEMUX</th></tr></thead><tbody>
<tr><th scope="row">Data inputs</th><td>2ⁿ</td><td>1 (D)</td></tr>
<tr><th scope="row">Outputs</th><td>1 (Y)</td><td>2ⁿ</td></tr>
<tr><th scope="row">Select lines</th><td>n</td><td>n</td></tr>
<tr data-hl="vs-dir"><th scope="row">Direction</th><td>many to one</td><td>one to many</td></tr>
<tr><th scope="row">Equation</th><td>Y = Σ mk Ik</td><td>Yk = D · mk</td></tr>
<tr><th scope="row">Also called</th><td>data selector</td><td>data distributor</td></tr></tbody></table></div>`}
 },
 rule:[['DEMUX','one data input D, n select lines, 2ⁿ outputs'],['Output k','Yk = D · mk of the select lines'],['Chosen output','copies D, whether D is 0 or 1'],['Other outputs','stay 0'],
   ['1-to-4','Y0 = DS1\'S0\', Y1 = DS1\'S0, Y2 = DS1S0\', Y3 = DS1S0'],['Same as','n-to-2ⁿ decoder with the data on its enable'],['MUX versus DEMUX','MUX many to one; DEMUX one to many']],
 more:[['Other name','data distributor'],['1-to-8 DEMUX','3 select lines, 8 outputs: a 3-to-8 decoder with enable'],['D = 0','every output reads 0, chosen or not']],
 alt:['Think of a postal sorter with one chute in and four bins out. The address on the letter, which is the select lines, decides which bin the letter drops into.',
   'If the chute is empty, which is D = 0, every bin stays empty, even the bin the sorter is pointing at.'],
 react:[{when:{D:0},say:'D is 0, so the chosen output Y{k} copies a 0 and every output reads 0. The select lines still point at Y{k}, but there is nothing to deliver.'},
   {when:{D:1},say:'S1 S0 = {S1}{S0}, which is {k}, so the 1 on D travels to Y{k}. The other three outputs stay at 0.'}],
 steps:[
  {kind:'hook',show:['dmx'],set:{D:1,S1:1,S0:0},say:'Picture one water pipe feeding four garden taps. A valve chooses which tap the water comes out of, and the other taps stay dry. Circuits need the same thing: one signal, several possible destinations.'},
  {kind:'idea',hl:['g-d','g-sel'],say:'A demultiplexer (DEMUX) does this job. It has one data input D, n select lines and 2ⁿ outputs. The select lines are a binary number that chooses an output, and D is copied onto it.'},
  {kind:'see',hl:['g-sel','o2'],say:'Here S1 S0 = 10, which is two, so the select lines choose Y2. D is 1, so Y2 = 1, while Y0, Y1 and Y3 stay at 0.'},
  {kind:'see',show:['dmx','eqs'],hl:['eq-2','eq-k'],say:'Each output is D ANDed with one minterm of the select lines. Y2 = D S1 S0\', which is D times m2. In general, Yk = D · mk.'},
  {kind:'try',label:'Try the DEMUX',show:['dmx'],say:'Your turn. Set D, then use S1 and S0 to steer it to each output in turn. Can you send a 1 to Y3?',
    goal:{when:{D:1,k:3},say:'You set S1 S0 = 11, which is three, and D = 1, so the 1 lands on Y3. The other outputs stay at 0.'}},
  {kind:'cases',label:'D = 1',set:{D:1,S1:0,S0:1},hl:['o1'],say:'Case one: D = 1 with S1 S0 = 01. The chosen output Y1 copies the 1, and the three unchosen outputs are 0.'},
  {kind:'cases',label:'D = 0',set:{D:0,S1:0,S0:1},hl:['o1'],say:'Case two: D = 0 with the same select lines. Y1 is still the chosen output, but it copies a 0, so every output reads 0.'},
  {kind:'idea',label:'A DEMUX is a decoder',show:['same','dmx'],set:{D:1,S1:1,S0:0},hl:['sm-dec','sm-dmx'],say:'Compare two equations. A decoder gives Yk = E · mk, and a DEMUX gives Yk = D · mk. They are the same formula, with the enable renamed as data.'},
  {kind:'cases',label:'Wiring a decoder as a DEMUX',hl:['sm-wire'],say:'So a 2-to-4 decoder with an enable is a 1-to-4 DEMUX. Put the data on E and the select lines on A1 and A0. In general, a 1-to-2ⁿ DEMUX is an n-to-2ⁿ decoder whose enable carries the data.'},
  {kind:'idea',label:'DEMUX versus MUX',show:['vsmux'],hl:['vs-dir'],say:'A multiplexer (MUX) is the mirror image. It picks one of many data inputs and sends it to a single output: many to one. A DEMUX takes one input and sends it to one of many outputs: one to many.'},
  {kind:'tip',tip:{tag:'trap',note:'Both have select lines. Count the data inputs: many means MUX, one means DEMUX.',for:'vs-dir'},say:'Do not swap them in an exam. Both have select lines, so look at the data: many data inputs means MUX, and one data input means DEMUX.'},
  {kind:'tip',tip:{tag:'hook',note:'MUX is a funnel: many in, one out. DEMUX is a sprinkler: one in, many out.',for:'vs-dir'},say:'An easy picture: a MUX is a funnel that gathers many streams into one, and a DEMUX is a sprinkler head that sends one stream to a chosen nozzle.'},
  {kind:'rule',show:['rule'],say:'Here is the whole DEMUX on one card: its parts, its equations, both values of D, its link to the decoder, and how it differs from a MUX.'},
  {kind:'check',show:['eqs'],ask:{opts:['1 1 1 1','0 0 0 1','1 0 0 0'],a:1,why:['This is tempting if you picture the 1 spreading everywhere. A DEMUX delivers D to only the one chosen output, and the rest stay 0.','Yes. 11 is three, so Y3 copies D = 1 and the other three outputs are 0.','This puts the 1 on Y0, as if 11 pointed at the first output. But S1 S0 = 11 is three, so the chosen output is Y3.']},
    say:'Quick check. A 1-to-4 DEMUX has D = 1 and S1 S0 = 11. What are Y0 Y1 Y2 Y3?'},
  {kind:'check',ask:{opts:['The enable input','Code input A0','Every output'],a:0,why:['Right. Yk = E · mk, so whatever is on the enable appears on the chosen output. The three code inputs become the select lines.','A0 is tempting because it is an input. But it is part of the code that picks the output, so data there would change which output is chosen.','Outputs only carry signals out of the chip, so nothing can be fed in there. The data must go in through the enable.']},
    say:'You want to use a 3-to-8 decoder with an enable as a 1-to-8 DEMUX. Where does the data input D go?'},
  {kind:'more',show:['more'],say:'A few extra facts for multiple choice are on the board, including the other name for a DEMUX.'}
 ]},

/* ------------------------------------------------------------------ */
{id:'decoder-functions',title:'Functions with a decoder',
 panels:{
  fnlab:{label:'Decoder plus one gate',lab:{model:'decfn',
    in:[{id:'F',kind:'fn',label:'F',v:[0,1,1,0,1,0,0,1]},{id:'A'},{id:'B'},{id:'C'},{id:'OL',label:'Outputs',kind:'choice',options:['Active-high','Active-low']},{id:'Z',label:'Wire',kind:'choice',options:['the 1s of F','the 0s of F']}],
    read:['Gate: {gate}, the {why}','Wired outputs: {lines}','A B C = {A}{B}{C} = m{m}, Y0 to Y7 = {levels}','Gate output {Out}, F(m{m}) = {F}: {ok}'],
    table:{key:'m',title:'Show all 8 rows',in:['A','B','C'],cols:[{k:'A'},{k:'B'},{k:'C'},{k:'F',sep:true},{k:'Out',h:'gate'},{k:'ok',h:'check',sep:true}]}},
   fig:`<svg class="dg" viewBox="0 0 380 240" role="img" aria-label="A 3-to-8 decoder with inputs A, B and C. Each of its eight outputs runs right; a second short segment shows whether that output is wired into the gate. The gate's name changes with your choices, and its output is F.">
<g data-hl="g-dec"><rect class="dg-part" x="50" y="14" width="70" height="212" rx="6"/><text class="dg-small" x="85" y="124" text-anchor="middle">3-to-8</text>
<path class="dg-wire" data-sig="A" d="M16 60H50"/><path class="dg-wire" data-sig="B" d="M16 120H50"/><path class="dg-wire" data-sig="C" d="M16 180H50"/>
<text class="dg-small" x="16" y="52" text-anchor="middle">A</text><text class="dg-small" x="16" y="112" text-anchor="middle">B</text><text class="dg-small" x="16" y="172" text-anchor="middle">C</text>
<text class="dg-small" x="114" y="32" text-anchor="end">0</text><text class="dg-small" x="114" y="58" text-anchor="end">1</text><text class="dg-small" x="114" y="84" text-anchor="end">2</text><text class="dg-small" x="114" y="110" text-anchor="end">3</text><text class="dg-small" x="114" y="136" text-anchor="end">4</text><text class="dg-small" x="114" y="162" text-anchor="end">5</text><text class="dg-small" x="114" y="188" text-anchor="end">6</text><text class="dg-small" x="114" y="214" text-anchor="end">7</text></g>
<text class="dg-small" x="153" y="10" text-anchor="middle">level</text><text class="dg-small" x="224" y="10" text-anchor="middle">wired</text>
<path class="dg-wire" data-sig="Y0" d="M120 28H186"/><path class="dg-wire" data-sig="Y1" d="M120 54H186"/><path class="dg-wire" data-sig="Y2" d="M120 80H186"/><path class="dg-wire" data-sig="Y3" d="M120 106H186"/><path class="dg-wire" data-sig="Y4" d="M120 132H186"/><path class="dg-wire" data-sig="Y5" d="M120 158H186"/><path class="dg-wire" data-sig="Y6" d="M120 184H186"/><path class="dg-wire" data-sig="Y7" d="M120 210H186"/>
<g data-hl="g-lines"><path class="dg-wire" data-sig="w0" d="M198 28H250"/><path class="dg-wire" data-sig="w1" d="M198 54H250"/><path class="dg-wire" data-sig="w2" d="M198 80H250"/><path class="dg-wire" data-sig="w3" d="M198 106H250"/><path class="dg-wire" data-sig="w4" d="M198 132H250"/><path class="dg-wire" data-sig="w5" d="M198 158H250"/><path class="dg-wire" data-sig="w6" d="M198 184H250"/><path class="dg-wire" data-sig="w7" d="M198 210H250"/></g>
<g data-hl="g-gate"><rect class="dg-part" x="250" y="16" width="60" height="208" rx="8"/><text x="280" y="124" text-anchor="middle" data-val="gate"></text></g>
<g data-hl="g-fout"><path class="dg-wire" data-sig="Out" d="M310 120H338"/><circle class="dg-lamp" data-sig="Out" cx="350" cy="120" r="10" style="stroke:var(--c-line);stroke-width:2.5"/><text class="dg-small" x="350" y="152" text-anchor="middle" data-val="Out" data-pre="F = "></text></g></svg>`},
  four:{label:'Which gate?',html:`<div class="table-wrap"><table class="table table--compare"><thead><tr><th scope="col"></th><th scope="col">wire the 1s of F</th><th scope="col">wire the 0s of F (1s of F')</th></tr></thead><tbody>
<tr><th scope="row">active-high outputs</th><td data-hl="c-or">OR</td><td data-hl="c-nor">NOR</td></tr>
<tr><th scope="row">active-low outputs</th><td data-hl="c-nand">NAND</td><td data-hl="c-and">AND</td></tr></tbody></table></div>
<p class="bd-eq">fewer gate inputs: wire the shorter list</p>`},
  fa:{label:'Full adder truth table',html:`<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">m</th><th scope="col">A</th><th scope="col">B</th><th scope="col">Cin</th><th scope="col" class="sep">S</th><th scope="col">Cout</th></tr></thead><tbody>
<tr><td>0</td><td>0</td><td>0</td><td>0</td><td class="sep">0</td><td>0</td></tr><tr><td>1</td><td>0</td><td>0</td><td>1</td><td class="sep is-1">1</td><td>0</td></tr>
<tr><td>2</td><td>0</td><td>1</td><td>0</td><td class="sep is-1">1</td><td>0</td></tr><tr><td>3</td><td>0</td><td>1</td><td>1</td><td class="sep">0</td><td class="is-1">1</td></tr>
<tr><td>4</td><td>1</td><td>0</td><td>0</td><td class="sep is-1">1</td><td>0</td></tr><tr><td>5</td><td>1</td><td>0</td><td>1</td><td class="sep">0</td><td class="is-1">1</td></tr>
<tr><td>6</td><td>1</td><td>1</td><td>0</td><td class="sep">0</td><td class="is-1">1</td></tr><tr><td>7</td><td>1</td><td>1</td><td>1</td><td class="sep is-1">1</td><td class="is-1">1</td></tr></tbody></table></div>
<p class="bd-eq" data-hl="fa-s">S = Σm(1, 2, 4, 7)</p><p class="bd-eq" data-hl="fa-c">Cout = Σm(3, 5, 6, 7)</p>`},
  fafig:{label:'Full adder on one 3-to-8 decoder',html:`<svg class="dg" viewBox="0 0 380 230" role="img" aria-label="Full adder on a 3-to-8 decoder. Inputs A, B and Cin feed the decoder, whose outputs are the minterms m0 to m7. One OR gate joins m1, m2, m4 and m7 to give S. A second OR gate joins m3, m5, m6 and m7 to give Cout.">
<rect class="dg-part" x="60" y="10" width="70" height="210" rx="6"/><text class="dg-small" x="95" y="118" text-anchor="middle">3-to-8</text>
<path class="dg-wire" d="M30 50H60"/><path class="dg-wire" d="M30 115H60"/><path class="dg-wire" d="M30 180H60"/>
<text class="dg-small" x="24" y="54" text-anchor="end">A</text><text class="dg-small" x="24" y="119" text-anchor="end">B</text><text class="dg-small" x="24" y="184" text-anchor="end">Cin</text>
<path class="dg-wire" d="M130 24H150M130 50H150M130 76H150M130 102H150M130 128H150M130 154H150M130 180H150M130 206H150"/>
<text class="dg-small" x="154" y="28">m0</text><text class="dg-small" x="154" y="54">m1</text><text class="dg-small" x="154" y="80">m2</text><text class="dg-small" x="154" y="106">m3</text><text class="dg-small" x="154" y="132">m4</text><text class="dg-small" x="154" y="158">m5</text><text class="dg-small" x="154" y="184">m6</text><text class="dg-small" x="154" y="210" data-hl="fa-7">m7</text>
<g data-hl="fa-s"><path class="dg-wire" d="M240 31H274M240 48H276M240 66H276M240 83H274"/><text class="dg-small" x="236" y="35" text-anchor="end">m1</text><text class="dg-small" x="236" y="52" text-anchor="end">m2</text><text class="dg-small" x="236" y="70" text-anchor="end">m4</text><text class="dg-small" x="236" y="87" text-anchor="end" data-hl="fa-7">m7</text>
<path class="dg-part" d="M266 22Q284 57 266 92Q314 92 338 57Q314 22 266 22Z"/><path class="dg-wire" d="M338 57H352"/><text x="358" y="62">S</text></g>
<g data-hl="fa-c"><path class="dg-wire" d="M240 141H274M240 158H276M240 176H276M240 193H274"/><text class="dg-small" x="236" y="145" text-anchor="end">m3</text><text class="dg-small" x="236" y="162" text-anchor="end">m5</text><text class="dg-small" x="236" y="180" text-anchor="end">m6</text><text class="dg-small" x="236" y="197" text-anchor="end" data-hl="fa-7">m7</text>
<path class="dg-part" d="M266 132Q284 167 266 202Q314 202 338 167Q314 132 266 132Z"/><path class="dg-wire" d="M338 167H346"/><text class="dg-small" x="348" y="172">Cout</text></g></svg>`},
  maj5:{label:'Past exam: majority of 5 on a 5 × 32 decoder',html:`<p class="bd-eq" data-hl="maj-q">Y = 1 when 3 or more of A, B, C, D, E are 1</p>
<ul class="bd-list"><li data-hl="k3">three 1s, 10 rows: <b data-hl="m7">7</b>, 11, 13, 14, 19, 21, 22, 25, 26, 28</li><li data-hl="k4">four 1s, 5 rows: 15, 23, 27, 29, 30</li><li data-hl="k5">five 1s, 1 row: 31</li></ul>
<p class="bd-eq" data-hl="som">Y = Σm(<b data-hl="m7">7</b>, 11, 13, 14, 15, 19, 21, 22, 23, 25, 26, 27, 28, 29, 30, 31)</p>
<p class="bd-note" data-hl="m7">m7 = 00111: C, D, E are 1</p>`},
  maj5fig:{label:'Majority of 5: one decoder, one OR gate',html:`<svg class="dg" viewBox="0 0 380 200" role="img" aria-label="Majority of 5 on a decoder. Inputs A to E feed a 5-to-32 decoder, with A on the top input. Sixteen of its outputs, the minterms of Y, go as one bundle into a 16-input OR gate whose output is Y. The other sixteen outputs are left unused.">
<rect class="dg-part" x="70" y="15" width="90" height="170" rx="6"/><text class="dg-small" x="115" y="96" text-anchor="middle">5-to-32</text><text class="dg-small" x="115" y="113" text-anchor="middle">decoder</text>
<path class="dg-wire" d="M30 40H70M30 70H70M30 100H70M30 130H70M30 160H70"/>
<text x="20" y="45" text-anchor="middle">A</text><text x="20" y="75" text-anchor="middle">B</text><text x="20" y="105" text-anchor="middle">C</text><text x="20" y="135" text-anchor="middle">D</text><text x="20" y="165" text-anchor="middle">E</text>
<g data-hl="g-or5"><path class="dg-wire" style="stroke-width:6" d="M160 70H252"/><path class="dg-wire" d="M196 80L206 60"/><text class="dg-small" x="201" y="52" text-anchor="middle">16</text>
<path class="dg-part" d="M244 40Q262 70 244 100Q294 100 316 70Q294 40 244 40Z"/><text class="dg-small" x="280" y="30" text-anchor="middle">16-input OR</text><path class="dg-wire" d="M316 70H350"/><text x="362" y="75" text-anchor="middle">Y</text></g>
<path class="dg-wire" style="stroke-width:6" d="M160 140H214"/><path class="dg-wire" d="M182 150L192 130"/><text class="dg-small" x="222" y="145">16 unused</text></svg>`}
 },
 rule:[['Idea','each output is one minterm; join the ones F needs'],['Active-high, 1s of F','OR gate'],['Active-low, 1s of F','NAND gate'],
   ['Active-high, 0s of F','NOR gate (the 0s are the minterms of F\')'],['Active-low, 0s of F','AND gate'],['Which list','the shorter one, for fewer gate inputs'],
   ['Several functions','one shared decoder, one gate per function'],['Full adder','S = Σm(1, 2, 4, 7), Cout = Σm(3, 5, 6, 7)'],
   ['Majority of 5','16 minterms into a 16-input OR on a 5-to-32']],
 more:[['Unused outputs','leave them unconnected'],['Cost','one decoder plus one gate per output function'],['Versus a MUX','a MUX gives one function; one decoder can feed many'],
   ['"8:1 decoder"','a slip in a past paper; it means 3-to-8'],['Majority of 3','Σm(3, 5, 6, 7), the same as Cout']],
 alt:['A decoder is like a lift panel with one light per floor. To ring a bell on floors 1, 2, 4 and 7, you just join those four lights with OR.',
   'If the lights work backwards, glowing everywhere except the chosen floor, join them with NAND instead, which reacts to the one dark light.'],
 react:[{when:{OL:0,Z:0},say:'Active-high outputs with the 1s of F wired, so the gate is OR. On row m{m} the gate gives {Out} and F is {F}, so it {ok}.'},
   {when:{OL:1,Z:0},say:'Active-low outputs with the 1s of F wired, so the gate is NAND. On row m{m} the gate gives {Out} and F is {F}, so it {ok}.'},
   {when:{OL:0,Z:1},say:'Active-high outputs with the 0s of F wired, so the gate is NOR. On row m{m} the gate gives {Out} and F is {F}, so it {ok}.'},
   {when:{OL:1,Z:1},say:'Active-low outputs with the 0s of F wired, so the gate is AND. On row m{m} the gate gives {Out} and F is {F}, so it {ok}.'}],
 steps:[
  {kind:'hook',show:['fnlab'],set:{F:[0,1,1,0,1,0,0,1],A:0,B:0,C:1,OL:0,Z:0},say:'You already know any function can be written as a sum of minterms, like S = Σm(1, 2, 4, 7). A decoder hands you every minterm on its own wire. So what is left to do?'},
  {kind:'idea',hl:['g-lines','g-gate'],say:'Just join the minterms you need with an OR gate. Wire decoder outputs 1, 2, 4 and 7 into one OR gate, and its output is 1 exactly when the input is one of those rows.'},
  {kind:'see',set:{A:1,B:0,C:0},hl:['g-gate','g-fout'],say:'Input A B C = 100 is row 4. Y4 goes to 1, and output 4 is wired, so the OR gate gives 1. The function is 1 on row 4 too, so they match.'},
  {kind:'see',set:{A:1,B:1,C:0},hl:['g-lines'],say:'Now row 6, input 110. Y6 goes to 1, but output 6 is not wired to the gate. All four wired outputs are 0, so the OR gives 0, which is right because F is 0 on row 6.'},
  {kind:'try',label:'Try building functions',say:'Your turn. Click the F cells to make your own function, then flip A, B and C. The gate output should match F on every row, and the line under the circuit tells you.'},
  {kind:'cases',label:'Active-high outputs: OR',show:['fnlab','four'],set:{F:[0,1,1,0,1,0,0,1],A:1,B:0,C:0,OL:0,Z:0},hl:['c-or'],say:'Case one: active-high outputs, and you wire the minterms of F, the rows where F = 1. Use an OR gate. The chosen output is 1, so the OR fires exactly on the rows of F.'},
  {kind:'cases',label:'Active-low outputs: NAND',set:{OL:1,Z:0},hl:['c-nand'],say:'Case two: active-low outputs, same minterms. The chosen output is now 0, so use a NAND gate. A NAND gives 1 as soon as any input is 0, so it fires on the rows of F.'},
  {kind:'idea',label:'Why NAND works',hl:['c-nand','g-gate'],say:'If you want the algebra, De Morgan\'s law says a NAND of complements equals an OR of the originals. Active-low lines are the complements of the minterms, so the NAND gives m1 + m2 + m4 + m7.'},
  {kind:'idea',label:'When F has many 1s',set:{F:[0,1,1,1,1,1,1,0],A:0,B:0,C:0,OL:0,Z:0},hl:['g-lines'],say:'Now take F = Σm(1, 2, 3, 4, 5, 6). An OR gate would need six inputs. F is 0 on only two rows, m0 and m7, and those are the minterms of F\', the opposite of F.'},
  {kind:'cases',label:'0s of F, active-high: NOR',set:{OL:0,Z:1},hl:['c-nor'],say:'Case three: active-high outputs, and you wire the minterms of F\'. Use a NOR gate. On m0 or m7 a wired output is 1 and the NOR gives 0; on every other row it gives 1, which is F.'},
  {kind:'cases',label:'0s of F, active-low: AND',set:{OL:1,Z:1},hl:['c-and'],say:'Case four: active-low outputs, and you wire the minterms of F\'. Use an AND gate. On m0 or m7 a wired line drops to 0, so the AND gives 0; otherwise both lines are 1, so F = 1.'},
  {kind:'tip',hl:['g-gate'],tip:{tag:'trap',note:'An OR gate on active-low outputs gives 1 on every row once two or more lines are wired.',for:'g-gate'},
    say:'A common slip is an OR gate on active-low outputs. Only one output is ever 0, so with two or more wired lines at least one is 1, and the OR gives 1 on every row.'},
  {kind:'idea',label:'Picking the gate',hl:['c-or','c-nand','c-nor','c-and'],say:'To pick the gate, ask whether the outputs are active-high or active-low, and whether F has fewer 1s or fewer 0s. Those two answers point to one cell of this table.'},
  {kind:'idea',label:'Sharing one decoder',show:['fa','fafig'],hl:['fa-s','fa-c'],say:'One decoder can feed several functions at once, because every minterm is available to every gate. The full adder has two outputs, so it needs one decoder and two OR gates.'},
  {kind:'see',hl:['fa-s'],say:'The sum is S = Σm(1, 2, 4, 7), the rows with an odd number of 1s. Wire decoder outputs 1, 2, 4 and 7 into the first OR gate.'},
  {kind:'see',hl:['fa-c','fa-7'],say:'The carry out is Cout = Σm(3, 5, 6, 7), the rows with two or more 1s. Output 7 feeds both OR gates, which is fine: one wire can drive several gates.'},
  {kind:'tip',hl:['fa-s'],tip:{tag:'insight',note:'A past paper asks for S on an "8:1 decoder". It means a 3-to-8 (3 × 8) decoder.',for:'fa-s'},
    say:'A past exam paper asks for S on an 8:1 decoder. That is a slip, because 8:1 describes a multiplexer. It means a 3-to-8 decoder, also written 3 × 8, wired exactly like this.'},
  {kind:'hook',label:'Majority of 5',show:['maj5'],hl:['maj-q'],say:'Another past exam question has five inputs, A to E, with Y = 1 when a majority, at least three, are 1. You must find the sum of minterms and draw it on a 5 × 32 decoder.'},
  {kind:'cases',label:'Exactly three 1s',hl:['k3'],say:'First, count the rows. There are 10 ways to choose which three of the five inputs are 1, giving rows 7, 11, 13, 14, 19, 21, 22, 25, 26 and 28.'},
  {kind:'cases',label:'Exactly four 1s',hl:['k4'],say:'Rows with four 1s: there are 5, one for each input that is the single 0. They are rows 15, 23, 27, 29 and 30.'},
  {kind:'cases',label:'All five 1s',hl:['k5','som'],say:'And one row has all five 1s: row 31. So 10 + 5 + 1 gives 16 minterms, listed in order on the board.'},
  {kind:'tip',hl:['m7'],tip:{tag:'trap',note:'The printed answer lists 15 minterms and misses m7 = 00111. There are 16.',for:'m7'},
    say:'Watch out: the answer printed for that question lists only 15 minterms. It misses m7, which is 00111, where C, D and E are 1. Three 1s is a majority, so m7 belongs.'},
  {kind:'see',label:'On the decoder',show:['maj5','maj5fig'],hl:['g-or5'],say:'Now the circuit. Put A, the most significant bit, on the top input of a 5-to-32 decoder. Wire those 16 outputs into one 16-input OR gate, and its output is Y.'},
  {kind:'rule',show:['rule'],say:'Here are all the rules for functions on a decoder: the four gate choices, how to pick the list, sharing one decoder, and the two exam circuits.'},
  {kind:'check',show:['four'],ask:{opts:['NAND of outputs 0, 1, 2, 3, 4, 6','AND of outputs 5 and 7','NOR of outputs 5 and 7'],a:1,why:['That works, but it needs six gate inputs. F is 0 on only two rows, so wiring those two is shorter.','Yes. F is 0 only on m5 and m7. With active-low outputs, an AND of those two lines drops to 0 on exactly those rows.','NOR suits the 0 rows on active-high outputs. Here the outputs are active-low, so the chosen line is 0, and the gate must be AND.']},
    say:'Quick check. With active-low decoder outputs, which gate gives F = Σm(0, 1, 2, 3, 4, 6) with the fewest gate inputs?'},
  {kind:'check',show:['maj5fig'],ask:{opts:['10','15','16'],a:2,why:['10 counts only the rows with exactly three 1s. Rows with four or five 1s are majorities too.','15 is the printed answer, which is tempting to trust. It misses m7 = 00111, so the true count is 16.','Right: 10 rows with three 1s, 5 with four and 1 with five make 16.']},
    say:'How many minterms does the majority-of-5 function have, and so how many inputs does its OR gate need?'},
  {kind:'more',show:['more'],say:'Some extra facts for multiple choice are on the board, including why a decoder can beat a multiplexer when you need several functions.'}
 ]},

/* ------------------------------------------------------------------ */
{id:'decoder-trees',title:'Bigger decoders from smaller ones',
 panels:{
  t38:{label:'3-to-8 from two 2-to-4 decoders',lab:{model:'dectree',in:[{id:'A',kind:'word',bits:3,label:'A'}],
    read:['A2 A1 A0 = {code}, which is {out} in decimal','Top decoder E = {upper}, bottom decoder E = {lower}','A1 A0 = {lo} picks local output {local}, so D{out} is active'],
    table:{key:'A',title:'Show all 8 rows',rows:[0,1,2,3,4,5,6,7].map(function(i){return {set:{A:i},label:String(i)};}),
      cols:[{k:'A2'},{k:'A1'},{k:'A0'},{k:'upper',h:'top E',sep:true},{k:'lower',h:'bottom E'},{k:'local',h:'local',sep:true},{k:'out',h:'D'}]}},
   fig:`<svg class="dg" viewBox="0 0 380 285" role="img" aria-label="Two 2-to-4 decoders make a 3-to-8 decoder. A1 and A0 go to both. A2 goes straight to the bottom decoder's enable, and through a NOT gate to the top decoder's enable. The top decoder gives outputs D0 to D3 and the bottom one gives D4 to D7.">
<g data-hl="g-top"><rect class="dg-part" x="150" y="20" width="80" height="110" rx="6"/><text class="dg-small" x="190" y="72" text-anchor="middle">2-to-4</text><text class="dg-small" x="190" y="90" text-anchor="middle">top</text>
<path class="dg-wire" data-sig="A1" d="M100 45H150"/><path class="dg-wire" data-sig="A0" d="M100 70H150"/><text class="dg-small" x="94" y="49" text-anchor="end">A1</text><text class="dg-small" x="94" y="74" text-anchor="end">A0</text><text class="dg-small" x="156" y="114">E</text>
<text class="dg-small" x="224" y="39" text-anchor="end">0</text><text class="dg-small" x="224" y="64" text-anchor="end">1</text><text class="dg-small" x="224" y="89" text-anchor="end">2</text><text class="dg-small" x="224" y="114" text-anchor="end">3</text></g>
<g data-hl="g-bot"><rect class="dg-part" x="150" y="160" width="80" height="110" rx="6"/><text class="dg-small" x="190" y="212" text-anchor="middle">2-to-4</text><text class="dg-small" x="190" y="230" text-anchor="middle">bottom</text>
<path class="dg-wire" data-sig="A1" d="M100 185H150"/><path class="dg-wire" data-sig="A0" d="M100 210H150"/><text class="dg-small" x="94" y="189" text-anchor="end">A1</text><text class="dg-small" x="94" y="214" text-anchor="end">A0</text><text class="dg-small" x="156" y="254">E</text>
<text class="dg-small" x="224" y="179" text-anchor="end">0</text><text class="dg-small" x="224" y="204" text-anchor="end">1</text><text class="dg-small" x="224" y="229" text-anchor="end">2</text><text class="dg-small" x="224" y="254" text-anchor="end">3</text></g>
<g data-hl="g-a2"><path class="dg-wire" data-sig="A2" d="M24 250H150"/><text x="14" y="255" text-anchor="middle">A2</text><circle class="dg-node" cx="40" cy="250" r="4.5"/><text class="dg-small" x="96" y="243" data-val="lower" data-pre="E = "></text></g>
<g data-hl="g-not"><path class="dg-wire" data-sig="A2" d="M40 250V110H58"/><path class="dg-part" d="M58 100L58 120L78 110Z"/><circle class="dg-part" cx="82" cy="110" r="4"/><path class="dg-wire" data-sig="upper" d="M86 110H150"/><text class="dg-small" x="96" y="103" data-val="upper" data-pre="E = "></text></g>
<g data-hl="o-d0"><path class="dg-wire" data-sig="D0" d="M230 35H284"/><circle class="dg-lamp" data-sig="D0" cx="294" cy="35" r="7" style="stroke:var(--c-line);stroke-width:2.5"/><text class="dg-small" x="306" y="39" data-val="D0" data-pre="D0 = "></text></g>
<g data-hl="o-d1"><path class="dg-wire" data-sig="D1" d="M230 60H284"/><circle class="dg-lamp" data-sig="D1" cx="294" cy="60" r="7" style="stroke:var(--c-line);stroke-width:2.5"/><text class="dg-small" x="306" y="64" data-val="D1" data-pre="D1 = "></text></g>
<g data-hl="o-d2"><path class="dg-wire" data-sig="D2" d="M230 85H284"/><circle class="dg-lamp" data-sig="D2" cx="294" cy="85" r="7" style="stroke:var(--c-line);stroke-width:2.5"/><text class="dg-small" x="306" y="89" data-val="D2" data-pre="D2 = "></text></g>
<g data-hl="o-d3"><path class="dg-wire" data-sig="D3" d="M230 110H284"/><circle class="dg-lamp" data-sig="D3" cx="294" cy="110" r="7" style="stroke:var(--c-line);stroke-width:2.5"/><text class="dg-small" x="306" y="114" data-val="D3" data-pre="D3 = "></text></g>
<g data-hl="o-d4"><path class="dg-wire" data-sig="D4" d="M230 175H284"/><circle class="dg-lamp" data-sig="D4" cx="294" cy="175" r="7" style="stroke:var(--c-line);stroke-width:2.5"/><text class="dg-small" x="306" y="179" data-val="D4" data-pre="D4 = "></text></g>
<g data-hl="o-d5"><path class="dg-wire" data-sig="D5" d="M230 200H284"/><circle class="dg-lamp" data-sig="D5" cx="294" cy="200" r="7" style="stroke:var(--c-line);stroke-width:2.5"/><text class="dg-small" x="306" y="204" data-val="D5" data-pre="D5 = "></text></g>
<g data-hl="o-d6"><path class="dg-wire" data-sig="D6" d="M230 225H284"/><circle class="dg-lamp" data-sig="D6" cx="294" cy="225" r="7" style="stroke:var(--c-line);stroke-width:2.5"/><text class="dg-small" x="306" y="229" data-val="D6" data-pre="D6 = "></text></g>
<g data-hl="o-d7"><path class="dg-wire" data-sig="D7" d="M230 250H284"/><circle class="dg-lamp" data-sig="D7" cx="294" cy="250" r="7" style="stroke:var(--c-line);stroke-width:2.5"/><text class="dg-small" x="306" y="254" data-val="D7" data-pre="D7 = "></text></g></svg>`},
  tbig:{label:'Any build: a driver picks one small decoder',lab:{model:'dectree',
    in:[{id:'build',label:'Build',kind:'choice',options:['3-to-8 from two 2-to-4','4-to-16 from two 3-to-8','4-to-16 from five 2-to-4','5-to-32 from four 3-to-8 and one 2-to-4']},{id:'A',kind:'word',bits:5,label:'Address A'}],
    read:['{name}: {count} small decoders of {size} outputs, and {top}','Code used: {code} ({n} bits)','Top bits {hi} enable decoder {which}; low bits {lo} pick its output {local}','Overall output: {which} × {size} + {local} = {out}']},
   fig:`<svg class="dg" viewBox="0 0 380 270" role="img" aria-label="An enable driver on the left reads the top address bits and drives four enable lines, E0 to E3, one to each small decoder on the right. Only the chosen small decoder is switched on. Builds with two small decoders use only E0 and E1.">
<g data-hl="g-drv"><rect class="dg-part" x="30" y="70" width="70" height="120" rx="6"/><text class="dg-small" x="65" y="124" text-anchor="middle">enable</text><text class="dg-small" x="65" y="140" text-anchor="middle">driver</text>
<text class="dg-small" x="65" y="212" text-anchor="middle" data-val="hi" data-pre="top bits = "></text></g>
<g data-hl="g-l0"><path class="dg-wire" data-sig="E0" d="M100 85H140V35H200"/><text class="dg-small" x="172" y="28" text-anchor="middle">E0</text><rect class="dg-part" x="200" y="10" width="90" height="50" rx="6"/><text class="dg-small" x="245" y="40" text-anchor="middle">decoder 0</text></g>
<g data-hl="g-l1"><path class="dg-wire" data-sig="E1" d="M100 110H150V100H200"/><text class="dg-small" x="176" y="93" text-anchor="middle">E1</text><rect class="dg-part" x="200" y="75" width="90" height="50" rx="6"/><text class="dg-small" x="245" y="105" text-anchor="middle">decoder 1</text></g>
<g data-hl="g-l2"><path class="dg-wire" data-sig="E2" d="M100 150H150V165H200"/><text class="dg-small" x="176" y="158" text-anchor="middle">E2</text><rect class="dg-part" x="200" y="140" width="90" height="50" rx="6"/><text class="dg-small" x="245" y="170" text-anchor="middle">decoder 2</text></g>
<g data-hl="g-l3"><path class="dg-wire" data-sig="E3" d="M100 175H140V230H200"/><text class="dg-small" x="172" y="223" text-anchor="middle">E3</text><rect class="dg-part" x="200" y="205" width="90" height="50" rx="6"/><text class="dg-small" x="245" y="235" text-anchor="middle">decoder 3</text></g>
<g data-hl="g-res"><text class="dg-small" x="298" y="118">active</text><text x="298" y="140" data-val="out" data-pre="Y"></text><text class="dg-small" x="298" y="170" data-val="lo" data-pre="low = "></text></g></svg>`},
  count:{label:'How many small decoders?',html:`<p class="bd-eq" data-hl="f-leaf">small decoders = 2ⁿ ÷ 2ᵐ = 2ⁿ⁻ᵐ</p><p class="bd-eq" data-hl="f-one">n − m = 1: the bit and its NOT drive 2 enables</p><p class="bd-eq" data-hl="f-two">n − m ≥ 2: one (n − m)-to-2ⁿ⁻ᵐ decoder drives them</p>
<div class="table-wrap"><table class="table table--compare"><thead><tr><th scope="col">Build</th><th scope="col">small</th><th scope="col">driver</th></tr></thead><tbody>
<tr data-hl="f-one"><th scope="row">3-to-8 from 2-to-4</th><td>2</td><td>NOT gate</td></tr>
<tr data-hl="f-one"><th scope="row">4-to-16 from 3-to-8</th><td>2</td><td>NOT gate</td></tr>
<tr data-hl="f-two"><th scope="row">4-to-16 from 2-to-4</th><td>4</td><td>one 2-to-4 (5 in all)</td></tr>
<tr data-hl="f-two"><th scope="row">5-to-32 from 3-to-8</th><td>4</td><td>one 2-to-4</td></tr></tbody></table></div>`},
  cs:{label:'Module 1: memory chip select',html:`<p class="bd-eq">16K = four 4K × 8 chips, address A13 to A0</p>
<ul class="bd-list"><li data-hl="cs-low">A11 to A0 → every chip (4K = 2¹²)</li><li data-hl="cs-dec">A13 A12 → 2-to-4 decoder</li><li data-hl="cs-out">output k → chip select of chip k</li></ul>
<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">A13 A12</th><th scope="col" class="sep">chip</th><th scope="col">addresses (hex)</th></tr></thead><tbody>
<tr><td>00</td><td class="sep">0</td><td>0000 to 0FFF</td></tr><tr><td>01</td><td class="sep">1</td><td>1000 to 1FFF</td></tr><tr><td>10</td><td class="sep">2</td><td>2000 to 2FFF</td></tr><tr><td>11</td><td class="sep">3</td><td>3000 to 3FFF</td></tr></tbody></table></div>`}
 },
 rule:[['Low bits','go to every small decoder'],['High bits','choose which small decoder is enabled'],['Small decoders needed','2ⁿ ÷ 2ᵐ = 2ⁿ⁻ᵐ of size m-to-2ᵐ'],
   ['One bit left over','that bit and its NOT drive the two enables'],['Two or more left over','an (n − m)-to-2ⁿ⁻ᵐ decoder drives the enables'],
   ['3-to-8','two 2-to-4: A2 to one enable, A2\' to the other'],['4-to-16','two 3-to-8 and a NOT, or five 2-to-4'],['5-to-32','four 3-to-8 and one 2-to-4'],
   ['Output number','decoder number × small size + local output']],
 more:[['Leaf decoders','the small decoders that give the final outputs'],['Driver','the NOT gate or decoder that drives the enables'],
   ['Big drivers','if the driver is bigger than your parts, build it the same way'],['Chip select','a decoder on the high address lines, one output per chip']],
 alt:['Think of a big hotel built from floors of four rooms. The top bits of the room number say which floor, and the low bits say which room on that floor.',
   'The lift is the enable: only one floor is switched on at a time, so only one room in the whole building can light up.'],
 react:[{when:{count:2},say:'This build uses two small decoders. Code {code}: the top bit {hi} enables decoder {which}, and the low bits {lo} pick its output {local}, so the overall output is {out}.'},
   {when:{count:4},say:'Code {code}: the top bits {hi} make the driver enable decoder {which}, and the low bits {lo} pick its output {local}. Overall that is {which} × {size} + {local} = {out}.'}],
 steps:[
  {kind:'hook',show:['t38'],set:{A:5},say:'Suppose the parts drawer only has 2-to-4 decoders, but your design needs a 3-to-8. You do not need a new chip. Two small decoders and one NOT gate will do it.'},
  {kind:'idea',hl:['g-a2','g-not'],say:'The trick is the enable. A1 and A0 go to both small decoders, and the extra bit A2 decides which one is switched on. A2 goes to the bottom decoder\'s enable, and A2\' to the top one\'s.'},
  {kind:'see',set:{A:5},hl:['g-bot','o-d5'],say:'Take input 101. A2 = 1, so the bottom decoder is on and the top one is off. A1 A0 = 01 picks the bottom decoder\'s output 1, which is overall output D5.'},
  {kind:'see',set:{A:2},hl:['g-top','g-not','o-d2'],say:'Now input 010. A2 = 0, so the NOT gate turns it into a 1 for the top enable. A1 A0 = 10 picks output 2 of the top decoder, which is D2.'},
  {kind:'try',label:'Try the 3-to-8 build',say:'Your turn. Change A2, A1 and A0 and watch which decoder wakes up. Notice that A2 alone decides top or bottom, and A1 A0 decide the position inside it.',
    react:[{when:{lower:1},say:'A2 is 1, so the bottom decoder is enabled and the top one is off. A1 A0 = {lo} picks its local output {local}, which is overall output D{out}.'},
      {when:{upper:1},say:'A2 is 0, so the NOT gate gives the top decoder\'s enable a 1. A1 A0 = {lo} picks its output {local}, which is D{out}, and the bottom decoder stays dark.'}]},
  {kind:'idea',label:'The pattern',show:['tbig'],set:{build:0,A:5},hl:['g-drv'],say:'The same idea scales up. The low bits go to every small decoder, and the high bits choose which one is enabled. The overall output number is the decoder number times its size, plus the local output.'},
  {kind:'cases',label:'4-to-16 from two 3-to-8',set:{build:1,A:13},hl:['g-l0','g-l1'],say:'Next, a 4-to-16 from two 3-to-8 decoders. A2, A1 and A0 go to both, and A3 with its NOT drives the two enables, just as A2 did before.'},
  {kind:'see',set:{build:1,A:13},hl:['g-l1','g-res'],say:'Input 1101: A3 = 1 enables decoder 1, and A2 A1 A0 = 101 picks its local output 5. Decoder 1 holds outputs 8 to 15, so this is output 8 + 5 = 13.'},
  {kind:'cases',label:'4-to-16 from five 2-to-4',set:{build:2,A:9},hl:['g-drv'],say:'With only 2-to-4 decoders, a 4-to-16 needs four of them for the 16 outputs. Two bits are left over, A3 and A2, so a fifth 2-to-4 decoder reads them and drives the four enables.'},
  {kind:'see',set:{build:2,A:9},hl:['g-l2','g-res'],say:'Input 1001: the first-level decoder reads A3 A2 = 10 and enables decoder 2. A1 A0 = 01 picks its output 1, so the overall output is 2 × 4 + 1 = 9.'},
  {kind:'cases',label:'5-to-32 from 3-to-8 and 2-to-4',set:{build:3,A:22},hl:['g-drv'],say:'A 5-to-32 from 3-to-8 decoders needs 32 ÷ 8 = 4 of them. The two leftover bits, A4 and A3, go into one 2-to-4 decoder, whose four outputs drive the four enables.'},
  {kind:'see',set:{build:3,A:22},hl:['g-l2','g-res'],say:'Input 10110: A4 A3 = 10 enables decoder 2, and A2 A1 A0 = 110 picks its output 6. Overall that is 2 × 8 + 6 = 22.'},
  {kind:'try',label:'Try every build',say:'Your turn. Pick a build, then change the address bits. Predict which small decoder wakes up from the top bits before you look at the glowing enable line.'},
  {kind:'idea',label:'Counting decoders',show:['count'],hl:['f-leaf'],say:'How many small decoders? Divide the outputs you need by the outputs each small one gives: 2ⁿ ÷ 2ᵐ. For a 5-to-32 from 3-to-8 decoders, that is 32 ÷ 8 = 4.'},
  {kind:'cases',label:'One bit left over',hl:['f-one'],say:'Then look at the leftover top bits, n − m of them. If just one bit is left, there are two small decoders, and that bit and its NOT drive their enables. No extra decoder is needed.'},
  {kind:'cases',label:'Two or more bits left over',hl:['f-two'],say:'If two or more bits are left, an extra decoder reads them and drives the enables. Two bits need a 2-to-4, so a 4-to-16 from 2-to-4 decoders takes 4 + 1 = 5 in total.'},
  {kind:'tip',tip:{tag:'speed',note:'Total = 2ⁿ⁻ᵐ small decoders + one driver. Not safe when the driver is bigger than your parts.',for:'f-two'},
    say:'Quick count: leaves plus one driver. Not safe when the driver is bigger than your parts: a 6-to-64 from 2-to-4 needs a 4-to-16 driver, which itself takes five 2-to-4 decoders, so 16 + 5 = 21.'},
  {kind:'tip',show:['cs'],hl:['cs-dec','cs-out'],tip:{tag:'connects',note:'Memory chip select is a decoder on the high address lines: one output per chip.',for:'cs-dec'},
    say:'This connects to memory in Module 1. Four 4K × 8 chips share address lines A11 to A0, and a 2-to-4 decoder on A13 A12 drives each chip\'s chip select, its enable pin.'},
  {kind:'rule',show:['rule'],say:'Here is everything about building bigger decoders on one card: which bits go where, how to count the small decoders, and the four standard builds.'},
  {kind:'check',show:['count'],ask:{opts:['8','9','16'],a:1,why:['8 is tempting, because 64 ÷ 8 = 8 leaves give all the outputs. But the three leftover bits still need a 3-to-8 to drive the eight enables.','Right. 64 ÷ 8 = 8 leaves, and the leftover A5 A4 A3 need one more 3-to-8 to drive their enables, so 9 in all.','16 is what you get dividing 64 by 4, as if the parts were 2-to-4 decoders. Each 3-to-8 gives 8 outputs, so you need 8 leaves plus a driver.']},
    say:'Quick check. How many 3-to-8 decoders does it take to build a 6-to-64 decoder?'},
  {kind:'check',show:['t38'],ask:{opts:['Top decoder, output 6','Bottom decoder, output 2','Bottom decoder, output 6'],a:1,why:['This is tempting because 110 is six. But A2 = 1 switches the bottom decoder on, not the top one, and each small decoder only has outputs 0 to 3.','Yes. A2 = 1 enables the bottom decoder, and A1 A0 = 10 picks its output 2, which is overall output D6.','The overall output is D6, but the bottom decoder has only four outputs, 0 to 3. Locally, A1 A0 = 10 picks its output 2.']},
    say:'In the 3-to-8 built from two 2-to-4 decoders, the input is 110. Which decoder is on, and which of its own outputs is active?'},
  {kind:'more',show:['more'],say:'A few extra terms are on the board, including the names leaf decoder and driver, which some exam questions use.'}
 ]}
]});
