/* =====================================================================
   NousGate labs: the 4-section module layout (Learn, Worked examples, Practice, Review).
   - Models: the real logic of every circuit (pure functions, tested in node).
   - Calc: worked-example generators with editable inputs and a second-method check.
   - DOM: data-lab (live circuit + cases + predict-then-reveal + all-cases table),
     data-calc (stepper with every step visible), side tips, jargon on tap, review collector.
   Loaded after app.js. In node, require('./labs.js') returns the pure parts.
   ===================================================================== */
(function(){
'use strict';
var L={models:{},calc:{}};

/* ---------- helpers ---------- */
function bit(n,i){return (n>>i)&1;}
function bin(n,w){var s=(n>>>0).toString(2);while(s.length<w)s='0'+s;return s.slice(-w);}
function sgn(n,w){return n&(1<<(w-1))?n-(1<<w):n;}
function not(x){return 1-x;}
function ones(n){var c=0;while(n){c+=n&1;n>>=1;}return c;}
function sortN(a){return a.slice().sort(function(x,y){return x-y;});}
L.bin=bin;L.sgn=sgn;L.ones=ones;
var XOR=' ⊕ ',SUP=function(s){return s;};

/* ---------- models: inputs object -> signals object ---------- */
var M=L.models;
M.maj3=function(v){var ab=v.A&v.B,ac=v.A&v.C,bc=v.B&v.C;return {AB:ab,AC:ac,BC:bc,Y:ab|ac|bc,n:v.A+v.B+v.C,m:v.A*4+v.B*2+v.C};};
M.ha=function(v){return {S:v.A^v.B,C:v.A&v.B,n:v.A+v.B,m:v.A*2+v.B};};
M.fa=function(v){var ab=v.A&v.B,ac=v.A&v.Cin,bc=v.B&v.Cin;
  return {P:v.A^v.B,S:v.A^v.B^v.Cin,AB:ab,ACin:ac,BCin:bc,T:(v.A^v.B)&v.Cin,Cout:ab|ac|bc,n:v.A+v.B+v.Cin,m:v.A*4+v.B*2+v.Cin};};
M.fa2=function(v){var s1=v.A^v.B,c1=v.A&v.B,s=s1^v.Cin,c2=s1&v.Cin;
  return {S1:s1,C1:c1,S:s,C2:c2,Cout:c1|c2,n:v.A+v.B+v.Cin,m:v.A*4+v.B*2+v.Cin};};
M.fs=function(v){var d1=v.X^v.Y,b1=not(v.X)&v.Y,d=d1^v.Bin,b2=not(d1)&v.Bin;
  return {D1:d1,B1:b1,D:d,B2:b2,Bout:b1|b2,nX:not(v.X),diff:v.X-v.Y-(v.Bin||0),m:v.X*4+v.Y*2+(v.Bin||0)};};
function ripple(a,b,c0,n){var c=c0,o={C0:c0},s=0;
  for(var i=0;i<n;i++){var t=bit(a,i)+bit(b,i)+c;o['S'+i]=t&1;c=t>>1;o['C'+(i+1)]=c;s|=(t&1)<<i;}
  o.S=s;return o;}
M.rca4=function(v){var o=ripple(v.A,v.B,v.C0,4);o.total=v.A+v.B+v.C0;o.carried=o.C4?'C4 = 1: the answer needs 5 bits':'C4 = 0: the answer fits in 4 bits';return o;};
M.addsub4=function(v){var mm=v.M?15:0,bx=v.B^mm,o=ripple(v.A,bx,v.M,4);
  o.Bx=bx;for(var j=0;j<4;j++)o['Bx'+j]=bit(bx,j);o.V=o.C4^o.C3;o.As=sgn(v.A,4);o.Bs=sgn(v.B,4);o.Ss=sgn(o.S,4);
  o.op=v.M?'−':'+';o.trueS=v.M?o.As-o.Bs:o.As+o.Bs;o.trueU=v.M?v.A-v.B:v.A+v.B;
  o.vnote=o.V?'V = 1: signed overflow, true answer '+o.trueS+' is outside −8 to +7':'V = 0: signed answer '+o.Ss+' is correct';
  o.unote=v.M?(o.C4?'C4 = 1: A ≥ B unsigned, no borrow':'C4 = 0: A < B unsigned, a borrow was needed'):(o.C4?'C4 = 1: unsigned overflow, true sum '+o.trueU:'C4 = 0: unsigned sum '+o.S+' fits');
  return o;};
M.bcd=function(v){var tot=v.A+v.B+v.Cin,K=tot>>4,Z=tot&15,z8=bit(Z,3),z4=bit(Z,2),z2=bit(Z,1),z1=bit(Z,0);
  var t1=z8&z4,t2=z8&z2,C=K|t1|t2,add=C?6:0,s2=Z+add;
  return {total:tot,K:K,Z:Z,Z8:z8,Z4:z4,Z2:z2,Z1:z1,T1:t1,T2:t2,C:C,add:add,S:s2&15,S8:bit(s2,3),S4:bit(s2,2),S2:bit(s2,1),S1:bit(s2,0),K2:s2>>4,digit:s2&15,
    cnote:C?'C = 1: total '+tot+' is over 9, add 0110':'C = 0: total '+tot+' is a BCD digit already',
    dec:(C?'1 ':'0 ')+bin(s2&15,4)+' = '+tot};};
M.mux4=function(v){var k=v.S1*2+v.S0,o={k:k,Y:v['I'+k]};
  for(var i=0;i<4;i++){o['p'+i]=(i===k)?1:0;o['T'+i]=(i===k)?v['I'+i]:0;}return o;};
function pairRule(a,b,name){
  if((a===0||a==='X')&&(b===0||b==='X'))return '0';
  if((a===1||a==='X')&&(b===1||b==='X'))return '1';
  return a===0?name:name+"'";}
L.pairRule=pairRule;
function dataVal(code,x){return code==='0'?0:code==='1'?1:(code.indexOf("'")>-1?not(x):x);}
M.muxfn=function(v){var F=v.F,o={},k=v.A*2+v.B,m=v.A*4+v.B*2+v.C;
  for(var i=0;i<4;i++){o['I'+i]=pairRule(F[2*i],F[2*i+1],'C');o['p'+i]=i===k?1:0;}
  var hi=[];for(i=0;i<4;i++)hi.push(pairRule(F[i],F[i+4],'A'));
  o.k=k;o.m=m;o.sel='I'+k+' = '+o['I'+k];o.Y=dataVal(o['I'+k],v.C);o.F=F[m];
  o.ok=(o.F==='X'||o.F===o.Y)?'matches F':'does not match F';
  o.list=[0,1,2,3].map(function(i){return o['I'+i];}).join(', ');o.listA=hi.join(', ');
  o.on=sortN(F.map(function(x,i){return x===1?i:-1;}).filter(function(i){return i>-1;})).join(', ')||'none';
  return o;};
M.muxtree=function(v){var k=v.S1*2+v.S0,o={k:k,up:'I'+k,lo:'I'+(4+k),idx:v.S2*4+k};
  o.Y=v.S2?o.lo:o.up;o.top=not(v.S2);o.bot=v.S2;for(var i=0;i<4;i++){o['u'+i]=i===k?1:0;o['l'+i]=i===k?1:0;}return o;};
M.demux=function(v){var k=v.S1*2+v.S0,o={k:k};for(var i=0;i<4;i++)o['Y'+i]=(i===k)?v.D:0;return o;};
M.dec=function(v){var en=v.EL?not(v.E):v.E,k=v.A2*4+v.A1*2+v.A0,o={en:en,k:k},lv=[];
  for(var i=0;i<8;i++){var act=(en&&i===k)?1:0;o['act'+i]=act;o['Y'+i]=v.OL?not(act):act;lv.push(o['Y'+i]);}
  o.levels=lv.join(' ');o.state=en?'enabled: output '+k+' is active':'disabled: no output is active';
  o.idle=v.OL?'inactive level is 1':'inactive level is 0';return o;};
M.decfn=function(v){var F=v.F,on=[],off=[],i;for(i=0;i<8;i++){(F[i]===1?on:off).push(i);}
  var useZero=!!v.Z,lines=useZero?off:on,gate=v.OL?(useZero?'AND':'NAND'):(useZero?'NOR':'OR');
  var m=v.A*4+v.B*2+v.C,o={m:m,gate:gate,lines:lines.join(', ')||'none'};
  var lv=[];for(i=0;i<8;i++){var act=i===m?1:0;o['Y'+i]=v.OL?not(act):act;o['w'+i]=lines.indexOf(i)>-1?1:0;lv.push(o['Y'+i]);}
  var ins=lines.map(function(i){return o['Y'+i];}),y;
  if(!lines.length)y=useZero?1:0;
  else if(gate==='OR')y=ins.some(function(x){return x;})?1:0;
  else if(gate==='NAND')y=ins.every(function(x){return x;})?0:1;
  else if(gate==='NOR')y=ins.some(function(x){return x;})?0:1;
  else y=ins.every(function(x){return x;})?1:0;
  o.Out=y;o.F=F[m];o.ok=y===F[m]?'matches F':'does not match F';o.levels=lv.join(' ');
  o.why={OR:'OR of the 1-minterms',NAND:'NAND of active-low 1-minterms',NOR:'NOR of the 0-minterms',AND:'AND of active-low 0-minterms'}[gate];
  o.ins=lines.length;return o;};
L.BUILDS=[{name:'3-to-8 from two 2-to-4',n:3,small:2,top:'A2 and A2\' drive the enables'},
  {name:'4-to-16 from two 3-to-8',n:4,small:3,top:'A3 and A3\' drive the enables'},
  {name:'4-to-16 from five 2-to-4',n:4,small:2,top:'a 2-to-4 on A3 A2 drives four enables'},
  {name:'5-to-32 from a 2-to-4 and four 3-to-8',n:5,small:3,top:'a 2-to-4 on A4 A3 drives four enables'}];
M.dectree=function(v){var b=L.BUILDS[v.build||0],a=v.A&((1<<b.n)-1),w=a>>b.small,loc=a&((1<<b.small)-1);
  var o={code:bin(a,b.n),which:w,local:loc,out:w*(1<<b.small)+loc,size:1<<b.small,name:b.name,top:b.top,n:b.n,
    hi:bin(w,b.n-b.small),lo:bin(loc,b.small),count:1<<(b.n-b.small)};
  for(var i=0;i<4;i++)o['E'+i]=i===w?1:0;for(i=0;i<8;i++)o['D'+i]=(b.n===3&&a===i)?1:0;
  o.upper=b.n===3?not(bit(a,2)):0;o.lower=b.n===3?bit(a,2):0;return o;};
M.enc8=function(v){var d=[],n=0;for(var i=0;i<8;i++){d.push(v['D'+i]);n+=v['D'+i];}
  var a2=d[4]|d[5]|d[6]|d[7],a1=d[2]|d[3]|d[6]|d[7],a0=d[1]|d[3]|d[5]|d[7],code=a2*4+a1*2+a0;
  var note=n===0?'No input: output 000 looks like D0':n===1?'One input: code '+code+' is correct':'Two or more inputs: code '+code+' is wrong';
  return {A2:a2,A1:a1,A0:a0,code:code,n:n,note:note};};
M.prio4=function(v){var w=-1;for(var i=3;i>=0;i--){if(v['D'+i]){w=i;break;}}
  var V=w>-1?1:0,xe=v.D2|v.D3,ye=v.D3|(v.D1&not(v.D2)),nD2=not(v.D2);
  return {V:V,x:V?bit(w,1):'X',y:V?bit(w,0):'X',xe:xe,ye:ye,win:w,nD2:nD2,D1nD2:v.D1&nD2,
    note:V?'D'+w+' wins, code '+bin(w,2):'No input: V = 0, x and y are don\'t-cares'};};
M.cmp4=function(v){var o={},x=[],first=-1,i;
  for(i=3;i>=0;i--){var a=bit(v.A,i),b=bit(v.B,i);o['x'+i]=not(a^b);x[i]=o['x'+i];o['nA'+i]=not(a);o['nB'+i]=not(b);if(first<0&&a!==b)first=i;}
  function pre(i){var p=1;for(var j=3;j>i;j--)p&=x[j];return p;}
  var gt=0,lt=0;for(i=3;i>=0;i--){var ai=bit(v.A,i),bi=bit(v.B,i);o['g'+i]=pre(i)&ai&not(bi);o['l'+i]=pre(i)&not(ai)&bi;gt|=o['g'+i];lt|=o['l'+i];}
  o.GT=gt;o.LT=lt;o.EQ=x[3]&x[2]&x[1]&x[0];o.first=first;
  o.note=first<0?'All bits equal: A = B':'Bit '+first+' decides: A'+first+' = '+bit(v.A,first)+', B'+first+' = '+bit(v.B,first);
  return o;};
M.xs3=function(v){var n=v.A*8+v.B*4+v.C*2+v.D,A=v.A,B=v.B,C=v.C,D=v.D;
  var w=A|(B&C)|(B&D),x=(not(B)&C)|(not(B)&D)|(B&not(C)&not(D)),y=(C&D)|(not(C)&not(D)),z=not(D);
  var out=w*8+x*4+y*2+z,valid=n<=9;
  return {n:n,w:w,x:x,y:y,z:z,out:out,valid:valid?1:0,want:valid?bin(n+3,4):'XXXX',
    tw:valid?bit(n+3,3):'X',tx:valid?bit(n+3,2):'X',ty:valid?bit(n+3,1):'X',tz:valid?bit(n+3,0):'X',
    note:valid?'BCD '+n+' + 3 = '+(n+3)+' = '+bin(n+3,4):'Not BCD: the table says X; this circuit gives '+bin(out,4)};};
M.gray=function(v){var b=v.b,g=b^(b>>1),o={g:g,b:b},back=0,prev=0;
  for(var i=3;i>=0;i--){o['b'+i]=bit(b,i);o['g'+i]=bit(g,i);prev=i===3?bit(g,3):prev^bit(g,i);o['r'+i]=prev;back|=prev<<i;}
  o.back=back;o.dec=b;return o;};
L.SEG={0:'abcdef',1:'bc',2:'abdeg',3:'abcdg',4:'bcfg',5:'acdfg',6:'acdefg',7:'abc',8:'abcdefg',9:'abcdfg'};
L.segEq=function(A,B,C,D){var nA=not(A),nB=not(B),nC=not(C),nD=not(D);
  return {a:A|C|(B&D)|(nB&nD),b:nB|(nC&nD)|(C&D),c:B|nC|D,d:A|(nB&C)|(nB&nD)|(C&nD)|(B&nC&D),
    e:(nB&nD)|(C&nD),f:A|(nC&nD)|(B&nC)|(B&nD),g:A|(nB&C)|(B&nC)|(C&nD)};};
M.seg7=function(v){var n=v.A*8+v.B*4+v.C*2+v.D,eq=L.segEq(v.A,v.B,v.C,v.D),o={n:n,valid:n<=9?1:0};
  'abcdefg'.split('').forEach(function(s){o[s]=eq[s];o['t'+s]=n<=9?(L.SEG[n].indexOf(s)>-1?1:0):'X';});
  o.L1=v.A|v.C|not(v.B^v.D);o.L2=not(v.B)|not(v.C^v.D);o.L3=v.B|not(v.C)|v.D;
  o.note=n<=9?'Shows digit '+n:'Not BCD: the table says X; the circuit lights what the equations give';return o;};

/* ---------- worked-example generators ----------
   Each: fields (editable inputs), q(p) question, run(p) -> {steps:[[label, html]], answer, check} or {error} */
var C=L.calc;
function r(x){return '<b class="calc__res">'+x+'</b>';}
function pbits(s,n){s=String(s==null?'':s).replace(/\s+/g,'');if(!/^[01]+$/.test(s))return null;if(n&&s.length!==n)return null;return s;}
function pint(s,lo,hi){s=String(s).trim();if(!/^-?\d+$/.test(s))return null;var n=parseInt(s,10);return (n<lo||n>hi)?null:n;}
function plist(s,max){s=String(s||'').trim();if(s==='')return [];var parts=s.split(/[\s,]+/),out=[];
  for(var i=0;i<parts.length;i++){if(!/^\d+$/.test(parts[i]))return null;var n=+parts[i];if(n>max)return null;if(out.indexOf(n)<0)out.push(n);}return sortN(out);}
L.parse={bits:pbits,int:pint,list:plist};

C.fa2={title:'Full adder from two half adders',
  fields:[{id:'A',label:'A',type:'bit'},{id:'B',label:'B',type:'bit'},{id:'Cin',label:'Cin',type:'bit'}],
  q:function(p){return 'Two half adders and an OR gate add A = '+p.A+', B = '+p.B+', Cin = '+p.Cin+'. Find every signal.';},
  run:function(p){var a=+p.A,b=+p.B,c=+p.Cin,s1=a^b,c1=a&b,s=s1^c,c2=s1&c,co=c1|c2;
    return {steps:[['Half adder 1','S1 = A'+XOR+'B = '+a+XOR+b+' = '+r(s1)+'; C1 = AB = '+a+' · '+b+' = '+r(c1),'The first half adder only looks at A and B. '+a+' XOR '+b+' gives the partial sum S1 = '+s1+', and '+a+' AND '+b+' gives the first carry C1 = '+c1+'.'],
      ['Half adder 2','S = S1'+XOR+'Cin = '+s1+XOR+c+' = '+r(s)+'; C2 = S1 · Cin = '+s1+' · '+c+' = '+r(c2),'The second half adder adds the carry-in to that partial sum. '+s1+' XOR '+c+' gives the final sum S = '+s+', and '+s1+' AND '+c+' gives a second carry C2 = '+c2+'.'],
      ['Join carries','Cout = C1 + C2 = '+c1+' + '+c2+' = '+r(co),'Either half adder can make a carry, so an OR gate joins the two: '+c1+' OR '+c2+' is '+co+'. They can never both be 1, which is why OR is enough.'],
      ['Read result','Cout S = '+co+s+' (binary) = '+r(co*2+s),'Read Cout first and then S: '+co+s+' in binary is '+(co*2+s)+', which is exactly how many of the three inputs were 1.']],
      answer:'S = '+s+', Cout = '+co,
      check:'Count the 1s: '+a+' + '+b+' + '+c+' = '+(a+b+c)+' = '+bin(a+b+c,2)+' in binary. S is the 1s bit, Cout the 2s bit.'};}};
C.add={title:'Ripple-carry addition',
  fields:[{id:'A',label:'A (binary)',type:'bits',max:8},{id:'B',label:'B (binary)',type:'bits',max:8},{id:'C0',label:'C0',type:'bit'}],
  q:function(p){return 'A ripple-carry adder adds A = '+p.A+' and B = '+p.B+' with C0 = '+p.C0+'. Find every carry and the sum.';},
  run:function(p){var A=pbits(p.A),B=pbits(p.B);if(!A||!B||A.length>8||B.length>8)return {error:'Type A and B as binary, 1 to 8 bits.'};
    var n=Math.max(A.length,B.length);while(A.length<n)A='0'+A;while(B.length<n)B='0'+B;
    var a=parseInt(A,2),b=parseInt(B,2),c=+p.C0,steps=[],S='';
    for(var i=0;i<n;i++){var ai=bit(a,i),bi=bit(b,i),t=ai+bi+c;
      steps.push(['Bit '+i,'A'+i+' + B'+i+' + C'+i+' = '+ai+' + '+bi+' + '+c+' = '+bin(t,2)+': S'+i+' = '+r(t&1)+', C'+(i+1)+' = '+r(t>>1),'In column '+i+' the full adder adds '+ai+', '+bi+' and the carry coming in, '+c+'. That makes '+t+', so it writes '+(t&1)+' and passes a carry of '+(t>>1)+' to the next column.']);
      S=(t&1)+S;c=t>>1;}
    steps.push(['Read result','C'+n+' S = '+r(c+' '+S)+(c?' (the carry is an extra bit: unsigned overflow in '+n+' bits)':' (fits in '+n+' bits)'),c?'The last carry is 1, so the true answer needs one more bit than the adder has. In '+n+' bits alone that is an unsigned overflow.':'The last carry is 0, so the whole answer '+S+' fits in the '+n+' bits the adder has.']);
    var tot=a+b+(+p.C0);
    return {steps:steps,answer:'Sum = '+S+', C'+n+' = '+c,check:'Decimal: '+a+' + '+b+' + '+p.C0+' = '+tot+' = '+bin(tot,n+1)+' in binary.'};}};
function nameOf2(tt){/* tt[k] for S1S0=k */var NAMES={'0000':'0 (constant)','1111':'1 (constant)','0110':'S1 ⊕ S0 (XOR)','1001':'(S1 ⊕ S0)\' (XNOR)','0001':'S1S0 (AND)','0111':'S1 + S0 (OR)','1110':'(S1S0)\' (NAND)','1000':'(S1 + S0)\' (NOR)','0011':'S1','1100':'S1\'','0101':'S0','1010':'S0\'','0010':'S1S0\'','0100':'S1\'S0','1011':'S1 + S0\'','1101':'S1\' + S0'};
  return NAMES[tt.join('')];}
L.nameOf2=nameOf2;
C.muxread={title:'Read a MUX as a function',
  fields:[{id:'I',label:'I0 I1 I2 I3',type:'bits',len:4}],
  q:function(p){return 'A 4:1 MUX has data inputs I0 I1 I2 I3 = '+p.I+'. Find Y for each select value and name the function.';},
  run:function(p){var I=pbits(p.I,4);if(!I)return {error:'Type exactly four bits for I0 I1 I2 I3.'};var tt=I.split('').map(Number),steps=[],on=[];
    for(var k=0;k<4;k++){steps.push(['S1 S0 = '+bin(k,2),'selects I'+k+', so Y = '+r(tt[k]),'When the select lines read '+bin(k,2)+', which is '+k+' in decimal, the MUX connects input I'+k+' to the output, and I'+k+' is '+tt[k]+'.']);if(tt[k])on.push(k);}
    steps.push(['Name it','Y = 1 for S1S0 in {'+(on.map(function(k){return bin(k,2);}).join(', ')||'none')+'}, so Y = '+r(nameOf2(tt)),'Now list the select patterns that gave 1. That pattern of outputs belongs to one known function: '+nameOf2(tt)+'.']);
    var terms=on.map(function(k){return ['S1\'S0\'','S1\'S0','S1S0\'','S1S0'][k];});
    return {steps:steps,answer:'Y = '+nameOf2(tt),check:'MUX equation: Y = Σ mk Ik keeps the terms with Ik = 1: Y = '+(terms.join(' + ')||'0')+'.'};}};
C.dec={title:'Decoder outputs',
  fields:[{id:'E',label:'E pin',type:'bit'},{id:'code',label:'Inputs (binary)',type:'bits',max:4},{id:'OL',label:'Outputs',type:'choice',options:[['0','Active-high'],['1','Active-low']]},{id:'EL',label:'Enable',type:'choice',options:[['0','Active-high E'],['1','Active-low E\'']]}],
  q:function(p){return 'An n-to-2ⁿ decoder has E pin = '+p.E+' and inputs '+p.code+'. Give every output.';},
  run:function(p){var code=pbits(p.code);if(!code||code.length>4)return {error:'Type the inputs as 1 to 4 bits.'};
    var n=code.length,k=parseInt(code,2),en=p.EL==='1'?not(+p.E):+p.E,ol=p.OL==='1',lv=[];
    for(var i=0;i<(1<<n);i++){var act=(en&&i===k)?1:0;lv.push(ol?not(act):act);}
    var steps=[['Enabled?',(p.EL==='1'?'Enable is active-low, pin = '+p.E:'Enable is active-high, pin = '+p.E)+': decoder is '+r(en?'enabled':'disabled'),
        (p.EL==='1'?'This enable is active-low, so it switches the decoder on with a 0. The pin is '+p.E+', ':'This enable is active-high, so it switches the decoder on with a 1. The pin is '+p.E+', ')+(en?'so the decoder is on.':'so the decoder is off and the inputs are ignored.')],
      ['Which output',en?'inputs '+code+' = '+k+', so output '+r('Y'+k)+' is active':'disabled, so '+r('no output')+' is active',
        en?'The inputs '+code+' are the number '+k+' written in binary, so output Y'+k+' is the one that wakes up.':'Because the decoder is off, no output is chosen, whatever the inputs say.'],
      ['Output levels',(ol?'Active-low: active = 0, rest = 1. ':'Active-high: active = 1, rest = 0. ')+'Y0 to Y'+((1<<n)-1)+' = '+r(lv.join(' ')),
        ol?'These outputs are active-low, which means a chosen output shows 0 and every resting output shows 1.':'These outputs are active-high, which means a chosen output shows 1 and every resting output shows 0.']];
    return {steps:steps,answer:'Y0 to Y'+((1<<n)-1)+' = '+lv.join(' '),
      check:'Each output is Yk = E·mk'+(ol?', complemented':'')+'. m'+k+' = 1 only for inputs '+code+(en?'':'; E inactive makes every product 0')+'.'};}};
C.delay={title:'Ripple-carry delay',
  fields:[{id:'n',label:'Bits n',type:'int',min:1,max:64},{id:'tc',label:'Cin to Cout (ns)',type:'int',min:1,max:1000},{id:'ts',label:'Cin to S (ns)',type:'int',min:1,max:1000}],
  q:function(p){return 'An '+p.n+'-bit ripple-carry adder: carry delay '+p.tc+' ns, sum delay '+p.ts+' ns. Worst-case add time?';},
  run:function(p){var n=pint(p.n,1,64),tc=pint(p.tc,1,1000),ts=pint(p.ts,1,1000);if(n==null||tc==null||ts==null)return {error:'Use whole numbers: n 1 to 64, delays 1 to 1000.'};
    var cin=(n-1)*tc,cn=cin+tc,sn=cin+ts,tot=Math.max(cn,sn);
    return {steps:[['Worst case','a carry made in stage 0 must ripple through all '+n+' stages (e.g. 1…1 + 0…01)','The slowest case is a carry born in the first column that has to travel through all '+n+' stages, for example adding 1 to a row of 1s.'],
      ['Carry into last stage','C'+(n-1)+' ready at ('+n+' − 1) × '+tc+' = '+r(cin+' ns'),'Before the last stage can finish, the carry must pass the '+(n-1)+' stages in front of it. That takes '+(n-1)+' times '+tc+', which is '+cin+' nanoseconds.'],
      ['Final carry','C'+n+' = '+cin+' + '+tc+' = '+r(cn+' ns'),'The last stage then needs one more carry delay to make the final carry: '+cin+' plus '+tc+' is '+cn+' nanoseconds.'],
      ['Last sum bit','S'+(n-1)+' = '+cin+' + '+ts+' = '+r(sn+' ns'),'The last sum bit needs the sum delay instead of the carry delay: '+cin+' plus '+ts+' is '+sn+' nanoseconds.'],
      ['Add time','the later of the two: max('+cn+', '+sn+') = '+r(tot+' ns'),'The answer is only complete when both of those are ready, so you take the later time: '+tot+' nanoseconds.'],
      ['In gate levels','carry passes one AND + one OR per stage: 2 × '+n+' = '+r(2*n+' levels'),'Counted in gates instead of time, the carry passes one AND gate and one OR gate in each stage, so '+n+' stages make '+(2*n)+' gate levels.']],
      answer:'Add time = '+tot+' ns',check:'Formulas: Cn = n tc = '+n+' × '+tc+' = '+(n*tc)+' ns; S(n−1) = (n − 1)tc + ts = '+((n-1)*tc+ts)+' ns.'};}};
C.addsub={title:'Adder-subtractor with flags',
  fields:[{id:'A',label:'A (binary)',type:'bits',max:8},{id:'B',label:'B (binary)',type:'bits',max:8},{id:'M',label:'Mode M',type:'choice',options:[['0','0: add'],['1','1: subtract']]}],
  q:function(p){return 'On an adder-subtractor, A = '+p.A+', B = '+p.B+', M = '+p.M+'. Find the result, Cn and V.';},
  run:function(p){var A=pbits(p.A),B=pbits(p.B);if(!A||!B||A.length>8||B.length>8)return {error:'Type A and B as binary, 2 to 8 bits.'};
    var n=Math.max(A.length,B.length,2);while(A.length<n)A='0'+A;while(B.length<n)B='0'+B;
    var a=parseInt(A,2),b=parseInt(B,2),m=+p.M,mm=m?(1<<n)-1:0,bx=b^mm,c=m,steps=[],cs=[m];
    steps.push(['XOR control','B '+XOR.trim()+' M = '+B+XOR+bin(mm,n)+' = '+r(bin(bx,n))+'; C0 = M = '+r(m),m?'M is 1, so every XOR gate flips its bit of B into '+bin(bx,n)+', and the same 1 goes in as the first carry. Flipping and adding 1 makes minus B, so the adder now works out A minus B.':'M is 0, so the XOR gates let B through unchanged and the first carry is 0. The circuit simply adds.']);
    for(var i=0;i<n;i++){var t=bit(a,i)+bit(bx,i)+c;steps.push(['Bit '+i,bit(a,i)+' + '+bit(bx,i)+' + '+c+' = '+bin(t,2)+': S'+i+' = '+r(t&1)+', C'+(i+1)+' = '+r(t>>1),'In column '+i+' you add '+bit(a,i)+', '+bit(bx,i)+' and the carry coming in, '+c+'. That makes '+t+', so the sum bit is '+(t&1)+' and the carry out is '+(t>>1)+'.']);c=t>>1;cs.push(c);}
    var S=(a+bx+m)&((1<<n)-1),cn=cs[n],cn1=cs[n-1],V=cn^cn1;
    steps.push(['Overflow flag','V = C'+n+XOR+'C'+(n-1)+' = '+cn+XOR+cn1+' = '+r(V),'The overflow flag compares the carry into the sign column, '+cn1+', with the carry out of it, '+cn+'. '+(V?'They differ, so V = 1 and the signed answer is wrong.':'They agree, so V = 0 and the signed answer can be trusted.')]);
    var As=sgn(a,n),Bs=sgn(b,n),tS=m?As-Bs:As+Bs,lo=-(1<<(n-1)),hi=(1<<(n-1))-1;
    steps.push(['Read signed',As+(m?' − (':' + (')+Bs+') = '+tS+(tS<lo||tS>hi?', outside '+lo+' to +'+hi+': '+r('overflow'):', in range: result '+r(sgn(S,n))),'As signed numbers this is '+As+(m?' minus ':' plus ')+'('+Bs+'), which should be '+tS+'. '+(tS<lo||tS>hi?'That is outside '+lo+' to +'+hi+', the range '+n+' bits can hold, which is exactly why V is 1.':'That fits in '+lo+' to +'+hi+', so the result '+sgn(S,n)+' is right.')]);
    steps.push(['Read unsigned',m?(cn?'C'+n+' = 1: no borrow, '+a+' − '+b+' = '+r(a-b):'C'+n+' = 0: borrow, A < B ('+a+' < '+b+')'):(cn?'C'+n+' = 1: unsigned overflow, true sum '+r(a+b):'C'+n+' = 0: '+a+' + '+b+' = '+r(a+b)),
      m?(cn?'For unsigned numbers, a final carry of 1 after subtracting means no borrow was needed, because A was at least as big as B.':'For unsigned numbers, a final carry of 0 after subtracting means a borrow was needed, because A was smaller than B.'):(cn?'For unsigned numbers, a final carry of 1 means the true sum, '+(a+b)+', did not fit in '+n+' bits.':'For unsigned numbers, a final carry of 0 means the sum '+(a+b)+' fits.')]);
    var sa=bit(a,n-1),sb=bit(bx,n-1),ss=bit(S,n-1);
    return {steps:steps,answer:'S = '+bin(S,n)+', C'+n+' = '+cn+', V = '+V,
      check:'Sign rule on what the adder added ('+A+' and '+bin(bx,n)+'): signs '+sa+' and '+sb+', result sign '+ss+'. '+(sa===sb&&ss!==sa?'Same signs, sign flipped: overflow.':'No sign flip from equal signs: no overflow.')+' Agrees with V = '+V+'.'};}};
C.bcd={title:'BCD addition',
  fields:[{id:'X',label:'First number',type:'int',min:0,max:9999},{id:'Y',label:'Second number',type:'int',min:0,max:9999}],
  q:function(p){return 'Cascaded BCD adders add '+p.X+' and '+p.Y+'. Show K, Z and C for every digit.';},
  run:function(p){var x=pint(p.X,0,9999),y=pint(p.Y,0,9999);if(x==null||y==null)return {error:'Type whole numbers from 0 to 9999.'};
    var xs=String(x),ys=String(y),n=Math.max(xs.length,ys.length),c=0,steps=[],digits=[],names=['Units','Tens','Hundreds','Thousands'];
    while(xs.length<n)xs='0'+xs;while(ys.length<n)ys='0'+ys;
    for(var i=0;i<n;i++){var a=+xs[n-1-i],b=+ys[n-1-i],o=M.bcd({A:a,B:b,Cin:c});
      steps.push([names[i]+': add',bin(a,4)+' + '+bin(b,4)+' + '+c+' = '+bin(o.total,5)+': K = '+r(o.K)+', Z = '+r(bin(o.Z,4))+' ('+o.total+')','Add the '+names[i].toLowerCase()+' digits, '+a+' and '+b+(c?', plus the carry of 1 from the digit before':'')+'. The ordinary binary adder gives '+o.total+', so its carry K is '+o.K+' and its four sum bits Z are '+bin(o.Z,4)+'.']);
      steps.push([names[i]+': correct','C = K + Z8Z4 + Z8Z2 = '+o.K+' + '+o.T1+' + '+o.T2+' = '+r(o.C)+(o.C?'; Z + 0110 = '+bin(o.Z+6,5)+', keep '+r(bin(o.S,4)):'; digit stays '+r(bin(o.S,4))),o.C?'The total '+o.total+' is more than 9, so it is not a single BCD digit, and the check C = K + Z8Z4 + Z8Z2 gives 1. Adding six skips the six unused codes, leaving '+bin(o.S,4)+' and a carry of 1 to the next digit.':'The total '+o.total+' is 9 or less, so the check gives C = 0. The digit '+bin(o.S,4)+' is already correct and nothing is carried.']);
      digits.unshift(bin(o.S,4));c=o.C;}
    if(c)digits.unshift('0001');
    steps.push(['Read result','BCD '+r(digits.join(' '))+' = '+r(String(x+y)),'Write the digits side by side, '+digits.join(' ')+', and read each group of four bits as one decimal digit: '+(x+y)+'.']);
    return {steps:steps,answer:digits.join(' ')+' = '+(x+y),check:'Decimal: '+x+' + '+y+' = '+(x+y)+'. Each digit of '+(x+y)+' in 4-bit binary gives '+String(x+y).split('').map(function(d){return bin(+d,4);}).join(' ')+'.'};}};
function fnFrom(n,on,dc){var F=[];for(var i=0;i<(1<<n);i++)F.push(on.indexOf(i)>-1?1:(dc.indexOf(i)>-1?'X':0));return F;}
C.muxfn={title:'Any function on a MUX',
  fields:[{id:'n',label:'Variables',type:'choice',options:[['3','3: A B C on a 4:1'],['4','4: A B C D on an 8:1']]},{id:'on',label:'Minterms',type:'list'},{id:'dc',label:'Don\'t-cares',type:'list'}],
  q:function(p){var n=+p.n,v='ABCD'.slice(0,n);return 'Implement F('+v.split('').join(', ')+') = Σm('+p.on+')'+(String(p.dc||'').trim()?' + d('+p.dc+')':'')+' on a '+(1<<(n-1))+':1 MUX, '+v[n-1]+' on the data inputs.';},
  run:function(p){var n=+p.n,max=(1<<n)-1,on=plist(p.on,max),dc=plist(p.dc,max);if(!on||!dc)return {error:'List minterms as numbers 0 to '+max+', separated by commas.'};
    var v='ABCD'.slice(0,n),last=v[n-1],first=v[0],sel=v.slice(0,n-1).split('').join(' '),F=fnFrom(n,on,dc),half=1<<(n-1),steps=[],I=[];
    steps.push(['Pair the rows','selects '+sel+' (first on the top select); I'+'k covers m(2k) with '+last+' = 0 and m(2k+1) with '+last+' = 1','Put '+sel+' on the select lines, with '+first+' on the top one. Then each data input looks after two rows of the truth table that differ only in '+last+'.']);
    for(var k=0;k<half;k++){var code=pairRule(F[2*k],F[2*k+1],last);I.push(code);
      var why=code==='0'?'F is never 1 on these two rows (a don\'t-care may be treated as 0), so I'+k+' is tied to 0.':code==='1'?'F is 1 on both rows (a don\'t-care may be treated as 1), so I'+k+' is tied to 1.':code===last?'F is 0 when '+last+' is 0 and 1 when '+last+' is 1, so F simply copies '+last+' and I'+k+' = '+last+'.':'F is 1 when '+last+' is 0 and 0 when '+last+' is 1, so F is the opposite of '+last+' and I'+k+' = '+last+'\'.';
      steps.push(['I'+k,'m'+(2*k)+' = '+F[2*k]+', m'+(2*k+1)+' = '+F[2*k+1]+' → '+r(code),'Rows '+(2*k)+' and '+(2*k+1)+' give F = '+F[2*k]+' and '+F[2*k+1]+'. '+why]);}
    steps.push(['Collect','I0 to I'+(half-1)+' = '+r(I.join(', ')),'Reading the answers in order gives every data input: '+I.join(', ')+'. That is the whole circuit, one MUX and at most one NOT gate.']);
    var J=[];for(k=0;k<half;k++)J.push(pairRule(F[k],F[k+half],first));
    var bad=0;for(var m=0;m<=max;m++){var y=dataVal(I[m>>1],m&1);if(F[m]!=='X'&&y!==F[m])bad++;}
    return {steps:steps,answer:'I0 to I'+(half-1)+' = '+I.join(', '),
      check:'Simulated all '+(max+1)+' rows: '+(bad?bad+' rows disagree':'every row matches F')+'. Method 3 ('+first+' on the data inputs, pairs m(k) and m(k+'+half+')): '+J.join(', ')+'.'};}};
C.decfn={title:'Any function with a decoder',
  fields:[{id:'n',label:'Variables',type:'choice',options:[['3','3 (3-to-8)'],['4','4 (4-to-16)']]},{id:'on',label:'Minterms',type:'list'},{id:'OL',label:'Decoder outputs',type:'choice',options:[['0','Active-high'],['1','Active-low']]}],
  q:function(p){return 'Implement F = Σm('+p.on+') with a '+p.n+'-to-'+(1<<+p.n)+' decoder ('+(p.OL==='1'?'active-low':'active-high')+' outputs) and one gate.';},
  run:function(p){var n=+p.n,max=(1<<n)-1,on=plist(p.on,max);if(!on)return {error:'List minterms as numbers 0 to '+max+'.'};
    var off=[];for(var i=0;i<=max;i++)if(on.indexOf(i)<0)off.push(i);
    var ol=p.OL==='1',useZ=off.length<on.length,lines=useZ?off:on,gate=ol?(useZ?'AND':'NAND'):(useZ?'NOR':'OR');
    var gwhy={OR:'The outputs are active-high, so a chosen row shows 1. An OR gate gives 1 whenever one of your rows is chosen, which is exactly F.',
      NAND:'The outputs are active-low, so a chosen row shows 0. A NAND gate gives 1 as soon as any input is 0, so it acts like an OR of your rows.',
      NOR:'The outputs are active-high and you wired the rows where F is 0. A NOR gives 0 whenever one of those rows is chosen and 1 otherwise, which is F.',
      AND:'The outputs are active-low and you wired the rows where F is 0. An AND gives 0 as soon as one of those outputs goes low and 1 otherwise, which is F.'}[gate];
    var steps=[['List minterms','1s: '+(on.join(', ')||'none')+' ('+on.length+'); 0s: '+(off.join(', ')||'none')+' ('+off.length+')','Sort the rows first. F is 1 on '+on.length+' rows and 0 on '+off.length+' rows.'],
      ['Pick the list',useZ?'more 1s than 0s: wire the '+r(off.length+' zero-minterms'):'wire the '+r(on.length+' one-minterms')+' (fewer or equal)',useZ?'There are more 1s than 0s, so it takes fewer wires to use the '+off.length+' rows where F is 0.':'There are no more 1s than 0s, so you use the '+on.length+' rows where F is 1.'],
      ['Pick the gate',(ol?'active-low outputs':'active-high outputs')+' with the '+(useZ?'0':'1')+'-minterms → '+r(gate),gwhy],
      ['Wire it','decoder outputs '+r(lines.join(', ')||'none')+' into one '+lines.length+'-input '+gate,'So you connect decoder outputs '+(lines.join(', ')||'none')+' to one '+gate+' gate, and that gate\'s output is F.']];
    var bad=0;for(var m=0;m<=max;m++){var lv=lines.map(function(k){var act=k===m?1:0;return ol?not(act):act;}),y;
      if(gate==='OR')y=lv.indexOf(1)>-1?1:0;else if(gate==='NAND')y=lv.indexOf(0)>-1?1:0;else if(gate==='NOR')y=lv.indexOf(1)>-1?0:1;else y=lv.indexOf(0)>-1?0:1;
      if(!lines.length)y=useZ?1:0;if(y!==(on.indexOf(m)>-1?1:0))bad++;}
    return {steps:steps,answer:gate+' of outputs '+(lines.join(', ')||'none'),check:'Simulated all '+(max+1)+' input rows: '+(bad?bad+' disagree':'the gate output equals F every time')+'.'};}};
C.prio={title:'Priority encoder trace',
  fields:[{id:'D',label:'D3 D2 D1 D0',type:'bits',len:4},{id:'top',label:'Priority',type:'choice',options:[['3','D3 highest'],['0','D0 highest']]}],
  q:function(p){return 'A 4-to-2 priority encoder ('+(p.top==='0'?'D0':'D3')+' highest) gets D3 D2 D1 D0 = '+p.D+'. Find x, y, V.';},
  run:function(p){var D=pbits(p.D,4);if(!D)return {error:'Type four bits for D3 D2 D1 D0.'};var val=parseInt(D,2),hi=p.top!=='0',steps=[],w=-1;
    var order=hi?[3,2,1,0]:[0,1,2,3];
    for(var j=0;j<4;j++){var i=order[j],b=bit(val,i);steps.push(['Check D'+i,'D'+i+' = '+b+(b?': '+r('D'+i+' wins'):', keep scanning'),b?'D'+i+' is 1, and nothing with higher priority was 1, so D'+i+' wins and you stop looking.':'D'+i+' is 0, so it does not count. Move on to the next input in priority order.']);if(b){w=i;break;}}
    if(w<0)steps.push(['Valid','no input is 1: V = '+r(0)+', x y are '+r('don\'t-cares'),'No input is 1 at all, so the valid flag V is 0. The code x y means nothing now, so it is a don\'t-care.']);
    else steps.push(['Code','x y = '+r(bin(w,2))+', V = '+r(1),'The winner is D'+w+', so the output code x y is '+bin(w,2)+', which is '+w+' in binary, and V = 1 says a real input is present.']);
    var w2=val?(hi?Math.floor(Math.log2(val)):Math.log2(val&-val)):-1;
    return {steps:steps,answer:w<0?'V = 0, x y = X X':'x y = '+bin(w,2)+', V = 1',
      check:hi?'Equations: x = D2 + D3 = '+(bit(val,2)|bit(val,3))+', y = D3 + D1D2\' = '+(bit(val,3)|(bit(val,1)&not(bit(val,2))))+', V = '+(val?1:0)+(w2!==w?' (mismatch)':'')+'.':'Lowest set bit of '+D+' is bit '+(w2<0?'none':w2)+', so the winner agrees.'};}};
C.cmp={title:'4-bit magnitude comparator',
  fields:[{id:'A',label:'A',type:'bits',len:4},{id:'B',label:'B',type:'bits',len:4}],
  q:function(p){return 'Compare A = '+p.A+' with B = '+p.B+' from the MSB down. Which output is 1?';},
  run:function(p){var A=pbits(p.A,4),B=pbits(p.B,4);if(!A||!B)return {error:'Type four bits for A and for B.'};var a=parseInt(A,2),b=parseInt(B,2),steps=[],res='A = B';
    for(var i=3;i>=0;i--){var ai=bit(a,i),bi=bit(b,i);
      if(ai===bi){steps.push(['Bit '+i,'A'+i+' = B'+i+' = '+ai+': x'+i+' = '+r(1)+', look lower','Bit '+i+' of A and bit '+i+' of B are both '+ai+', so this column cannot decide. Move down to the next bit.']);}
      else{res=ai?'A > B':'A < B';steps.push(['Bit '+i,'A'+i+' = '+ai+', B'+i+' = '+bi+': '+r(res)+' (term '+(ai?'x…A'+i+'B'+i+'\'':'x…A'+i+'\'B'+i)+')','Bit '+i+' is the first place they differ: A has '+ai+' and B has '+bi+'. Whoever has the 1 here is bigger, whatever the lower bits say, so '+res+'.']);break;}}
    steps.push(['Outputs','(A > B, A = B, A < B) = '+r(res==='A > B'?'1, 0, 0':res==='A = B'?'0, 1, 0':'0, 0, 1'),res==='A = B'?'Every column matched, so only the A = B output is 1.':'Exactly one of the three outputs is 1 at a time, and here it is '+res+'.']);
    return {steps:steps,answer:res,check:'Decimal: A = '+a+', B = '+b+', so '+(a>b?'A > B':a<b?'A < B':'A = B')+'.'};}};
C.gray={title:'Binary and Gray code',
  fields:[{id:'v',label:'Bits',type:'bits',max:8},{id:'dir',label:'Convert',type:'choice',options:[['bg','binary to Gray'],['gb','Gray to binary']]}],
  q:function(p){return 'Convert '+p.v+' from '+(p.dir==='gb'?'Gray code to binary':'binary to Gray code')+'.';},
  run:function(p){var s=pbits(p.v);if(!s||s.length>8)return {error:'Type 1 to 8 bits.'};var n=s.length,steps=[],out='',prev;
    if(p.dir!=='gb'){steps.push(['Top bit','g'+(n-1)+' = b'+(n-1)+' = '+r(s[0]),'The top Gray bit is simply the top binary bit: '+s[0]+'.']);out=s[0];
      for(var i=1;i<n;i++){var g=(+s[i-1])^(+s[i]);out+=g;steps.push(['Bit '+(n-1-i),'g'+(n-1-i)+' = b'+(n-i)+XOR+'b'+(n-1-i)+' = '+s[i-1]+XOR+s[i]+' = '+r(g),'Each next Gray bit asks whether the binary changes at this point. Compare the neighbours '+s[i-1]+' and '+s[i]+': '+(g?'they differ, so write 1.':'they are the same, so write 0.')]);}
      var back=gray2bin(out);return {steps:steps,answer:'Gray '+out,check:'Back again (b = b above '+XOR.trim()+' g): '+back+(back===s?', the original.':' (mismatch).')};}
    steps.push(['Top bit','b'+(n-1)+' = g'+(n-1)+' = '+r(s[0]),'Going back, the top binary bit equals the top Gray bit: '+s[0]+'.']);out=s[0];prev=+s[0];
    for(i=1;i<n;i++){var b=prev^(+s[i]);steps.push(['Bit '+(n-1-i),'b'+(n-1-i)+' = b'+(n-i)+XOR+'g'+(n-1-i)+' = '+prev+XOR+s[i]+' = '+r(b),'Each next binary bit is the binary bit you just wrote, '+prev+', XOR the next Gray bit, '+s[i]+'. '+(+s[i]?'A Gray 1 means "flip", so you get '+b+'.':'A Gray 0 means "stay the same", so you get '+b+'.')]);out+=b;prev=b;}
    var fwd=bin2gray(out);return {steps:steps,answer:'Binary '+out,check:'Forward again (g = b'+XOR+'b shifted): '+fwd+(fwd===s?', the original.':' (mismatch).')};}};
function bin2gray(s){var o=s[0];for(var i=1;i<s.length;i++)o+=((+s[i-1])^(+s[i]));return o;}
function gray2bin(s){var o=s[0],p=+s[0];for(var i=1;i<s.length;i++){p=p^(+s[i]);o+=p;}return o;}
L.bin2gray=bin2gray;L.gray2bin=gray2bin;
C.tree={title:'Bigger blocks from smaller ones',
  fields:[{id:'kind',label:'Build',type:'choice',options:[['mux','an N:1 MUX'],['dec','an n-to-2ⁿ decoder']]},{id:'big',label:'Big size (N or n)',type:'int',min:2,max:1024},{id:'small',label:'Small size (k or m)',type:'int',min:1,max:512}],
  q:function(p){return p.kind==='dec'?'Build a '+p.big+'-to-'+Math.pow(2,+p.big)+' decoder from '+p.small+'-to-'+Math.pow(2,+p.small)+' decoders with enables.':'Build a '+p.big+':1 MUX from '+p.small+':1 MUXes. How many?';},
  run:function(p){var big=pint(p.big,2,1024),sm=pint(p.small,1,512);if(big==null||sm==null)return {error:'Type whole numbers.'};var steps=[];
    if(p.kind==='dec'){if(big>10||sm<1||sm>=big)return {error:'Use n up to 10 and m smaller than n.'};
      var leaves=1<<(big-sm);steps.push(['Low bits','A'+(sm-1)+'…A0 go to every small decoder; each gives '+(1<<sm)+' outputs','The low '+sm+' address bits go to every small decoder, so each one can pick 1 of its '+(1<<sm)+' outputs.']);
      steps.push(['Leaf decoders',Math.pow(2,big)+' ÷ '+(1<<sm)+' = '+r(leaves)+' decoders of '+sm+'-to-'+(1<<sm),'You need '+Math.pow(2,big)+' outputs in total and each small decoder gives '+(1<<sm)+', so you need '+leaves+' of them.']);
      var hb=big-sm,drive=hb===1?'A'+sm+' and its NOT drive the two enables':'a '+hb+'-to-'+leaves+' decoder on the top '+hb+' bits drives the enables';
      steps.push(['Enables',r(drive),hb===1?'The one bit left over, A'+sm+', decides which half is switched on: it drives one enable directly and the other through a NOT gate.':'The top '+hb+' bits decide which small decoder is switched on, so one more '+hb+'-to-'+leaves+' decoder drives all the enables.']);
      var t=(1<<big)-1,w=t>>sm,lo=t&((1<<sm)-1);
      return {steps:steps,answer:leaves+' leaf decoders + '+(hb===1?'an inverter':'one '+hb+'-to-'+leaves+' decoder'),check:'Test input '+bin(t,big)+': decoder '+w+' is enabled, local output '+lo+'; '+w+' × '+(1<<sm)+' + '+lo+' = '+t+'. Correct.'};}
    var isP=function(x){return x>0&&(x&(x-1))===0;};if(!isP(big)||!isP(sm)||sm<2||sm>=big)return {error:'Use powers of 2 with k smaller than N.'};
    var lines=big,total=0,lvl=1;while(lines>1){var cnt=Math.ceil(lines/sm),part=lines<sm;
      steps.push(['Level '+lvl,lines+' lines ÷ '+sm+' = '+r(cnt)+(part?' (a '+lines+':1 or a '+sm+':1 with spares)':'')+' MUX'+(cnt>1?'es':''),'At level '+lvl+' there are '+lines+' lines to squeeze, and each '+sm+':1 MUX turns '+sm+' lines into 1, so this level needs '+cnt+'.'+(part?' There are fewer lines than one MUX takes, so use a smaller MUX or leave inputs spare.':'')]);total+=cnt;lines=cnt;lvl++;}
    steps.push(['Total',r(total)+' MUXes; low select bits on level 1','Add the levels together to get '+total+' MUXes. The lowest select bits go to the first level, and the highest to the last.']);
    return {steps:steps,answer:total+' MUXes',check:'Each full '+sm+':1 removes '+(sm-1)+' lines; '+big+' lines must become 1: ceil('+(big-1)+' ÷ '+(sm-1)+') = '+Math.ceil((big-1)/(sm-1))+'.'};}};
function comb(n,k){var c=1;for(var i=1;i<=k;i++)c=c*(n-i+1)/i;return Math.round(c);}
C.majority={title:'Majority circuit on a decoder',
  fields:[{id:'n',label:'Inputs n',type:'int',min:3,max:6},{id:'t',label:'1 when at least',type:'int',min:1,max:6}],
  q:function(p){return 'Y is 1 when at least '+p.t+' of its '+p.n+' inputs are 1. Find the SOM and build it on a '+p.n+' × '+Math.pow(2,+p.n)+' decoder.';},
  run:function(p){var n=pint(p.n,3,6),t=pint(p.t,1,6);if(n==null||t==null||t>n)return {error:'Use n from 3 to 6 and a threshold from 1 to n.'};
    var steps=[],all=[],cnt=[];for(var k=t;k<=n;k++)cnt.push('C('+n+', '+k+') = '+comb(n,k));
    var total=0;for(k=t;k<=n;k++)total+=comb(n,k);
    steps.push(['Count rows',cnt.join(' + ')+' → '+r(total)+' minterms','First count how many rows should give 1. Choosing which inputs are 1 gives '+cnt.join(' plus ')+', so '+total+' rows in total.']);
    for(k=t;k<=n;k++){var g=[];for(var m=0;m<(1<<n);m++)if(ones(m)===k)g.push(m);all=all.concat(g);steps.push([k+' ones',g.map(function(x){return x+' ('+bin(x,n)+')';}).join(', '),'These are the '+g.length+' rows with exactly '+k+' ones. Each one is a row where Y must be 1.']);}
    all=sortN(all);steps.push(['SOM','Y = Σm('+r(all.join(', '))+')','Put every one of those row numbers in order and you have the sum of minterms, written Σm.']);
    steps.push(['Decoder',('first input on the top decoder input; outputs ')+all.length+' lines into one '+all.length+'-input '+r('OR'),'A decoder gives one output for each row, so wire those '+all.length+' outputs into a single OR gate and Y is done.']);
    var brute=[];for(m=0;m<(1<<n);m++)if(ones(m)>=t)brute.push(m);
    return {steps:steps,answer:all.length+' minterms: '+all.join(', '),check:'Brute force over all '+(1<<n)+' rows gives '+brute.length+' rows'+(brute.join()===all.join()?', the same list.':' (mismatch).'),table:{n:n,t:t}};}};

/* =====================================================================
   Module 6B: latches, flip-flops, timing diagrams, registers and counters.
   Every model is stateless: the present state Q is an input and the model gives the next state Qn.
   ===================================================================== */
function nor(a,b){return not(a|b);}function nand(a,b){return not(a&b);}
/* settle a cross-coupled latch from its old state: returns {Q, Qb} (the real gate outputs) */
function settle(f,q){var Q=q,Qb=not(q);for(var i=0;i<6;i++){var nb=f.b(Q),nq=f.q(nb);if(nb===Qb&&nq===Q)break;Qb=nb;Q=nq;}return {Q:Q,Qb:Qb};}
M.srnor=function(v){var o=settle({b:function(Q){return nor(v.S,Q);},q:function(Qb){return nor(v.R,Qb);}},v.Q);
  var mode=v.S&&v.R?'forbidden':v.S?'set':v.R?'reset':'hold';
  return {Qn:o.Q,Qbn:o.Qb,mode:mode,m:v.S*4+v.R*2+v.Q,ok:o.Q!==o.Qb?1:0,
    note:{hold:'S = R = 0: hold, Q stays '+v.Q,set:'S = 1: set, Q = 1',reset:'R = 1: reset, Q = 0',forbidden:'S = R = 1: forbidden, Q = Q\' = 0'}[mode]};};
M.srnand=function(v){var o=settle({b:function(Q){return nand(v.Rb,Q);},q:function(Qb){return nand(v.Sb,Qb);}},v.Q);
  var mode=!v.Sb&&!v.Rb?'forbidden':!v.Sb?'set':!v.Rb?'reset':'hold';
  return {Qn:o.Q,Qbn:o.Qb,mode:mode,m:v.Sb*4+v.Rb*2+v.Q,ok:o.Q!==o.Qb?1:0,nS:not(v.Sb),nR:not(v.Rb),
    note:{hold:'S\' = R\' = 1: hold, Q stays '+v.Q,set:'S\' = 0: set, Q = 1',reset:'R\' = 0: reset, Q = 0',forbidden:'S\' = R\' = 0: forbidden, Q = Q\' = 1'}[mode]};};
M.gsr=function(v){var se=v.S&v.E,re=v.R&v.E,o=M.srnor({S:se,R:re,Q:v.Q});
  o.SE=se;o.RE=re;o.m=v.E*8+v.S*4+v.R*2+v.Q;o.note=v.E?o.note:'E = 0: both AND gates give 0, so the latch holds Q = '+v.Q;return o;};
M.dlatch=function(v){var nd=not(v.D),se=v.D&v.E,re=nd&v.E,o=M.srnor({S:se,R:re,Q:v.Q});
  o.nD=nd;o.SE=se;o.RE=re;o.m=v.E*4+v.D*2+v.Q;o.mode=v.E?'transparent':'hold';
  o.note=v.E?'E = 1: transparent, Q follows D = '+v.D:'E = 0: latched, Q holds '+v.Q;return o;};
function ffNext(t,a,b,q){/* t: D T JK SR; returns 0, 1 or 'X' (SR with S = R = 1) */
  if(t==='D')return a;if(t==='T')return a^q;if(t==='JK')return (a&not(q))|(not(b)&q);
  if(a&&b)return 'X';return a|(not(b)&q);}
function ffMode(t,a,b,q){if(t==='D')return a?'store 1':'store 0';if(t==='T')return a?'toggle':'hold';
  if(t==='JK')return a&&b?'toggle':a?'set':b?'reset':'hold';return a&&b?'invalid':a?'set':b?'reset':'hold';}
L.ffNext=ffNext;L.ffMode=ffMode;
M.srff=function(v){var n=ffNext('SR',v.S,v.R,v.Q);return {Qn:n,mode:ffMode('SR',v.S,v.R,v.Q),m:v.S*4+v.R*2+v.Q,nR:not(v.R),RQ:not(v.R)&v.Q,
  eq:v.S&&v.R?'S = R = 1 is not allowed':'S + R\'Q = '+v.S+' + '+not(v.R)+' · '+v.Q+' = '+n};};
M.jkff=function(v){var a=v.J&not(v.Q),b=not(v.K)&v.Q,n=a|b;return {Qn:n,mode:ffMode('JK',v.J,v.K,v.Q),m:v.J*4+v.K*2+v.Q,nQ:not(v.Q),nK:not(v.K),JQ:a,KQ:b,
  eq:'JQ\' + K\'Q = '+v.J+' · '+not(v.Q)+' + '+not(v.K)+' · '+v.Q+' = '+n};};
M.dff=function(v){return {Qn:v.D,mode:ffMode('D',v.D,0,v.Q),m:v.D*2+v.Q,eq:'Q+ = D = '+v.D};};
M.tff=function(v){var n=v.T^v.Q;return {Qn:n,mode:ffMode('T',v.T,0,v.Q),m:v.T*2+v.Q,eq:'T ⊕ Q = '+v.T+' ⊕ '+v.Q+' = '+n};};
/* excitation: which inputs make the move Q -> Qn */
function excite(t,q,n){if(t==='D')return [n];if(t==='T')return [q^n];
  if(t==='JK')return q?['X',n?0:1]:[n,'X'];return q?(n?['X',0]:[0,1]):(n?[1,0]:[0,'X']);}
L.excite=excite;
M.excite=function(v){var jk=excite('JK',v.Q,v.Qn),sr=excite('SR',v.Q,v.Qn);
  return {J:jk[0],K:jk[1],S:sr[0],R:sr[1],D:v.Qn,T:v.Q^v.Qn,move:v.Q+' → '+v.Qn,m:v.Q*2+v.Qn,
    kind:v.Q===v.Qn?(v.Q?'stay at 1':'stay at 0'):(v.Qn?'go up to 1':'go down to 0')};};
/* race-around: a level-triggered JK with J = K = 1 toggles once per loop delay while the clock is high */
M.race=function(v){var jk=v.J&&v.K,n=jk?v.w:(v.w?1:0),q=v.Q;for(var i=0;i<n;i++)q=ffNext('JK',v.J,v.K,q);
  var o={Qn:v.w?q:v.Q,toggles:jk?v.w:0,J:v.J,K:v.K};
  o.note=!v.w?'No clock pulse yet: Q = '+v.Q:jk?(v.w===1?'Pulse ends after 1 loop delay: one clean toggle':'Pulse lasts '+v.w+' loop delays: Q toggled '+v.w+' times'):'J and K are not both 1: one clean change, no race';
  for(i=0;i<=6;i++)o['t'+i]=i===v.w?1:0;return o;};
/* master-slave JK: master follows J K while the clock is high, slave copies the master when the clock falls */
M.msjk=function(v){var qm=ffNext('JK',v.J,v.K,v.Q);return {Qm:qm,Qn:qm,nQ:not(v.Q),mode:ffMode('JK',v.J,v.K,v.Q),m:v.J*4+v.K*2+v.Q,
  mnote:'Clock high: master becomes '+qm+', slave still shows '+v.Q,snote:'Clock falls: slave copies master, Q = '+qm};};
/* D flip-flop with active-low asynchronous preset and clear */
M.pcff=function(v){var o={};
  if(!v.PRb&&!v.CLRb){o.Qn=1;o.Qbn=1;o.mode='forbidden';o.note='PR\' = CLR\' = 0: not allowed, both outputs forced to 1';}
  else if(!v.PRb){o.Qn=1;o.Qbn=0;o.mode='preset';o.note='PR\' = 0: preset now, Q = 1, the clock and D are ignored';}
  else if(!v.CLRb){o.Qn=0;o.Qbn=1;o.mode='clear';o.note='CLR\' = 0: clear now, Q = 0, the clock and D are ignored';}
  else if(v.C){o.Qn=v.D;o.Qbn=not(v.D);o.mode='clocked';o.note='Both inactive and a clock edge: Q takes D = '+v.D;}
  else{o.Qn=v.Q;o.Qbn=not(v.Q);o.mode='hold';o.note='Both inactive and no edge: Q holds '+v.Q;}
  o.nPR=not(v.PRb);o.nCLR=not(v.CLRb);return o;};
/* shift register: rotate and logical shifts on a word of w bits */
function shiftOnce(x,w,op){var top=(x>>(w-1))&1,lo=x&1,mask=(1<<w)-1;
  if(op==='rol')return ((x<<1)|top)&mask;if(op==='ror')return (x>>1)|(lo<<(w-1));
  if(op==='lsl')return (x<<1)&mask;if(op==='asr')return (x>>1)|(top<<(w-1));return x>>1;}
L.shiftOnce=shiftOnce;
var SHOPS=['rol','ror','lsl','lsr','asr'],SHNAME={rol:'rotate left',ror:'rotate right',lsl:'logical shift left',lsr:'logical shift right',asr:'arithmetic shift right'};
M.shreg=function(v){var op=SHOPS[v.op||0],w=v.w||5,x=v.R,seq=[bin(x,w)];for(var i=0;i<v.n;i++){x=shiftOnce(x,w,op);seq.push(bin(x,w));}
  var o={Y:x,Yb:bin(x,w),op:SHNAME[op],trail:seq.join(' → '),dec:op==='asr'?sgn(x,w)+' signed':x,times:v.n===1?'once':v.n+' times'};for(i=0;i<w;i++)o['Y'+i]=bit(x,i);return o;};
/* 3-bit ripple counter of T flip-flops (T = 1), each later stage clocked by the falling Q of the one before */
M.ripple=function(v){var c=v.n&7,q=c,tr=[],o={n:c};
  q^=1;tr.push(q);o.t0=1;o.t1=o.t2=0;if(!(q&1)){q^=2;tr.push(q);o.t1=1;if(!(q&2)){q^=4;tr.push(q);o.t2=1;}}
  var nx=(c+1)&7;o.next=nx;o.mid1=tr[0];o.mid2=tr[1]==null?tr[0]:tr[1];o.fin=q;
  for(var i=0;i<3;i++){o['Q'+i]=bit(c,i);o['N'+i]=bit(nx,i);}
  o.trail=[c].concat(tr).join(' → ');o.flips=tr.length;
  o.glitch=tr.length>1?'Wrong counts flash on the way: '+o.trail:'Only Q0 changes, so there is no wrong in-between count';return o;};
/* 3-bit synchronous counter of T flip-flops; U = 1 counts up, U = 0 counts down */
M.sync3=function(v){var q=v.Q&7,u=v.U,o={U:u},q0=bit(q,0),q1=bit(q,1);
  var c0=u?q0:not(q0),c1=u?q1:not(q1);o.T0=1;o.T1=c0;o.T2=c0&c1;
  var nx=q^(o.T0|(o.T1<<1)|(o.T2<<2));o.next=nx;o.nb=bin(nx,3);o.now=bin(q,3);o.dir=u?'up':'down';
  for(var i=0;i<3;i++){o['Q'+i]=bit(q,i);o['N'+i]=bit(nx,i);o['J'+i]=o['T'+i];o['K'+i]=o['T'+i];}
  o.check=u?((q+1)&7):((q+7)&7);return o;};
/* timing diagram of one flip-flop over 8 clock edges.
   kind: 0 D, 1 T, 2 JK, 3 SR. X[i] and Y[i] are the inputs just before edge i+1. Q has 9 intervals. k = cursor. */
var WKINDS=['D','T','JK','SR'];
M.ffwave=function(v){var t=WKINDS[v.kind||0],X=v.X,Y=v.Y||[0,0,0,0,0,0,0,0],q=v.Q0||0,Q=[q],o={},i;
  for(i=0;i<8;i++){var a=+X[i]===1?1:0,b=+Y[i]===1?1:0;q=q==='X'?(t==='D'?a:t==='T'?'X':a&&!b?1:b&&!a?0:'X'):ffNext(t,a,b,q);Q.push(q);}
  function seg(name,arr){for(var j=0;j<arr.length;j++){var x=arr[j]==='X'?'X':(+arr[j]===1?1:0);
    o[name+'h'+j]=x===1||x==='X'?1:0;o[name+'l'+j]=x===0||x==='X'?1:0;o[name+'e'+j]=j>0&&String(x)!==String(arr[j-1]==='X'?'X':(+arr[j-1]===1?1:0))?1:0;}}
  seg('X',X.slice(0,8));seg('Y',Y.slice(0,8));seg('Q',Q);
  var k=Math.max(0,Math.min(8,v.k||0));for(i=0;i<=8;i++)o['c'+i]=i===k?1:0;
  o.k=k;o.Qk=Q[k];o.Qseq=Q.join(' ');o.kind=t;
  if(k===0)o.note='Before the first edge Q = '+Q[0];
  else{var xa=+X[k-1]===1?1:0,yb=+Y[k-1]===1?1:0;o.note='Edge '+k+': '+(t==='D'||t==='T'?t+' = '+xa:(t==='JK'?'J K = ':'S R = ')+xa+yb)+', '+ffMode(t,xa,yb,Q[k-1]==='X'?0:Q[k-1])+', Q = '+Q[k];}
  o.Xk=k?(+X[k-1]===1?1:0):'-';o.Yk=k?(+Y[k-1]===1?1:0):'-';return o;};
/* D latch against a positive-edge D flip-flop on the same D and clock. Four clock periods of four quarters each:
   the clock is low in quarters 0 and 1 and high in quarters 2 and 3, so it rises at the start of quarter 2.
   D has 16 quarter values. The latch copies D while the clock is high; the flip-flop takes the D that was
   there just before the rising edge (quarter 1) and then ignores D until the next edge. */
M.latchff=function(v){var D=v.D.map(function(x){return +x===1?1:0;}),ql=v.Q0||0,qf=v.Q0||0,L=[],F=[],o={},i;
  for(i=0;i<16;i++){var ph=i&3;if(ph>=2)ql=D[i];if(ph===2)qf=D[i-1];L.push(ql);F.push(qf);}
  function seg(name,arr){for(var j=0;j<arr.length;j++){o[name+'h'+j]=arr[j];o[name+'l'+j]=not(arr[j]);o[name+'e'+j]=j>0&&arr[j]!==arr[j-1]?1:0;}}
  seg('D',D);seg('L',L);seg('F',F);
  var diff=0;for(i=0;i<16;i++)if(L[i]!==F[i])diff++;o.diff=diff;o.Lseq=L.join('');o.Fseq=F.join('');
  o.note=diff?'Latch and flip-flop disagree in '+diff+' of 16 quarters':'Latch and flip-flop agree everywhere for this D';return o;};

/* minimal sum of products (Quine-McCluskey, then the smallest cover by search). n up to 4 variables. */
function minimize(n,on,dc,names){on=sortN(on);dc=sortN(dc||[]).filter(function(x){return on.indexOf(x)<0;});
  var full=1<<n;if(!on.length)return {sop:'0',terms:[]};if(on.length+dc.length===full)return {sop:'1',terms:[{v:0,m:full-1}]};
  var cur={},primes=[];on.concat(dc).forEach(function(x){cur[x+':0']={v:x,m:0};});
  while(Object.keys(cur).length){var next={},used={},keys=Object.keys(cur);
    for(var a=0;a<keys.length;a++)for(var b=a+1;b<keys.length;b++){var p=cur[keys[a]],q=cur[keys[b]];if(p.m!==q.m)continue;var d=p.v^q.v;
      if(d&&(d&(d-1))===0){var t={v:p.v&~d,m:p.m|d};next[t.v+':'+t.m]=t;used[keys[a]]=used[keys[b]]=1;}}
    keys.forEach(function(k){if(!used[k])primes.push(cur[k]);});cur=next;}
  function covers(t,x){return (x&~t.m)===t.v;}
  function lits(t){return n-ones(t.m);}
  primes=primes.filter(function(t){return on.some(function(x){return covers(t,x);});});
  var best=null,P=primes.length;
  for(var mask=1;mask<(1<<P);mask++){var pick=[];for(var i=0;i<P;i++)if(mask>>i&1)pick.push(primes[i]);
    if(best&&pick.length>best.length)continue;
    if(!on.every(function(x){return pick.some(function(t){return covers(t,x);});}))continue;
    var L=pick.reduce(function(s,t){return s+lits(t);},0);
    if(!best||pick.length<best.length||(pick.length===best.length&&L<best.L)){best=pick;best.L=L;}}
  best.sort(function(x,y){return lits(x)-lits(y)||y.m-x.m||x.v-y.v;});
  function term(t){var s='';for(var i=n-1;i>=0;i--){if(t.m>>i&1)continue;s+=names[n-1-i]+((t.v>>i&1)?'':'\'');}return s||'1';}
  return {sop:best.map(term).join(' + '),terms:best};}
function evalTerms(terms,x){if(!terms.length)return 0;return terms.some(function(t){return (x&~t.m)===t.v;})?1:0;}
L.minimize=minimize;L.evalTerms=evalTerms;
function xs(list){return list.length?list.join(', '):'none';}

/* ---------- Module 6B worked-example generators ---------- */
function pseq(s,max){var parts=String(s||'').trim().split(/[\s,>\-]+/).filter(Boolean),out=[];
  for(var i=0;i<parts.length;i++){if(!/^\d+$/.test(parts[i]))return null;var x=+parts[i];if(x>max||out.indexOf(x)>-1)return null;out.push(x);}return out;}
function ppairs(s,len){var parts=String(s||'').trim().split(/[\s,]+/).filter(Boolean);if(!parts.length||parts.length>8)return null;
  for(var i=0;i<parts.length;i++)if(!new RegExp('^[01]{'+len+'}$').test(parts[i]))return null;return parts;}
L.parse.seq=pseq;L.parse.pairs=ppairs;
C.srlatch={title:'Trace an SR latch',
  fields:[{id:'kind',label:'Latch',type:'choice',options:[['nor','NOR latch (S, R active-high)'],['nand','NAND latch (S\', R\' active-low)']]},{id:'seq',label:'Input pairs, in order',type:'text'},{id:'Q0',label:'Q at the start',type:'bit'}],
  q:function(p){return 'A '+(p.kind==='nand'?'NAND latch gets S\' R\'':'NOR latch gets S R')+' = '+p.seq+' in turn, starting from Q = '+p.Q0+'. Find Q and Q\' after each pair.';},
  run:function(p){var pr=ppairs(p.seq,2);if(!pr)return {error:'Type 1 to 8 pairs of bits, like 10 00 01.'};var nd=p.kind==='nand',q=+p.Q0,steps=[],qs=[];
    pr.forEach(function(x,k){var a=+x[0],b=+x[1],m,Q,Qb,say;
      var S=nd?not(a):a,R=nd?not(b):b;/* S and R as "asking" signals */
      if(S&&R){m='forbidden';Q=nd?1:0;Qb=Q;say='Both inputs ask at once, which is the forbidden case. Q and Q\' are both '+Q+', so they are no longer opposites. What happens next is unpredictable.';}
      else if(S){m='set';Q=1;Qb=0;say=(nd?'S\' is 0, the active level for a NAND latch, so it sets':'S is 1, so it sets')+' the latch: Q = 1 and Q\' = 0.';}
      else if(R){m='reset';Q=0;Qb=1;say=(nd?'R\' is 0, the active level, so it resets':'R is 1, so it resets')+' the latch: Q = 0 and Q\' = 1.';}
      else{m='hold';Q=q==='?'?'?':q;Qb=Q==='?'?'?':not(Q);say=Q==='?'?'Both inputs rest, so the latch holds. But it is leaving the forbidden case, so Q settles to 0 or 1 by chance: unknown.':'Both inputs are at rest, so the latch holds what it had: Q stays '+Q+'.';}
      if(q==='F'&&m==='hold'){Q='?';Qb='?';say='Both inputs let go at the same moment after the forbidden case. The two gates race, and Q could settle at 0 or 1, so it is unknown.';}
      steps.push(['Pair '+(k+1),(nd?'S\' R\' = ':'S R = ')+x+': '+m+' → Q = '+r(Q)+', Q\' = '+r(Qb),say]);qs.push(Q);
      q=m==='forbidden'?'F':Q;});
    var last=qs[qs.length-1];
    return {steps:steps,answer:'Q after each pair: '+qs.join(', '),
      check:'Rule check: '+(nd?'NAND latch, 0 is active: 10 resets, 01 sets, 11 holds, 00 forbidden.':'NOR latch, 1 is active: 10 sets, 01 resets, 00 holds, 11 forbidden.')+' Final Q = '+last+'.'};}};
C.shift={title:'Shift and rotate a register',
  fields:[{id:'R',label:'Register (binary)',type:'bits',max:8},{id:'op',label:'Operation',type:'choice',options:[['rol','Rotate left'],['ror','Rotate right'],['lsl','Logical shift left'],['lsr','Logical shift right'],['asr','Arithmetic shift right']]},{id:'n',label:'How many times',type:'int',min:0,max:8}],
  q:function(p){return 'The register holds '+p.R+'. What does it hold after '+SHNAME[p.op]+' '+p.n+' time'+(+p.n===1?'':'s')+'?';},
  run:function(p){var R=pbits(p.R),n=pint(p.n,0,8);if(!R||R.length<2||R.length>8||n==null)return {error:'Type 2 to 8 bits and a count from 0 to 8.'};
    var w=R.length,x=parseInt(R,2),op=p.op,steps=[];
    var how={rol:'Every bit moves one place left, and the bit that falls off the left end comes back in on the right.',ror:'Every bit moves one place right, and the bit that falls off the right end comes back in on the left.',
      lsl:'Every bit moves one place left, the left bit is lost, and a 0 comes in on the right.',lsr:'Every bit moves one place right, the right bit is lost, and a 0 comes in on the left.',
      asr:'Every bit moves one place right, the right bit is lost, and the sign bit is copied in on the left.'}[op];
    for(var i=0;i<n;i++){var y=shiftOnce(x,w,op);steps.push(['Shift '+(i+1),bin(x,w)+' → '+r(bin(y,w)),i?'Do the same move again on '+bin(x,w)+', which gives '+bin(y,w)+'.':how+' So '+bin(x,w)+' becomes '+bin(y,w)+'.']);x=y;}
    if(!n)steps.push(['No shift',r(R),'Shifting zero times leaves the register as it was.']);
    var chk;if(op==='rol'||op==='ror'){var k=n%w,o2=op==='rol'?'ror':'rol',z=parseInt(R,2);for(i=0;i<(w-k)%w;i++)z=shiftOnce(z,w,o2);chk='Rotating '+n+' places one way equals rotating '+((w-k)%w)+' places the other way in '+w+' bits: '+bin(z,w)+'.';}
    else if(op==='lsl')chk='Shifting left '+n+' times multiplies by 2^'+n+' and keeps the low '+w+' bits: '+parseInt(R,2)+' × '+(1<<n)+' = '+(parseInt(R,2)<<n)+', mod '+(1<<w)+' = '+((parseInt(R,2)<<n)&((1<<w)-1))+' = '+bin((parseInt(R,2)<<n)&((1<<w)-1),w)+'.';
    else if(op==='lsr')chk='Shifting right '+n+' times divides by 2^'+n+' and drops the remainder: '+parseInt(R,2)+' ÷ '+(1<<n)+' = '+(parseInt(R,2)>>n)+' = '+bin(parseInt(R,2)>>n,w)+'.';
    else chk='Signed value '+sgn(parseInt(R,2),w)+' ÷ 2^'+n+', rounded down, is '+Math.floor(sgn(parseInt(R,2),w)/(1<<n))+' = '+bin(Math.floor(sgn(parseInt(R,2),w)/(1<<n))&((1<<w)-1),w)+'.';
    return {steps:steps,answer:bin(x,w),check:chk};}};
C.ffseq={title:'Flip-flop over several clock edges',
  fields:[{id:'type',label:'Flip-flop',type:'choice',options:[['JK','JK'],['SR','SR'],['D','D'],['T','T']]},{id:'ins',label:'Inputs at each edge',type:'text'},{id:'Q0',label:'Q at the start',type:'bit'}],
  q:function(p){return 'A '+p.type+' flip-flop starts at Q = '+p.Q0+'. Its inputs at the clock edges are '+p.ins+'. Find Q after each edge.';},
  run:function(p){var two=p.type==='JK'||p.type==='SR',pr=ppairs(p.ins,two?2:1);if(!pr)return {error:two?'Type 1 to 8 pairs of bits, like 10 11 01.':'Type 1 to 8 single bits, like 1 0 1.'};
    var q=+p.Q0,steps=[],qs=[],nm=p.type==='JK'?'J K':p.type==='SR'?'S R':p.type;
    var said={'hold':'nothing changes, so Q stays ','set':'it sets, so Q becomes ','reset':'it resets, so Q becomes ','toggle':'it toggles, so Q flips to ','store 1':'a D flip-flop copies D, so Q becomes ','store 0':'a D flip-flop copies D, so Q becomes ','invalid':'both inputs are 1, which is not allowed for an SR flip-flop, so Q is '};
    for(var k=0;k<pr.length;k++){var a=+pr[k][0],b=two?+pr[k][1]:0;if(q==='X'){steps.push(['Edge '+(k+1),'Q is unknown, so '+r('X'),'The flip-flop is already in an unknown state, so it stays unknown.']);qs.push('X');continue;}
      var md=ffMode(p.type,a,b,q),n=ffNext(p.type,a,b,q);
      steps.push(['Edge '+(k+1),nm+' = '+pr[k].split('').join(' ')+', Q = '+q+': '+md+' → Q = '+r(n),'At edge '+(k+1)+' the inputs are '+pr[k].split('').join(' and ')+' and Q was '+q+'. Here '+said[md]+n+'.']);q=n;qs.push(n);}
    var q2=+p.Q0,eq=[];for(k=0;k<pr.length;k++){if(q2==='X'){eq.push('X');continue;}var A=+pr[k][0],B=two?+pr[k][1]:0;
      q2=p.type==='D'?A:p.type==='T'?(A^q2):p.type==='JK'?((A&not(q2))|(not(B)&q2)):(A&&B?'X':(A|(not(B)&q2)));eq.push(q2);}
    var eqn={JK:'Q+ = JQ\' + K\'Q',SR:'Q+ = S + R\'Q',D:'Q+ = D',T:'Q+ = T ⊕ Q'}[p.type];
    return {steps:steps,answer:'Q = '+qs.join(', '),check:'Characteristic equation '+eqn+' edge by edge gives '+eq.join(', ')+(eq.join()===qs.join()?', the same.':' (mismatch).')};}};
var FFIN={JK:['J','K'],SR:['S','R'],D:['D'],T:['T']};
C.conv={title:'Convert one flip-flop into another',
  fields:[{id:'want',label:'Flip-flop you want',type:'choice',options:[['JK','JK'],['SR','SR'],['D','D'],['T','T']]},{id:'have',label:'Flip-flop you have',type:'choice',options:[['JK','JK'],['SR','SR'],['D','D'],['T','T']]}],
  q:function(p){return 'Build a '+p.want+' flip-flop from a '+p.have+' flip-flop and some gates.';},
  run:function(p){var W=p.want,H=p.have;if(W===H)return {error:'Pick two different flip-flop types.'};
    var wi=FFIN[W],hi=FFIN[H],vars=wi.concat(['Q']),n=vars.length,rows=[],need=hi.map(function(){return {on:[],dc:[]};}),steps=[];
    for(var m=0;m<(1<<n);m++){var a=bit(m,n-1),b=n===3?bit(m,1):0,q=bit(m,0),nx=ffNext(W,a,b,q);var ex=nx==='X'?hi.map(function(){return 'X';}):excite(H,q,nx);
      rows.push({m:m,nx:nx,ex:ex});ex.forEach(function(x,j){if(x===1)need[j].on.push(m);else if(x==='X')need[j].dc.push(m);});}
    steps.push(['Want table',vars.join(' ')+' → Q+: '+rows.map(function(x){return bin(x.m,n)+'→'+x.nx;}).join(', '),'Start with the characteristic table of the '+W+' flip-flop you want: for every input row and present state Q, write the next state Q+.']);
    steps.push(['Excitation',H+' inputs '+hi.join(' ')+' per row: '+rows.map(function(x){return x.ex.join('');}).join(', '),'For each row, read the '+H+' excitation table: which '+hi.join(' and ')+' values make Q move to that Q+? A don\'t-care X means either value works.']);
    var eqs=[];need.forEach(function(nd,j){var r0=minimize(n,nd.on,nd.dc,vars);eqs.push({name:hi[j],res:r0});
      steps.push([hi[j]+' equation',hi[j]+' = Σm('+xs(nd.on)+')'+(nd.dc.length?' + d('+nd.dc.join(', ')+')':'')+' → '+r(hi[j]+' = '+r0.sop),'Collect the rows where '+hi[j]+' must be 1, with the X rows as don\'t-cares, and simplify on a K-map. That gives '+hi[j]+' = '+r0.sop+'.']);});
    steps.push(['Circuit','gates feed '+hi.join(', ')+'; inputs '+wi.join(', ')+' and the output Q','Wire those gates in front of the '+H+' flip-flop, feeding back Q where the equation uses it. From outside it now behaves exactly like a '+W+' flip-flop.']);
    var bad=0;rows.forEach(function(x){if(x.nx==='X')return;var ins=eqs.map(function(e){return evalTerms(e.res.terms,x.m);});var got=ffNext(H,ins[0],ins[1]||0,bit(x.m,0));if(got!==x.nx)bad++;});
    return {steps:steps,answer:eqs.map(function(e){return e.name+' = '+e.res.sop;}).join(', '),check:'Simulated the '+H+' flip-flop with these inputs on all '+rows.length+' rows: '+(bad?bad+' rows disagree':'every row gives the '+W+' next state')+'.'};}};
C.counter={title:'Design a synchronous counter',
  fields:[{id:'seq',label:'Count sequence',type:'text'},{id:'n',label:'Flip-flops',type:'choice',options:[['3','3'],['2','2'],['4','4']]},{id:'ff',label:'Flip-flop type',type:'choice',options:[['JK','JK'],['T','T'],['D','D'],['SR','SR']]},{id:'names',label:'Names',type:'choice',options:[['Q','Q2 Q1 Q0'],['A','A B C']]}],
  q:function(p){return 'Design a synchronous counter with '+p.ff+' flip-flops that repeats '+p.seq+'. Find every input equation and where any unused state goes.';},
  run:function(p){var n=+p.n||3,full=1<<n,seq=pseq(p.seq,full-1);if(!seq||seq.length<2)return {error:'List 2 or more different states, 0 to '+(full-1)+', in counting order.'};
    var names=p.names==='A'?'ABCD'.slice(0,n).split(''):[];if(!names.length)for(var i=n-1;i>=0;i--)names.push('Q'+i);
    var nx={},steps=[];seq.forEach(function(s,k){nx[s]=seq[(k+1)%seq.length];});
    var unused=[];for(var s=0;s<full;s++)if(!(s in nx))unused.push(s);
    var ff=p.ff,ins=FFIN[ff];
    steps.push(['State table',seq.map(function(s){return bin(s,n)+' → '+bin(nx[s],n);}).join(', '),'Write each present state with the state that must follow it, wrapping from the last back to the first.'+(unused.length?' States '+unused.join(', ')+' are never used, so they become don\'t-cares.':'')]);
    var eqs=[];
    for(var f=0;f<n;f++){var bitI=n-1-f,nm=names[f],lists=ins.map(function(){return {on:[],dc:unused.slice()};});
      seq.forEach(function(s){var ex=excite(ff,bit(s,bitI),bit(nx[s],bitI));ex.forEach(function(x,j){if(x===1)lists[j].on.push(s);else if(x==='X')lists[j].dc.push(s);});});
      var parts=[],sayp=[];lists.forEach(function(L2,j){var res=minimize(n,L2.on,L2.dc,names);eqs.push({name:ins[j]+nm,ff:f,j:j,res:res});
        parts.push(ins[j]+nm+' = Σm('+xs(sortN(L2.on))+')'+(L2.dc.length?' + d('+sortN(L2.dc).join(', ')+')':'')+' → '+r(ins[j]+nm+' = '+res.sop));sayp.push(ins[j]+nm+' = '+res.sop);});
      steps.push(['Flip-flop '+nm,parts.join('; '),'For flip-flop '+nm+', read its bit in each move and look up the '+ff+' excitation table. A K-map of those values, using the don\'t-cares, gives '+sayp.join(' and ')+'.']);}
    function stepFrom(s){var out=0;for(var f=0;f<n;f++){var bitI=n-1-f,e=eqs.filter(function(x){return x.ff===f;}).map(function(x){return evalTerms(x.res.terms,s);});
      var q=bit(s,bitI),q2=ffNext(ff,e[0],e[1]||0,q);if(q2==='X')q2=0;out|=q2<<bitI;}return out;}
    if(unused.length){var lines=unused.map(function(u){return bin(u,n)+' → '+bin(stepFrom(u),n);});
      var stuck=unused.filter(function(u){var s2=u;for(var k=0;k<=full;k++){if(s2 in nx)return false;s2=stepFrom(s2);}return true;});
      steps.push(['Unused states',lines.join(', ')+(stuck.length?': '+r('lock-out from '+stuck.join(', ')):': '+r('self-starting')),'Put each unused state into the equations to see where it goes. '+(stuck.length?'From '+stuck.join(', ')+' the counter never reaches the cycle, which is called lock-out.':'Every unused state leads back into the cycle, so the counter is self-starting.')]);}
    steps.push(['Circuit',n+' '+ff+' flip-flops on one common clock; gates as above','All '+n+' flip-flops share one clock, which is what makes the counter synchronous. Wire each input to the gates its equation describes.']);
    var bad=seq.filter(function(s){return stepFrom(s)!==nx[s];}).length;
    return {steps:steps,answer:eqs.map(function(e){return e.name+' = '+e.res.sop;}).join(', '),check:'Ran the equations from every state in the cycle: '+(bad?bad+' go to the wrong state':'each one goes to the right next state')+'.'};}};

/* a timing-diagram figure whose waveforms are drawn from signals: for each interval j of a signal named N,
   N + 'h' + j lights the high segment, N + 'l' + j the low one and N + 'e' + j the edge at its start.
   rows: [{label, sig, n, span}] (n intervals spread over span slots, default all) or {label, clock:'rise'|'fall', marks}
   ('rise' puts rising edges on the slot lines; marks:false hides the edge arrows); slots: intervals across; cursor: adds c0..c(slots-1). */
L.waveFig=function(o){var slots=o.slots||9,W=o.width||380,x0=o.left||44,sw=(W-x0-6)/slots,rh=o.rowH||38,rows=o.rows,H=rows.length*rh+(o.cursor?22:8);
  var half=o.half?2:1,s='<svg class="dg dg-waves" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+esc0(o.aria||'Timing diagram')+'">';
  function X(j){return Math.round((x0+j*sw)*10)/10;}
  if(o.cursor)for(var j=0;j<slots;j++)s+='<rect class="dg-cursor" data-sig="c'+j+'" x="'+X(j)+'" y="2" width="'+Math.round(sw*10)/10+'" height="'+(rows.length*rh)+'" rx="4"/>';
  for(j=1;j<slots;j++)s+='<path class="dg-tick" d="M'+X(j)+' 2V'+(rows.length*rh)+'"/>';
  rows.forEach(function(rw,ri){var yH=ri*rh+8,yL=ri*rh+rh-10;s+='<text x="'+(x0-8)+'" y="'+(yL-4)+'" text-anchor="end">'+esc0(rw.label)+'</text>';
    if(rw.clock){var d='',sub=sw/2,hiFirst=rw.clock==='rise';for(var k=0;k<slots;k++){var a=X(k),b=a+sub,c=X(k+1);
        d+=(k?'':'M'+a+' '+(hiFirst?yH:yL))+'H'+b+'V'+(hiFirst?yL:yH)+'H'+c+(k<slots-1?'V'+(hiFirst?yH:yL):'');}
      s+='<path class="dg-wave dg-wave--clk" d="'+d+'"/>';
      if(rw.marks!==false)for(k=1;k<slots;k++)s+='<path class="dg-edge" d="M'+(X(k)-4)+' '+((yH+yL)/2+(hiFirst?4:-4))+'L'+X(k)+' '+((yH+yL)/2+(hiFirst?-3:3))+'L'+(X(k)+4)+' '+((yH+yL)/2+(hiFirst?4:-4))+'"/>';return;}
    var n=rw.n||slots,ww=sw*(rw.span||slots)/n;
    for(var i=0;i<n;i++){var a2=Math.round((x0+i*ww)*10)/10,b2=Math.round((x0+(i+1)*ww)*10)/10;
      s+='<path class="dg-wave" data-sig="'+rw.sig+'h'+i+'" d="M'+a2+' '+yH+'H'+b2+'"/><path class="dg-wave" data-sig="'+rw.sig+'l'+i+'" d="M'+a2+' '+yL+'H'+b2+'"/>';
      if(i)s+='<path class="dg-wave" data-sig="'+rw.sig+'e'+i+'" d="M'+a2+' '+yH+'V'+yL+'"/>';}});
  if(o.cursor)for(j=0;j<slots;j++)s+='<text class="dg-small" x="'+(X(j)+sw/2)+'" y="'+(H-6)+'" text-anchor="middle">'+j+'</text>';
  return s+'</svg>';};
function esc0(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');}

if(typeof module!=='undefined'&&module.exports){module.exports=L;return;}

/* =====================================================================
   DOM side
   ===================================================================== */
var NG=window.NG;if(!NG)return;
NG.labs=L;
function $(s,r){return (r||document).querySelector(s);}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));}
var esc=NG.esc,icon=function(n,c){var t=document.createElement('i');t.setAttribute('data-icon',n);if(c)t.className=c;return t.outerHTML;};

