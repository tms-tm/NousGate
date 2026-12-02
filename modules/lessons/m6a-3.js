/* Module 6A lesson, part 3: ripple-carry adder, adder-subtractor, overflow and the BCD adder.
   Format: see DESIGN.md, "Teacher-led lessons". Every bubble is 1 to 3 full sentences, 40 words or fewer.
   The figures are built by the small helpers below so every column of the 4-bit circuits lines up. */
(function(){
/* ---------- figure helpers ---------- */
var FX=[311,217,123,29];/* x of FA0, FA1, FA2, FA3 (FA0 on the right, like a paper sum) */
function t(x,y,s,cls,anchor){return '<text'+(cls?' class="'+cls+'"':'')+' x="'+x+'" y="'+y+'" text-anchor="'+(anchor||'middle')+'">'+s+'</text>';}
function w(d,sig){return '<path class="dg-wire"'+(sig?' data-sig="'+sig+'"':'')+' d="'+d+'"/>';}
function dot(x,y){return '<circle class="dg-node" cx="'+x+'" cy="'+y+'" r="4"/>';}
function val(x,y,k,pre,anchor,fmt){return '<text class="dg-small" x="'+x+'" y="'+y+'" text-anchor="'+(anchor||'middle')+'" data-val="'+k+'"'+(pre?' data-pre="'+pre+'"':'')+(fmt?' data-fmt="'+fmt+'"':'')+'></text>';}
function fa(x,y,i){return '<g data-hl="g-fa g-fa'+i+'"><rect class="dg-part dg-part--soft" x="'+x+'" y="'+y+'" width="60" height="50" rx="8"/>'+t(x+30,y+30,'FA'+i)+'</g>';}

/* 4-bit ripple-carry adder: carries run right to left at y = 85 */
var RCA=(function(){var i,x,h='<svg class="dg" viewBox="0 0 400 160" role="img" aria-label="Four-bit ripple-carry adder: four full adders in a row, FA3 on the left and FA0 on the right. Each takes its bits of A and B from above and gives its sum bit below. C0 enters FA0 from the right, each carry out runs left into the next full adder, and C4 leaves FA3 on the left.">';
  for(i=0;i<4;i++){x=FX[i];
    h+='<g data-hl="g-in">'+w('M'+(x+18)+' 30V60','A'+i)+w('M'+(x+42)+' 30V60','B'+i)+t(x+18,22,'A'+i,'dg-small')+t(x+42,22,'B'+i,'dg-small')+'</g>';
    h+='<g data-hl="g-sum">'+w('M'+(x+30)+' 110V128','S'+i)+val(x+30,144,'S'+i,'S'+i+' = ')+'</g>'+fa(x,60,i);}
  h+='<g data-hl="g-c0">'+w('M398 85H371','C0')+t(384,77,'C0','dg-small')+val(384,101,'C0')+'</g><g data-hl="g-chain">';
  for(i=1;i<4;i++){var xr=FX[i-1],xl=FX[i]+60,xm=(xr+xl)/2;h+=w('M'+xr+' 85H'+xl,'C'+i)+t(xm,77,'C'+i,'dg-small')+val(xm,101,'C'+i);}
  return h+'</g><g data-hl="g-c4">'+w('M29 85H2','C4')+t(15,77,'C4','dg-small')+val(15,101,'C4')+'</g></svg>';})();

/* 4-bit adder-subtractor: an XOR on every B bit, M also into C0, V = C4 XOR C3 */
var ADDSUB=(function(){var i,x,g,h='<svg class="dg" viewBox="0 0 400 340" role="img" aria-label="Four-bit adder-subtractor: each bit of B passes through an XOR gate with the mode line M before it enters its full adder, and M also enters FA0 as the carry C0. Carries run left from FA0 to FA3. An XOR gate on C4 and C3 gives the overflow flag V.">';
  h+='<g data-hl="g-m">'+w('M392 6V30','M')+w('M392 30H85','M')+dot(392,30)+val(384,18,'M','M = ','end')+'</g>';
  for(i=0;i<4;i++){x=FX[i];g=x+26;
    h+='<g data-hl="g-in">'+w('M'+(x+14)+' 58V150','A'+i)+t(x+14,52,'A'+i,'dg-small')+w('M'+(x+36)+' 58V93','B'+i)+t(x+36,52,'B'+i,'dg-small')+'</g>';
    h+='<g data-hl="g-xor">'+w('M'+(x+56)+' 30V93','M')+(i<3?dot(x+56,30):'')+
      '<path class="dg-part" d="M'+g+' 88Q'+(g+20)+' 102 '+(g+40)+' 88Q'+(g+40)+' 118 '+(g+20)+' 136Q'+g+' 118 '+g+' 88Z"/>'+
      '<path class="dg-part" style="fill:none" d="M'+g+' 80Q'+(g+20)+' 94 '+(g+40)+' 80"/>'+w('M'+(x+46)+' 136V150','Bx'+i)+'</g>';
    h+='<g data-hl="g-sum">'+w('M'+(x+30)+' 200V214','S'+i)+val(x+30,228,'S'+i,'S'+i+' = ')+'</g>'+fa(x,150,i);}
  h+='<g data-hl="g-c0">'+w('M392 30V175H371','C0')+t(381,193,'C0','dg-small')+'</g>';
  h+=w('M311 175H277','C1')+t(294,167,'C1','dg-small')+val(294,191,'C1')+w('M217 175H183','C2')+t(200,167,'C2','dg-small')+val(200,191,'C2');
  h+='<g data-hl="g-c3">'+w('M123 175H89','C3')+dot(106,175)+w('M106 175V238H69V257','C3')+t(106,167,'C3','dg-small')+val(113,191,'C3',null,'start')+'</g>';
  h+='<g data-hl="g-c4">'+w('M29 175H2','C4')+dot(10,175)+w('M10 175V238H49V257','C4')+t(19,167,'C4','dg-small')+val(17,191,'C4',null,'start')+'</g>';
  h+='<g data-hl="g-v"><path class="dg-part" d="M39 252Q59 266 79 252Q79 282 59 300Q39 282 39 252Z"/><path class="dg-part" style="fill:none" d="M39 244Q59 258 79 244"/>'+
    w('M59 300V314','V')+val(59,330,'V','V = ')+t(88,282,'V = C4 ⊕ C3','dg-small','start')+'</g>';
  return h+'</svg>';})();

/* BCD adder: adder 1, correction logic C = K + Z8Z4 + Z8Z2, adder 2 adds 0 C C 0 */
var BCD='<svg class="dg" viewBox="0 0 400 340" role="img" aria-label="BCD adder: binary adder 1 adds the digits A and B and the carry in, giving its carry K and sum bits Z8 Z4 Z2 Z1. Two AND gates make Z8Z4 and Z8Z2, and an OR gate joins them with K to give C. C is the output carry, and it also makes binary adder 2 add 0110 to Z, giving the BCD digit S. The carry out of adder 2 is not used.">'+
  '<g data-hl="g-add1">'+w('M190 6V34')+val(198,18,'A','A = ','start')+w('M290 6V34')+val(298,18,'B','B = ','start')+w('M398 56H330','Cin')+t(366,48,'Cin','dg-small')+
  '<rect class="dg-part dg-part--soft" x="130" y="34" width="200" height="44" rx="8"/>'+t(230,61,'Binary adder 1')+'</g>'+
  '<g data-hl="g-k">'+w('M130 56H30V204','K')+val(80,48,'K','K = ')+'</g>'+
  '<g data-hl="g-z">'+w('M160 78V250','Z8')+w('M200 78V250','Z4')+w('M240 78V250','Z2')+w('M280 78V250','Z1')+
  t(165,96,'Z8','dg-small','start')+t(205,96,'Z4','dg-small','start')+t(245,96,'Z2','dg-small','start')+t(285,96,'Z1','dg-small','start')+val(290,118,'Z','Z = ','start','b4')+'</g>'+
  '<g data-hl="g-fix">'+w('M160 116H120','Z8')+dot(160,116)+w('M200 130H120','Z4')+dot(200,130)+'<path class="dg-part" d="M120 108H100A15 15 0 0 0 100 138H120Z"/>'+
  w('M160 158H120','Z8')+dot(160,158)+w('M240 172H120','Z2')+dot(240,172)+'<path class="dg-part" d="M120 150H100A15 15 0 0 0 100 180H120Z"/>'+
  w('M85 123H48V207','T1')+w('M85 165H66V204','T2')+t(66,116,'Z8Z4','dg-small')+t(82,158,'Z8Z2','dg-small','end')+
  '<path class="dg-part" d="M22 200Q48 214 74 200Q74 230 48 248Q22 230 22 200Z"/></g>'+
  '<g data-hl="g-cout">'+w('M48 248V262','C')+w('M48 262H4','C')+dot(48,262)+t(6,256,'Cout','dg-small','start')+val(80,244,'C','C = ','start')+'</g>'+
  '<g data-hl="g-six">'+w('M48 262V272H130','C')+t(90,267,'0 C C 0','dg-small')+'</g>'+
  '<g data-hl="g-add2"><rect class="dg-part dg-part--soft" x="130" y="250" width="200" height="44" rx="8"/>'+t(230,277,'Binary adder 2')+
  w('M160 294V310','S8')+w('M200 294V310','S4')+w('M240 294V310','S2')+w('M280 294V310','S1')+val(220,328,'S','Digit S = ',null,'b4')+'</g>'+
  '<g data-hl="g-k2">'+w('M330 272H352','K2')+t(356,276,'unused','dg-small','start')+'</g></svg>';

/* two BCD adders chained for 58 + 69 (static) */
var CASCADE='<svg class="dg" viewBox="0 0 400 145" role="img" aria-label="Two BCD adders chained for 58 plus 69. The units adder adds 1000 and 1001 and passes its carry C = 1 to the tens adder, which adds 0101 and 0110. The outputs read 0001, 0010 and 0111, which is 127.">'+
  '<g data-hl="d-tens">'+w('M100 22V50')+w('M150 22V50')+t(100,16,'0101','dg-small')+t(150,16,'0110','dg-small')+'<rect class="dg-part dg-part--soft" x="60" y="50" width="130" height="50" rx="8"/>'+t(125,80,'Tens')+w('M125 100V116')+t(125,132,'0010','dg-small')+'</g>'+
  '<g data-hl="d-units">'+w('M270 22V50')+w('M320 22V50')+t(270,16,'1000','dg-small')+t(320,16,'1001','dg-small')+'<rect class="dg-part dg-part--soft" x="230" y="50" width="130" height="50" rx="8"/>'+t(295,80,'Units')+w('M295 100V116')+t(295,132,'0111','dg-small')+w('M398 75H360')+t(380,68,'0','dg-small')+'</g>'+
  '<g data-hl="d-units d-tens">'+w('M230 75H190')+t(210,68,'C = 1','dg-small')+'</g>'+
  '<g data-hl="d-res">'+w('M60 75H24V116')+t(24,132,'0001','dg-small')+'</g></svg>';

NG.lesson('m6a',{order:3,concepts:[

/* ------------------------------------------------------------------ */
{id:'ripple-carry',title:'Ripple-carry adder',
 panels:{
  paper:{label:'On paper: 1011 + 0111 (11 + 7)',html:`<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">Column</th><th scope="col">4</th><th scope="col">3</th><th scope="col">2</th><th scope="col">1</th><th scope="col">0</th></tr></thead><tbody>
<tr data-hl="p-c"><th scope="row">Carry</th><td class="is-1">1</td><td class="is-1">1</td><td class="is-1">1</td><td class="is-1" data-hl="p-col0">1</td><td data-hl="p-col0">0</td></tr>
<tr><th scope="row">A = 11</th><td></td><td>1</td><td>0</td><td>1</td><td data-hl="p-col0">1</td></tr>
<tr><th scope="row">B = 7</th><td></td><td>0</td><td>1</td><td>1</td><td data-hl="p-col0">1</td></tr>
<tr data-hl="p-sum"><th scope="row">Sum = 18</th><td>1</td><td>0</td><td>0</td><td>1</td><td data-hl="p-col0">0</td></tr></tbody></table></div>`},
  rca:{label:'4-bit ripple-carry adder',lab:{model:'rca4',in:[{id:'A',kind:'word',bits:4},{id:'B',kind:'word',bits:4},{id:'C0',label:'C0'}],
    read:['Carries: C1 = {C1}, C2 = {C2}, C3 = {C3}, C4 = {C4}','C4 S = {C4} {S:b4}','A + B + C0 = {A} + {B} + {C0} = {total}','{carried}'],
    steps:[{label:'A and B arrive',sig:[]},{label:'FA0 finishes',sig:['S0','C1']},{label:'FA1 finishes',sig:['S1','C2']},{label:'FA2 finishes',sig:['S2','C3']},{label:'FA3 finishes',sig:['S3','C4','S','total','carried']}]},
   fig:RCA},
  delay:{label:'Worst-case delay',html:`<p class="bd-eq" data-hl="d-t">t<sub>c</sub>: carry in → carry out</p><p class="bd-eq" data-hl="d-t">t<sub>s</sub>: carry in → sum</p>
<p class="bd-eq" data-hl="d-cn">C<sub>n</sub> ready at n × t<sub>c</sub></p><p class="bd-eq" data-hl="d-sn">S<sub>n−1</sub> ready at (n − 1) × t<sub>c</sub> + t<sub>s</sub></p>
<p class="bd-eq" data-hl="d-max">Add time = the later of the two</p>
<p class="bd-note">4 bits, t<sub>c</sub> = 20 ns, t<sub>s</sub> = 30 ns</p>
<p class="bd-eq" data-hl="d-ex1">C<sub>4</sub> = 4 × 20 = 80 ns</p><p class="bd-eq" data-hl="d-ex2">S<sub>3</sub> = 3 × 20 + 30 = 90 ns</p><p class="bd-eq" data-hl="d-ex3 d-max">Add time = 90 ns</p>
<p class="bd-eq" data-hl="d-gate">Gate levels: 2n = 2 × 4 = 8</p><p class="bd-eq" data-hl="d-big">16 bits: C<sub>16</sub> = 16 × 20 = 320 ns</p>`}
 },
 rule:[['Ripple-carry adder','n full adders; each carry out feeds the next carry in'],['C0','carry into stage 0, normally 0'],['Outputs','n sum bits plus the final carry Cn'],
   ['Cn = 1 (unsigned)','the answer needs n + 1 bits'],['Worst case','a carry ripples through all n stages, e.g. 1111 + 0001'],
   ['Cn ready at','n × tc'],['Last sum S(n − 1) ready at','(n − 1) × tc + ts'],['Add time','the later of Cn and S(n − 1)'],
   ['Gate levels','2n: one AND and one OR per stage'],['Weakness','delay grows in step with n, so slow for large n']],
 more:[['Also called','parallel adder, because all bits enter at once'],['Stage 0','could be a half adder if C0 is always 0'],
   ['tc and ts','tc: carry in to carry out; ts: carry in to sum'],['Faster designs','carry look-ahead finds carries without waiting (beyond this course)'],['16 bits, tc = 20 ns, ts = 30 ns','C16 at 320 ns, S15 at 330 ns, 32 gate levels']],
 alt:['Picture a row of people passing buckets. Each person adds their own two bits and whatever bucket was handed to them, then passes a bucket to the person on their left.',
   'Nobody can finish until the bucket from the right arrives. That wait is the ripple, and a longer row means a longer wait.'],
 react:[{when:{C4:1},say:'{A} + {B} + {C0} = {total}, which is more than 15, so C4 = 1. The four sum bits show {S:b4}, and C4 is the fifth bit of the answer.'},
   {when:{C0:1},say:'You set C0 = 1, so the adder works out {A} + {B} + 1 = {total}. The extra 1 enters at the right, just like a carry from an earlier column.'},
   {when:{C1:0,C2:0,C3:0},say:'{A} + {B} = {total}. No column made a carry, so every carry is 0, and each sum bit is just that column\'s two bits added.'},
   {when:{},say:'{A} + {B} = {total}. Some columns passed a carry to the left, and those carry wires glow. The total fits in four bits, so C4 = 0 and S = {S:b4}.'}],
 steps:[
  {kind:'hook',show:['paper'],say:'When you add long numbers on paper, you start with the right-hand column and work left. Each column passes its carry to the column on its left. A computer adds binary numbers in exactly the same way.'},
  {kind:'see',hl:['p-col0'],say:'Here is 1011 plus 0111, which is 11 plus 7. Column 0 adds 1 and 1, which makes 10 in binary, so you write 0 and carry 1 into column 1.'},
  {kind:'see',hl:['p-c','p-sum'],say:'From column 1 onwards, every column adds three bits: its bit of A, its bit of B and the carry coming in. The answer, 10010, is 18, and it needs five bits.'},
  {kind:'idea',show:['rca'],set:{A:0,B:0,C0:0},hl:['g-fa'],say:'Adding three bits is exactly what a full adder does. So to add two 4-bit numbers, you use four full adders, one per column: FA0 on the right up to FA3 on the left.'},
  {kind:'idea',hl:['g-chain'],say:'Each full adder\'s carry out is wired to the carry in of the next full adder on its left. This chain is called a ripple-carry adder, because the carry ripples along it like a wave.'},
  {kind:'see',hl:['g-c0'],say:'The carry into the rightmost stage is called C0. Nothing comes from the right of column 0, so C0 is normally 0. Keep it in mind, because setting it to 1 becomes useful later.'},
  {kind:'see',set:{A:11,B:7,C0:0},anim:true,hl:['g-fa0'],say:'Watch 1011 plus 0111 on the circuit. FA0 adds 1, 1 and C0 = 0, which gives S0 = 0 and sends C1 = 1 to FA1. Each stage then adds its bits and the carry that just arrived.'},
  {kind:'see',hl:['g-c4'],say:'The last carry, C4, comes out as 1. The sum bits show 0010, but the real answer 18 is 1 0010. For unsigned numbers, C4 = 1 means the answer needs a fifth bit.'},
  {kind:'idea',hl:['g-fa'],say:'Any size works the same way. An n-bit ripple-carry adder uses n full adders and gives n sum bits, and the final carry Cn is the extra bit on the left.'},
  {kind:'try',label:'Try the ripple-carry adder',say:'Your turn. Click the bits of A and B under the circuit and watch the carries light up from right to left. Can you find two numbers that make C4 = 1?',
    goal:{when:{C4:1},say:'You made C4 = 1. {A} + {B} + {C0} is {total}, more than 15, so the four sum bits {S:b4} need C4 in front of them to show the whole answer.'}},
  {kind:'cases',label:'Case: the answer fits',set:{A:6,B:7,C0:0},hl:['g-c4'],say:'Case one: 0110 plus 0111 is 6 plus 7, which is 13. The sum 1101 fits in four bits, so C4 = 0 and nothing is lost.'},
  {kind:'cases',label:'Case: a fifth bit',set:{A:11,B:7,C0:0},hl:['g-c4'],say:'Case two: 1011 plus 0111 is 18, more than 15, the biggest 4-bit number. The sum bits show 0010 with C4 = 1, so the full answer is 1 0010.'},
  {kind:'cases',label:'Case: C0 = 1',set:{A:6,B:7,C0:1},hl:['g-c0'],say:'Case three: with C0 = 1, the adder adds one extra. Now 0110 plus 0111 plus 1 is 14, which is 1110. The next concept uses exactly this extra 1 to subtract.'},
  {kind:'tip',tip:{tag:'insight',note:'If C0 is always 0, FA0 only adds two bits, so a half adder would do.',for:'g-fa0'},say:'A small exam point: if C0 were always 0, the rightmost stage would only add two bits, so a half adder would be enough. A full adder there keeps C0 free for later.'},
  {kind:'idea',label:'The catch: waiting',set:{A:15,B:1,C0:0},anim:true,hl:['g-chain'],say:'Now the catch. A stage cannot finish until the carry from its right arrives. Watch 1111 plus 0001: the carry is born in FA0 and has to ripple through every stage before C4 is ready.'},
  {kind:'cases',label:'Worst-case input',hl:['g-c4'],say:'This is the worst case: a carry that travels the full length of the adder, as in 1111 plus 0001. Delay formulas always assume the worst case, because the circuit must be ready in time for any input.'},
  {kind:'idea',show:['delay'],hl:['d-t'],say:'Let tc be the time one full adder needs from carry in to carry out, and ts its time from carry in to sum. Assume all the bits of A and B arrive at time 0.'},
  {kind:'see',hl:['d-cn'],say:'The final carry Cn must pass through all n stages, one carry delay each. So Cn is ready at n times tc.'},
  {kind:'see',hl:['d-sn'],say:'The last sum bit only needs the carry to reach the last stage, which takes n − 1 carry delays. Then it needs one sum delay, so it is ready at n − 1 times tc, plus ts.'},
  {kind:'see',hl:['d-max'],say:'The addition is finished only when every output is ready. So the add time is whichever of those two is later.'},
  {kind:'cases',label:'Worked count: C4',hl:['d-ex1'],say:'Try it with 4 bits, tc = 20 nanoseconds and ts = 30 nanoseconds. C4 is ready at 4 times 20, which is 80 nanoseconds.'},
  {kind:'cases',label:'Worked count: S3',hl:['d-ex2','d-ex3'],say:'S3 is ready at 3 times 20, plus 30, which is 90 nanoseconds. The later of 80 and 90 is 90, so this adder needs 90 nanoseconds.'},
  {kind:'cases',label:'Counting gate levels',hl:['d-gate'],say:'You can also count gates. In a full adder the carry out is AB + Cin(A ⊕ B), so the carry passes one AND and one OR gate per stage. That makes 2n gate levels: 8 for 4 bits.'},
  {kind:'tip',tip:{tag:'trap',note:'When ts is longer than tc, the last sum bit finishes after Cn. Always take the later time.',for:'d-max'},say:'Here is a trap. Many people answer with Cn alone, but when ts is longer than tc, the last sum bit finishes later. Always work out both and take the later time.'},
  {kind:'idea',label:'Why it is slow',hl:['d-big'],say:'The delay grows in step with n. With tc = 20 nanoseconds, C16 of a 16-bit adder is ready only at 320 nanoseconds, and 64 bits take four times longer. That is why ripple-carry adders are slow for large n.'},
  {kind:'rule',show:['rule'],say:'Here is the whole ripple-carry adder on one card: how it is wired, what C0 and the final carry mean, and every delay formula.'},
  {kind:'check',ask:{opts:['4','8','9','16'],a:1,why:['That is tempting if you think one full adder handles two bits, A and B. But those are one bit of each number from the same column, so every column needs its own full adder.',
      'Right. There is one full adder for each column, and 8-bit numbers have 8 columns. The ninth bit of the answer is just the final carry, C8.',
      'That is tempting because the answer can have 9 bits. But the ninth bit is the final carry, C8, which comes out of the last full adder without needing an adder of its own.',
      'That is tempting because there are 16 input bits in total. But each full adder takes two of them, one from A and one from B, so 8 full adders are enough.']},
    say:'Quick check. How many full adders does an 8-bit ripple-carry adder need?'},
  {kind:'check',ask:{opts:['40 ns','45 ns','60 ns','25 ns'],a:1,why:['40 is tempting because that is when C4 is ready, 4 times 10. But the last sum bit needs 3 times 10 plus 15, which is 45, and that comes later.',
      'Right. C4 is ready at 40, and S3 at 3 times 10 plus 15, which is 45. The answer is finished at the later of the two, 45 nanoseconds.',
      '60 is tempting if you use the sum delay for every stage, 4 times 15. But the carry crosses each stage in tc, and only the last stage needs ts.',
      '25 is tempting because one full adder needs 10 plus 15. But that ignores the wait: the carry must first ripple through the three stages before the last one.']},
    say:'A 4-bit ripple-carry adder has tc = 10 nanoseconds and ts = 15 nanoseconds. In the worst case, when is the whole answer ready?'},
  {kind:'more',show:['more'],say:'A few extra details are on the board, including the full numbers for a 16-bit adder. They are handy for multiple choice questions.'}
 ]},

/* ------------------------------------------------------------------ */
{id:'adder-subtractor',title:'Adder-subtractor',
 panels:{
  tc:{label:'Subtracting with two\'s complement',html:`<p class="bd-eq" data-hl="t-rule">A − B = A + (−B)</p><p class="bd-eq" data-hl="t-neg">−B = B' + 1</p>
<p class="bd-eq" data-hl="t-ex">B = 0011 (3)</p><p class="bd-eq" data-hl="t-ex">B' = 1100</p><p class="bd-eq" data-hl="t-ex">B' + 1 = 1101 (−3)</p>
<p class="bd-eq" data-hl="t-all">A − B = A + B' + 1</p>`},
  xor:{label:'XOR as a controlled inverter',html:`<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">M</th><th scope="col">B<sub>i</sub></th><th scope="col" class="sep">B<sub>i</sub> ⊕ M</th></tr></thead><tbody>
<tr data-hl="x-m0"><td>0</td><td>0</td><td class="sep">0</td></tr><tr data-hl="x-m0"><td>0</td><td>1</td><td class="sep is-1">1</td></tr>
<tr data-hl="x-m1"><td>1</td><td>0</td><td class="sep is-1">1</td></tr><tr data-hl="x-m1"><td>1</td><td>1</td><td class="sep">0</td></tr></tbody></table></div>
<p class="bd-eq" data-hl="x-m0">M = 0: B<sub>i</sub> ⊕ 0 = B<sub>i</sub></p><p class="bd-eq" data-hl="x-m1">M = 1: B<sub>i</sub> ⊕ 1 = B<sub>i</sub>'</p>`},
  as:{label:'4-bit adder-subtractor',lab:{model:'addsub4',in:[{id:'A',kind:'word',bits:4},{id:'B',kind:'word',bits:4},{id:'M',kind:'choice',label:'Mode M',options:['0: add','1: subtract']}],
    read:['M = {M}: B ⊕ M = {Bx:b4}, C0 = {C0}','{A:b4} + {Bx:b4} + {C0} gives C4 S = {C4} {S:b4}','Unsigned: {A} {op} {B} = {trueU}','{unote}']},
   fig:ADDSUB},
  borrow:{label:'C4 after an unsigned subtraction',html:`<p class="bd-eq" data-hl="b-ge">6 − 3: 0110 + 1100 + 1 = 1 0011</p><p class="bd-note" data-hl="b-ge">C4 = 1: A ≥ B, no borrow</p>
<p class="bd-eq" data-hl="b-eq">5 − 5: 0101 + 1010 + 1 = 1 0000</p><p class="bd-note" data-hl="b-eq">C4 = 1: A = B, no borrow</p>
<p class="bd-eq" data-hl="b-lt">3 − 6: 0011 + 1001 + 1 = 0 1101</p><p class="bd-note" data-hl="b-lt">C4 = 0: A &lt; B, borrow needed</p>`}
 },
 rule:[['Control line','M on one input of every XOR, and M into C0'],['XOR as inverter','Bi ⊕ 0 = Bi, Bi ⊕ 1 = Bi\''],['M = 0','A + B + 0 = A + B'],['M = 1','A + B\' + 1 = A − B'],
   ['Why it works','B\' + 1 is the 2\'s complement, which is −B'],['Subtract, C4 = 1','unsigned A ≥ B, no borrow'],['Subtract, C4 = 0','unsigned A < B, a borrow was needed'],['Add, C4 = 1','the unsigned sum needs 5 bits']],
 more:[['Parts for 4 bits','4 full adders, 4 XOR gates, one line M'],['In your notes and PYQs','the control line is called S: S = 0 adds, S = 1 subtracts'],
   ['A = B','A − B = 0000 with C4 = 1'],['B\' alone','is the 1\'s complement; C0 = 1 supplies the +1']],
 alt:['Think of a switch on every B wire. With M off, each bit of B goes through as it is. With M on, every bit of B is turned upside down.',
   'Turning B upside down and slipping in one more through C0 makes minus B. So the same adder can subtract, just by flipping one switch.'],
 react:[{when:{M:1,C4:1},say:'Subtract mode: the XOR gates turned B into {Bx:b4} and C0 = 1. {A} − {B} = {trueU}, and C4 = 1 tells you A was at least as big as B, so no borrow was needed.'},
   {when:{M:1},say:'Subtract mode with C4 = 0: {A} is smaller than {B}, so a borrow was needed. The true answer, {trueU}, is negative, which unsigned bits cannot show.'},
   {when:{M:0,C4:1},say:'Add mode: B passes through unchanged and C0 = 0. {A} + {B} = {trueU}, which is more than 15, so C4 = 1 and the answer needs a fifth bit.'},
   {when:{},say:'Add mode: M = 0, so every XOR passes B through unchanged and C0 = 0. The circuit is a plain adder: {A} + {B} = {trueU}, shown as {S:b4}.'}],
 steps:[
  {kind:'hook',show:['tc'],say:'A processor has to subtract as often as it adds. Building a separate subtractor would double the hardware, but there is a neat trick that lets one adder do both jobs.'},
  {kind:'idea',hl:['t-rule','t-neg'],say:'Remember two\'s complement from Module 2. To make minus B, you flip every bit of B, written B\', and then add 1. So A minus B is the same as A plus B\' plus 1.'},
  {kind:'see',hl:['t-ex'],say:'For example, B = 0011 is 3. Flipping every bit gives 1100, and adding 1 gives 1101, which is minus 3 in 4-bit two\'s complement.'},
  {kind:'idea',show:['as'],set:{A:6,B:3,M:0},hl:['g-xor','g-m'],say:'So the circuit needs a way to flip B on command and a way to add the extra 1. The adder-subtractor puts an XOR gate on every bit of B, all controlled by one line, M, the mode.'},
  {kind:'cases',label:'XOR with M = 0',show:['xor'],hl:['x-m0'],say:'Why XOR? Look at its truth table with M as one input. When M = 0, the output copies Bi: 0 stays 0 and 1 stays 1, so the gate behaves like a plain wire.'},
  {kind:'cases',label:'XOR with M = 1',hl:['x-m1'],say:'When M = 1, the output is the opposite of Bi: 0 becomes 1 and 1 becomes 0, so the gate is now an inverter. An XOR used this way is called a controlled inverter.'},
  {kind:'see',show:['as'],hl:['g-c0'],say:'The second part: M is also wired to C0, the carry into FA0. So when M = 1, the extra 1 that two\'s complement needs goes in through C0, at no extra cost.'},
  {kind:'cases',label:'M = 0: add',set:{A:6,B:3,M:0},hl:['g-xor'],say:'Case one, M = 0. Every XOR passes B through unchanged and C0 = 0, so the circuit works out A plus B. Here 0110 plus 0011 gives 1001, which is 6 plus 3, or 9.'},
  {kind:'cases',label:'M = 1: subtract',set:{A:6,B:3,M:1},hl:['g-xor','g-c0'],say:'Case two, M = 1. The XOR gates turn 0011 into 1100 and C0 = 1, so the circuit adds 0110, 1100 and 1. The four sum bits are 0011, which is 6 minus 3, or 3.'},
  {kind:'try',label:'Try the adder-subtractor',say:'Your turn. Set any A and B, then switch M between add and subtract. Watch which bits go into the full adders, and read the result in the lines under the circuit.',
    goal:{when:{M:1,C4:0},say:'You found a subtraction with C4 = 0: {A} is smaller than {B}. Hold on to that, because what C4 means here is exactly what I will explain next.'}},
  {kind:'idea',show:['as','borrow'],set:{A:6,B:3,M:1},hl:['b-ge'],say:'Now look at C4 when you subtract unsigned numbers. For 6 minus 3 the adder gives 1 0011, so C4 = 1. After a subtraction, C4 = 1 means A was at least as big as B: no borrow.'},
  {kind:'cases',label:'Case: A = B',set:{A:5,B:5,M:1},hl:['b-eq'],say:'Case: A equals B. For 5 minus 5 the adder gives 1 0000, so the answer is 0 and C4 = 1 again. Equal numbers need no borrow either.'},
  {kind:'cases',label:'Case: A < B',set:{A:3,B:6,M:1},hl:['b-lt'],say:'Case: A is smaller than B. For 3 minus 6 the adder gives 0 1101, so C4 = 0. That means a borrow was needed, and the true answer is negative.'},
  {kind:'tip',tip:{tag:'trap',note:'After subtracting, C4 = 1 means no borrow and C4 = 0 means a borrow. It is the opposite of a borrow flag.',for:'b-lt'},say:'Here is a trap. After a subtraction, C4 = 1 is the good news, no borrow, and C4 = 0 means a borrow. People who expect a carry to mean trouble read it backwards.'},
  {kind:'tip',tip:{tag:'connects',note:'Your notes and PYQs call M the control signal S: S = 0 adds, S = 1 subtracts.',for:'g-c0'},say:'Your notes and past exam questions call this control line S instead of M. It works the same way: S = 0 adds and S = 1 subtracts.'},
  {kind:'rule',show:['rule'],say:'Here is the adder-subtractor on one card: the XOR control, what each value of M does, and what C4 means for unsigned numbers.'},
  {kind:'check',ask:{opts:['1101, with C0 = 1','0010, with C0 = 1','1101, with C0 = 0'],a:0,why:['Right. M = 1 makes every XOR flip its bit, so 0010 becomes 1101, and the same M goes in as C0 = 1. The adder then works out 7 minus 2, which is 0101.',
      'This is tempting because B is the number being subtracted, so it seems it should pass straight through. But with M = 1, every XOR gate inverts its bit of B.',
      'This is tempting because the bits are flipped correctly. But M is also wired to C0, so C0 = 1. Without that extra 1 you would only add the 1\'s complement, which is one short.']},
    say:'Quick check. On the adder-subtractor, M = 1, A = 0111 and B = 0010. What reaches the full adders in place of B, and what is C0?'},
  {kind:'check',ask:{opts:['C4 = 1: no borrow was needed','C4 = 0: A is smaller than B, so a borrow was needed'],a:1,why:['This is tempting because 0011 plus 1010 plus 1 has lots of 1s, so a carry seems likely. But the total is 1110, with no fifth bit, so C4 = 0.',
      'Right. For 3 minus 5 the adder works out 0011 plus 1010 plus 1, which is 1110 with C4 = 0. C4 = 0 after subtracting means A was smaller than B.']},
    say:'Now subtract 0011 minus 0101 as unsigned numbers. What is C4, and what does it tell you?'},
  {kind:'more',show:['more'],say:'Some extra details for multiple choice are on the board, including the name your notes use for M.'}
 ]},

/* ------------------------------------------------------------------ */
{id:'overflow',title:'Overflow',
 panels:{
  range:{label:'4-bit signed numbers',html:`<p class="bd-eq" data-hl="r-msb">MSB = sign bit: 0 is +, 1 is −</p><p class="bd-eq" data-hl="r-range">−8 (1000) to +7 (0111)</p>
<p class="bd-eq" data-hl="r-wrap">0111 + 0001 = 1000</p><p class="bd-eq" data-hl="r-wrap">+7 + 1 → −8</p>
<p class="bd-eq" data-hl="r-gen">n bits: −2<sup>n−1</sup> to +2<sup>n−1</sup> − 1</p><p class="bd-eq" data-hl="r-gen">8 bits: −128 to +127</p>`},
  ov:{label:'Adder-subtractor with signed numbers',lab:{model:'addsub4',in:[{id:'A',kind:'word',bits:4,signed:true},{id:'B',kind:'word',bits:4,signed:true},{id:'M',kind:'choice',label:'Mode M',options:['0: add','1: subtract']}],
    read:['Signed: {As} {op} ({Bs}) should be {trueS}','Result {S:b4} reads as {Ss}','C3 = {C3}, C4 = {C4}, V = C4 ⊕ C3 = {V}','{vnote}']},
   fig:ADDSUB},
  signs:{label:'Every sign case (4 bits)',size:'wide',html:`<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">Case</th><th scope="col">Bits</th><th scope="col">True</th><th scope="col">Result</th><th scope="col" class="sep">C4</th><th scope="col">V</th></tr></thead><tbody>
<tr data-hl="o-pp"><td>+6 + (+5)</td><td>0110 + 0101</td><td>+11</td><td>1011 = −5</td><td class="sep">0</td><td class="is-1">1</td></tr>
<tr data-hl="o-nn"><td>−6 + (−5)</td><td>1010 + 1011</td><td>−11</td><td>0101 = +5</td><td class="sep is-1">1</td><td class="is-1">1</td></tr>
<tr data-hl="o-pn"><td>+7 + (−3)</td><td>0111 + 1101</td><td>+4</td><td>0100 = +4</td><td class="sep is-1">1</td><td>0</td></tr>
<tr data-hl="o-smn"><td>+5 − (−4)</td><td>0101 − 1100</td><td>+9</td><td>1001 = −7</td><td class="sep">0</td><td class="is-1">1</td></tr>
<tr data-hl="o-snp"><td>−5 − (+6)</td><td>1011 − 0110</td><td>−11</td><td>0101 = +5</td><td class="sep is-1">1</td><td class="is-1">1</td></tr>
<tr data-hl="o-ss"><td>+6 − (+3)</td><td>0110 − 0011</td><td>+3</td><td>0011 = +3</td><td class="sep is-1">1</td><td>0</td></tr></tbody></table></div>`},
  signrule:{label:'Second method: the sign rule',html:`<p class="bd-eq" data-hl="s-add">Add: input signs equal,</p><p class="bd-eq" data-hl="s-add">result sign differs → V = 1</p>
<p class="bd-eq" data-hl="s-ex">0110 + 0101 = 1011</p><p class="bd-note" data-hl="s-ex">signs 0, 0 in; 1 out</p>
<p class="bd-eq" data-hl="s-sub">Subtract: A, B signs differ,</p><p class="bd-eq" data-hl="s-sub">result sign ≠ A's sign → V = 1</p>
<p class="bd-eq" data-hl="s-sub">0101 − 1100 = 1001</p><p class="bd-note" data-hl="s-sub">A sign 0; result sign 1</p>`},
  vs:{label:'Carry out is not overflow',html:`<p class="bd-eq" data-hl="v-c">C4: unsigned numbers</p><p class="bd-eq" data-hl="v-v">V = C4 ⊕ C3: signed numbers</p>
<p class="bd-eq" data-hl="v-ex1">0111 + 1101: C4 = 1, V = 0</p><p class="bd-note" data-hl="v-ex1">unsigned 7 + 13 = 20; signed +7 + (−3) = +4</p>
<p class="bd-eq" data-hl="v-ex2">0110 + 0101: C4 = 0, V = 1</p><p class="bd-note" data-hl="v-ex2">unsigned 6 + 5 = 11; signed +11 is above +7</p>`}
 },
 rule:[['4-bit signed range','−8 to +7'],['n-bit signed range','−2ⁿ⁻¹ to 2ⁿ⁻¹ − 1'],['Overflow flag','V = C4 ⊕ C3; in general V = Cn ⊕ Cn−1'],
   ['Positive + positive','can overflow; the result looks negative'],['Negative + negative','can overflow; the result looks positive'],['Positive + negative','never overflows'],
   ['Positive − negative','can overflow, above the top of the range'],['Negative − positive','can overflow, below the bottom of the range'],['Same signs, subtracted','never overflow'],
   ['Sign rule, adding','same input signs, different result sign'],['Sign rule, subtracting','A, B signs differ and result sign differs from A'],['C4 vs V','C4 for unsigned numbers, V for signed numbers']],
 more:[['C3','the carry into bit 3, the sign column'],['C4 = 1, V = 0','0111 + 1101 = 0100: +7 + (−3) = +4, correct'],
   ['V = 1, C4 = 0','0110 + 0101 = 1011: +6 + 5 reads as −5'],['8 bits','range −128 to +127; V = C8 ⊕ C7']],
 alt:['Think of a clock face. One hour after 12 it shows 1, not 13, because the face has no room for 13, so it wraps round to the start.',
   'Signed 4-bit numbers wrap the same way: one more than +7 becomes −8. V is the warning light that says the answer wrapped round.'],
 react:[{when:{V:1,M:0,A3:0},say:'Overflow: {As} + {Bs} should be {trueS}, which is above +7. The sum {S:b4} has sign bit 1, so it reads as {Ss}, a negative number. V = 1 warns you.'},
   {when:{V:1,M:0},say:'Overflow: {As} + ({Bs}) should be {trueS}, which is below −8. The sum {S:b4} has sign bit 0, so it reads as {Ss}, a positive number. V = 1 warns you.'},
   {when:{V:1,M:1,A3:0},say:'Overflow: {As} − ({Bs}) should be {trueS}, above +7. Subtracting a negative number is like adding a positive one, and the result wraps round to {Ss}.'},
   {when:{V:1,M:1},say:'Overflow: {As} − {Bs} should be {trueS}, below −8. Taking a positive number away from a negative one pushed past −8, so the result wraps round to {Ss}.'},
   {when:{V:0,C4:1},say:'No overflow: {As} {op} ({Bs}) = {Ss}, inside −8 to +7. C4 = 1 here, but for signed numbers you ignore C4 and read V = 0.'},
   {when:{},say:'No overflow: C3 = {C3} and C4 = {C4} agree, so V = 0. {As} {op} ({Bs}) = {Ss}, which fits in −8 to +7.'}],
 steps:[
  {kind:'hook',show:['range'],say:'Picture a car\'s mileage counter with only a few digits. If you drive past its biggest number, it wraps round to a small one and the reading lies. Signed binary numbers can wrap round the same way.'},
  {kind:'idea',hl:['r-msb','r-range'],say:'In two\'s complement, the leftmost bit, called the most significant bit (MSB), is the sign: 0 for positive and 1 for negative. With 4 bits that gives every whole number from minus 8 to plus 7.'},
  {kind:'see',hl:['r-wrap'],say:'Now add 1 to plus 7. The bits become 1000, which reads as minus 8. The true answer, 8, did not fit, so the result wrapped round, and that is called overflow.'},
  {kind:'idea',hl:['r-gen'],say:'In general, n bits hold signed numbers from minus 2 to the power n − 1, up to 2 to the power n − 1, minus 1. For 8 bits that is minus 128 to plus 127.'},
  {kind:'idea',show:['ov'],set:{A:6,B:5,M:0},hl:['g-c3','g-c4','g-v'],say:'The adder can spot overflow by itself. It compares C3, the carry into the sign column, with C4, the carry out of it. If they differ, the sign bit is wrong, and V = C4 XOR C3 becomes 1.'},
  {kind:'see',hl:['g-v'],say:'Here 0110 plus 0101 is 6 plus 5, which should be 11. A carry goes into the sign column, C3 = 1, but none comes out, C4 = 0. So V = 1, and 1011 wrongly reads minus 5.'},
  {kind:'idea',hl:['g-v'],say:'For any number of bits the rule is the same. V = Cn XOR Cn−1: the carry out of the sign column compared with the carry into it.'},
  {kind:'try',label:'Try to cause overflow',say:'Your turn. A and B are signed now, and the number after each one shows its signed value. Try to make V = 1, first by adding and then by subtracting.',
    goal:{when:{V:1},say:'You made V = 1. {As} {op} ({Bs}) should be {trueS}, which does not fit in −8 to +7, so the result {S:b4} reads as {Ss}, which is wrong.'}},
  {kind:'cases',label:'Positive + positive',show:['signs'],hl:['o-pp'],say:'Case one: positive plus positive. It can overflow when the true sum is above plus 7. Then the sign bit becomes 1, so the result looks negative, like 6 plus 5 giving minus 5.'},
  {kind:'cases',label:'Negative + negative',hl:['o-nn'],say:'Case two: negative plus negative. It can overflow when the true sum is below minus 8. Then the sign bit becomes 0, so the result looks positive, like negative 6 plus negative 5 giving plus 5.'},
  {kind:'cases',label:'Positive + negative',hl:['o-pn'],say:'Case three: positive plus negative never overflows. The answer always lies between the two numbers, so it is already inside the range. 7 plus negative 3 is 4, and V = 0.'},
  {kind:'cases',label:'Positive − negative',hl:['o-smn'],say:'Case four: subtracting a negative number is the same as adding a positive one. So positive minus negative can overflow above plus 7, like 5 minus negative 4, which should be 9.'},
  {kind:'cases',label:'Negative − positive',hl:['o-snp'],say:'Case five: negative minus positive is like adding two negatives, so it can overflow below minus 8. Negative 5 minus 6 should be negative 11, but the result reads plus 5.'},
  {kind:'cases',label:'Same signs subtracted',hl:['o-ss'],say:'Case six: subtracting two numbers with the same sign never overflows, because it acts like adding numbers of opposite signs. 6 minus 3 is 3, and V = 0.'},
  {kind:'idea',label:'Second method: signs',show:['signrule'],hl:['s-add'],say:'There is a second way to spot overflow, using only sign bits. When adding, if both numbers have the same sign but the result has a different sign, the answer overflowed.'},
  {kind:'see',hl:['s-ex'],say:'Check it on 0110 plus 0101. Both sign bits are 0, but the result 1011 has sign bit 1. The signs disagree, so it overflowed, just as V = 1 said.'},
  {kind:'cases',label:'Sign rule for subtracting',hl:['s-sub'],say:'When subtracting, overflow needs A and B to have different signs, and then the result\'s sign differs from A\'s. In 0101 minus 1100, A is positive but 1001 is negative, so it overflowed.'},
  {kind:'idea',label:'Carry out is not overflow',show:['vs'],hl:['v-c','v-v'],say:'Careful: C4 and V answer different questions. C4 is about unsigned numbers, where every bit is part of the value. V is about signed numbers, where the leftmost bit is the sign.'},
  {kind:'cases',label:'C4 = 1, V = 0',show:['vs','ov'],set:{A:7,B:13,M:0},hl:['v-ex1'],say:'Here is 0111 plus 1101 with C4 = 1. As unsigned numbers, 7 plus 13 is 20, which needs a fifth bit. As signed numbers, 7 plus negative 3 is 4, and V = 0, so it is correct.'},
  {kind:'cases',label:'V = 1, C4 = 0',set:{A:6,B:5,M:0},hl:['v-ex2'],say:'And here is 0110 plus 0101, with C4 = 0 but V = 1. As unsigned numbers, 6 plus 5 is 11, which fits. As signed numbers, 11 is above plus 7, so it overflowed.'},
  {kind:'tip',tip:{tag:'speed',note:'Work out the true signed answer in decimal: outside −8 to +7 means V = 1. Not safe for unsigned questions, where C4 is the flag.',for:'v-v'},say:'A speed hack: do the sum in decimal and see whether it falls outside minus 8 to plus 7. It is not safe for unsigned questions, where C4 is the flag to read.'},
  {kind:'tip',tip:{tag:'trap',note:'For signed numbers, ignore C4. Only V tells you about signed overflow.',for:'v-c'},say:'And the trap: seeing C4 = 1 and calling it overflow. For signed numbers, C4 = 1 is often perfectly fine. Only V tells you about signed overflow.'},
  {kind:'rule',show:['rule'],say:'Here is overflow on one card: the range, the flag V, every sign case for adding and subtracting, the sign rule, and how C4 differs from V.'},
  {kind:'check',ask:{opts:['0011 + 0100, which is 3 + 4','0101 + 0100, which is 5 + 4','0111 + 1001, which is 7 + (−7)'],a:1,why:['This is tempting because both numbers are positive, and positive plus positive can overflow. But 3 plus 4 is 7, which still fits, since plus 7 is the largest 4-bit signed number.',
      'Right. 5 plus 4 should be 9, which is above plus 7. The result 1001 has sign bit 1 and reads as minus 7, and V = 1 flags it.',
      'This is tempting because 0111 plus 1001 makes C4 = 1. But a positive plus a negative can never overflow: the answer is 0, and V = 0.']},
    say:'Quick check. Which of these 4-bit signed additions overflows?'},
  {kind:'check',ask:{opts:['Yes, because C4 = 1 means overflow','No, because V = 0, so plus 4 is correct'],a:1,why:['This is tempting because a carry out sounds like the answer spilled over. But for signed numbers C4 is not the overflow flag. Here C3 and C4 are both 1, so V = 0.',
      'Right. 7 plus negative 3 is 4, which fits. C3 and C4 are both 1, so V = 0, and for signed numbers you ignore C4.']},
    say:'The adder works out 0111 + 1101 and gives 0100 with C4 = 1. As signed numbers, is that answer wrong?'},
  {kind:'more',show:['more'],say:'A few extra facts are on the board, including the 8-bit range and its overflow flag. They often turn up in multiple choice questions.'}
 ]},

/* ------------------------------------------------------------------ */
{id:'bcd-adder',title:'BCD adder',
 panels:{
  codes:{label:'Binary-coded decimal (BCD)',html:`<div class="bd-row" data-hl="c-def"><span class="bd-chip">0 = 0000</span><span class="bd-chip">1 = 0001</span><span class="bd-chip">2 = 0010</span><span class="bd-chip">3 = 0011</span><span class="bd-chip">4 = 0100</span><span class="bd-chip">5 = 0101</span><span class="bd-chip">6 = 0110</span><span class="bd-chip">7 = 0111</span><span class="bd-chip">8 = 1000</span><span class="bd-chip">9 = 1001</span></div>
<p class="bd-eq" data-hl="c-def">58 → 0101 1000</p>
<div class="bd-row" data-hl="c-unused"><span class="bd-note">Unused:</span><span class="bd-chip bd-chip--x">1010</span><span class="bd-chip bd-chip--x">1011</span><span class="bd-chip bd-chip--x">1100</span><span class="bd-chip bd-chip--x">1101</span><span class="bd-chip bd-chip--x">1110</span><span class="bd-chip bd-chip--x">1111</span></div>`},
  wrong:{label:'5 + 8 with a plain binary adder',html:`<p class="bd-eq" data-hl="w-sum">0101 + 1000 = 1101 (13)</p><p class="bd-note" data-hl="w-sum">1101: not a BCD digit</p>
<p class="bd-eq" data-hl="w-want">13 in BCD: 0001 0011</p><p class="bd-eq" data-hl="w-fix">1101 + 0110 = 1 0011</p><p class="bd-note" data-hl="w-fix">carry 1, digit 3</p>
<p class="bd-eq" data-hl="w-six">16 codes − 10 digits = 6</p>`},
  sums:{label:'Totals and the correction',html:`<div class="table-wrap"><table class="table table--truth"><thead><tr><th scope="col">Total</th><th scope="col">K</th><th scope="col">Z8 Z4 Z2 Z1</th><th scope="col" class="sep">C</th><th scope="col">BCD out</th></tr></thead><tbody>
<tr data-hl="s-0"><td>0 to 9</td><td>0</td><td>0000 to 1001</td><td class="sep">0</td><td>0, same digit</td></tr>
<tr data-hl="s-10"><td>10</td><td>0</td><td>1010</td><td class="sep is-1">1</td><td>1 0000</td></tr><tr data-hl="s-10"><td>11</td><td>0</td><td>1011</td><td class="sep is-1">1</td><td>1 0001</td></tr>
<tr data-hl="s-10"><td>12</td><td>0</td><td>1100</td><td class="sep is-1">1</td><td>1 0010</td></tr><tr data-hl="s-10"><td>13</td><td>0</td><td>1101</td><td class="sep is-1">1</td><td>1 0011</td></tr>
<tr data-hl="s-10"><td>14</td><td>0</td><td>1110</td><td class="sep is-1">1</td><td>1 0100</td></tr><tr data-hl="s-10"><td>15</td><td>0</td><td>1111</td><td class="sep is-1">1</td><td>1 0101</td></tr>
<tr data-hl="s-16"><td>16</td><td class="is-1">1</td><td>0000</td><td class="sep is-1">1</td><td>1 0110</td></tr><tr data-hl="s-16"><td>17</td><td class="is-1">1</td><td>0001</td><td class="sep is-1">1</td><td>1 0111</td></tr>
<tr data-hl="s-16"><td>18</td><td class="is-1">1</td><td>0010</td><td class="sep is-1">1</td><td>1 1000</td></tr><tr data-hl="s-16 s-19"><td>19</td><td class="is-1">1</td><td>0011</td><td class="sep is-1">1</td><td>1 1001</td></tr></tbody></table></div>`},
  kmapz:{label:'K-map: Z is 10 to 15',html:`<div class="kmap" style="grid-template-columns:auto repeat(4,auto)" role="img" aria-label="Karnaugh map of Z8 Z4 Z2 Z1 with rows Z8Z4 00 01 11 10 and columns Z2Z1 00 01 11 10. Ones at m10 to m15. Group Z8Z4 covers m12 to m15, and group Z8Z2 covers m10, m11, m14 and m15.">
<span class="kmap__corner">Z8Z4 \\ Z2Z1</span><span class="kmap__hd kmap__hd--col">00</span><span class="kmap__hd kmap__hd--col">01</span><span class="kmap__hd kmap__hd--col">11</span><span class="kmap__hd kmap__hd--col">10</span>
<span class="kmap__hd kmap__hd--row">00</span><span class="kcell is-0"><span class="mi">0</span>0</span><span class="kcell is-0"><span class="mi">1</span>0</span><span class="kcell is-0"><span class="mi">3</span>0</span><span class="kcell is-0"><span class="mi">2</span>0</span>
<span class="kmap__hd kmap__hd--row">01</span><span class="kcell is-0"><span class="mi">4</span>0</span><span class="kcell is-0"><span class="mi">5</span>0</span><span class="kcell is-0"><span class="mi">7</span>0</span><span class="kcell is-0"><span class="mi">6</span>0</span>
<span class="kmap__hd kmap__hd--row">11</span><span class="kcell is-1" data-hl="k-84"><span class="mi">12</span>1</span><span class="kcell is-1" data-hl="k-84"><span class="mi">13</span>1</span><span class="kcell is-1" data-hl="k-84 k-82"><span class="mi">15</span>1</span><span class="kcell is-1" data-hl="k-84 k-82"><span class="mi">14</span>1</span>
<span class="kmap__hd kmap__hd--row">10</span><span class="kcell is-0"><span class="mi">8</span>0</span><span class="kcell is-0"><span class="mi">9</span>0</span><span class="kcell is-1" data-hl="k-82"><span class="mi">11</span>1</span><span class="kcell is-1" data-hl="k-82"><span class="mi">10</span>1</span></div>
<ul class="bd-list"><li data-hl="k-84">m12 to m15: Z8Z4</li><li data-hl="k-82">m10, m11, m14, m15: Z8Z2</li></ul>
<p class="bd-eq" data-hl="k-c">C = K + Z8Z4 + Z8Z2</p>`},
  bcd:{label:'BCD adder',lab:{model:'bcd',in:[{id:'A',kind:'digit',label:'A'},{id:'B',kind:'digit',label:'B'},{id:'Cin',label:'Cin'}],
    read:['Adder 1: {A} + {B} + {Cin} = {total}, so K = {K}, Z = {Z:b4}','C = K + Z8Z4 + Z8Z2 = {K} + {T1} + {T2} = {C}','Adder 2: {Z:b4} + {add:b4} gives digit {S:b4}','Output: carry {C}, digit {S:b4}, which reads {total}'],
    steps:[{label:'Binary adder 1',sig:['K','Z','Z8','Z4','Z2','Z1','total']},{label:'Correction check',sig:['T1','T2','C','add']},{label:'Binary adder 2',sig:['S','K2']}]},
   fig:BCD},
  cascade:{label:'58 + 69 with two BCD adders',html:CASCADE+`<p class="bd-eq" data-hl="d-units">Units: 8 + 9 = 17 → 0111, carry 1</p><p class="bd-eq" data-hl="d-tens">Tens: 5 + 6 + 1 = 12 → 0010, carry 1</p><p class="bd-eq" data-hl="d-res">0001 0010 0111 = 127</p>`}
 },
 rule:[['BCD','each decimal digit in its own 4 bits, 0000 to 1001'],['Unused codes','1010 to 1111, six codes'],['Correction','C = K + Z8Z4 + Z8Z2'],
   ['C = 1','the total is over 9: add 0110 to Z'],['Why 6','skips the six unused codes: 16 − 10 = 6'],['Total 0 to 9','C = 0, Z is already the right digit'],
   ['Total 10 to 15','K = 0, but Z8Z4 or Z8Z2 is 1'],['Total 16 to 19','K = 1 catches it'],['Largest total','9 + 9 + 1 = 19'],['Output carry','C, wired to the next digit\'s carry in']],
 more:[['Hardware','two 4-bit binary adders, two AND gates, one 3-input OR gate'],['Adder 2 adds','0 C C 0: 0110 when C = 1, 0000 when C = 0'],
   ['Adder 2\'s carry out','ignored; it is 0 for totals 16 to 19'],['Several digits','one BCD adder per digit, chained by their carries']],
 alt:['Think of a dial whose gears can count to 15 but whose face only shows 0 to 9. Whenever the gears pass 9, you jump them forward six notches so the face reads correctly again.',
   'That jump of six, plus a nudge to the next dial, is exactly what the BCD adder\'s correction does.'],
 react:[{when:{C:1,K:1},say:'Total {total}: the first adder carried, so K = 1, and Z = {Z:b4} looks like a valid digit but is wrong. K alone makes C = 1, and adding 0110 gives digit {S:b4} with a carry of 1.'},
   {when:{C:1},say:'Total {total}: Z = {Z:b4} is one of the unused codes, so Z8Z4 = {T1} and Z8Z2 = {T2} make C = 1. Adding 0110 gives digit {S:b4} and a carry of 1.'},
   {when:{},say:'Total {total} is 9 or less, so K, Z8Z4 and Z8Z2 are all 0 and C = 0. Nothing is added, and the digit {S:b4} is already right.'}],
 steps:[
  {kind:'hook',show:['codes'],say:'Calculators and digital clocks show decimal digits, so they often store each digit separately. Adding numbers stored that way needs a special adder, and it is a favourite exam topic.'},
  {kind:'idea',hl:['c-def'],say:'This way of storing numbers is called binary-coded decimal (BCD). Each decimal digit, 0 to 9, gets its own 4 bits, so 58 is stored as 0101 1000: a 5 and then an 8.'},
  {kind:'see',hl:['c-unused'],say:'Four bits can make 16 patterns, but BCD only uses 10 of them. The six codes 1010 to 1111 are never used, because no single decimal digit is bigger than 9.'},
  {kind:'idea',show:['wrong'],hl:['w-sum'],say:'Now add the digits 5 and 8 with an ordinary 4-bit binary adder. 0101 plus 1000 gives 1101, which is 13. That is right in binary, but 1101 is one of the unused codes.'},
  {kind:'see',hl:['w-want'],say:'In BCD, 13 must be written as two digits: a 1 carried to the tens and a units digit of 3, which is 0011. So the binary sum needs correcting.'},
  {kind:'idea',hl:['w-fix'],say:'The fix is to add 6, which is 0110. 1101 plus 0110 gives 1 0011: a carry of 1 and the digit 0011. That reads 13, exactly right.'},
  {kind:'idea',label:'Why 6?',hl:['w-six'],say:'Why 6? Four bits carry only when they pass 15, but a decimal digit should carry when it passes 9. Adding 6 skips the six unused codes, so the carry comes out at exactly the right moment.'},
  {kind:'idea',show:['sums'],hl:['s-0'],say:'When is a correction needed? Two digits and a carry in total anywhere from 0 up to 9 plus 9 plus 1, which is 19. The first adder gives this as its carry K and sum bits Z8 to Z1.'},
  {kind:'cases',label:'Total 0 to 9',hl:['s-0'],say:'Case one: a total from 0 to 9. K is 0 and Z is already a valid BCD digit, so no correction is needed. For example, 3 plus 4 gives 0111, which is 7.'},
  {kind:'cases',label:'Total 10 to 15',hl:['s-10'],say:'Case two: a total from 10 to 15. K is still 0, but Z is one of the unused codes 1010 to 1111. These need correcting even though the adder made no carry.'},
  {kind:'idea',show:['sums','kmapz'],hl:['k-84'],say:'How can a circuit spot those six codes? Put them on a K-map. The four codes 1100 to 1111 form a group where Z8 and Z4 are both 1, so that group is Z8Z4.'},
  {kind:'see',hl:['k-82'],say:'The codes 1010, 1011, 1110 and 1111 form another group of four, where Z8 and Z2 are both 1, giving Z8Z2. Together the two groups catch every total from 10 to 15.'},
  {kind:'cases',label:'Total 16 to 19',show:['sums'],hl:['s-16'],say:'Case three: a total from 16 to 19. Now the first adder makes K = 1, and Z is 0000 to 0011, which looks like a valid digit but is wrong. K = 1 is what catches these.'},
  {kind:'cases',label:'The largest total',hl:['s-19'],say:'The largest total is 9 plus 9 plus 1, which is 19, or 1 0011 in binary. Adding 0110 to 0011 gives 1001, so the answer is a carry of 1 and the digit 9: 19.'},
  {kind:'idea',label:'The correction rule',show:['kmapz'],hl:['k-c'],say:'Put the three cases together and you get the correction rule: C = K + Z8Z4 + Z8Z2. C is 1 exactly when the total is more than 9.'},
  {kind:'tip',tip:{tag:'speed',note:'By hand: correct whenever the decimal total is over 9. Not safe when you must draw the circuit, which needs C = K + Z8Z4 + Z8Z2.',for:'k-c'},say:'A speed hack for working by hand: correct whenever the decimal total is more than 9. It is not safe when you must draw the circuit, because the gates only see K and Z.'},
  {kind:'idea',show:['bcd'],set:{A:5,B:8,Cin:0},anim:true,hl:['g-add1','g-fix','g-add2'],say:'Here is the whole BCD adder. Binary adder 1 adds the digits, the correction logic works out C, and binary adder 2 adds 0110 when C = 1, or 0000 when C = 0.'},
  {kind:'see',hl:['g-cout'],say:'C is also the output carry. It goes to the next decimal digit, the same way a carry goes to the next column when you add on paper.'},
  {kind:'tip',tip:{tag:'trap',note:'The output carry is C, not binary adder 2\'s carry out. For totals 16 to 19 adder 2 makes no carry.',for:'g-k2'},say:'A trap: do not take the output carry from binary adder 2. For totals 16 to 19 its carry out is 0, so the correct output carry is C itself.'},
  {kind:'try',label:'Try the BCD adder',say:'Your turn. Use the plus and minus buttons to pick digits A and B, and flip Cin. Watch when the correction fires, and try to reach the largest possible total.',
    goal:{when:{total:19},say:'That is the largest total a BCD adder ever sees: 9 + 9 + 1 = 19. K = 1, so C = 1, and the correction gives digit 1001 with a carry of 1, which reads 19.'}},
  {kind:'cases',label:'Several digits: units',show:['cascade'],hl:['d-units'],say:'Numbers with more digits use one BCD adder per digit, chained by their carries. Take 58 plus 69. The units adder works out 8 plus 9, which is 17, so it gives 0111 and a carry of 1.'},
  {kind:'cases',label:'Several digits: tens',hl:['d-tens'],say:'The tens adder works out 5 plus 6 plus that carry, which is 12. The correction gives 0010 and another carry of 1, which becomes the hundreds digit.'},
  {kind:'see',hl:['d-res'],say:'Reading the groups gives 0001 0010 0111, which is 1, 2 and 7, so 127. Check it in decimal: 58 plus 69 is 127.'},
  {kind:'rule',show:['rule'],say:'Here is the BCD adder on one card: what BCD is, the correction rule, why it adds 6, every range of totals, and where the output carry goes.'},
  {kind:'check',ask:{opts:['1101, and no correction is needed','1101, and 0110 must be added','1 0011, and no correction is needed'],a:1,why:['This is tempting because K = 0, so the adder made no carry. But 1101 is one of the unused codes, and Z8Z4 = 1, so C = 1.',
      'Right. 7 plus 6 is 13, which is 1101. Z8 and Z4 are both 1, so C = 1, and adding 0110 gives a carry of 1 and the digit 0011: 13.',
      'This is tempting because 1 0011 is the right final answer. But that only appears after the correction; the first binary adder gives the plain binary sum, 1101.']},
    say:'Quick check. A BCD adder adds the digits 7 and 6. What does the first binary adder give, and is a correction needed?'},
  {kind:'check',ask:{opts:['Z8Z4','Z8Z2','K'],a:2,why:['This is tempting because Z8Z4 catches most big totals. But Z = 0001 has Z8 = 0, so Z8Z4 is 0 here.',
      'This is tempting because Z8Z2 catches 10 and 11. But Z8 is 0 in 0001, so Z8Z2 is 0 too.',
      'Right. 9 plus 8 is 17, too big for four bits, so the first adder carries and K = 1. K alone makes C = 1, and 0001 plus 0110 gives the digit 0111: 17.']},
    say:'For 9 plus 8, the first adder gives K = 1 and Z = 0001. Which term of C = K + Z8Z4 + Z8Z2 makes the correction happen?'},
  {kind:'more',show:['more'],say:'A few extra details are on the board, including what the hardware is made of and why the second adder\'s carry is ignored.'}
 ]}
]});
})();
