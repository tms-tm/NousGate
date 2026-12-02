/* Module 6A lesson, part 7: code converters (BCD to Excess-3, Gray code) and the seven-segment decoder.
   Format: see DESIGN.md, "Teacher-led lessons". Every bubble is 1 to 3 full sentences, 40 words or fewer. */
NG.lesson('m6a',{order:7,concepts:[

/* ------------------------------------------------------------------ */
{id:'bcd-to-xs3',title:'BCD to Excess-3',
 panels:{
  codes:{label:'Code converter: BCD in, Excess-3 out',html:`<p class="bd-eq" data-hl="c-in">BCD: digits 0 to 9 as 4 bits</p><p class="bd-eq" data-hl="c-out">XS3 = BCD + 3 (0011)</p>
<div class="bd-sums"><p class="bd-eq" data-hl="c-5">5: 0101 + 0011 = 1000<span class="bd-sub"> = 8</span></p><p class="bd-eq" data-hl="c-0">0: 0000 + 0011 = 0011<span class="bd-sub"> = 3</span></p><p class="bd-eq" data-hl="c-9">9: 1001 + 0011 = 1100<span class="bd-sub"> = 12</span></p></div>`},
  conv:{label:'BCD to Excess-3 converter',lab:{model:'xs3',in:[{id:'A',label:'A (8)'},{id:'B',label:'B (4)'},{id:'C',label:'C (2)'},{id:'D',label:'D (1)'}],
    read:['BCD in: {A}{B}{C}{D} = {n}','w = A + BC + BD = {w}','x = B\'C + B\'D + BC\'D\' = {x}','y = CD + C\'D\' = {y}','z = D\' = {z}','XS3 out: {w}{x}{y}{z}, table says {want}'],
    table:{key:'m',title:'Show all 16 rows',cols:[{k:'A'},{k:'B'},{k:'C'},{k:'D'},{k:'w',sep:true},{k:'x'},{k:'y'},{k:'z'},{k:'want',h:'BCD + 3',sep:true}]}},
   fig:`<svg class="dg" viewBox="0 0 360 165" role="img" aria-label="Block diagram: the four BCD bits A, B, C and D enter a box labelled BCD to XS3, and the four Excess-3 bits w, x, y and z come out">
<path class="dg-wire" data-sig="A" d="M40 35H130"/><path class="dg-wire" data-sig="B" d="M40 65H130"/><path class="dg-wire" data-sig="C" d="M40 95H130"/><path class="dg-wire" data-sig="D" d="M40 125H130"/>
<text x="28" y="40" text-anchor="end">A</text><text x="28" y="70" text-anchor="end">B</text><text x="28" y="100" text-anchor="end">C</text><text x="28" y="130" text-anchor="end">D</text>
<path class="dg-wire" data-sig="w" d="M230 35H290"/><path class="dg-wire" data-sig="x" d="M230 65H290"/><path class="dg-wire" data-sig="y" d="M230 95H290"/><path class="dg-wire" data-sig="z" d="M230 125H290"/>
<g data-hl="g-box"><rect class="dg-part" x="130" y="15" width="100" height="130" rx="8"/><text x="180" y="76" text-anchor="middle">BCD to</text><text x="180" y="98" text-anchor="middle">XS3</text></g>
<text x="296" y="40" data-val="w" data-pre="w = "></text><text x="296" y="70" data-val="x" data-pre="x = "></text><text x="296" y="100" data-val="y" data-pre="y = "></text><text x="296" y="130" data-val="z" data-pre="z = "></text></svg>`},
  tt:{label:'Truth table: XS3 = BCD + 3',html:`<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">Digit</th><th scope="col">A</th><th scope="col">B</th><th scope="col">C</th><th scope="col">D</th><th scope="col" class="sep">w</th><th scope="col">x</th><th scope="col">y</th><th scope="col">z</th></tr></thead><tbody>
<tr data-hl="r0"><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td class="sep">0</td><td>0</td><td class="is-1">1</td><td class="is-1">1</td></tr><tr data-hl="r1"><td>1</td><td>0</td><td>0</td><td>0</td><td>1</td><td class="sep">0</td><td class="is-1">1</td><td>0</td><td>0</td></tr>
<tr data-hl="r2"><td>2</td><td>0</td><td>0</td><td>1</td><td>0</td><td class="sep">0</td><td class="is-1">1</td><td>0</td><td class="is-1">1</td></tr><tr data-hl="r3"><td>3</td><td>0</td><td>0</td><td>1</td><td>1</td><td class="sep">0</td><td class="is-1">1</td><td class="is-1">1</td><td>0</td></tr>
<tr data-hl="r4"><td>4</td><td>0</td><td>1</td><td>0</td><td>0</td><td class="sep">0</td><td class="is-1">1</td><td class="is-1">1</td><td class="is-1">1</td></tr><tr data-hl="r5"><td>5</td><td>0</td><td>1</td><td>0</td><td>1</td><td class="sep is-1">1</td><td>0</td><td>0</td><td>0</td></tr>
<tr data-hl="r6"><td>6</td><td>0</td><td>1</td><td>1</td><td>0</td><td class="sep is-1">1</td><td>0</td><td>0</td><td class="is-1">1</td></tr><tr data-hl="r7"><td>7</td><td>0</td><td>1</td><td>1</td><td>1</td><td class="sep is-1">1</td><td>0</td><td class="is-1">1</td><td>0</td></tr>
<tr data-hl="r8"><td>8</td><td>1</td><td>0</td><td>0</td><td>0</td><td class="sep is-1">1</td><td>0</td><td class="is-1">1</td><td class="is-1">1</td></tr><tr data-hl="r9"><td>9</td><td>1</td><td>0</td><td>0</td><td>1</td><td class="sep is-1">1</td><td class="is-1">1</td><td>0</td><td>0</td></tr>
<tr data-hl="rx"><td>10 to 15</td><td colspan="4">1010 to 1111</td><td class="sep is-x">X</td><td class="is-x">X</td><td class="is-x">X</td><td class="is-x">X</td></tr></tbody></table></div>`},
  kw:{label:'K-map for w',html:`<div class="kmap" style="grid-template-columns:auto repeat(4,auto)" role="img" aria-label="Karnaugh map of w with rows AB 00 01 11 10 and columns CD 00 01 11 10. Ones at m5 to m9, don't-cares at m10 to m15. Groups: the octet A, the quad BC and the quad BD.">
<span class="kmap__corner">AB \\ CD</span><span class="kmap__hd kmap__hd--col">00</span><span class="kmap__hd kmap__hd--col">01</span><span class="kmap__hd kmap__hd--col">11</span><span class="kmap__hd kmap__hd--col">10</span>
<span class="kmap__hd kmap__hd--row">00</span><span class="kcell is-0"><span class="mi">0</span>0</span><span class="kcell is-0"><span class="mi">1</span>0</span><span class="kcell is-0"><span class="mi">3</span>0</span><span class="kcell is-0"><span class="mi">2</span>0</span>
<span class="kmap__hd kmap__hd--row">01</span><span class="kcell is-0"><span class="mi">4</span>0</span><span class="kcell is-1" data-hl="kw-bd"><span class="mi">5</span>1</span><span class="kcell is-1" data-hl="kw-bc kw-bd"><span class="mi">7</span>1</span><span class="kcell is-1" data-hl="kw-bc"><span class="mi">6</span>1</span>
<span class="kmap__hd kmap__hd--row">11</span><span class="kcell is-x" data-hl="kw-a"><span class="mi">12</span>X</span><span class="kcell is-x" data-hl="kw-a kw-bd"><span class="mi">13</span>X</span><span class="kcell is-x" data-hl="kw-a kw-bc kw-bd"><span class="mi">15</span>X</span><span class="kcell is-x" data-hl="kw-a kw-bc"><span class="mi">14</span>X</span>
<span class="kmap__hd kmap__hd--row">10</span><span class="kcell is-1" data-hl="kw-a"><span class="mi">8</span>1</span><span class="kcell is-1" data-hl="kw-a"><span class="mi">9</span>1</span><span class="kcell is-x" data-hl="kw-a"><span class="mi">11</span>X</span><span class="kcell is-x" data-hl="kw-a"><span class="mi">10</span>X</span></div>
<ul class="bd-list"><li data-hl="kw-a">A: the octet m8 to m15, using X</li><li data-hl="kw-bc">BC: m6, m7, m14, m15</li><li data-hl="kw-bd">BD: m5, m7, m13, m15</li></ul>
<p class="bd-eq">w = A + BC + BD</p>`},
  kx:{label:'K-map for x',html:`<div class="kmap" style="grid-template-columns:auto repeat(4,auto)" role="img" aria-label="Karnaugh map of x. Ones at m1, m2, m3, m4 and m9, don't-cares at m10 to m15. Groups: the quad B prime D, the quad B prime C and the pair B C prime D prime.">
<span class="kmap__corner">AB \\ CD</span><span class="kmap__hd kmap__hd--col">00</span><span class="kmap__hd kmap__hd--col">01</span><span class="kmap__hd kmap__hd--col">11</span><span class="kmap__hd kmap__hd--col">10</span>
<span class="kmap__hd kmap__hd--row">00</span><span class="kcell is-0"><span class="mi">0</span>0</span><span class="kcell is-1" data-hl="kx-bd"><span class="mi">1</span>1</span><span class="kcell is-1" data-hl="kx-bd kx-bc"><span class="mi">3</span>1</span><span class="kcell is-1" data-hl="kx-bc"><span class="mi">2</span>1</span>
<span class="kmap__hd kmap__hd--row">01</span><span class="kcell is-1" data-hl="kx-b"><span class="mi">4</span>1</span><span class="kcell is-0"><span class="mi">5</span>0</span><span class="kcell is-0"><span class="mi">7</span>0</span><span class="kcell is-0"><span class="mi">6</span>0</span>
<span class="kmap__hd kmap__hd--row">11</span><span class="kcell is-x" data-hl="kx-b"><span class="mi">12</span>X</span><span class="kcell is-x"><span class="mi">13</span>X</span><span class="kcell is-x"><span class="mi">15</span>X</span><span class="kcell is-x"><span class="mi">14</span>X</span>
<span class="kmap__hd kmap__hd--row">10</span><span class="kcell is-0"><span class="mi">8</span>0</span><span class="kcell is-1" data-hl="kx-bd"><span class="mi">9</span>1</span><span class="kcell is-x" data-hl="kx-bd kx-bc"><span class="mi">11</span>X</span><span class="kcell is-x" data-hl="kx-bc"><span class="mi">10</span>X</span></div>
<ul class="bd-list"><li data-hl="kx-bd">B'D: m1, m3, m9, m11</li><li data-hl="kx-bc">B'C: m2, m3, m10, m11</li><li data-hl="kx-b">BC'D': m4, m12</li></ul>
<p class="bd-eq">x = B'C + B'D + BC'D'</p>`},
  ky:{label:'K-map for y',html:`<div class="kmap" style="grid-template-columns:auto repeat(4,auto)" role="img" aria-label="Karnaugh map of y. Ones at m0, m3, m4, m7 and m8, don't-cares at m10 to m15. Groups: column CD 11 as a quad, and column CD 00 as a quad.">
<span class="kmap__corner">AB \\ CD</span><span class="kmap__hd kmap__hd--col">00</span><span class="kmap__hd kmap__hd--col">01</span><span class="kmap__hd kmap__hd--col">11</span><span class="kmap__hd kmap__hd--col">10</span>
<span class="kmap__hd kmap__hd--row">00</span><span class="kcell is-1" data-hl="ky-ncd"><span class="mi">0</span>1</span><span class="kcell is-0"><span class="mi">1</span>0</span><span class="kcell is-1" data-hl="ky-cd"><span class="mi">3</span>1</span><span class="kcell is-0"><span class="mi">2</span>0</span>
<span class="kmap__hd kmap__hd--row">01</span><span class="kcell is-1" data-hl="ky-ncd"><span class="mi">4</span>1</span><span class="kcell is-0"><span class="mi">5</span>0</span><span class="kcell is-1" data-hl="ky-cd"><span class="mi">7</span>1</span><span class="kcell is-0"><span class="mi">6</span>0</span>
<span class="kmap__hd kmap__hd--row">11</span><span class="kcell is-x" data-hl="ky-ncd"><span class="mi">12</span>X</span><span class="kcell is-x"><span class="mi">13</span>X</span><span class="kcell is-x" data-hl="ky-cd"><span class="mi">15</span>X</span><span class="kcell is-x"><span class="mi">14</span>X</span>
<span class="kmap__hd kmap__hd--row">10</span><span class="kcell is-1" data-hl="ky-ncd"><span class="mi">8</span>1</span><span class="kcell is-0"><span class="mi">9</span>0</span><span class="kcell is-x" data-hl="ky-cd"><span class="mi">11</span>X</span><span class="kcell is-x"><span class="mi">10</span>X</span></div>
<ul class="bd-list"><li data-hl="ky-cd">CD: column 11</li><li data-hl="ky-ncd">C'D': column 00</li></ul>
<p class="bd-eq">y = CD + C'D'</p>`},
  kz:{label:'K-map for z',html:`<div class="kmap" style="grid-template-columns:auto repeat(4,auto)" role="img" aria-label="Karnaugh map of z. Ones at m0, m2, m4, m6 and m8, don't-cares at m10 to m15. One octet: the two outer columns, where D is 0.">
<span class="kmap__corner">AB \\ CD</span><span class="kmap__hd kmap__hd--col">00</span><span class="kmap__hd kmap__hd--col">01</span><span class="kmap__hd kmap__hd--col">11</span><span class="kmap__hd kmap__hd--col">10</span>
<span class="kmap__hd kmap__hd--row">00</span><span class="kcell is-1" data-hl="kz-d"><span class="mi">0</span>1</span><span class="kcell is-0"><span class="mi">1</span>0</span><span class="kcell is-0"><span class="mi">3</span>0</span><span class="kcell is-1" data-hl="kz-d"><span class="mi">2</span>1</span>
<span class="kmap__hd kmap__hd--row">01</span><span class="kcell is-1" data-hl="kz-d"><span class="mi">4</span>1</span><span class="kcell is-0"><span class="mi">5</span>0</span><span class="kcell is-0"><span class="mi">7</span>0</span><span class="kcell is-1" data-hl="kz-d"><span class="mi">6</span>1</span>
<span class="kmap__hd kmap__hd--row">11</span><span class="kcell is-x" data-hl="kz-d"><span class="mi">12</span>X</span><span class="kcell is-x"><span class="mi">13</span>X</span><span class="kcell is-x"><span class="mi">15</span>X</span><span class="kcell is-x" data-hl="kz-d"><span class="mi">14</span>X</span>
<span class="kmap__hd kmap__hd--row">10</span><span class="kcell is-1" data-hl="kz-d"><span class="mi">8</span>1</span><span class="kcell is-0"><span class="mi">9</span>0</span><span class="kcell is-x"><span class="mi">11</span>X</span><span class="kcell is-x" data-hl="kz-d"><span class="mi">10</span>X</span></div>
<ul class="bd-list"><li data-hl="kz-d">D': columns 00 and 10</li></ul>
<p class="bd-eq">z = D'</p>`}
 },
 rule:[['Code converter','changes one binary code into another'],['Excess-3 (XS3)','XS3 = BCD + 3 (0011)'],['Inputs','A B C D, a BCD digit 0 to 9, A is the MSB'],
   ['Don\'t-cares','inputs 10 to 15 (1010 to 1111) are X'],['Using an X','count it as 1 only if it makes a group bigger'],
   ['w','w = A + BC + BD'],['x','x = B\'C + B\'D + BC\'D\''],['y','y = CD + C\'D\' = (C ⊕ D)\''],['z','z = D\'']],
 more:[['Past exam','2009 Sem1 Q2: design this converter with K-maps'],['Self-complementing','flip every XS3 bit to get the code for 9 minus the digit'],
   ['Example','XS3 of 2 is 0101; flipped, 1010 is XS3 of 7'],['Shorter forms','w = A + B(C + D), x = B ⊕ (C + D)'],
   ['Unused XS3 codes','0000, 0001, 0010, 1101, 1110, 1111'],['Weighted?','no: XS3 bits have no fixed place values']],
 alt:['Think of a ticket machine that always prints your number plus 3. The converter is that machine, working on the four bits of one decimal digit.',
   'Only ten digits ever go in, so the other six inputs are like tickets nobody holds. You never have to decide what they print, and that makes the design simpler.'],
 react:[{when:{valid:0},say:'{A}{B}{C}{D} is {n}, which is not a BCD digit, so the table says don\'t care. The circuit still outputs {w}{x}{y}{z}, but that means nothing, because this input never arrives.'},
   {say:'You set BCD {A}{B}{C}{D}, the digit {n}. The circuit outputs {w}{x}{y}{z}, and the check line agrees: {note}.'}],
 steps:[
  {kind:'hook',show:['codes'],say:'Old calculators stored each decimal digit as its own 4-bit pattern, and different machines used different patterns. To join two such machines, you need a circuit that changes one binary code into another. That circuit is called a code converter.'},
  {kind:'idea',hl:['c-in'],say:'Our input code is binary-coded decimal, or BCD. Each decimal digit from 0 to 9 is written as its own 4-bit binary number, so 5 is 0101 and 9 is 1001.'},
  {kind:'idea',hl:['c-out','c-5'],say:'Our output code is Excess-3, or XS3. You get it by adding 3 to the BCD value. So 5 plus 3 is 8, and the Excess-3 code for 5 is 1000.'},
  {kind:'see',show:['conv','codes'],set:{A:0,B:1,C:0,D:1},hl:['g-box','c-5'],say:'Here is the converter as a box with inputs A to D and outputs w to z. A is the most significant bit (MSB), worth 8. With 0101 going in, 1000 comes out.'},
  {kind:'see',set:{A:0,B:0,C:0,D:0},hl:['c-0'],say:'Now the smallest digit. BCD 0000 is 0, and 0 plus 3 is 3, so the box gives 0011. Because of the extra 3, no digit ever has the Excess-3 code 0000.'},
  {kind:'idea',show:['tt'],hl:['r0','r9'],say:'To design the box, list every input in a truth table. For each digit, add 3 and copy the four answer bits into w, x, y and z. Rows 0 to 9 are on the board.'},
  {kind:'cases',label:'Inputs 10 to 15',hl:['rx'],say:'Four bits can count up to 15, but BCD stops at 9. The inputs 1010 to 1111, which are 10 to 15, never arrive. So we mark their outputs X, meaning don\'t care.'},
  {kind:'idea',label:'Why X helps',show:['tt','kw'],say:'A don\'t-care is a free cell. On a K-map you may count an X as 1 when it makes a group bigger, and as 0 when it does not help.'},
  {kind:'cases',label:'Output w: the A group',hl:['kw-a'],say:'Look at w. The 1s at m8 and m9 alone would only make the pair AB\'C\'. Counting the Xs at m10 to m15 as 1s grows that pair into an octet, and an octet is just A.'},
  {kind:'cases',label:'Output w: BC and BD',hl:['kw-bc','kw-bd'],say:'The remaining 1s are m5, m6 and m7. The quad BC covers m6 and m7, and the quad BD covers m5 and m7, again borrowing Xs. So w = A + BC + BD.'},
  {kind:'cases',label:'Output x',show:['tt','kx'],hl:['kx-bd','kx-bc','kx-b'],say:'For x, the 1s are m1, m2, m3, m4 and m9. The quads B\'D and B\'C cover all of them except m4, which pairs with the X at m12 to give BC\'D\'.'},
  {kind:'cases',label:'Output y',show:['tt','ky'],hl:['ky-cd','ky-ncd'],say:'For y, the 1s sit in two columns. Column 11, where C and D are both 1, gives CD, and column 00, where both are 0, gives C\'D\'. So y = CD + C\'D\'.'},
  {kind:'cases',label:'Output z',show:['tt','kz'],hl:['kz-d'],say:'For z, every even digit gives 1 and every odd digit gives 0, because adding 3, an odd number, flips the last bit. The two outer columns, where D = 0, make one octet, so z = D\'.'},
  {kind:'try',label:'Try the converter',show:['conv'],set:{A:0,B:0,C:1,D:1},say:'Your turn. Flip A to D and check that w x y z is always your digit plus 3. Can you find the input that gives the largest Excess-3 code, 1100?',
    goal:{when:{n:9},say:'You set 1001, which is 9, the largest BCD digit. 9 plus 3 is 12, and 12 is 1100. That is the last real row of the truth table.'}},
  {kind:'tip',set:{A:1,B:0,C:1,D:0},tip:{tag:'trap',note:'The Xs are free only because 10 to 15 never arrive. Input 1010 gives 1101, which means nothing.',for:'g-box'},say:'Here is the trap. The groups quietly turned the Xs into 1s or 0s, so inputs 10 to 15 still produce something. Input 1010 gives 1101, which is fine only because BCD never sends it.'},
  {kind:'tip',show:['ky','kz'],hl:['ky-cd','ky-ncd'],tip:{tag:'trick',note:'y = CD + C\'D\' is 1 when C = D, so y = (C ⊕ D)\'. And z = D\' is one NOT gate.',for:'ky-cd'},say:'A neat trick: y is 1 exactly when C and D are equal, so it is an XOR gate followed by a NOT. And z is just D through a NOT gate.'},
  {kind:'rule',show:['rule'],say:'Here is the whole converter on one card: what a code converter is, the rule XS3 = BCD + 3, the don\'t-cares, and the four output equations.'},
  {kind:'check',show:['codes'],ask:{opts:['1010','0111','1001'],a:0,why:['Right. 7 is 0111 in BCD, and 7 plus 3 is 10, which is 1010 in binary.','0111 is tempting because it is the BCD code for 7. But Excess-3 adds 3 first, so you must write 10, not 7.','1001 is tempting if you add 2 instead of 3. But 1001 is 9, and 7 plus 3 is 10, which is 1010.']},
    say:'Quick check. What is the Excess-3 code for the decimal digit 7?'},
  {kind:'check',ask:{opts:['10 to 15','13 to 15','0 to 2'],a:0,why:['Yes. BCD only uses 0 to 9, so the six patterns 1010 to 1111 never arrive, and their outputs are X.','13 to 15 is tempting because adding 3 to them would go past 15. But 10, 11 and 12 are not BCD digits either, so they are don\'t-cares too.','0 to 2 is tempting because their Excess-3 codes are small, but they are real digits. Their outputs, 0011, 0100 and 0101, must be exactly right.']},
    say:'Which inputs are marked don\'t care in the BCD to Excess-3 truth table?'},
  {kind:'more',show:['more'],say:'A few extra facts are on the board, including why Excess-3 was popular: flipping every bit gives the code for 9 minus the digit.'}
 ]},

/* ------------------------------------------------------------------ */
{id:'gray-code',title:'Gray code',
 panels:{
  dial:{label:'A position sensor on a dial',html:`<div class="bd-sums"><p class="bd-eq" data-hl="d-bin">Binary 3 → 4: 011 → 100<span class="bd-sub"> 3 bits change</span></p><p class="bd-eq" data-hl="d-bad">Halfway reads: 111 = 7 or 000 = 0</p><p class="bd-eq" data-hl="d-gray">Gray 3 → 4: 010 → 110<span class="bd-sub"> 1 bit changes</span></p></div>`},
  g3:{label:'3-bit Gray code',html:`<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">Decimal</th><th scope="col">Binary</th><th scope="col" class="sep">Gray</th></tr></thead><tbody>
<tr data-hl="g-r0"><td>0</td><td>000</td><td class="sep">000</td></tr><tr><td>1</td><td>001</td><td class="sep">001</td></tr><tr><td>2</td><td>010</td><td class="sep">011</td></tr>
<tr data-hl="g-r3"><td>3</td><td>011</td><td class="sep">010</td></tr><tr data-hl="g-r4"><td>4</td><td>100</td><td class="sep">110</td></tr><tr><td>5</td><td>101</td><td class="sep">111</td></tr>
<tr><td>6</td><td>110</td><td class="sep">101</td></tr><tr data-hl="g-r7"><td>7</td><td>111</td><td class="sep">100</td></tr></tbody></table></div>
<p class="bd-eq" data-hl="g-km">2-bit Gray: 00, 01, 11, 10</p>`},
  conv:{label:'Binary to Gray converter',lab:{model:'gray',in:[{id:'b',label:'Binary',kind:'word',bits:4}],
    read:['Binary {b:b4} = {dec}','g3 = b3 = {g3}','g2 = b3 ⊕ b2 = {b3} ⊕ {b2} = {g2}','g1 = b2 ⊕ b1 = {b2} ⊕ {b1} = {g1}','g0 = b1 ⊕ b0 = {b1} ⊕ {b0} = {g0}','Gray = {g:b4}'],
    table:{key:'n',title:'Show all 16 rows',cols:[{k:'b',h:'Binary',f:'b4'},{k:'g',h:'Gray',f:'b4',sep:true}],
     rows:[{set:{b:0},label:'0'},{set:{b:1},label:'1'},{set:{b:2},label:'2'},{set:{b:3},label:'3'},{set:{b:4},label:'4'},{set:{b:5},label:'5'},{set:{b:6},label:'6'},{set:{b:7},label:'7'},
      {set:{b:8},label:'8'},{set:{b:9},label:'9'},{set:{b:10},label:'10'},{set:{b:11},label:'11'},{set:{b:12},label:'12'},{set:{b:13},label:'13'},{set:{b:14},label:'14'},{set:{b:15},label:'15'}]}},
   fig:`<svg class="dg" viewBox="0 0 330 215" role="img" aria-label="Binary to Gray converter: b3 passes straight down to become g3, and three XOR gates each compare a pair of neighbouring binary bits to give g2, g1 and g0">
<text x="60" y="22" text-anchor="middle">b3</text><text x="140" y="22" text-anchor="middle">b2</text><text x="220" y="22" text-anchor="middle">b1</text><text x="300" y="22" text-anchor="middle">b0</text>
<g data-hl="cp"><path class="dg-wire" data-sig="b3" d="M60 30V178"/></g><path class="dg-wire" data-sig="b3" d="M60 70H92V92"/><circle class="dg-node" cx="60" cy="70" r="4.5"/>
<path class="dg-wire" data-sig="b2" d="M140 30V70"/><path class="dg-wire" data-sig="b2" d="M140 70H108V92"/><path class="dg-wire" data-sig="b2" d="M140 70H172V92"/><circle class="dg-node" cx="140" cy="70" r="4.5"/>
<path class="dg-wire" data-sig="b1" d="M220 30V70"/><path class="dg-wire" data-sig="b1" d="M220 70H188V92"/><path class="dg-wire" data-sig="b1" d="M220 70H252V92"/><circle class="dg-node" cx="220" cy="70" r="4.5"/>
<path class="dg-wire" data-sig="b0" d="M300 30V70H268V92"/>
<path class="dg-wire" data-sig="g2" d="M100 150V178"/><path class="dg-wire" data-sig="g1" d="M180 150V178"/><path class="dg-wire" data-sig="g0" d="M260 150V178"/>
<g data-hl="x2"><path class="dg-part" d="M120 94Q100 110 80 94Q80 134 100 150Q120 134 120 94Z"/><path class="dg-part" style="fill:none" d="M120 86Q100 102 80 86"/></g>
<g data-hl="x1"><path class="dg-part" d="M200 94Q180 110 160 94Q160 134 180 150Q200 134 200 94Z"/><path class="dg-part" style="fill:none" d="M200 86Q180 102 160 86"/></g>
<g data-hl="x0"><path class="dg-part" d="M280 94Q260 110 240 94Q240 134 260 150Q280 134 280 94Z"/><path class="dg-part" style="fill:none" d="M280 86Q260 102 240 86"/></g>
<text x="60" y="194" text-anchor="middle">g3</text><text x="100" y="194" text-anchor="middle">g2</text><text x="180" y="194" text-anchor="middle">g1</text><text x="260" y="194" text-anchor="middle">g0</text>
<text x="60" y="211" text-anchor="middle" data-val="g3"></text><text x="100" y="211" text-anchor="middle" data-val="g2"></text><text x="180" y="211" text-anchor="middle" data-val="g1"></text><text x="260" y="211" text-anchor="middle" data-val="g0"></text></svg>`},
  b2g:{label:'Binary 1011 to Gray',html:`<ol class="bd-steps"><li data-hl="w1">g3 = b3 = 1</li><li data-hl="w2">g2 = b3 ⊕ b2 = 1 ⊕ 0 = 1</li><li data-hl="w3">g1 = b2 ⊕ b1 = 0 ⊕ 1 = 1</li><li data-hl="w4">g0 = b1 ⊕ b0 = 1 ⊕ 1 = 0</li></ol>
<p class="bd-eq" data-hl="w5">Binary 1011 (11) → Gray 1110</p>`},
  g2b:{label:'Gray 1101 to binary',html:`<ol class="bd-steps"><li data-hl="v1">b3 = g3 = 1</li><li data-hl="v2">b2 = b3 ⊕ g2 = 1 ⊕ 1 = 0</li><li data-hl="v3">b1 = b2 ⊕ g1 = 0 ⊕ 0 = 0</li><li data-hl="v4">b0 = b1 ⊕ g0 = 0 ⊕ 1 = 1</li></ol>
<p class="bd-eq" data-hl="v5">Gray 1101 → binary 1001 (9)</p><p class="bd-eq" data-hl="v-bad">Wrong: g3, g3 ⊕ g2, g2 ⊕ g1, g1 ⊕ g0 → 1011</p>`}
 },
 rule:[['Gray code','neighbouring values differ in exactly one bit'],['Why use it','no false halfway readings on dials and position sensors'],['Weighted?','no: Gray bits have no place values'],
   ['Binary to Gray','copy the MSB: g3 = b3'],['Then','g2 = b3 ⊕ b2, and the same down to g0'],
   ['Gray to binary','copy the MSB: b3 = g3'],['Then','b2 = b3 ⊕ g2, and the same down to b0'],['Going back','XOR with the binary bit you just found'],
   ['3-bit order','000, 001, 011, 010, 110, 111, 101, 100'],['Examples','binary 1011 → Gray 1110; Gray 1101 → binary 1001']],
 more:[['Also called','reflected binary code'],['Reflected construction','mirror the 2-bit list; prefix 0s on top, 1s on the mirror'],
   ['Same as binary','only for 0 and 1'],['Wrap around','the last code differs from 0 in one bit too'],['Past exams','2009 Sem1 Q1b and Q4 test Gray code'],['Later','Gray code counters, built with flip-flops in sequential circuits']],
 alt:['Think of a row of light switches where you may flip only one switch per move. Gray code is a way to visit every pattern in order while keeping that rule.',
   'Binary is like a car odometer rolling from 0999 to 1000, with many wheels turning at once. Gray code is an odometer where only one wheel ever turns at a time.'],
 react:[{when:{b:0},say:'Binary 0000 gives Gray 0000. No pair of neighbours differs, so every XOR gate outputs 0.'},
   {say:'Binary {b:b4} is {dec}, and its Gray code is {g:b4}. After the copied top bit, each Gray bit is 1 only where two neighbouring binary bits differ.'}],
 steps:[
  {kind:'hook',show:['dial'],hl:['d-bin'],say:'Picture a volume knob with a sensor that reads its position as a 3-bit number. Turning from position 3 to 4 changes binary 011 into 100, so all three bits must flip at once.'},
  {kind:'idea',hl:['d-bad'],say:'Real sensors never flip at exactly the same instant. For a split second the knob might read 111, which is 7, or 000, which is 0. Your volume would jump to a wrong value.'},
  {kind:'idea',hl:['d-gray'],say:'Gray code fixes this. It orders the numbers so that neighbouring values differ in exactly one bit. With only one bit changing, a halfway reading is always either the old value or the new one.'},
  {kind:'see',show:['g3','dial'],hl:['g-r3','g-r4'],say:'Here is the 3-bit Gray code. Compare 3 and 4: Gray 010 becomes 110, and only the leftmost bit changes. Check any two neighbouring rows and you will find the same thing.'},
  {kind:'cases',label:'Wrap around',hl:['g-r7','g-r0'],say:'It even works at the ends. After 7, Gray 100, the dial returns to 0, Gray 000, and again only one bit changes. That is why Gray code suits things that turn in circles.'},
  {kind:'cases',label:'No place values',hl:['g-r4'],say:'Gray code gives up place values. In binary the bits are worth 4, 2 and 1, but Gray 110 means 4, not 4 plus 2. To read a Gray number, you convert it back to binary.'},
  {kind:'idea',label:'Binary to Gray',show:['conv'],set:{b:11},hl:['cp'],say:'To turn binary into Gray, copy the most significant bit, the leftmost one. Every other Gray bit asks one question: does the binary change between this bit and the one to its left?'},
  {kind:'idea',hl:['x2','x1','x0'],say:'A change means the two bits differ, and the gate that spots a difference is XOR. So g2 = b3 ⊕ b2, g1 = b2 ⊕ b1 and g0 = b1 ⊕ b0: one XOR per pair of neighbours.'},
  {kind:'cases',label:'1011 to Gray: top bit',show:['conv','b2g'],set:{b:11},hl:['w1','cp'],say:'Let us convert binary 1011, which is 11. The top Gray bit is simply the top binary bit, so g3 = 1.'},
  {kind:'cases',label:'1011 to Gray: g2 and g1',hl:['w2','w3','x2','x1'],say:'Next, compare neighbours. b3 and b2 are 1 and 0, so they differ and g2 = 1. b2 and b1 are 0 and 1, which differ too, so g1 = 1.'},
  {kind:'cases',label:'1011 to Gray: g0',hl:['w4','w5','x0'],say:'Last, b1 and b0 are both 1, the same, so g0 = 0. Binary 1011 becomes Gray 1110, and the circuit on the board agrees.'},
  {kind:'tip',hl:['w5'],tip:{tag:'speed',note:'Binary to Gray in one line: XOR the number with itself shifted one place right. Not safe for Gray to binary.',for:'w5'},say:'A speed hack: write 1011, write 0101 under it, which is the same bits shifted one place right, and XOR each column to get 1110. It does not work in the other direction.'},
  {kind:'try',label:'Try binary to Gray',show:['conv'],set:{b:0},say:'Your turn. Click the binary bits and watch each XOR compare a pair of neighbours. Here is a puzzle: which binary number has the Gray code 1000?',
    goal:{when:{g:8},say:'You found it: binary {b:b4}, which is 15. The top bit copies to 1, and every pair of neighbours in 1111 is equal, so all three XOR gates give 0.'}},
  {kind:'idea',label:'Gray to binary',show:['g2b'],hl:['v1'],say:'Now go backwards, from Gray to binary. The top binary bit equals the top Gray bit. After that, each binary bit is the binary bit you just wrote, XOR the next Gray bit.'},
  {kind:'idea',say:'Think of it this way: a Gray 1 means flip, and a Gray 0 means stay the same. You carry the last binary bit along and flip it whenever the Gray bit is 1.'},
  {kind:'cases',label:'1101 to binary: top bit',hl:['v1'],say:'Let us convert Gray 1101. The top bit copies straight down, so b3 = 1.'},
  {kind:'cases',label:'1101 to binary: b2 and b1',hl:['v2','v3'],say:'Next, b2 = b3 ⊕ g2 = 1 ⊕ 1 = 0, because the Gray 1 says flip. Then b1 = b2 ⊕ g1 = 0 ⊕ 0 = 0, because the Gray 0 says stay.'},
  {kind:'cases',label:'1101 to binary: b0',hl:['v4','v5'],say:'Finally, b0 = b1 ⊕ g0 = 0 ⊕ 1 = 1. Gray 1101 becomes binary 1001, which is 9. Check it forwards: 9 in Gray is 1101 again.'},
  {kind:'tip',hl:['v-bad'],tip:{tag:'trap',note:'Going back, XOR with the binary bit you just worked out, not the Gray bit to its left.',for:'v-bad'},say:'Here is the trap. If you XOR neighbouring Gray bits instead, Gray 1101 turns into 1011, which is wrong. Always use the binary bit you have just worked out.'},
  {kind:'tip',show:['g3'],hl:['g-km'],tip:{tag:'connects',note:'K-map headings 00, 01, 11, 10 are 2-bit Gray code, so neighbouring cells differ in one bit.',for:'g-km'},say:'You have met Gray code before. K-map headings run 00, 01, 11, 10, which is 2-bit Gray code, and that is exactly why neighbouring cells can be grouped.'},
  {kind:'rule',show:['rule'],say:'Here is Gray code on one card: the one-bit rule, why it matters, and both conversions with the worked examples.'},
  {kind:'check',show:['dial'],ask:{opts:['0101','0110','0011'],a:0,why:['Right. Copy the 0, then 0 ⊕ 1 = 1, 1 ⊕ 1 = 0 and 1 ⊕ 0 = 1, giving 0101.','0110 is tempting because the top bits match, but only the MSB is copied. b2 and b1 are both 1, which are equal, so g1 must be 0.','0011 is tempting because it is 0110 shifted one place right, the first half of the speed hack. You still have to XOR it with 0110 to get 0101.']},
    say:'Quick check. What is the Gray code for binary 0110, which is 6?'},
  {kind:'check',ask:{opts:['0101','0100','0111'],a:0,why:['Yes. b3 = 0, then 0 ⊕ 1 = 1, 1 ⊕ 1 = 0 and 0 ⊕ 1 = 1, so binary 0101, which is 5.','0100 is what you get by XORing neighbouring Gray bits, which is the trap. Each step must use the binary bit you just worked out.','0111 is tempting if you think Gray and binary look alike for small numbers. They match only for 0 and 1, and Gray 0111 stands for 5.']},
    say:'Now convert Gray 0111 back to binary.'},
  {kind:'more',show:['more'],say:'A few extra facts are on the board, including how to build the Gray list by mirroring, which some exam questions ask for.'}
 ]},

/* ------------------------------------------------------------------ */
{id:'seven-segment',title:'Seven-segment decoder',
 panels:{
  disp:{label:'BCD to seven-segment display',lab:{model:'seg7',in:[{id:'A',label:'A (8)'},{id:'B',label:'B (4)'},{id:'C',label:'C (2)'},{id:'D',label:'D (1)'}],
    read:['BCD in: {A}{B}{C}{D} = {n}','L1 = {a}, L2 = {b}, L3 = {c}, L4 = {d}','L5 = {e}, L6 = {f}, L7 = {g}','{note}'],
    table:{key:'m',title:'Show all 16 rows',cols:[{k:'A'},{k:'B'},{k:'C'},{k:'D'},{k:'ta',h:'L1',sep:true},{k:'tb',h:'L2'},{k:'tc',h:'L3'},{k:'td',h:'L4'},{k:'te',h:'L5'},{k:'tf',h:'L6'},{k:'tg',h:'L7'}]}},
   fig:`<svg class="dg" viewBox="0 0 300 236" role="img" aria-label="Seven-segment display. L1 is the top bar, L2 the upper right, L3 the lower right, L4 the bottom, L5 the lower left, L6 the upper left and L7 the middle bar. A segment lights when its output is 1.">
<g transform="translate(0,8)">
<g data-hl="s-l1"><polygon class="dg-lamp" data-sig="a" points="112,24 120,16 180,16 188,24 180,32 120,32" stroke="#1b1d3a" stroke-width="2"/></g>
<g data-hl="s-l2"><polygon class="dg-lamp" data-sig="b" points="200,36 208,44 208,96 200,104 192,96 192,44" stroke="#1b1d3a" stroke-width="2"/></g>
<g data-hl="s-l3"><polygon class="dg-lamp" data-sig="c" points="200,116 208,124 208,176 200,184 192,176 192,124" stroke="#1b1d3a" stroke-width="2"/></g>
<g data-hl="s-l4"><polygon class="dg-lamp" data-sig="d" points="112,196 120,188 180,188 188,196 180,204 120,204" stroke="#1b1d3a" stroke-width="2"/></g>
<g data-hl="s-l5"><polygon class="dg-lamp" data-sig="e" points="100,116 108,124 108,176 100,184 92,176 92,124" stroke="#1b1d3a" stroke-width="2"/></g>
<g data-hl="s-l6"><polygon class="dg-lamp" data-sig="f" points="100,36 108,44 108,96 100,104 92,96 92,44" stroke="#1b1d3a" stroke-width="2"/></g>
<g data-hl="s-l7"><polygon class="dg-lamp" data-sig="g" points="112,110 120,102 180,102 188,110 180,118 120,118" stroke="#1b1d3a" stroke-width="2"/></g>
</g>
<text x="150" y="16" text-anchor="middle">L1</text><text x="218" y="84">L2</text><text x="218" y="164">L3</text><text x="150" y="232" text-anchor="middle">L4</text>
<text x="82" y="164" text-anchor="end">L5</text><text x="82" y="84" text-anchor="end">L6</text><text class="dg-small" x="150" y="104" text-anchor="middle">L7</text></svg>`},
  tt:{label:'Truth table: BCD in, segments out',size:'wide',html:`<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">Digit</th><th scope="col">A</th><th scope="col">B</th><th scope="col">C</th><th scope="col">D</th><th scope="col" class="sep" data-hl="c-l1">L1</th><th scope="col" data-hl="c-l2">L2</th><th scope="col" data-hl="c-l3">L3</th><th scope="col">L4</th><th scope="col">L5</th><th scope="col">L6</th><th scope="col">L7</th></tr></thead><tbody>
<tr data-hl="t0"><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td class="sep is-1">1</td><td class="is-1">1</td><td class="is-1">1</td><td class="is-1">1</td><td class="is-1">1</td><td class="is-1">1</td><td>0</td></tr><tr data-hl="t1"><td>1</td><td>0</td><td>0</td><td>0</td><td>1</td><td class="sep">0</td><td class="is-1">1</td><td class="is-1">1</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
<tr data-hl="t2"><td>2</td><td>0</td><td>0</td><td>1</td><td>0</td><td class="sep is-1">1</td><td class="is-1">1</td><td>0</td><td class="is-1">1</td><td class="is-1">1</td><td>0</td><td class="is-1">1</td></tr><tr data-hl="t3"><td>3</td><td>0</td><td>0</td><td>1</td><td>1</td><td class="sep is-1">1</td><td class="is-1">1</td><td class="is-1">1</td><td class="is-1">1</td><td>0</td><td>0</td><td class="is-1">1</td></tr>
<tr data-hl="t4"><td>4</td><td>0</td><td>1</td><td>0</td><td>0</td><td class="sep">0</td><td class="is-1">1</td><td class="is-1">1</td><td>0</td><td>0</td><td class="is-1">1</td><td class="is-1">1</td></tr><tr data-hl="t5"><td>5</td><td>0</td><td>1</td><td>0</td><td>1</td><td class="sep is-1">1</td><td>0</td><td class="is-1">1</td><td class="is-1">1</td><td>0</td><td class="is-1">1</td><td class="is-1">1</td></tr>
<tr data-hl="t6"><td>6</td><td>0</td><td>1</td><td>1</td><td>0</td><td class="sep is-1">1</td><td>0</td><td class="is-1">1</td><td class="is-1">1</td><td class="is-1">1</td><td class="is-1">1</td><td class="is-1">1</td></tr><tr data-hl="t7"><td>7</td><td>0</td><td>1</td><td>1</td><td>1</td><td class="sep is-1">1</td><td class="is-1">1</td><td class="is-1">1</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
<tr data-hl="t8"><td>8</td><td>1</td><td>0</td><td>0</td><td>0</td><td class="sep is-1">1</td><td class="is-1">1</td><td class="is-1">1</td><td class="is-1">1</td><td class="is-1">1</td><td class="is-1">1</td><td class="is-1">1</td></tr><tr data-hl="t9"><td>9</td><td>1</td><td>0</td><td>0</td><td>1</td><td class="sep is-1">1</td><td class="is-1">1</td><td class="is-1">1</td><td class="is-1">1</td><td>0</td><td class="is-1">1</td><td class="is-1">1</td></tr>
<tr data-hl="tx"><td>10 to 15</td><td colspan="4">1010 to 1111</td><td class="sep is-x">X</td><td class="is-x">X</td><td class="is-x">X</td><td class="is-x">X</td><td class="is-x">X</td><td class="is-x">X</td><td class="is-x">X</td></tr></tbody></table></div>`},
  k1:{label:'K-map for L1 (top bar)',html:`<div class="kmap" style="grid-template-columns:auto repeat(4,auto)" role="img" aria-label="Karnaugh map of L1. Ones at m0, m2, m3, m5, m6, m7, m8, m9, zeros at m1 and m4, don't-cares at m10 to m15. Groups: octet A, octet C, quad BD and the four corners B prime D prime.">
<span class="kmap__corner">AB \\ CD</span><span class="kmap__hd kmap__hd--col">00</span><span class="kmap__hd kmap__hd--col">01</span><span class="kmap__hd kmap__hd--col">11</span><span class="kmap__hd kmap__hd--col">10</span>
<span class="kmap__hd kmap__hd--row">00</span><span class="kcell is-1" data-hl="k1-nbd"><span class="mi">0</span>1</span><span class="kcell is-0"><span class="mi">1</span>0</span><span class="kcell is-1" data-hl="k1-c"><span class="mi">3</span>1</span><span class="kcell is-1" data-hl="k1-c k1-nbd"><span class="mi">2</span>1</span>
<span class="kmap__hd kmap__hd--row">01</span><span class="kcell is-0"><span class="mi">4</span>0</span><span class="kcell is-1" data-hl="k1-bd"><span class="mi">5</span>1</span><span class="kcell is-1" data-hl="k1-c k1-bd"><span class="mi">7</span>1</span><span class="kcell is-1" data-hl="k1-c"><span class="mi">6</span>1</span>
<span class="kmap__hd kmap__hd--row">11</span><span class="kcell is-x" data-hl="k1-a"><span class="mi">12</span>X</span><span class="kcell is-x" data-hl="k1-a k1-bd"><span class="mi">13</span>X</span><span class="kcell is-x" data-hl="k1-a k1-c k1-bd"><span class="mi">15</span>X</span><span class="kcell is-x" data-hl="k1-a k1-c"><span class="mi">14</span>X</span>
<span class="kmap__hd kmap__hd--row">10</span><span class="kcell is-1" data-hl="k1-a k1-nbd"><span class="mi">8</span>1</span><span class="kcell is-1" data-hl="k1-a"><span class="mi">9</span>1</span><span class="kcell is-x" data-hl="k1-a k1-c"><span class="mi">11</span>X</span><span class="kcell is-x" data-hl="k1-a k1-c k1-nbd"><span class="mi">10</span>X</span></div>
<ul class="bd-list"><li data-hl="k1-a">A: octet, rows 11 and 10</li><li data-hl="k1-c">C: octet, columns 11 and 10</li><li data-hl="k1-bd">BD: m5, m7, m13, m15</li><li data-hl="k1-nbd">B'D': the four corners</li></ul>
<p class="bd-eq" data-hl="e1">L1 = A + C + BD + B'D'</p><p class="bd-eq" data-hl="e1x">L1 = A + C + (B ⊕ D)'</p>`},
  k2:{label:'K-map for L2 (upper right bar)',html:`<div class="kmap" style="grid-template-columns:auto repeat(4,auto)" role="img" aria-label="Karnaugh map of L2. Zeros at m5 and m6 only, don't-cares at m10 to m15. Groups: octet B prime, quad C prime D prime in column 00 and quad CD in column 11.">
<span class="kmap__corner">AB \\ CD</span><span class="kmap__hd kmap__hd--col">00</span><span class="kmap__hd kmap__hd--col">01</span><span class="kmap__hd kmap__hd--col">11</span><span class="kmap__hd kmap__hd--col">10</span>
<span class="kmap__hd kmap__hd--row">00</span><span class="kcell is-1" data-hl="k2-nb k2-ncd"><span class="mi">0</span>1</span><span class="kcell is-1" data-hl="k2-nb"><span class="mi">1</span>1</span><span class="kcell is-1" data-hl="k2-nb k2-cd"><span class="mi">3</span>1</span><span class="kcell is-1" data-hl="k2-nb"><span class="mi">2</span>1</span>
<span class="kmap__hd kmap__hd--row">01</span><span class="kcell is-1" data-hl="k2-ncd"><span class="mi">4</span>1</span><span class="kcell is-0"><span class="mi">5</span>0</span><span class="kcell is-1" data-hl="k2-cd"><span class="mi">7</span>1</span><span class="kcell is-0"><span class="mi">6</span>0</span>
<span class="kmap__hd kmap__hd--row">11</span><span class="kcell is-x" data-hl="k2-ncd"><span class="mi">12</span>X</span><span class="kcell is-x"><span class="mi">13</span>X</span><span class="kcell is-x" data-hl="k2-cd"><span class="mi">15</span>X</span><span class="kcell is-x"><span class="mi">14</span>X</span>
<span class="kmap__hd kmap__hd--row">10</span><span class="kcell is-1" data-hl="k2-nb k2-ncd"><span class="mi">8</span>1</span><span class="kcell is-1" data-hl="k2-nb"><span class="mi">9</span>1</span><span class="kcell is-x" data-hl="k2-nb k2-cd"><span class="mi">11</span>X</span><span class="kcell is-x" data-hl="k2-nb"><span class="mi">10</span>X</span></div>
<ul class="bd-list"><li data-hl="k2-nb">B': octet, rows 00 and 10</li><li data-hl="k2-ncd">C'D': column 00</li><li data-hl="k2-cd">CD: column 11</li></ul>
<p class="bd-eq" data-hl="e2">L2 = B' + C'D' + CD</p><p class="bd-eq" data-hl="e2x">L2 = B' + (C ⊕ D)'</p>`},
  k3:{label:'K-map for L3 (lower right bar)',html:`<div class="kmap" style="grid-template-columns:auto repeat(4,auto)" role="img" aria-label="Karnaugh map of L3. The only zero is m2, don't-cares at m10 to m15. Three octets: B, C prime and D.">
<span class="kmap__corner">AB \\ CD</span><span class="kmap__hd kmap__hd--col">00</span><span class="kmap__hd kmap__hd--col">01</span><span class="kmap__hd kmap__hd--col">11</span><span class="kmap__hd kmap__hd--col">10</span>
<span class="kmap__hd kmap__hd--row">00</span><span class="kcell is-1" data-hl="k3-nc"><span class="mi">0</span>1</span><span class="kcell is-1" data-hl="k3-nc k3-d"><span class="mi">1</span>1</span><span class="kcell is-1" data-hl="k3-d"><span class="mi">3</span>1</span><span class="kcell is-0"><span class="mi">2</span>0</span>
<span class="kmap__hd kmap__hd--row">01</span><span class="kcell is-1" data-hl="k3-b k3-nc"><span class="mi">4</span>1</span><span class="kcell is-1" data-hl="k3-b k3-nc k3-d"><span class="mi">5</span>1</span><span class="kcell is-1" data-hl="k3-b k3-d"><span class="mi">7</span>1</span><span class="kcell is-1" data-hl="k3-b"><span class="mi">6</span>1</span>
<span class="kmap__hd kmap__hd--row">11</span><span class="kcell is-x" data-hl="k3-b k3-nc"><span class="mi">12</span>X</span><span class="kcell is-x" data-hl="k3-b k3-nc k3-d"><span class="mi">13</span>X</span><span class="kcell is-x" data-hl="k3-b k3-d"><span class="mi">15</span>X</span><span class="kcell is-x" data-hl="k3-b"><span class="mi">14</span>X</span>
<span class="kmap__hd kmap__hd--row">10</span><span class="kcell is-1" data-hl="k3-nc"><span class="mi">8</span>1</span><span class="kcell is-1" data-hl="k3-nc k3-d"><span class="mi">9</span>1</span><span class="kcell is-x" data-hl="k3-d"><span class="mi">11</span>X</span><span class="kcell is-x"><span class="mi">10</span>X</span></div>
<ul class="bd-list"><li data-hl="k3-b">B: octet, rows 01 and 11</li><li data-hl="k3-nc">C': octet, columns 00 and 01</li><li data-hl="k3-d">D: octet, columns 01 and 11</li></ul>
<p class="bd-eq" data-hl="e3">L3 = B + C' + D</p>`},
  gates:{label:'L1, L2, L3 with OR, NOT and XOR only',lab:{model:'seg7',in:[{id:'A'},{id:'B'},{id:'C'},{id:'D'}],
    read:['L1 = A + C + (B ⊕ D)\' = {L1}','L2 = B\' + (C ⊕ D)\' = {L2}','L3 = B + C\' + D = {L3}']},
   fig:`<svg class="dg" viewBox="0 0 400 320" role="img" aria-label="Three circuits using only OR, NOT and XOR gates. L1: B XOR D goes through a NOT gate into a three-input OR gate with A and C. L2: B through a NOT gate, and C XOR D through a NOT gate, go into an OR gate. L3: B, C through a NOT gate, and D go into a three-input OR gate.">
<path class="dg-wire" data-sig="A" d="M24 32H256"/><path class="dg-wire" data-sig="C" d="M24 50H256"/><path class="dg-wire" data-sig="B" d="M24 92H104"/><path class="dg-wire" data-sig="D" d="M24 108H104"/>
<path class="dg-wire" d="M156 100H170"/><path class="dg-wire" d="M198 100H226V68H256"/><path class="dg-wire" data-sig="L1" d="M315 50H340"/>
<g data-hl="g-l1"><path class="dg-part" d="M100 80Q116 100 100 120Q140 120 156 100Q140 80 100 80Z"/><path class="dg-part" style="fill:none" d="M92 80Q108 100 92 120"/>
<path class="dg-part" d="M170 90L190 100L170 110Z"/><circle class="dg-part" cx="194" cy="100" r="4"/><path class="dg-part" d="M250 20Q266 50 250 80Q295 80 315 50Q295 20 250 20Z"/></g>
<text x="14" y="37" text-anchor="middle">A</text><text x="14" y="55" text-anchor="middle">C</text><text x="14" y="97" text-anchor="middle">B</text><text x="14" y="113" text-anchor="middle">D</text>
<text class="dg-small" x="128" y="75" text-anchor="middle">XOR</text><text class="dg-small" x="182" y="85" text-anchor="middle">NOT</text><text x="346" y="55" data-val="L1" data-pre="L1 = "></text>
<path class="dg-wire" data-sig="B" d="M24 160H170"/><path class="dg-wire" d="M198 160H256"/><path class="dg-wire" data-sig="C" d="M24 212H104"/><path class="dg-wire" data-sig="D" d="M24 228H104"/>
<path class="dg-wire" d="M156 220H170"/><path class="dg-wire" d="M198 220H226V190H256"/><path class="dg-wire" data-sig="L2" d="M315 175H340"/>
<g data-hl="g-l2"><path class="dg-part" d="M170 150L190 160L170 170Z"/><circle class="dg-part" cx="194" cy="160" r="4"/>
<path class="dg-part" d="M100 200Q116 220 100 240Q140 240 156 220Q140 200 100 200Z"/><path class="dg-part" style="fill:none" d="M92 200Q108 220 92 240"/>
<path class="dg-part" d="M170 210L190 220L170 230Z"/><circle class="dg-part" cx="194" cy="220" r="4"/><path class="dg-part" d="M250 145Q266 175 250 205Q295 205 315 175Q295 145 250 145Z"/></g>
<text x="14" y="165" text-anchor="middle">B</text><text x="14" y="217" text-anchor="middle">C</text><text x="14" y="233" text-anchor="middle">D</text><text x="346" y="180" data-val="L2" data-pre="L2 = "></text>
<path class="dg-wire" data-sig="B" d="M24 262H256"/><path class="dg-wire" data-sig="C" d="M24 280H170"/><path class="dg-wire" d="M198 280H256"/><path class="dg-wire" data-sig="D" d="M24 298H256"/><path class="dg-wire" data-sig="L3" d="M315 280H340"/>
<g data-hl="g-l3"><path class="dg-part" d="M170 270L190 280L170 290Z"/><circle class="dg-part" cx="194" cy="280" r="4"/><path class="dg-part" d="M250 250Q266 280 250 310Q295 310 315 280Q295 250 250 250Z"/></g>
<text x="14" y="267" text-anchor="middle">B</text><text x="14" y="285" text-anchor="middle">C</text><text x="14" y="303" text-anchor="middle">D</text><text x="346" y="285" data-val="L3" data-pre="L3 = "></text></svg>`}
 },
 rule:[['Seven-segment decoder','BCD digit in, seven segment outputs L1 to L7 out'],['Labels on this board','L1 top, L2 to L6 clockwise, L7 middle'],['Output = 1','lights that segment'],
   ['Don\'t-cares','inputs 10 to 15 (1010 to 1111)'],['L1 (top)','A + C + BD + B\'D\''],['L1 with XOR','A + C + (B ⊕ D)\''],['L2 (upper right)','B\' + C\'D\' + CD'],['L2 with XOR','B\' + (C ⊕ D)\''],
   ['L3 (lower right)','B + C\' + D'],['Gates allowed','OR, NOT and XOR only'],['Equal pair','XY + X\'Y\' = (X ⊕ Y)\'']],
 more:[['L4 (bottom)','A + B\'C + B\'D\' + CD\' + BC\'D'],['L5 (lower left)','B\'D\' + CD\''],['L6 (upper left)','A + C\'D\' + BC\' + BD\''],['L7 (middle)','A + B\'C + BC\' + CD\''],
   ['Digit shapes here','6 has the top bar, 9 has the bottom bar, 7 is L1 L2 L3'],['Check the figure','another bar order changes which column is which'],['Past exam','2018 Sem1 Q4: truth table, seven K-maps, L1 to L3 circuits']],
 alt:['Think of a stencil kit with seven bar-shaped stencils. For each digit, a rule book says which stencils to paint, and the decoder is that rule book built from gates.',
   'Each output wire answers one yes or no question, such as whether this digit uses the top bar. Seven questions, answered at once, draw the whole digit.'],
 react:[{when:{valid:0},say:'Input {A}{B}{C}{D} is {n}, not a BCD digit, so the table says don\'t care. The display lights whatever the equations happen to give, and that is fine, because this input never arrives.'},
   {when:{n:1},say:'Digit 1 lights only L2 and L3, the right-hand bars. L1 is 0 here, which is one of the two 0s in its K-map.'},
   {when:{n:2},say:'Digit 2 is the only digit that leaves L3, the lower right bar, dark. That single 0 at m2 is why L3 = B + C\' + D is so short.'},
   {when:{n:4},say:'Digit 4 leaves the top bar dark, so L1 = 0. That is the other 0 in the L1 K-map, at m4.'},
   {when:{n:5},say:'Digit 5 leaves L2, the upper right bar, dark. L2 is 0 only for 5 and 6.'},
   {when:{n:6},say:'Digit 6 lights every bar except L2, the upper right one. Together with 5, it gives the two 0s in the L2 K-map.'},
   {say:'Input {A}{B}{C}{D} is the digit {n}. Here L1 = {L1}, L2 = {L2} and L3 = {L3}, matching the row for {n} in the truth table.'}],
 steps:[
  {kind:'hook',show:['disp'],set:{A:0,B:1,C:0,D:1},say:'Look at a microwave clock or a calculator. Each digit is drawn by seven small bars, called segments, that light up in different patterns. Here the input is 0101, so the display shows 5.'},
  {kind:'idea',label:'The segment map',hl:['s-l1','s-l7'],say:'Past year question 2018 Sem1 Q4 names the seven segments L1 to L7. On our board, L1 is the top bar, L2 to L6 go clockwise round the edge, and L7 is the middle bar.'},
  {kind:'tip',tip:{tag:'trap',note:'Copy the exam figure\'s labels first. If L1 is a different bar there, that column of the truth table changes.',for:'s-l1'},say:'Be careful in the exam. The labels come from the question\'s own figure, and some books number the bars differently. Always copy the figure\'s labelling into your truth table before you start.'},
  {kind:'idea',say:'A seven-segment decoder is the circuit in between. It takes the four BCD bits A, B, C and D, with A as the MSB, and gives seven outputs, one per segment. An output of 1 lights its segment.'},
  {kind:'see',set:{A:0,B:0,C:0,D:1},hl:['s-l2','s-l3'],say:'Digit 1 lights only the two right-hand bars, L2 and L3. So in the row for 1, L2 = 1 and L3 = 1, and the other five outputs are 0.'},
  {kind:'see',show:['tt'],hl:['t8','t1'],say:'Do that for every digit and you get the truth table. Digit 8 lights all seven bars, so its row is all 1s, while digit 1 lights only L2 and L3.'},
  {kind:'cases',label:'Inputs 10 to 15',hl:['tx'],say:'Rows 10 to 15 are different. BCD never sends 1010 to 1111, so the question says to make those outputs don\'t care. Each becomes an X that the K-maps can use freely.'},
  {kind:'idea',label:'Focus: L1, L2, L3',hl:['c-l1','c-l2','c-l3'],say:'The question asks for all seven K-maps, then builds L1, L2 and L3 using only OR, NOT and XOR gates. Let us work through those three carefully, one segment at a time.'},
  {kind:'cases',label:'L1: the 1s',show:['k1'],say:'L1, the top bar, is off only for 1 and 4. So its K-map has 0s at m1 and m4, Xs at m10 to m15, and 1s everywhere else.'},
  {kind:'cases',label:'L1: the groups',hl:['k1-a','k1-c','k1-bd','k1-nbd','e1'],say:'Using the Xs, A and C each become a whole octet. The quad BD picks up m5, and the four corners, B\'D\', pick up m0. So L1 = A + C + BD + B\'D\'.'},
  {kind:'cases',label:'L1 with XOR',hl:['e1x'],say:'But the question only allows OR, NOT and XOR. BD + B\'D\' is 1 when B and D are equal, which is NOT of B ⊕ D. So L1 = A + C + (B ⊕ D)\'.'},
  {kind:'cases',label:'L2: the groups',show:['k2'],hl:['k2-nb','k2-ncd','k2-cd','e2'],say:'L2, the upper right bar, is off only for 5 and 6. B\' covers the top and bottom rows as an octet, and the columns 00 and 11 give C\'D\' and CD.'},
  {kind:'cases',label:'L2 with XOR',hl:['e2x'],say:'C\'D\' + CD is 1 when C and D are equal, so it is (C ⊕ D)\', an XOR followed by a NOT. That gives L2 = B\' + (C ⊕ D)\'.'},
  {kind:'cases',label:'L3',show:['k3'],hl:['k3-b','k3-nc','k3-d','e3'],say:'L3, the lower right bar, is off only for digit 2, which is 0010. Three octets, B, C\' and D, cover every other cell, so L3 = B + C\' + D.'},
  {kind:'see',label:'The circuit',show:['gates'],set:{A:0,B:0,C:1,D:0},hl:['g-l3'],say:'Here are the three circuits, built from only OR, NOT and XOR gates. With digit 2 going in, L1 and L2 are 1 but L3 stays 0, just as the truth table says.'},
  {kind:'try',label:'Try the decoder',show:['disp'],set:{A:0,B:0,C:0,D:0},say:'Your turn. Set A to D to each digit from 0 to 9 and watch the display, then try an input above 9 as well. Which digit is the only one that turns L3 off?',
    goal:{when:{n:2},say:'That is it: digit 2, input 0010. L3, the lower right bar, is dark only here, which is why its K-map has a single 0 at m2.'}},
  {kind:'tip',show:['k1'],hl:['e1x'],tip:{tag:'trick',note:'XY + X\'Y\' = (X ⊕ Y)\'. Spot an "equal" pair and use one XOR and one NOT.',for:'e1x'},say:'Here is the trick for questions that limit your gates. A pair like BD + B\'D\' means "equal", so one XOR and one NOT replace two AND gates and two NOT gates.'},
  {kind:'rule',show:['rule'],say:'Here is the decoder on one card: the segment labels, the don\'t-cares, and the three equations the question asks for, in their OR, NOT and XOR form.'},
  {kind:'check',show:['disp'],ask:{opts:['5 and 6','1 and 4','2 only'],a:0,why:['Right. In 5 and 6 the top bar turns down on the left side, so the upper right bar stays off. Those are the two 0s in the L2 K-map.','1 and 4 are tempting because they leave L1, the top bar, dark. But both of them use the upper right bar.','2 only is the answer for L3, the lower right bar. Digit 2 does use the upper right bar, so L2 is 1 there.']},
    say:'Quick check. Which digits leave L2, the upper right bar, dark?'},
  {kind:'check',ask:{opts:['B\' + (C ⊕ D)\'','B\' + (C ⊕ D)','B\' + C\'D\' + CD'],a:0,why:['Yes. C\'D\' + CD means C equals D, which is the NOT of C ⊕ D, so one XOR and one NOT do the job.','This is tempting because it uses only the allowed gates. But C ⊕ D is 1 when C and D differ, and L2 needs 1 when they are equal.','This is the right function, so it is tempting. But C\'D\' and CD need AND gates, and the question allows only OR, NOT and XOR.']},
    say:'Using only OR, NOT and XOR gates, which expression gives L2?'},
  {kind:'more',show:['more'],say:'The equations for the other four segments are on the board, along with the digit shapes this table assumes. Check those shapes against the exam figure too.'}
 ]}
]});