function fmt(v,f){if(v===undefined||v===null)return '';if(!f)return String(v);
  var m=/^([bsd])(\d*)$/.exec(f);if(!m)return String(v);var w=+m[2]||4;
  if(typeof v!=='number')return String(v);
  if(m[1]==='b')return bin(v,w);if(m[1]==='s')return String(sgn(v,w));return String(v);}
function valHtml(v){var s=String(v);var cls=s==='1'?' is-1':(s==='X'?' is-x':(s==='?'?' is-q':''));return '<b class="lv'+cls+'">'+esc(s)+'</b>';}

/* ---------- live lab ---------- */
var labN=0;
function initLab(el){
  if(el._ng)return;el._ng=1;var id='lab'+(++labN);
  var spec;try{spec=JSON.parse($('script[type="application/json"]',el).textContent);}catch(e){return;}
  var model=M[spec.model];if(!model)return;
  var fig=spec.fig?document.getElementById(spec.fig):$('svg',el);
  var v={},ins=spec.in;
  ins.forEach(function(p){v[p.id]=p.v!==undefined?(Array.isArray(p.v)?p.v.slice():p.v):0;});
  var predictOn=false,revealed=false,guess={},score={right:0,total:0},stepI=spec.steps?spec.steps.length-1:-1,lastNote='';
  var pred=(spec.predict||spec.out||[]).slice();
  /* bench */
  var h='<div class="lab__bench" role="group" aria-label="Inputs">';
  ins.forEach(function(p){
    if(p.kind==='word'){h+='<div class="lab__word" role="group" aria-label="'+esc(p.label||p.id)+', '+p.bits+' bits"><span class="lab__name">'+esc(p.label||p.id)+'</span>';
      for(var i=p.bits-1;i>=0;i--)h+='<button type="button" class="lab__bit" data-in="'+p.id+'" data-i="'+i+'" aria-label="'+esc((p.label||p.id)+i)+'"><small>'+esc(p.id)+i+'</small><span></span></button>';
      h+='<span class="lab__dec" data-dec="'+p.id+'"></span></div>';}
    else if(p.kind==='digit'){h+='<div class="lab__num" role="group" aria-label="'+esc(p.label||p.id)+'"><span class="lab__name">'+esc(p.label||p.id)+'</span>'+
      '<button type="button" class="lab__step" data-in="'+p.id+'" data-d="-1" aria-label="'+esc(p.label||p.id)+' down">−</button><output data-num="'+p.id+'"></output>'+
      '<button type="button" class="lab__step" data-in="'+p.id+'" data-d="1" aria-label="'+esc(p.label||p.id)+' up">+</button></div>';}
    else if(p.kind==='choice'){h+='<div class="lab__choice" role="radiogroup" aria-label="'+esc(p.label||p.id)+'"><span class="lab__name">'+esc(p.label||p.id)+'</span>'+
      p.options.map(function(o,k){return '<button type="button" class="lab__opt" role="radio" data-in="'+p.id+'" data-v="'+k+'">'+esc(o)+'</button>';}).join('')+'</div>';}
    else if(p.kind==='fn'){var n=p.v.length;h+='<div class="lab__fn" role="group" aria-label="'+esc(p.label||'F')+' for each minterm"><span class="lab__name">'+esc(p.label||'F')+'</span><span class="lab__fn-cells">';
      for(var k=0;k<n;k++)h+='<button type="button" class="lab__cell" data-in="'+p.id+'" data-k="'+k+'"><small>'+esc(p.cell==null?'m':p.cell)+(p.cell1?k+1:k)+'</small><span></span></button>';h+='</span></div>';}
    else{h+='<button type="button" class="lab__sw" data-in="'+p.id+'"><span class="lab__name">'+esc(p.label||p.id)+'</span><span class="lab__swv"></span></button>';}
  });
  h+='</div>';
  if(spec.steps)h+='<div class="lab__settle"><button type="button" class="btn btn--small" data-st="prev" aria-label="Previous stage">'+icon('step-back')+'</button>'+
    '<span class="lab__stage" aria-live="polite"></span><button type="button" class="btn btn--small" data-st="next" aria-label="Next stage">'+icon('step-forward')+'</button>'+
    '<button type="button" class="btn btn--small" data-st="first">'+icon('reset')+'Settle from start</button></div>';
  h+='<div class="lab__read" aria-live="polite"></div>';
  if(pred.length)h+='<div class="lab__predict"><button type="button" class="btn btn--small" data-pr="mode" aria-pressed="false">'+icon('eye')+'Predict first</button>'+
    '<span class="lab__guesses" hidden>'+pred.map(function(s){return '<button type="button" class="lab__guess" data-g="'+s+'"><small>'+esc(s)+'</small><span>?</span></button>';}).join('')+
    '<button type="button" class="btn btn--small btn--primary" data-pr="reveal">'+icon('check')+'Reveal</button></span><span class="lab__score" aria-live="polite"></span></div>';
  if(spec.cases)h+='<div class="lab__cases"><p class="lab__h">Cases</p><div class="lab__chips" role="group" aria-label="Cases">'+
    spec.cases.map(function(c,k){return '<button type="button" class="lab__chip" data-case="'+k+'" aria-pressed="false">'+esc(c.name)+'</button>';}).join('')+'</div><p class="lab__note" aria-live="polite"></p></div>';
  var bodyHtml=h;
  var tbl=spec.table;
  if(tbl){bodyHtml+='<details class="lab__all"'+(tbl.open?' open':'')+'><summary>'+icon('layers')+(tbl.title||'Show all cases')+icon('chevron-down','chev')+'</summary><div class="table-wrap" role="region" tabindex="0" aria-label="'+esc(tbl.title||'All cases')+'"><table class="table table--truth lab__table"></table></div></details>';}
  var box=document.createElement('div');box.className='lab__body';box.innerHTML=bodyHtml;el.appendChild(box);
  NG.hydrate(box);
  var read=$('.lab__read',box),note=$('.lab__note',box);

  function sigs(){var s=model(v),k;for(k in v){if(Object.prototype.hasOwnProperty.call(v,k)&&!(k in s))s[k]=v[k];}
    ins.forEach(function(p){if(p.kind==='word')for(var i=0;i<p.bits;i++)s[p.id+i]=bit(v[p.id],i);});return s;}
  function hidden(){var hd={};if(predictOn&&!revealed)pred.forEach(function(k){hd[k]=1;});
    if(spec.steps&&stepI<spec.steps.length-1){for(var j=stepI+1;j<spec.steps.length;j++)spec.steps[j].sig.forEach(function(k){hd[k]=hd[k]||2;});}return hd;}
  function show(s,hd,k,f){if(hd[k]===1)return '?';if(hd[k]===2)return '·';return fmt(s[k],f);}
  function fill(tpl,s,hd){return esc(tpl).replace(/\{([A-Za-z0-9_]+)(?::([a-z0-9]+))?\}/g,function(_,k,f){return valHtml(show(s,hd,k,f));});}
  function render(){
    var s=sigs(),hd=hidden();
    /* bench */
    ins.forEach(function(p){
      if(p.kind==='word'){$$('.lab__bit[data-in="'+p.id+'"]',box).forEach(function(b){var on=bit(v[p.id],+b.getAttribute('data-i'));b.setAttribute('aria-pressed',String(!!on));$('span',b).textContent=on;});
        var d=$('[data-dec="'+p.id+'"]',box);d.textContent='= '+v[p.id]+(p.signed?' (signed '+sgn(v[p.id],p.bits)+')':'');}
      else if(p.kind==='digit'){$('[data-num="'+p.id+'"]',box).textContent=p.plain?String(v[p.id]):v[p.id]+' = '+bin(v[p.id],4);}
      else if(p.kind==='choice'){$$('.lab__opt[data-in="'+p.id+'"]',box).forEach(function(b){b.setAttribute('aria-checked',String(+b.getAttribute('data-v')===v[p.id]));});}
      else if(p.kind==='fn'){$$('.lab__cell[data-in="'+p.id+'"]',box).forEach(function(b){var x=v[p.id][+b.getAttribute('data-k')];$('span',b).textContent=x;b.classList.toggle('is-1',x===1);b.classList.toggle('is-x',x==='X');
        b.setAttribute('aria-label',(p.cell==null?'m':p.cell)+(+b.getAttribute('data-k')+(p.cell1?1:0))+' = '+(x==='X'?'don\'t care':x)+', press to change');});}
      else{var b=$('.lab__sw[data-in="'+p.id+'"]',box);b.setAttribute('aria-pressed',String(!!v[p.id]));$('.lab__swv',b).textContent=v[p.id];
        b.setAttribute('aria-label',(p.label||p.id)+' = '+v[p.id]);}
    });
    /* figure */
    if(fig){$$('[data-sig]',fig).forEach(function(w){var k=w.getAttribute('data-sig');w.classList.toggle('is-live',!hd[k]&&s[k]===1);w.classList.toggle('is-unknown',!!hd[k]);});
      $$('[data-val]',fig).forEach(function(t){var k=t.getAttribute('data-val');t.textContent=(t.getAttribute('data-pre')||'')+show(s,hd,k,t.getAttribute('data-fmt'));});}
    $$('[data-val]',el).forEach(function(t){if(fig&&fig.contains(t))return;var k=t.getAttribute('data-val');t.textContent=(t.getAttribute('data-pre')||'')+show(s,hd,k,t.getAttribute('data-fmt'));});
    /* readout */
    read.innerHTML=(spec.read||[]).map(function(t){return '<p class="lab__line">'+fill(t,s,hd)+'</p>';}).join('');
    if(spec.steps){var st=spec.steps[stepI];$('.lab__stage',box).textContent='Stage '+(stepI+1)+' of '+spec.steps.length+': '+st.label;
      $('[data-st="prev"]',box).disabled=stepI===0;$('[data-st="next"]',box).disabled=stepI===spec.steps.length-1;}
    /* cases */
    if(spec.cases){$$('.lab__chip',box).forEach(function(c){var cs=spec.cases[+c.getAttribute('data-case')].set||{};var on=Object.keys(cs).every(function(k){return JSON.stringify(cs[k])===JSON.stringify(v[k]);});c.setAttribute('aria-pressed',String(on));});}
    /* table */
    if(tbl)$$('tbody tr',box).forEach(function(tr){var set=JSON.parse(tr.getAttribute('data-set'));var on=Object.keys(set).every(function(k){return JSON.stringify(set[k])===JSON.stringify(v[k]);});tr.classList.toggle('is-current',on);});
    if(predictOn&&!revealed){$$('.lab__guess',box).forEach(function(g){$('span',g).textContent=guess[g.getAttribute('data-g')]===undefined?'?':guess[g.getAttribute('data-g')];g.classList.remove('is-right','is-wrong');});}
  }
  function newRound(){if(!predictOn)return;revealed=false;guess={};$$('.lab__guess',box).forEach(function(g){g.classList.remove('is-right','is-wrong');g.removeAttribute('aria-label');});}
  function changed(){newRound();if(spec.steps&&spec.settle!=='keep')stepI=spec.steps.length-1;render();}
  /* tables */
  function buildTable(){var t=$('.lab__table',box);if(!t)return;var rows=[],cols=tbl.cols||[];
    if(tbl.type==='cases')rows=spec.cases.map(function(c){return {set:c.set,label:c.name};});
    else if(tbl.rows)rows=tbl.rows;
    else{var bitsIn=tbl.in||ins.filter(function(p){return !p.kind;}).map(function(p){return p.id;});var nb=bitsIn.length;
      for(var m=0;m<(1<<nb);m++){var set={};bitsIn.forEach(function(k,j){set[k]=bit(m,nb-1-j);});rows.push({set:set,label:String(m)});}}
    var save=JSON.stringify(v);
    var head='<thead><tr><th scope="col">'+esc(tbl.key||'m')+'</th>'+cols.map(function(c,k){return '<th scope="col"'+(c.sep?' class="sep"':'')+'>'+esc(c.h||c.k)+'</th>';}).join('')+'</tr></thead><tbody>';
    rows.forEach(function(row){var keep=JSON.parse(save);Object.keys(row.set).forEach(function(k){keep[k]=row.set[k];});var sv=v;v=keep;var s=sigs();v=sv;
      head+='<tr data-set="'+esc(JSON.stringify(row.set))+'"><th scope="row"><button type="button" class="lab__rowbtn" aria-label="Set inputs to row '+esc(row.label)+'">'+esc(row.label)+'</button></th>'+
        cols.map(function(c){var x=fmt(s[c.k],c.f);return '<td role="cell" data-label="'+esc(c.h||c.k)+'" class="'+(c.sep?'sep ':'')+(x==='1'?'is-1':'')+(x==='X'?' is-x':'')+'">'+esc(x)+'</td>';}).join('')+'</tr>';});
    t.innerHTML=head+'</tbody>';}
  buildTable();
  /* events */
  box.addEventListener('click',function(e){
    var b=e.target.closest('button');if(!b||!box.contains(b))return;
    var key=b.getAttribute('data-in');
    if(b.classList.contains('lab__sw')){v[key]=1-v[key];changed();return;}
    if(b.classList.contains('lab__bit')){v[key]=v[key]^(1<<+b.getAttribute('data-i'));changed();return;}
    if(b.classList.contains('lab__step')){var p=ins.filter(function(x){return x.id===key;})[0];var nv=v[key]+(+b.getAttribute('data-d'));if(nv<(p.min||0)||nv>(p.max==null?9:p.max))return;v[key]=nv;changed();return;}
    if(b.classList.contains('lab__opt')){v[key]=+b.getAttribute('data-v');buildTable();changed();return;}
    if(b.classList.contains('lab__cell')){var pp=ins.filter(function(x){return x.id===key;})[0],k=+b.getAttribute('data-k'),x=v[key][k];
      v[key][k]=x===0?1:(x===1?(pp.x?'X':0):0);buildTable();changed();return;}
    if(b.hasAttribute('data-case')){var c=spec.cases[+b.getAttribute('data-case')];Object.keys(c.set||{}).forEach(function(k){v[k]=Array.isArray(c.set[k])?c.set[k].slice():c.set[k];});
      note.textContent=c.note||'';buildTable();changed();if(c.stage!=null&&spec.steps){stepI=c.stage;render();}return;}
    if(b.classList.contains('lab__rowbtn')){var set=JSON.parse(b.closest('tr').getAttribute('data-set'));Object.keys(set).forEach(function(k){v[k]=set[k];});changed();return;}
    var st=b.getAttribute('data-st');if(st){if(st==='prev')stepI=Math.max(0,stepI-1);else if(st==='next')stepI=Math.min(spec.steps.length-1,stepI+1);else stepI=0;render();return;}
    var pr=b.getAttribute('data-pr');
    if(pr==='mode'){predictOn=!predictOn;b.setAttribute('aria-pressed',String(predictOn));$('.lab__guesses',box).hidden=!predictOn;revealed=false;guess={};
      $('.lab__score',box).textContent=predictOn?'Set your guesses, then reveal.':'';render();return;}
    if(pr==='reveal'){if(revealed)return;var s=sigs(),right=0;revealed=true;
      $$('.lab__guess',box).forEach(function(g){var k=g.getAttribute('data-g'),ok=String(guess[k])===String(s[k]);if(ok)right++;g.classList.toggle('is-right',ok);g.classList.toggle('is-wrong',!ok);
        $('span',g).textContent=fmt(s[k]);g.setAttribute('aria-label',k+': you said '+(guess[k]===undefined?'nothing':guess[k])+', answer '+s[k]+(ok?', right':', wrong'));});
      score.right+=right;score.total+=pred.length;$('.lab__score',box).textContent=right+' of '+pred.length+' right. Session: '+score.right+' of '+score.total+'.';render();return;}
    var g=b.getAttribute('data-g');if(g&&!revealed){var cur=guess[g];guess[g]=cur===undefined?0:(cur===0?1:(cur===1&&spec.predictX?'X':0));render();}
  });
  /* the lesson engine drives the lab through this: set inputs, pick a settle stage, read signals, hear about learner changes */
  var api=el._lab={stages:spec.steps?spec.steps.length:0,onchange:null,sigs:sigs,
    set:function(o,stage){Object.keys(o||{}).forEach(function(k){v[k]=Array.isArray(o[k])?o[k].slice():o[k];});newRound();
      if(spec.steps)stepI=stage==null?spec.steps.length-1:Math.max(0,Math.min(spec.steps.length-1,stage));buildTable();render();},
    stage:function(n){if(!spec.steps)return;stepI=Math.max(0,Math.min(spec.steps.length-1,n));render();}};
  box.addEventListener('click',function(e){var b=e.target.closest('button');if(!b||!api.onchange)return;
    if(b.matches('.lab__sw,.lab__bit,.lab__step,.lab__opt,.lab__cell,.lab__rowbtn,[data-case]'))api.onchange(sigs(),b);});
  render();
}

/* ---------- worked-example calculator: editable inputs, every step visible ---------- */
function initCalc(el){
  if(el._ng)return;el._ng=1;var gen=C[el.getAttribute('data-calc')];if(!gen)return;
  var p={};try{p=JSON.parse($('script[type="application/json"]',el).textContent);}catch(e){}
  var uid='calc'+(++labN);
  var f='<div class="calc__in" role="group" aria-label="Inputs you can change">'+gen.fields.map(function(fd){var idf=uid+'-'+fd.id;
    if(fd.type==='choice')return '<label class="calc__f" for="'+idf+'"><span>'+esc(fd.label)+'</span><select id="'+idf+'" data-f="'+fd.id+'">'+fd.options.map(function(o){return '<option value="'+o[0]+'">'+esc(o[1])+'</option>';}).join('')+'</select></label>';
    if(fd.type==='bit')return '<label class="calc__f" for="'+idf+'"><span>'+esc(fd.label)+'</span><select id="'+idf+'" data-f="'+fd.id+'"><option>0</option><option>1</option></select></label>';
    return '<label class="calc__f" for="'+idf+'"><span>'+esc(fd.label)+'</span><input id="'+idf+'" data-f="'+fd.id+'" type="text" inputmode="'+(fd.type==='list'||fd.type==='text'?'text':'numeric')+'" autocomplete="off" spellcheck="false"></label>';}).join('')+'</div>';
  el.innerHTML='<p class="example__q" aria-live="polite"></p>'+f+
    '<div class="btn-row"><button type="button" class="btn btn--small" data-cover aria-pressed="false">'+icon('eye')+'Cover the answers</button></div>'+
    '<p class="calc__err" role="alert" hidden></p><ol class="calc__steps"></ol><p class="calc__ans"></p><p class="example__check calc__check"></p><div class="calc__extra"></div>';
  NG.hydrate(el);
  gen.fields.forEach(function(fd){var inp=$('[data-f="'+fd.id+'"]',el);if(p[fd.id]!=null)inp.value=String(p[fd.id]);});
  var covered=false;
  function read(){var o={};gen.fields.forEach(function(fd){o[fd.id]=$('[data-f="'+fd.id+'"]',el).value;});return o;}
  if(el.hasAttribute('data-fixed'))$('.calc__in',el).hidden=true;
  var api=el._calc={res:null,q:'',onchange:null,shown:-1,
    reveal:function(n){api.shown=n;$$('.calc__step',el).forEach(function(li,k){li.classList.toggle('is-ahead',n>-1&&k>=n);li.classList.toggle('is-current',n>-1&&k===n-1);});
      var all=n<0||!api.res||n>=api.res.steps.length;$('.calc__ans',el).hidden=!all;$('.calc__check',el).hidden=!all;},
    set:function(o){Object.keys(o).forEach(function(k){var inp=$('[data-f="'+k+'"]',el);if(inp)inp.value=String(o[k]);});run();}};
  function run(){var q=read(),err=$('.calc__err',el),res;
    try{res=gen.run(q);}catch(e){res={error:'Those inputs do not work here.'};}
    if(res.error){err.hidden=false;err.textContent=res.error;api.res=null;return;}
    err.hidden=true;api.res=res;api.q=gen.q(q);$('.example__q',el).textContent=api.q;
    $('.calc__steps',el).innerHTML=res.steps.map(function(s){return '<li class="calc__step"><span class="calc__label">'+esc(s[0])+'</span><span class="calc__work">'+s[1]+'</span></li>';}).join('');
    api.reveal(api.shown);
    $('.calc__ans',el).innerHTML='<b>Answer:</b> '+esc(res.answer);
    $('.calc__check',el).innerHTML='<b>Check by a second method:</b> '+esc(res.check);
    var ex=$('.calc__extra',el);ex.innerHTML='';
    if(res.table){var n=res.table.n,t=res.table.t,rows='';for(var m=0;m<(1<<n);m++){var k=ones(m);rows+='<tr><td>'+m+'</td><td>'+bin(m,n)+'</td><td>'+k+'</td><td class="sep'+(k>=t?' is-1':'')+'">'+(k>=t?1:0)+'</td></tr>';}
      ex.innerHTML='<details class="note"><summary>Full truth table ('+(1<<n)+' rows)'+icon('chevron-down','chev')+'</summary><div class="note__body"><div class="table-wrap" tabindex="0" role="region" aria-label="Truth table"><table class="table table--truth"><thead><tr><th scope="col">m</th><th scope="col">Inputs</th><th scope="col">1s</th><th scope="col" class="sep">Y</th></tr></thead><tbody>'+rows+'</tbody></table></div></div></details>';NG.hydrate(ex);}
    cover();}
  function cover(){$$('.calc__res',el).forEach(function(x){x.classList.toggle('is-covered',covered);if(covered){x.tabIndex=0;x.setAttribute('role','button');x.setAttribute('aria-label','Hidden answer, press to show');}else{x.removeAttribute('tabindex');x.removeAttribute('role');x.removeAttribute('aria-label');}});
    $('.calc__ans',el).classList.toggle('is-covered',covered);}
  function told(){if(api.onchange)api.onchange(api.res,read());}
  el.addEventListener('input',function(e){if(e.target.matches('input[data-f]')){run();told();}});
  el.addEventListener('change',function(e){if(e.target.matches('select[data-f]')){run();told();}});
  el.addEventListener('click',function(e){var c=e.target.closest('[data-cover]');if(c){covered=!covered;c.setAttribute('aria-pressed',String(covered));cover();return;}
    var x=e.target.closest('.is-covered');if(x){x.classList.remove('is-covered');x.removeAttribute('role');x.removeAttribute('tabindex');x.removeAttribute('aria-label');}});
  el.addEventListener('keydown',function(e){var x=e.target.closest&&e.target.closest('.calc__res.is-covered');if(x&&(e.key==='Enter'||e.key===' ')){e.preventDefault();x.click();}});
  run();
}

/* ---------- side tips: each tied to something on screen ---------- */
var TIP={speed:['Speed hack','zap'],trap:['Trap','triangle-alert'],hook:['Memory hook','brain'],insight:['Exam insight','gem'],trick:['Trick','lightbulb'],connects:['Connects to','network']};
NG.TIP=TIP;
function initTip(t){
  if(t._ng)return;t._ng=1;var k=t.getAttribute('data-tag'),m=TIP[k]||['Tip','lightbulb'];
  if(!$('.tip__tag',t))t.insertAdjacentHTML('afterbegin','<p class="tip__tag">'+icon(m[1])+esc(m[0])+'</p>');
  NG.hydrate(t);t.tabIndex=0;
  var tgt=t.getAttribute('data-for');
  function on(x){var el=tgt&&document.getElementById(tgt);if(el)el.classList.toggle('is-tipped',x);}
  t.addEventListener('mouseenter',function(){on(true);});t.addEventListener('mouseleave',function(){on(false);});
  t.addEventListener('focus',function(){on(true);});t.addEventListener('blur',function(){on(false);});
}

/* ---------- jargon on tap or hover ---------- */
var pop,popFor=null;
function initDfn(d){
  if(d._ng)return;d._ng=1;d.tabIndex=0;d.setAttribute('role','button');d.setAttribute('aria-expanded','false');
  d.setAttribute('aria-label',d.textContent+': show definition');
  function open(){if(!pop){pop=document.createElement('div');pop.className='dfn-pop';pop.setAttribute('role','tooltip');pop.id='dfn-pop';document.body.appendChild(pop);}
    popFor=d;pop.innerHTML='<b>'+esc(d.textContent)+'</b> '+esc(d.getAttribute('data-def'));pop.hidden=false;d.setAttribute('aria-expanded','true');d.setAttribute('aria-describedby','dfn-pop');
    var r=d.getBoundingClientRect(),w=Math.min(300,window.innerWidth-24);pop.style.width=w+'px';
    var left=Math.max(12,Math.min(window.innerWidth-w-12,r.left+r.width/2-w/2));pop.style.left=(left+window.pageXOffset)+'px';
    pop.style.top=(r.bottom+window.pageYOffset+8)+'px';}
  function close(){if(pop&&popFor===d){pop.hidden=true;popFor=null;}d.setAttribute('aria-expanded','false');d.removeAttribute('aria-describedby');}
  d.addEventListener('mouseenter',open);d.addEventListener('mouseleave',close);d.addEventListener('focus',open);d.addEventListener('blur',close);
  d.addEventListener('click',function(e){e.preventDefault();if(popFor===d&&pop&&!pop.hidden)close();else open();});
  d.addEventListener('keydown',function(e){if(e.key==='Escape')close();if(e.key==='Enter'||e.key===' '){e.preventDefault();if(popFor===d)close();else open();}});
}

/* ---------- review: every rule card and tip, collected and filterable ---------- */
function sceneOf(el){var s=el.closest('.section');return s?{id:s.id,label:s.getAttribute('data-label')||s.id}:{id:'',label:''};}
function initReviewRules(box){
  if(box._ng)return;box._ng=1;
  var cards=$$('.section--learn .rulecard');
  cards.forEach(function(c){var sc=sceneOf(c);var clone=c.cloneNode(true);$$('[id]',clone).forEach(function(x){x.removeAttribute('id');});
    clone.classList.add('rulecard--review');var a=document.createElement('a');a.className='rulecard__from';a.href='#'+sc.id;a.innerHTML=icon('chevron-right')+'Open scene: '+esc(sc.label);clone.appendChild(a);box.appendChild(clone);});
  NG.hydrate(box);
}
function initReviewTips(box){
  if(box._ng)return;box._ng=1;
  var tips=$$('.section--learn .tip');
  var chips='<div class="review__filters" role="group" aria-label="Filter tips"><button type="button" class="lab__chip" data-tf="" aria-pressed="true">All ('+tips.length+')</button>'+
    Object.keys(TIP).map(function(k){var n=tips.filter(function(t){return t.getAttribute('data-tag')===k;}).length;return n?'<button type="button" class="lab__chip" data-tf="'+k+'" aria-pressed="false">'+esc(TIP[k][0])+' ('+n+')</button>':'';}).join('')+'</div>';
  var list='<ul class="review__tips">'+tips.map(function(t){var sc=sceneOf(t);var k=t.getAttribute('data-tag');var body=$$('p:not(.tip__tag)',t).map(function(p){return p.innerHTML;}).join(' ');
    return '<li class="tip tip--review" data-tag="'+k+'"><p class="tip__tag">'+icon((TIP[k]||['',''])[1])+esc((TIP[k]||['Tip'])[0])+'</p><p>'+body+'</p><a class="rulecard__from" href="#'+sc.id+'">'+esc(sc.label)+'</a></li>';}).join('')+'</ul>';
  box.innerHTML=chips+list;NG.hydrate(box);
  box.addEventListener('click',function(e){var b=e.target.closest('[data-tf]');if(!b)return;var k=b.getAttribute('data-tf');
    $$('[data-tf]',box).forEach(function(x){x.setAttribute('aria-pressed',String(x===b));});
    $$('.review__tips>li',box).forEach(function(li){li.hidden=!!k&&li.getAttribute('data-tag')!==k;});NG.announce&&NG.announce((k?TIP[k][0]:'All')+' tips shown');});
}

NG.hydrateExtra=(NG.hydrateExtra||[]).concat([function(root){
  $$('[data-lab]',root).forEach(initLab);
  $$('[data-calc]',root).forEach(initCalc);
  $$('.tip[data-tag]:not(.tip--review)',root).forEach(initTip);
  $$('dfn[data-def]',root).forEach(initDfn);
  $$('[data-review-rules]',root).forEach(initReviewRules);
  $$('[data-review-tips]',root).forEach(initReviewTips);
}]);
})();
