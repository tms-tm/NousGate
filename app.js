/* =====================================================================
   NousGate shell + component behaviour (no build step, no dependencies)
   Loaded in <head> without defer so theme and calm mode apply before
   first paint. Everything that touches the DOM waits for DOMContentLoaded.
   ===================================================================== */
(function(){
'use strict';
var doc=document.documentElement;
doc.classList.add('js');
var NG=window.NG={};
var ROOT=doc.getAttribute('data-root')||'';

/* ---------- storage (always try/catch: the site must work with storage blocked or empty) ---------- */
var KEY='nousgate:v1';
var store={theme:null,calm:null,done:{},quiz:{},last:null};
try{
  var raw=window.localStorage.getItem(KEY);
  if(raw){var saved=JSON.parse(raw);if(saved&&typeof saved==='object'){for(var k in saved){if(Object.prototype.hasOwnProperty.call(saved,k))store[k]=saved[k];}}}
}catch(e){}
if(!store.done||typeof store.done!=='object')store.done={};
if(!store.quiz||typeof store.quiz!=='object')store.quiz={};
function save(){try{window.localStorage.setItem(KEY,JSON.stringify(store));}catch(e){}}
NG.store=store;NG.save=save;

/* ---------- theme + calm motion (applied immediately) ---------- */
var mqLight=window.matchMedia?window.matchMedia('(prefers-color-scheme: light)'):{matches:false};
var mqReduce=window.matchMedia?window.matchMedia('(prefers-reduced-motion: reduce)'):{matches:false};
/* the indigo night lab is the default; the day lab is one tap away and remembered */
function theme(){return store.theme==='light'||store.theme==='dark'?store.theme:'dark';}
function applyTheme(){doc.setAttribute('data-theme',theme());}
function isCalm(){return (store.calm===true||store.calm===false)?store.calm:!!mqReduce.matches;}
function applyCalm(){doc.classList.toggle('calm',isCalm());}
applyTheme();applyCalm();
NG.isCalm=isCalm;

/* ---------- registry ---------- */
NG.MODULES=[
  {id:'m1',num:'1',title:'Basic of Computer Structure',desc:'Von Neumann, CPU registers, buses, memory hierarchy, RAM and ROM.',file:'modules/m1.html',ready:true},
  {id:'m2',num:'2',title:'Number Systems',desc:'Bases, complements, overflow, BCD, Gray, Excess-3, Hamming code.',file:'modules/m2.html',ready:true},
  {id:'m3',num:'3',title:'Boolean Algebra',desc:'Laws, duality, De Morgan, consensus, algebraic simplification.',file:'modules/m3.html',ready:true},
  {id:'m4',num:'4',title:'Function Simplification',desc:'Minterms, maxterms, K-maps, prime implicants, don\'t-cares.',file:'modules/m4.html',ready:true},
  {id:'m5',num:'5',title:'Basic Logic Gates',desc:'Gate symbols, NAND and NOR universality, bubble pushing.',file:'modules/m5.html',ready:true},
  {id:'m6a',num:'6A',title:'Combinational Circuits',desc:'Adders, subtractors, MUX, DEMUX, decoders, encoders.',file:'modules/m6a.html',ready:true,layout:4},
  {id:'m6b',num:'6B',title:'Sequential Circuits',desc:'Latches, flip-flops, timing diagrams, counters.',file:'modules/m6b.html',ready:true,layout:4},
  {id:'m7',num:'7',title:'Addressing Modes',desc:'Effective address, memory accesses, pointer chains.',file:'modules/m7.html',ready:true},
  {id:'m8',num:'8',title:'Assembly Language',desc:'Fetch-decode-execute, x86 instructions, flags, tracing.',file:'modules/m8.html',ready:true}
];
NG.SECTIONS=[
  {key:'concept',title:'Concept first',icon:'book-open'},
  {key:'notes',title:'Full notes and formulas',icon:'file-text'},
  {key:'examples',title:'Worked examples',icon:'wrench'},
  {key:'pitfalls',title:'Pitfalls and exam traps',icon:'triangle-alert'},
  {key:'hacks',title:'MCQ speed hacks',icon:'zap'},
  {key:'relations',title:'Relations map',icon:'network'},
  {key:'memory',title:'Memory toolkit',icon:'brain'},
  {key:'insights',title:'High-value insights',icon:'gem'},
  {key:'outbox',title:'Out-of-the-box thinking',icon:'lightbulb'},
  {key:'quiz',title:'MCQ bank and practice',icon:'shuffle'}
];
/* the 4-section layout (piloted on 6A): a teacher-led Lesson (many concepts on one page), then examples, practice, review */
NG.SECTIONS4=[
  {key:'lesson',title:'Lesson',icon:'book-open'},
  {key:'examples',title:'Worked examples',icon:'wrench'},
  {key:'practice',title:'Practice',icon:'shuffle'},
  {key:'review',title:'Review',icon:'brain'}
];
function moduleById(id){for(var i=0;i<NG.MODULES.length;i++){if(NG.MODULES[i].id===id)return NG.MODULES[i];}return null;}
function sectionsFor(mod){var m=moduleById(mod);return m&&m.layout===4?NG.SECTIONS4:NG.SECTIONS;}
function sectionMeta(key){var all=NG.SECTIONS.concat(NG.SECTIONS4);for(var i=0;i<all.length;i++){if(all[i].key===key)return all[i];}return null;}

/* ---------- icons (24px grid, 2.1 stroke, drawn for this project) ---------- */
var ICONS={
  'book-open':'<path d="M2.5 5.5C5.5 4 9 4.2 12 6.5v13c-3-2.2-6.5-2.4-9.5-1z"/><path d="M21.5 5.5C18.5 4 15 4.2 12 6.5v13c3-2.2 6.5-2.4 9.5-1z"/>',
  'file-text':'<path d="M6 2.5h8.5L19 7v14.5H6z"/><path d="M14 2.5V7h5"/><path d="M9 11.5h7M9 15h7M9 18.5h4.5"/>',
  'wrench':'<path d="M15 3a5 5 0 0 0-4.6 7l-6.8 6.8a2 2 0 0 0 2.8 2.8l6.8-6.8a5 5 0 0 0 7.3-4.3l-3 1-2.5-2.5 1-3z"/>',
  'triangle-alert':'<path d="M12 3.2 2.5 20h19z"/><path d="M12 9.5v5"/><path d="M12 17.3v.2"/>',
  'zap':'<path d="M13.5 2.5 4.5 13.5h6.5l-1 8 9.5-11.5h-6.5z"/>',
  'network':'<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="19" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M12 7.5V12M12 12l-5.3 5M12 12l5.3 5"/>',
  'brain':'<path d="M9.5 4.6a3 3 0 0 0-5 2.2 3 3 0 0 0-1.3 5 3 3 0 0 0 1.8 4.7 3 3 0 0 0 4.5 3z"/><path d="M14.5 4.6a3 3 0 0 1 5 2.2 3 3 0 0 1 1.3 5 3 3 0 0 1-1.8 4.7 3 3 0 0 1-4.5 3z"/><path d="M9.5 4.6a2.5 2.5 0 0 1 5 0M9.5 11h-2M14.5 11h2"/>',
  'gem':'<path d="M6.5 3.5h11l4 5.5L12 21 2.5 9z"/><path d="M2.5 9h19M9 3.5 7.5 9 12 21l4.5-12L15 3.5"/>',
  'lightbulb':'<path d="M9 18h6M10 21.5h4"/><path d="M12 2.5a6.5 6.5 0 0 0-4 11.6c.7.6 1 1.4 1 2.4V18h6v-1.5c0-1 .3-1.8 1-2.4a6.5 6.5 0 0 0-4-11.6z"/>',
  'shuffle':'<path d="M2.5 6.5H6c2 0 3.2.9 4.3 2.4l3.4 6.2c1.1 1.5 2.3 2.4 4.3 2.4h3.5"/><path d="M2.5 17.5H6c1.5 0 2.5-.5 3.4-1.4M14.6 7.9c.9-.9 1.9-1.4 3.4-1.4h3.5"/><path d="m18.5 3.5 3 3-3 3M18.5 14.5l3 3-3 3"/>',
  'menu':'<path d="M3.5 6.5h17M3.5 12h17M3.5 17.5h17"/>',
  'map':'<path d="M2.5 6 9 3l6 3 6.5-3v15L15 21l-6-3-6.5 3z"/><path d="M9 3v15M15 6v15"/>',
  'home':'<path d="M3 11 12 3.5 21 11"/><path d="M5.5 9.5v11h13v-11"/><path d="M10 20.5v-6h4v6"/>',
  'chevron-left':'<path d="M15 5l-7 7 7 7"/>',
  'chevron-right':'<path d="m9 5 7 7-7 7"/>',
  'chevron-down':'<path d="m5 9 7 7 7-7"/>',
  'arrow-up':'<path d="M12 20V4M5 11l7-7 7 7"/>',
  'check':'<path d="M4 12.5 9.5 18 20 6.5"/>',
  'cross':'<path d="M6 6l12 12M18 6 6 18"/>',
  'lock':'<rect x="4.5" y="10.5" width="15" height="11" rx="2"/><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5"/><path d="M12 15v2.5"/>',
  'unlock':'<rect x="4.5" y="10.5" width="15" height="11" rx="2"/><path d="M8 10.5V7a4 4 0 0 1 7.7-1.5"/><path d="M12 15v2.5"/>',
  'star':'<path d="m12 2.8 2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z"/>',
  'play':'<path d="M7 4.5v15l12.5-7.5z"/>',
  'pause':'<path d="M7 4.5h3.5v15H7zM13.5 4.5H17v15h-3.5z"/>',
  'step-forward':'<path d="M5 5v14l10-7z"/><path d="M19 5v14"/>',
  'step-back':'<path d="M19 5v14L9 12z"/><path d="M5 5v14"/>',
  'reset':'<path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1"/><path d="M3.5 3.5v5h5"/>',
  'sun':'<circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/>',
  'moon':'<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>',
  'wind':'<path d="M3 8.5h11a3 3 0 1 0-3-3"/><path d="M3 12.5h16a3 3 0 1 1-3 3"/><path d="M3 16.5h7"/>',
  'printer':'<path d="M6.5 9V3h11v6"/><path d="M6.5 17.5h-3V9h17v8.5h-3"/><path d="M6.5 14h11v7.5h-11z"/>',
  'expand':'<path d="M12 3v7M8.5 6.5 12 3l3.5 3.5M12 21v-7M8.5 17.5 12 21l3.5-3.5M4 12h16"/>',
  'collapse':'<path d="M12 3v7M8.5 6.5 12 10l3.5-3.5M12 21v-7M8.5 17.5 12 14l3.5 3.5M4 12h16"/>',
  'search-check':'<circle cx="10.5" cy="10.5" r="7"/><path d="m21 21-5.5-5.5"/><path d="m7.5 10.5 2 2 3.5-3.5"/>',
  'sword':'<path d="M14.5 3.5h6v6L10 20l-3-3z"/><path d="m5 15 4 4M3.5 20.5 6 18"/>',
  'flask':'<path d="M9.5 2.5h5M10 2.5v6L4.5 19a2 2 0 0 0 1.8 2.5h11.4a2 2 0 0 0 1.8-2.5L14 8.5v-6"/><path d="M7 15h10"/>',
  'door':'<path d="M3 21.5h18"/><path d="M6 21.5V3h9v18.5"/><path d="M15 5l4 1.5v15"/><path d="M11.5 12.5v.5"/>',
  'heart':'<path d="M12 20.5s-8.5-5-8.5-11A4.8 4.8 0 0 1 12 6.8a4.8 4.8 0 0 1 8.5 2.7c0 6-8.5 11-8.5 11z"/>',
  'trophy':'<path d="M7.5 3.5h9v5a4.5 4.5 0 0 1-9 0z"/><path d="M7.5 5.5h-4a4 4 0 0 0 4 4.5M16.5 5.5h4a4 4 0 0 1-4 4.5"/><path d="M12 13v4M8 21h8M9.5 17h5v4h-5z"/>',
  'eye':'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  'help':'<circle cx="12" cy="12" r="9.5"/><path d="M9.3 9.2a2.8 2.8 0 1 1 3.9 2.6c-.8.4-1.2 1-1.2 1.9"/><path d="M12 17v.3"/>',
  'layers':'<path d="M12 3 2.5 8 12 13l9.5-5z"/><path d="m2.5 12.5 9.5 5 9.5-5M2.5 16.5l9.5 5 9.5-5"/>',
  'palette':'<path d="M12 2.5a9.5 9.5 0 1 0 0 19c1.3 0 2-.8 2-1.9 0-.6-.3-1-.6-1.4-.3-.4-.6-.8-.6-1.4 0-1.1.9-1.8 2-1.8h2.3a4.4 4.4 0 0 0 4.4-4.4c0-4.5-4.2-8.1-9.5-8.1z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7" r="1"/>',
  'cpu':'<rect x="6" y="6" width="12" height="12" rx="1.5"/><path d="M9.5 9.5h5v5h-5zM9 2.5V6M15 2.5V6M9 18v3.5M15 18v3.5M2.5 9H6M2.5 15H6M18 9h3.5M18 15h3.5"/>'
};
NG.ICON_NAMES=Object.keys(ICONS);
function icon(name,cls,label){
  var d=ICONS[name];if(!d)return '';
  var a=label?' role="img" aria-label="'+esc(label)+'"':' aria-hidden="true" focusable="false"';
  return '<svg class="icon'+(cls?' '+cls:'')+'" viewBox="0 0 24 24"'+a+'>'+d+'</svg>';
}
NG.icon=icon;

/* ---------- paper-cut art: every figure is drawn once, then stacked as drop, rim edge, white rim and art ---------- */
var INK='#1b1d3a';
function cut(fig,under){
  return (under||'')+
    '<g class="cut-drop" transform="translate(3 6)">'+fig+'</g>'+
    '<g class="cut-edge">'+fig+'</g>'+
    '<g class="cut-rim">'+fig+'</g>'+fig;
}
NG.cut=cut;
function sw(w){return ' stroke="'+INK+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round"';}
function glove(x,y,r){r=r||8.5;
  /* a mitten: flat white card with a hard grey shade on the lower side */
  return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#fff"/>'+
    '<path d="M'+(x+r*.985).toFixed(1)+' '+(y+r*.17).toFixed(1)+'A'+r+' '+r+' 0 0 1 '+(x-r*.5).toFixed(1)+' '+(y+r*.866).toFixed(1)+
      'Q'+(x+r*.15).toFixed(1)+' '+(y+r*.45).toFixed(1)+' '+(x+r*.985).toFixed(1)+' '+(y+r*.17).toFixed(1)+'z" fill="#c9c6dc"/>'+
    '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="none"'+sw(3)+'/>';}
/* a pointing mitten: the round mitten with one finger out, angled up and to the right */
function pointer(x,y){return '<path d="M'+(x-3)+' '+(y+2)+'l10-11" fill="none"'+sw(9.5)+'/><path d="M'+(x-3)+' '+(y+2)+'l10-11" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/>'+glove(x-4,y+6,8);}
function arm(d){return '<path d="'+d+'" fill="none"'+sw(4.5)+'/>';}
function star5(cx,cy,r,fill,rot){var p=[];for(var i=0;i<10;i++){var a=Math.PI*i/5-Math.PI/2+(rot||0);var rr=i%2?r*.48:r;p.push((cx+Math.cos(a)*rr).toFixed(1)+','+(cy+Math.sin(a)*rr).toFixed(1));}
  return '<polygon points="'+p.join(' ')+'" fill="'+fill+'"'+sw(2.5)+'/>';}

/* Bit: a gold DIP chip with a screen face and a status-LED antenna (original character), 4 poses.
   Drawn like a hand-inked paper cutout: a hand-cut body, one hard cel shade with hatching,
   heavier ink on the shadow side and a small displacement filter so lines wobble like a pen.
   The face is a dark display: eyes and mouth are glowing pixels (class bit-glow), and the
   antenna LED shows the mood (cyan idle, lilac thinking, magenta celebrating, grey confused). */
var BIT_BODY='M50 51C70 48 92 49 104 53C111 56 112 64 112 74L113 108C113 121 106 128 92 128L48 129C36 129 29 122 29 110L30 72C30 60 36 52 50 51Z';
var BIT_SEED={idle:3,thinking:7,celebrating:11,confused:5,explaining:9,pointing:13,careful:4},bitSeq=0;
var GLOW='#7fe0ff';
function bit(pose,label){
  pose=pose||'idle';
  var conf=pose==='confused',cele=pose==='celebrating',think=pose==='thinking';
  var eyes,mouth,arms,extra='',lift=cele?' transform="translate(0 -10)"':'',tilt=conf?' transform="rotate(-7 70 110)"':'';
  var px=function(x,y,w,h){return '<rect class="bit-glow" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="2.6" fill="'+GLOW+'"/>'+
    '<rect x="'+(x+1.6)+'" y="'+(y+1.6)+'" width="2.6" height="3.2" rx="1" fill="#fff"/>';};
  var line=function(d,w){return '<path class="bit-glow" d="'+d+'" fill="none" stroke="'+GLOW+'" stroke-width="'+(w||3.6)+'" stroke-linecap="round" stroke-linejoin="round"/>';};
  if(think){
    eyes=px(58,68,8,10)+px(84,68,8,10);
    mouth=line('M67 100h10');
    arms=arm('M30 94q-14 6-8 18')+glove(25,114)+arm('M110 94q14 12-6 16')+glove(98,110);
    extra='<circle cx="122" cy="44" r="4" fill="#fff"'+sw(2.5)+'/><circle cx="132" cy="29" r="6.5" fill="#fff"'+sw(2.5)+'/>'+
      '<ellipse cx="140" cy="8" rx="13" ry="9" fill="#fff"'+sw(2.5)+'/><path d="M134 8h12" fill="none"'+sw(2.5)+'/>';
  }else if(cele){
    eyes=line('M51 85l5.5-7 5.5 7M78 85l5.5-7 5.5 7',4);
    mouth='<path class="bit-glow" d="M60 94h20q0 11-10 11t-10-11z" fill="'+GLOW+'"/>';
    arms=arm('M30 90q-14-10-12-30')+glove(18,56)+arm('M110 90q14-10 12-30')+glove(122,56);
    extra=star5(8,26,9,'#7fe0ff',.2)+star5(134,20,10,'#ef6aa8',-.3)+star5(30,0,7,'#4cc98a',.5)+star5(112,-4,6,'#ffcf3a',0);
  }else if(conf){
    eyes=px(52,73,8,14)+line('M80 74l9 6-9 6',4);
    mouth=line('M58 101q3-4 6 0t6 0 6 0 6 0',3.2);
    arms=arm('M30 94q-12 6-12 20')+glove(18,116)+arm('M110 92q18-12 6-36')+glove(112,52);
    extra='<text x="126" y="40" font-size="40" font-weight="700" fill="'+GLOW+'"'+sw(3.5)+' paint-order="stroke fill" style="font-family:var(--f-display)">?</text>'+
      '<path d="M128 66q-7 9 0 13q7-4 0-13z" fill="#9fd8ff"'+sw(2.5)+'/>';
  }else if(pose==='explaining'){
    /* one open hand raised at the side, palm up: "here is the idea" */
    eyes=px(52,72,8,14)+px(80,72,8,14);
    mouth=line('M61 96q9 9 18 0');
    arms=arm('M30 94q-12 6-12 20')+glove(18,116)+arm('M110 92q18-2 22-20')+glove(133,68);
  }else if(pose==='pointing'){
    /* the right arm reaches up and out towards the board, one finger out */
    eyes=px(56,70,8,14)+px(84,70,8,14);
    mouth=line('M62 97q8 7 16 0');
    arms=arm('M30 94q-12 6-12 20')+glove(18,116)+arm('M110 90q20-14 30-34')+pointer(142,50);
  }else if(pose==='careful'){
    /* both palms out at chest height: "wait, watch this" */
    eyes=line('M51 79h10M79 79h10',4.2);
    mouth=line('M63 99h14');
    arms=arm('M30 92q-14-4-12-24')+glove(19,64)+arm('M110 92q14-4 12-24')+glove(121,64);
    extra='<text x="128" y="38" font-size="38" font-weight="700" fill="#ffb020"'+sw(3.5)+' paint-order="stroke fill" style="font-family:var(--f-display)">!</text>';
  }else{
    eyes=px(52,72,8,14)+px(80,72,8,14);
    mouth=line('M62 97q8 7 16 0');
    arms=arm('M30 94q-12 6-12 20')+glove(18,116)+arm('M110 94q12 6 12 20')+glove(122,116);
  }
  /* talking: an open mouth that blinks in over the pose's mouth while the bubble types (CSS class is-talking) */
  mouth='<g class="bit-mouth">'+mouth+'</g><path class="bit-glow bit-talk" d="M62 95h16q0 9-8 9t-8-9z" fill="'+GLOW+'"/>';
  var led=conf?'#b9b3cf':think?'#a98bf5':cele?'#ef6aa8':pose==='careful'?'#ffb020':GLOW;
  var fig=extra+'<g'+lift+'><g'+tilt+'>'+
    /* legs and violet shoes: shade colour, smaller lit shape up-left, then ink */
    '<path d="M60 126v13M80 126v13" fill="none"'+sw(5)+'/>'+
    '<ellipse cx="56" cy="143" rx="11.5" ry="7" fill="#4a2a9e"/><ellipse cx="84" cy="143" rx="11.5" ry="7" fill="#4a2a9e"/>'+
    '<ellipse cx="54.6" cy="141.4" rx="9.8" ry="5.1" fill="#7a4fe0"/><ellipse cx="82.6" cy="141.4" rx="9.8" ry="5.1" fill="#7a4fe0"/>'+
    '<ellipse cx="56" cy="143" rx="11.5" ry="7" fill="none"'+sw(3.5)+'/><ellipse cx="84" cy="143" rx="11.5" ry="7" fill="none"'+sw(3.5)+'/>'+
    /* side pins */
    '<rect x="21" y="70" width="12" height="8" rx="2.5" fill="#d9dce6"'+sw(3)+'/><rect x="21" y="88" width="12" height="8" rx="2.5" fill="#d9dce6"'+sw(3)+'/><rect x="21" y="106" width="12" height="8" rx="2.5" fill="#d9dce6"'+sw(3)+'/>'+
    '<rect x="107" y="70" width="12" height="8" rx="2.5" fill="#d9dce6"'+sw(3)+'/><rect x="107" y="88" width="12" height="8" rx="2.5" fill="#d9dce6"'+sw(3)+'/><rect x="107" y="106" width="12" height="8" rx="2.5" fill="#d9dce6"'+sw(3)+'/>'+
    /* antenna: a probe with a status LED and two signal arcs (dropped when confused) */
    '<path d="M70 52V31" fill="none"'+sw(4.5)+'/>'+
    (conf?'':'<path d="M55 12q-5 9 0 18M85 12q5 9 0 18" fill="none"'+sw(3)+'/>')+
    '<circle class="bit-glow" cx="70" cy="21" r="9" fill="'+led+'"/>'+
    '<path d="M77.4 16.6a9 9 0 0 1-12 13.2a11 11 0 0 0 12-13.2z" fill="'+INK+'" opacity=".22"/>'+
    '<circle cx="66.6" cy="17.4" r="2.4" fill="#fff"/>'+
    '<circle cx="70" cy="21" r="9" fill="none"'+sw(3)+'/>'+
    /* body: lit card, one hard shade band on the bottom-right with pen hatching, then ink */
    '<path d="'+BIT_BODY+'" fill="#ffcf3a"/>'+
    '<path d="M112 70C112 90 113 108 113 110C113 121 106 128 92 128L48 129C38 129 32 124 30 116C44 121 70 121 90 119C100 118 103 112 103 100C103 88 104 78 112 70Z" fill="#eda21c"/>'+
    '<path d="M107.5 84l-4 6.5M108 93l-4 6.5M108 102l-4 6.5M102 119l-4 5.5" fill="none" stroke="'+INK+'" stroke-width="1.5" stroke-linecap="round" opacity=".45"/>'+
    /* etched traces from the screen out to the pins, with vias */
    '<path d="M33 74h5M33 92h5M33 110h9v-4M102 74h5M102 92h5M107 110h-9v-4" fill="none" stroke="#b97a0e" stroke-width="2.2" stroke-linecap="round"/>'+
    '<path d="'+BIT_BODY+'" fill="none"'+sw(3.2)+'/>'+
    /* brush weight: the ink swells along the shadow side and tapers off at both ends */
    '<path d="M112 64C113 84 114.4 104 114.4 111C114.4 123 106 130.4 92 130.4L48 131.4C38 131.4 31 126 29.4 117C33 124 40 127.4 48 127.4L92 126.4C104 126.4 111.4 121 111.4 110C111.4 100 111.2 84 112 64Z" fill="'+INK+'"/>'+
    '<path d="M62 50.5a8 8 0 0 0 16 0" fill="#eda21c"'+sw(3)+'/>'+
    /* screen face: dark glass, faint scanlines, a corner glint, pixel blush */
    '<rect x="39" y="61" width="62" height="50" rx="12" fill="#141a4d"'+sw(3.2)+'/>'+
    '<path d="M45 70h50M44 78h52M44 86h52M44 94h52M45 102h50" fill="none" stroke="'+GLOW+'" stroke-width="1" opacity=".13"/>'+
    '<path d="M47 66h11l-7 7h-6v-5z" fill="#fff" opacity=".18"/>'+
    '<rect x="44" y="92" width="7" height="4" rx="1.5" fill="#ef6aa8" opacity=".9"/><rect x="89" y="92" width="7" height="4" rx="1.5" fill="#ef6aa8" opacity=".9"/>'+
    eyes+mouth+
    '<text x="70" y="123" text-anchor="middle" font-family="Cascadia Code,Consolas,monospace" font-weight="700" font-size="9" fill="'+INK+'" opacity=".55">1 0 1</text>'+
    arms+
  '</g></g>';
  var title=label||('Bit, '+pose);
  var shadow='<ellipse cx="70" cy="154" rx="'+(cele?26:36)+'" ry="5.5" fill="rgba(22,20,64,.22)"/>';
  /* pen wobble: low-frequency noise nudges every edge (rim included) by about a pixel */
  var fid='bit-ink-'+(++bitSeq);
  var wobble='<defs><filter id="'+fid+'" x="-6%" y="-6%" width="112%" height="112%" color-interpolation-filters="sRGB">'+
    '<feTurbulence type="fractalNoise" baseFrequency=".028" numOctaves="2" seed="'+(BIT_SEED[pose]||3)+'"/>'+
    '<feDisplacementMap in="SourceGraphic" scale="2.1" xChannelSelector="R" yChannelSelector="G"/></filter></defs>';
  return '<svg class="bit-mascot is-'+esc(pose)+'" viewBox="-8 -16 168 178" role="img" aria-label="'+esc(title)+'">'+wobble+'<g filter="url(#'+fid+')">'+cut(fig,shadow)+'</g></svg>';
}
NG.bit=bit;

/* Static: the battle foe, a paper burst of line noise (original) */
function foe(){
  var burst='M60 8 70 24 88 14 86 34 108 34 96 50 114 62 94 70 104 90 82 88 76 108 60 94 44 108 38 88 16 90 26 70 6 62 24 50 12 34 34 34 32 14 50 24z';
  var fig='<path d="'+burst+'" fill="#d93a58"'+sw(4)+'/>'+
    '<path d="'+burst+'" fill="#ff6f86" transform="translate(56 54) scale(.74) translate(-60 -58)"/>'+
    '<ellipse cx="48" cy="56" rx="5.5" ry="9" fill="'+INK+'"/><ellipse cx="72" cy="56" rx="5.5" ry="9" fill="'+INK+'"/>'+
    '<ellipse cx="46.6" cy="51.5" rx="2" ry="3" fill="#fff"/><ellipse cx="70.6" cy="51.5" rx="2" ry="3" fill="#fff"/>'+
    '<path d="M35 40l17 8M85 40l-17 8" fill="none"'+sw(5)+'/>'+
    '<path d="M44 74l5-5 5 5 5-5 5 5 5-5 5 5v6H44z" fill="#fff"'+sw(3.5)+'/>';
  return '<svg viewBox="-8 -6 136 132" role="img" aria-label="Static, the quiz foe">'+cut(fig,'<ellipse cx="60" cy="118" rx="34" ry="5" fill="rgba(22,20,64,.25)"/>')+'</svg>';
}
NG.foe=foe;

/* header mark: Bit's face as a small sticker */
function logo(){
  var fig='<rect x="2" y="20" width="7" height="5" rx="1.5" fill="#d9dce6"'+sw(2.2)+'/><rect x="2" y="30" width="7" height="5" rx="1.5" fill="#d9dce6"'+sw(2.2)+'/>'+
    '<rect x="39" y="20" width="7" height="5" rx="1.5" fill="#d9dce6"'+sw(2.2)+'/><rect x="39" y="30" width="7" height="5" rx="1.5" fill="#d9dce6"'+sw(2.2)+'/>'+
    '<path d="M24 12V5" fill="none"'+sw(3)+'/><circle cx="24" cy="4" r="4" fill="#7fe0ff"'+sw(2.5)+'/>'+
    /* same hand-cut body and single hard shade band as Bit, sized for the header */
    '<path d="M15 12.5C24 11.5 33 11.8 37 13C40.5 14 41 17 41 21L41.5 36C41.5 41.5 38 44 33 44L14 44.5C9.5 44.5 7 41.5 7 37L7.5 20C7.5 15 10 12.8 15 12.5Z" fill="#ffcf3a"/>'+
    '<path d="M41 22C41 30 41.5 36 41.5 36C41.5 41.5 38 44 33 44L14 44.5C10.5 44.5 8.3 42.6 7.6 40C14 41.6 26 41.4 32 40.8C36 40.4 37.4 38 37.4 34C37.4 29 38 25 41 22Z" fill="#eda21c"/>'+
    '<path d="M15 12.5C24 11.5 33 11.8 37 13C40.5 14 41 17 41 21L41.5 36C41.5 41.5 38 44 33 44L14 44.5C9.5 44.5 7 41.5 7 37L7.5 20C7.5 15 10 12.8 15 12.5Z" fill="none"'+sw(3)+'/>'+
    '<rect x="11.5" y="17" width="25.5" height="22" rx="5.5" fill="#141a4d"'+sw(2.4)+'/>'+
    '<rect x="16.5" y="21.5" width="4" height="7" rx="1.5" fill="#7fe0ff"/><rect x="27.5" y="21.5" width="4" height="7" rx="1.5" fill="#7fe0ff"/>'+
    '<path d="M20 32.5q4 3.5 8 0" fill="none" stroke="#7fe0ff" stroke-width="2.4" stroke-linecap="round"/>';
  return '<svg class="brand__mark" viewBox="-8 -8 66 66" aria-hidden="true" focusable="false">'+cut(fig)+'</svg>';
}

/* the logo lettering: each letter a different paper colour, tilted, with a white die-cut rim */
var LCOL=['#7fe0ff','#a98bf5','#ef6aa8','#ffcf3a','#4cc98a','#4fb3f2','#ff9a2e','#8a7dff'];
var LROT=[-6,4,-3,5,-4,3,-5,4];
function logoWord(text,cls){
  var chars=String(text).split('');
  var spans=chars.map(function(c,i){return '<tspan fill="'+LCOL[i%LCOL.length]+'"'+(i?' dy="'+(i%2?-5:5)+'"':'')+'>'+esc(c)+'</tspan>';}).join('');
  var rot=chars.map(function(_,i){return LROT[i%LROT.length];}).join(' ');
  var fig='<text x="12" y="84" font-size="80" letter-spacing="3" rotate="'+rot+'"'+sw(5)+' paint-order="stroke fill">'+spans+'</text>';
  return '<svg class="logo-word'+(cls?' '+cls:'')+'" viewBox="0 0 '+(chars.length*54+40)+' 116" aria-hidden="true" focusable="false" data-fit><g class="fitbox">'+cut(fig)+'</g></svg>';
}
NG.logoWord=logoWord;
function fitSvg(svg){
  var g=svg.querySelector('.fitbox'),b;if(!g)return;
  try{b=g.getBBox();}catch(e){return;}
  if(!b||!b.width)return;
  svg.setAttribute('viewBox',(b.x-2).toFixed(1)+' '+(b.y-2).toFixed(1)+' '+(b.width+6).toFixed(1)+' '+(b.height+8).toFixed(1));
  svg.removeAttribute('data-fit');
}
/* Diagrams drawn on a narrow viewBox (so phones can read them) must not balloon on desktop. */
function capDiagram(svg){
  if(svg._cap||svg.style.maxWidth)return;svg._cap=1;
  var vb=svg.viewBox&&svg.viewBox.baseVal;if(!vb||!vb.width||vb.width>=560)return;
  svg.style.maxWidth=Math.round(vb.width*1.15)+'px';svg.setAttribute('data-capped','');
}

/* pointing glove for menus */
function gloveArt(){
  var fig='<rect x="3" y="11" width="13" height="24" rx="5" fill="#fff"'+sw(3)+'/><path d="M8 13v20" fill="none"'+sw(2)+'/>'+
    '<rect x="14" y="8" width="28" height="28" rx="11" fill="#fff"'+sw(3)+'/>'+
    '<rect x="30" y="12" width="34" height="11" rx="5.5" fill="#fff"'+sw(3)+'/>'+
    '<path d="M31 27h9M31 32h7" fill="none"'+sw(2.5)+'/><ellipse cx="25" cy="9" rx="7" ry="4.5" fill="#fff"'+sw(3)+'/>';
  return '<svg viewBox="-6 -4 80 52" aria-hidden="true" focusable="false">'+cut(fig)+'</svg>';
}

/* stage scene: sky, clouds on strings, paper hills, bushes and a plank floor. Colours come from --sc-* tokens so day/night switch with the theme. */
var sceneN=0;
function paper(d,fillVar,extra){return '<path class="sc-rim" d="'+d+'"/><path class="sc-ink" d="'+d+'" style="fill:var('+fillVar+')"/>'+(extra||'');}
/* stage scene: a circuit lab on a theatre stage. Logic gates hang on strings like stage props, chip-shaped flats stand at the back,
   and the planks have glowing seams. Colours come from --sc-* tokens so day and night switch with the theme. */
var GATE={
  and:{body:'M0 0H38A30 30 0 0 1 38 60H0Z',pins:'M-16 15H0M-16 45H0M68 30H84',w:84},
  or:{body:'M0 0Q24 30 0 60Q50 60 80 30Q50 0 0 0Z',pins:'M-16 15H8M-16 45H8M80 30H96',w:96},
  not:{body:'M0 2L56 30L0 58Z',pins:'M-16 30H0M70 30H86',w:86,bubble:true},
  xor:{body:'M10 0Q34 30 10 60Q60 60 90 30Q60 0 10 0Z',pins:'M-16 15H8M-16 45H8M90 30H106',w:106,xor:true}
};
function gate(type,fill){var g=GATE[type];
  return paper(g.pins,'--p-ink')+paper(g.body,fill)+(g.bubble?paper('M57 30a7 7 0 1 0 14 0a7 7 0 1 0-14 0Z','--p-paper'):'')+(g.xor?paper('M0 0Q24 30 0 60','--p-ink'):'');}
function scene(kind){
  var n=++sceneN,id='sky'+n;kind=kind||'hero';
  function prop(x,y,type,s,fill){var g=GATE[type];var cx=(g.w/2-8)*s;
    /* position lives on the outer group: the sway animation's CSS transform would replace a transform attribute on the same element */
    return '<g transform="translate('+x+' 0)"><g class="sc-sway"><path class="sc-line" d="M'+cx.toFixed(0)+' 0V'+(y+2)+'"/>'+
      '<g class="sc-prop" transform="translate(0 '+y+') scale('+s+')">'+gate(type,fill)+'</g></g></g>';}
  /* a chip-shaped flat: body, pins along the top, a row of LEDs and a printed label */
  function flat(x,w,h,fill,label){var top=442-h,pins='';
    for(var px=x+14;px<x+w-14;px+=22)pins+='M'+px+' '+top+'v-12';
    var leds='';for(var lx=x+20;lx<x+w-16;lx+=26)leds+='<circle class="sc-led" cx="'+lx+'" cy="'+(top+20)+'" r="4.5"/>';
    return paper(pins,'--p-ink')+paper('M'+x+' 442V'+(top+12)+'Q'+x+' '+top+' '+(x+12)+' '+top+'H'+(x+w-12)+'Q'+(x+w)+' '+top+' '+(x+w)+' '+(top+12)+'V442Z',fill)+
      '<path d="M'+(x+w/2-10)+' '+top+'a10 10 0 0 0 20 0" style="fill:var(--sc-wood-dark)"/>'+leds+
      (label?'<text class="sc-label" x="'+(x+w/2)+'" y="'+(top+Math.min(h-14,62))+'" text-anchor="middle">'+label+'</text>':'');}
  var stars='';[[90,60],[260,120],[380,40],[520,90],[640,30],[760,140],[880,60],[1120,120],[200,210],[700,230],[980,200]].forEach(function(p,i){
    var r=i%3?4:6;stars+='<path d="M'+p[0]+' '+(p[1]-r*2)+'Q'+p[0]+' '+p[1]+' '+(p[0]+r*2)+' '+p[1]+'Q'+p[0]+' '+p[1]+' '+p[0]+' '+(p[1]+r*2)+'Q'+p[0]+' '+p[1]+' '+(p[0]-r*2)+' '+p[1]+'Q'+p[0]+' '+p[1]+' '+p[0]+' '+(p[1]-r*2)+'Z" fill="#dfe9ff"/>';});
  var s='<svg viewBox="0 0 1200 520" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">'+
    '<defs><linearGradient id="'+id+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--sc-sky-top)"/><stop offset="1" style="stop-color:var(--sc-sky-bot)"/></linearGradient></defs>'+
    '<rect width="1200" height="520" fill="url(#'+id+')"/>'+
    '<ellipse cx="600" cy="440" rx="560" ry="130" style="fill:var(--sc-glow);opacity:.28;filter:blur(40px)"/>'+
    '<g class="sc-night">'+stars+'</g>';
  if(kind==='battle'){
    s+=prop(70,30,'and',.8,'--p-cyan')+prop(960,20,'not',.8,'--p-magenta')+
      flat(-20,220,120,'--sc-flat','ALU')+flat(900,240,140,'--sc-flat','REG');
  }else{
    s+=prop(120,50,'and',1.1,'--p-cyan')+prop(600,22,'or',.85,'--p-lilac')+prop(880,70,'xor',1,'--p-magenta')+prop(1040,30,'not',.95,'--p-mint')+
      flat(-30,230,190,'--sc-flat','CPU')+flat(960,270,170,'--sc-flat','RAM')+
      (kind==='hero'?flat(230,170,92,'--sc-flat-front','ROM')+flat(770,180,104,'--sc-flat-front','MUX'):'');
  }
  s+='<rect x="-10" y="440" width="1220" height="90" style="fill:var(--sc-wood)"/>'+
    '<rect x="-10" y="440" width="1220" height="9" style="fill:var(--sc-wood-hi)"/>'+
    '<path class="sc-seam" d="M-10 474H1210M-10 504H1210M150 449V474M470 449V474M830 449V474M1090 449V474M300 474V504M650 474V504M980 474V504M90 504V520M560 504V520M900 504V520"/>'+
    '<path d="M-10 440H1210" fill="none" stroke="'+INK+'" stroke-width="4"/>'+
    '</svg>';
  return s;
}
NG.scene=scene;

/* curtain drape (left; the right one is mirrored), velvet with thin circuit traces */
function curtainArt(side){
  var flip=side==='r'?' transform="translate(100 0) scale(-1 1)"':'';
  return '<svg viewBox="0 0 100 400" preserveAspectRatio="none" aria-hidden="true" focusable="false"><g'+flip+'>'+
    '<path d="M0 0H100C94 110 78 200 56 250C76 300 86 360 78 400H0Z" style="fill:var(--p-curtain)" stroke="'+INK+'" stroke-width="3" vector-effect="non-scaling-stroke"/>'+
    '<path d="M22 0C24 110 30 200 34 250C28 300 26 360 24 400M52 0C54 100 50 190 46 250C52 300 56 360 54 400M78 0C76 90 68 180 52 250" fill="none" style="stroke:var(--p-curtain-dark)" stroke-width="7" vector-effect="non-scaling-stroke"/>'+
    '<path d="M38 0C40 100 42 190 40 250C42 300 42 360 40 400" fill="none" style="stroke:var(--p-curtain-hi)" stroke-width="5" vector-effect="non-scaling-stroke"/>'+
    '<path d="M12 0V120L18 135V400M64 0V60L58 75V160M30 260L36 275V400" fill="none" stroke="#7fe0ff" stroke-opacity=".75" stroke-width="1.5" vector-effect="non-scaling-stroke"/>'+
    '</g></svg><span class="curtain__tie"></span>';
}

/* ---------- small helpers ---------- */
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function $(sel,root){return (root||document).querySelector(sel);}
function $$(sel,root){return Array.prototype.slice.call((root||document).querySelectorAll(sel));}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
function replay(el,cls){if(!el||isCalm())return;el.classList.remove(cls);void el.offsetWidth;el.classList.add(cls);
  el.addEventListener('animationend',function h(){el.classList.remove(cls);el.removeEventListener('animationend',h);});}
NG.esc=esc;NG.replay=replay;

var live;
function announce(msg){if(!live){live=document.createElement('div');live.className='sr-only';live.setAttribute('aria-live','polite');document.body.appendChild(live);}
  live.textContent='';setTimeout(function(){live.textContent=msg;},30);}
NG.announce=announce;

function toast(msg){var t=document.createElement('div');t.className='toast';t.setAttribute('role','status');t.textContent=msg;document.body.appendChild(t);
  setTimeout(function(){t.remove();},2200);}
NG.toast=toast;

/* action caption: a paper starburst with comic lettering */
var TONES={good:'#ffcf3a',bad:'#f05a45',info:'#4fb3f2',carry:'#4cc98a'};
function caption(text,opts){
  opts=opts||{};
  var fill=TONES[opts.tone||'good']||TONES.good;
  var x=window.innerWidth/2,y=window.innerHeight/3;
  if(opts.at&&opts.at.getBoundingClientRect){var r=opts.at.getBoundingClientRect();x=r.left+r.width/2;y=r.top+r.height/2;}
  var pts=[],n=16,cx=115,cy=75;
  for(var i=0;i<n*2;i++){var ang=Math.PI*i/n-Math.PI/2;var o=i%2===0?1:.7;var jit=i%4===0?1.06:1;pts.push((cx+Math.cos(ang)*108*o*jit).toFixed(1)+','+(cy+Math.sin(ang)*70*o*jit).toFixed(1));}
  var w=document.createElement('div');
  var burst='<polygon points="'+pts.join(' ')+'" fill="'+fill+'"'+sw(4.5)+'/>';
  w.innerHTML='<svg class="caption-burst" viewBox="-12 -12 254 178" aria-hidden="true" style="left:'+x+'px;top:'+y+'px">'+cut(burst)+
    '<text x="115" y="88" text-anchor="middle" fill="#fff" stroke="'+INK+'" stroke-width="7" stroke-linejoin="round" paint-order="stroke fill" transform="rotate(-6 115 75)">'+esc(text)+'</text></svg>';
  var el=w.firstChild;document.body.appendChild(el);
  announce(text.replace(/!/g,''));
  setTimeout(function(){el.remove();},isCalm()?900:950);
}
NG.caption=caption;

/* ---------- progress ---------- */
function sectionDone(mod,key){return !!store.done[mod+':'+key];}
/* Learn in the 4-section layout counts each scene: its share is (scenes done) / (scene count saved by the page) */
function learnShare(mod){var total=(store.scenes&&store.scenes[mod])||0,n=0;
  if(!total)return sectionDone(mod,'lesson')?1:0;
  Object.keys(store.done).forEach(function(k){if(k.indexOf(mod+':lesson/')===0)n++;});return Math.min(1,n/total);}
function moduleShare(mod){var secs=sectionsFor(mod),n=0;
  secs.forEach(function(s){n+=(s.key==='lesson')?learnShare(mod):(sectionDone(mod,s.key)?1:0);});return n/secs.length;}
function moduleProgress(mod){return Math.round(moduleShare(mod)*100);}
function overallProgress(){var n=0;NG.MODULES.forEach(function(m){n+=moduleShare(m.id);});return Math.round(n/NG.MODULES.length*100);}
NG.moduleProgress=moduleProgress;NG.overallProgress=overallProgress;
function setMeter(el,val){if(!el)return;el.style.setProperty('--val',val);el.setAttribute('data-val',val);el.setAttribute('role','progressbar');
  el.setAttribute('aria-valuemin','0');el.setAttribute('aria-valuemax','100');el.setAttribute('aria-valuenow',val);}
function refreshProgress(){
  var o=overallProgress();
  $$('[data-overall]').forEach(function(m){setMeter(m,o);m.setAttribute('aria-label','Overall progress');});
  $$('[data-overall-pct]').forEach(function(e){e.textContent=o+'%';});
  $$('[data-module-progress]').forEach(function(m){var id=m.getAttribute('data-module-progress');var v=moduleProgress(id);setMeter(m,v);m.setAttribute('aria-label','Module progress');});
  $$('[data-module-pct]').forEach(function(e){e.textContent=moduleProgress(e.getAttribute('data-module-pct'))+'%';});
  var mod=document.body.getAttribute('data-module');
  if(mod){$$('.module-nav__link').forEach(function(a){var k=a.getAttribute('data-key');a.classList.toggle('is-done',k==='lesson'?learnShare(mod)>=1:sectionDone(mod,k));});}
}
NG.refreshProgress=refreshProgress;

/* ---------- header, map menu, footer ---------- */
function renderHeader(){
  var el=$('[data-shell="header"]');if(!el)return;
  var here=document.body.getAttribute('data-module')||'';
  var items=NG.MODULES.map(function(m){
    var pct=moduleProgress(m.id);
    var state=!m.ready?icon('lock','',''):(pct===100?icon('check'):'<span class="muted">'+pct+'%</span>');
    var inner='<span class="mapnav__num">'+m.num+'</span><span class="mapnav__title">'+esc(m.title)+'</span>'+state;
    if(m.ready)return '<li><a class="mapnav__item" href="'+ROOT+m.file+'"'+(here===m.id?' aria-current="page"':'')+'>'+inner+'</a></li>';
    return '<li><span class="mapnav__item" aria-disabled="true" title="Not built yet">'+inner+'<span class="sr-only">(locked)</span></span></li>';
  }).join('');
  el.className='shell-header';
  el.innerHTML='<div class="shell-header__in">'+
    '<a class="brand" href="'+ROOT+'index.html" aria-label="NousGate home">'+logo()+'<span class="brand__text">'+logoWord('NousGate','brand__word')+'<span class="brand__sub">WIX1003 Computer Systems and Organisation</span></span></a>'+
    '<div class="mapnav"><button class="hbtn" type="button" aria-expanded="false" aria-controls="mapnav-panel">'+icon('map')+'<span>Module map</span>'+icon('chevron-down')+'</button>'+
      '<div class="mapnav__panel" id="mapnav-panel" hidden><ul class="mapnav__list">'+items+'</ul>'+
      '<div class="mapnav__foot"><a class="btn btn--small" href="'+ROOT+'index.html">'+icon('home')+'Home</a><a class="btn btn--small" href="'+ROOT+'styleguide.html">'+icon('palette')+'Style guide</a></div></div></div>'+
    '<span class="grow"></span>'+
    '<div class="hprogress"><span>Overall</span><span class="meter" data-overall style="--meter-w:90px"></span><b data-overall-pct>0%</b></div>'+
    '<button class="hbtn hbtn--icon" type="button" data-theme-toggle></button>'+
    '<button class="hbtn" type="button" data-calm-toggle>'+icon('wind')+'<span>Calm motion</span></button>'+
  '</div>';
  var btn=$('.mapnav .hbtn',el),panel=$('#mapnav-panel',el);
  function close(){panel.hidden=true;btn.setAttribute('aria-expanded','false');}
  btn.addEventListener('click',function(){var open=panel.hidden;panel.hidden=!open;btn.setAttribute('aria-expanded',String(open));
    if(open){replay(panel,'is-opening');var f=$('a,[tabindex]',panel);if(f)f.focus();}});
  document.addEventListener('click',function(e){if(!panel.hidden&&!e.target.closest('.mapnav'))close();});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!panel.hidden){close();btn.focus();}});
  syncToggles();
}
function syncToggles(){
  $$('[data-theme-toggle]').forEach(function(b){var t=theme();var next=t==='dark'?'light':'dark';
    b.innerHTML=icon(t==='dark'?'sun':'moon');b.setAttribute('aria-label','Switch to '+next+' mode');b.title='Switch to '+next+' mode';});
  $$('[data-calm-toggle]').forEach(function(b){b.setAttribute('aria-pressed',String(isCalm()));b.title=isCalm()?'Calm motion is on: animations are off':'Turn animations off';});
}
function renderFooter(){
  var el=$('[data-shell="footer"]');if(!el)return;
  el.className='shell-footer';
  el.innerHTML='<span>NousGate, a revision site for WIX1003. Progress is saved in this browser only.</span>'+
    '<span class="cluster"><a href="'+ROOT+'index.html">Home</a><a href="'+ROOT+'styleguide.html">Style guide</a><button class="btn btn--small" type="button" data-reset-progress>'+icon('reset')+'Reset my progress</button></span>';
}

/* ---------- module page: one section per page, Previous / Next, curtain transition, done toggles, print ----------
   Each .section[data-section] is one page. The address bar keeps #section-id, so Back works and pages can be linked.
   Moving between pages draws the stage curtains closed and open again, unless calm motion is on.
   Print still prints every page (sections are only hidden on screen). */
function drapeArt(side){
  var folds='',x;
  for(x=8;x<100;x+=16)folds+='M'+x+' 0V400';
  var hi='';for(x=15;x<100;x+=16)hi+='M'+x+' 0V400';
  var edge=side==='l'?99:1;
  return '<svg viewBox="0 0 100 400" preserveAspectRatio="none" aria-hidden="true" focusable="false">'+
    '<rect width="100" height="400" style="fill:var(--p-curtain)"/>'+
    '<path d="'+folds+'" fill="none" style="stroke:var(--p-curtain-dark)" stroke-width="9" vector-effect="non-scaling-stroke"/>'+
    '<path d="'+hi+'" fill="none" style="stroke:var(--p-curtain-hi)" stroke-width="3" vector-effect="non-scaling-stroke"/>'+
    '<path d="M'+(side==='l'?'30':'70')+' 0V90L'+(side==='l'?'38':'62')+' 104V400M'+(side==='l'?'62':'38')+' 0V210L'+(side==='l'?'54':'46')+' 224V400" fill="none" stroke="#7fe0ff" stroke-opacity=".55" stroke-width="1.5" vector-effect="non-scaling-stroke"/>'+
    '<path d="M0 386H100" style="stroke:var(--p-gold)" stroke-width="4" vector-effect="non-scaling-stroke"/>'+
    '<path d="M'+edge+' 0V400" stroke="#7fe0ff" stroke-width="3" vector-effect="non-scaling-stroke" class="drape__seam"/>'+
    '</svg>';
}
var pageCurtain;
function curtainSwap(label,swap){
  /* closes the drapes, runs swap() while they are shut, then opens them; instant when calm */
  if(isCalm()||!document.body.animate){swap();return Promise.resolve();}
  if(!pageCurtain){pageCurtain=document.createElement('div');pageCurtain.className='page-curtain';pageCurtain.setAttribute('aria-hidden','true');
    pageCurtain.innerHTML='<div class="page-curtain__half page-curtain__half--l">'+drapeArt('l')+'</div><div class="page-curtain__half page-curtain__half--r">'+drapeArt('r')+'</div><p class="page-curtain__card"></p>';
    document.body.appendChild(pageCurtain);}
  var L=$('.page-curtain__half--l',pageCurtain),R=$('.page-curtain__half--r',pageCurtain),card=$('.page-curtain__card',pageCurtain);
  card.innerHTML=label;pageCurtain.classList.add('is-on');
  var tempo=parseFloat(getComputedStyle(doc).getPropertyValue('--tempo'))||1;
  var shut={duration:430*tempo,easing:'cubic-bezier(.55,0,.35,1)',fill:'forwards'};
  var part={duration:620*tempo,easing:'cubic-bezier(.2,.8,.25,1)',fill:'forwards',delay:170*tempo};
  var a=L.animate([{transform:'translateX(-101%)'},{transform:'translateX(0)'}],shut);
  R.animate([{transform:'translateX(101%)'},{transform:'translateX(0)'}],shut);
  card.animate([{opacity:0,transform:'translate(-50%,-40%) scale(.9)'},{opacity:1,transform:'translate(-50%,-50%) scale(1)'}],{duration:300*tempo,delay:200*tempo,fill:'forwards',easing:'ease-out'});
  return a.finished.then(function(){
    swap();
    card.animate([{opacity:1},{opacity:0}],{duration:160*tempo,delay:120*tempo,fill:'forwards'});
    R.animate([{transform:'translateX(0)'},{transform:'translateX(101%)'}],part);
    return L.animate([{transform:'translateX(0)'},{transform:'translateX(-101%)'}],part).finished;
  }).then(function(){pageCurtain.classList.remove('is-on');});
}

function initModule(){
  var navEl=$('[data-module-nav]');var main=$('.module-main');if(!navEl||!main)return;
  var mod=document.body.getAttribute('data-module')||'';
  var sections=$$('.section[data-section]',main);var n=sections.length;
  var baseTitle=document.title;
  var pages=sections.map(function(s){
    var key=s.getAttribute('data-section');var meta=sectionMeta(key)||{};
    return {el:s,key:key,id:s.id||(s.id='sec-'+key),label:s.getAttribute('data-label')||meta.title||key,group:s.getAttribute('data-group')||'',
      color:getComputedStyle(s).getPropertyValue('--sec').trim()||'var(--p-yellow)'};
  });
  var modIdx=-1;NG.MODULES.forEach(function(m,k){if(m.id===mod)modIdx=k;});
  var nextMod=null;for(var k=modIdx+1;modIdx>-1&&k<NG.MODULES.length;k++){if(NG.MODULES[k].ready){nextMod=NG.MODULES[k];break;}}
  /* 4-section layout: the Lesson page lists its concepts under it (the lesson engine adds an anchor per concept) */
  var subsTotal=0,four=sectionsFor(mod)===NG.SECTIONS4;
  pages.forEach(function(p,i){p.subs=NG.lessonSubs?NG.lessonSubs(p.el):[];if(p.key==='lesson')subsTotal=p.subs.length;
    p.count=four?'Section '+(i+1)+' of '+n:(i+1)+' of '+n;});
  if(subsTotal&&mod){store.scenes=store.scenes||{};store.scenes[mod]=subsTotal;save();}

  /* page list: a sidebar on wide screens, a drop-down under one button on phones */
  var html='<button class="module-nav__toggle" type="button" aria-expanded="false" aria-controls="module-pages">'+
      '<span class="module-nav__count"></span><span class="module-nav__now"></span>'+icon('chevron-down','chev')+'</button>'+
    '<div class="module-nav__list" id="module-pages"><p class="module-nav__head">Pages</p><ol>';
  pages.forEach(function(p,i){
    html+='<li><a class="module-nav__link" href="#'+p.id+'" data-key="'+p.key+'" data-page="'+i+'" style="--sec:'+p.color+'">'+
      '<span class="module-nav__num">'+(i+1)+'</span><span class="lbl">'+esc(p.label)+(p.subs.length?'<small>'+p.subs.length+' concepts</small>':'')+'</span>'+icon('check','tick')+'</a>';
    if(p.subs.length){html+='<ol class="module-nav__sub">'+p.subs.map(function(c){
      return '<li><a class="module-nav__link module-nav__link--sub" href="#'+c.anchor+'" data-key="'+p.key+'/'+c.id+'" data-sub="'+c.id+'">'+
        '<span class="module-nav__dot" aria-hidden="true"></span><span class="lbl">'+esc(c.title)+'</span>'+icon('check','tick')+'</a></li>';}).join('')+'</ol>';}
    html+='</li>';
  });
  html+='</ol><div class="module-nav__tools no-print">'+
    '<button class="btn btn--small" type="button" data-expand-all>'+icon('expand')+'<span class="btn__lbl">Expand all</span></button>'+
    '<button class="btn btn--small" type="button" data-collapse-all>'+icon('collapse')+'<span class="btn__lbl">Collapse all</span></button>'+
    '<button class="btn btn--small" type="button" data-print="notes">'+icon('printer')+'<span class="btn__lbl">Print notes</span></button></div></div>';
  navEl.className='module-nav';navEl.setAttribute('aria-label','Pages in this module');navEl.innerHTML=html;
  var toggle=$('.module-nav__toggle',navEl);
  function setOpen(o){navEl.classList.toggle('is-open',o);toggle.setAttribute('aria-expanded',String(o));}
  toggle.addEventListener('click',function(){setOpen(!navEl.classList.contains('is-open'));});

  /* Previous / Next at the foot of every page */
  pages.forEach(function(p,i){
    var prev=pages[i-1],next=pages[i+1];
    var bar=document.createElement('nav');bar.className='pager no-print';bar.setAttribute('aria-label','Previous and next page');
    var h='';
    if(prev)h+='<a class="pager__btn pager__btn--prev" href="#'+prev.id+'" data-page="'+(i-1)+'">'+icon('chevron-left')+'<span><small>Previous</small><b>'+esc(prev.label)+'</b></span></a>';
    else h+='<span class="pager__spacer"></span>';
    h+='<span class="pager__count">'+esc(p.count)+'</span>';
    if(next)h+='<a class="pager__btn pager__btn--next" href="#'+next.id+'" data-page="'+(i+1)+'"><span><small>Next</small><b>'+esc(next.label)+'</b></span>'+icon('chevron-right')+'</a>';
    else if(nextMod)h+='<a class="pager__btn pager__btn--next" href="'+ROOT+nextMod.file+'"><span><small>Next module</small><b>'+esc(nextMod.num+'. '+nextMod.title)+'</b></span>'+icon('chevron-right')+'</a>';
    else h+='<a class="pager__btn pager__btn--next" href="'+ROOT+'index.html"><span><small>Module finished</small><b>Back to the stage map</b></span>'+icon('home')+'</a>';
    bar.innerHTML=h;($('.sheet',p.el)||p.el).appendChild(bar);
  });

  var cur=-1;
  function paint(i){
    pages.forEach(function(p,k){p.el.classList.toggle('is-offpage',k!==i);});
    $$('.module-nav__link',navEl).forEach(function(a){
      if(a.classList.contains('module-nav__link--sub'))return;
      var on=+a.getAttribute('data-page')===i;a.classList.toggle('is-active',on);if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
    $('.module-nav__count',navEl).textContent=pages[i].count;
    $('.module-nav__now',navEl).textContent=pages[i].label;
    document.title=pages[i].label+': '+baseTitle;
    cur=i;fitAllTables();
  }
  function landingY(){var mod=$('.module');var head=$('.shell-header');
    return Math.max(0,mod.getBoundingClientRect().top+window.pageYOffset-(head?head.offsetHeight:0)-12);}
  function go(i,opts){
    opts=opts||{};if(i<0||i>=n)return;
    setOpen(false);
    if(i===cur){if(opts.target)scrollToEl(opts.target);return;}
    var p=pages[i];
    if(opts.push)history.pushState({page:p.id},'','#'+p.id);
    var label='<small>'+esc(p.count)+'</small>'+esc(p.label);
    curtainSwap(label,function(){
      paint(i);
      if(opts.target&&opts.target!==p.el)scrollToEl(opts.target);else window.scrollTo(0,landingY());
      var h=$('.section__title',p.el);if(h){h.setAttribute('tabindex','-1');h.focus({preventScroll:true});}
      announce(p.count+': '+p.label);
    });
  }
  function scrollToEl(el){var head=$('.shell-header');window.scrollTo(0,Math.max(0,el.getBoundingClientRect().top+window.pageYOffset-(head?head.offsetHeight:0)-16));}
  function pageOf(el){for(var k=0;k<n;k++){if(pages[k].el===el||pages[k].el.contains(el))return k;}return -1;}
  function fromHash(){var id=decodeURIComponent(location.hash.slice(1));var el=id&&document.getElementById(id);var i=el?pageOf(el):-1;return {i:i,el:el};}

  var start=fromHash();paint(start.i>-1?start.i:0);
  if(start.i>-1&&start.el!==pages[start.i].el)setTimeout(function(){scrollToEl(start.el);},0);

  /* in-page links (pager, page list, links between sections) move by page */
  document.addEventListener('click',function(e){
    if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;
    var id=decodeURIComponent(a.getAttribute('href').slice(1));var el=id&&document.getElementById(id);if(!el)return;
    var i=pageOf(el);if(i<0)return;
    e.preventDefault();
    if(i===cur&&el===pages[i].el&&a.closest('.module-nav')){setOpen(false);window.scrollTo(0,landingY());return;}
    go(i,{push:true,target:el===pages[i].el?null:el});
  });
  window.addEventListener('popstate',function(){var h=fromHash();go(h.i>-1?h.i:0,{target:h.i>-1&&h.el!==pages[h.i].el?h.el:null});});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&navEl.classList.contains('is-open')){setOpen(false);toggle.focus();}});
  document.addEventListener('click',function(e){if(navEl.classList.contains('is-open')&&!e.target.closest('.module-nav'))setOpen(false);});

  $$('[data-done]',main).forEach(function(b){
    var sec=b.closest('.section');var key=b.getAttribute('data-done')||(sec&&sec.getAttribute('data-section'));if(!key)return;
    function paintDone(){var on=sectionDone(mod,key);b.setAttribute('aria-pressed',String(on));b.innerHTML=icon(on?'check':'star')+(on?'Done':'Mark done');}
    paintDone();
    b.addEventListener('click',function(){var k=mod+':'+key;if(store.done[k])delete store.done[k];else{store.done[k]=true;caption('DONE!',{tone:'carry',at:b});}
      save();paintDone();refreshProgress();});
  });
  if(mod&&moduleById(mod)){store.last=mod;save();}
  NG.navSub=function(id){$$('.module-nav__link--sub',navEl).forEach(function(a){var on=a.getAttribute('data-sub')===id;a.classList.toggle('is-active',on);
    if(on)a.setAttribute('aria-current','step');else a.removeAttribute('aria-current');});};
  NG.closeNav=function(){setOpen(false);};
  var hero=$('.module-hero');if(hero)replay(hero,'fx-peel');
}

function expandAll(scope,open){
  scope=scope||document;
  $$('details.note',scope).forEach(function(d){d.open=open;});
  $$('.reveal__q',scope).forEach(function(q){setReveal(q,open);});
  if(open)$$('[data-stepper]',scope).forEach(function(s){if(s._ng)s._ng.showAll();});
}
NG.expandAll=expandAll;
function prepPrint(){expandAll(document,true);}


/* ---------- responsive tables ----------
   A .table-wrap never scrolls sideways. When its table's narrowest possible width
   is wider than the space available, it switches to stacked cards (.is-stacked):
   each row becomes a card, and each cell is labelled with its column heading.
   Truth and state tables keep their grid (they are narrow and read as a grid). */
var stackWraps=[];
function initTable(wrap){
  if(wrap._ng)return;wrap._ng=1;
  var t=$('table',wrap);if(!t)return;
  /* Truth and state tables keep their grid: on a narrow screen they first go compact (is-tight), and only a
     non-editable one that still cannot fit becomes stacked cards. */
  wrap._grid=t.classList.contains('table--truth')||t.classList.contains('table--state');
  var heads=$$('thead th',t).map(function(th){return th.textContent.trim();});
  t.setAttribute('role','table');
  $$('thead,tbody',t).forEach(function(g){g.setAttribute('role','rowgroup');});
  $$('tr',t).forEach(function(tr){tr.setAttribute('role','row');
    Array.prototype.forEach.call(tr.children,function(c,k){
      if(c.tagName==='TH')c.setAttribute('role',c.getAttribute('scope')==='row'||c.parentNode.parentNode.tagName==='TBODY'?'rowheader':'columnheader');
      else{c.setAttribute('role','cell');if(heads[k]&&!c.hasAttribute('data-label'))c.setAttribute('data-label',heads[k]);}
    });});
  stackWraps.push(wrap);fitTable(wrap);
}
function fitTable(wrap){
  var t=$('table',wrap);if(!t||!wrap.offsetParent)return;
  wrap.classList.remove('is-stacked','is-tight');
  function tooWide(){var old=t.style.width;t.style.width='0px';var need=t.offsetWidth;t.style.width=old;return need>wrap.clientWidth+1;}
  if(!tooWide())return;
  if(wrap._grid){
    wrap.classList.add('is-tight');
    if(!tooWide()||t.hasAttribute('data-editable')||!$('thead th',t))return;
    wrap.classList.remove('is-tight');
  }
  wrap.classList.add('is-stacked');
}
var fitQueued=false;
function fitAllTables(){if(fitQueued)return;fitQueued=true;requestAnimationFrame(function(){fitQueued=false;stackWraps.forEach(fitTable);});}
window.addEventListener('resize',fitAllTables);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fitAllTables);
document.addEventListener('toggle',function(e){if(e.target.tagName==='DETAILS'&&e.target.open)fitAllTables();},true);
document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('[data-tabs]'))fitAllTables();});

/* ---------- generic components ---------- */
function hydrate(root){
  root=root||document;
  $$('i[data-icon]',root).forEach(function(i){var cls=i.getAttribute('class');var w=document.createElement('span');w.innerHTML=icon(i.getAttribute('data-icon'),cls&&cls!=='icon'?cls:'',i.getAttribute('aria-label'));
    if(w.firstChild)i.parentNode.replaceChild(w.firstChild,i);});
  $$('[data-bit]',root).forEach(function(el){el.innerHTML=bit(el.getAttribute('data-bit'),el.getAttribute('data-bit-label'));});
  $$('[data-foe]',root).forEach(function(el){el.innerHTML=foe();});
  $$('[data-scene]',root).forEach(function(el){if(el._ng)return;el._ng=1;el.classList.add('scene');el.setAttribute('aria-hidden','true');el.innerHTML=scene(el.getAttribute('data-scene'));});
  $$('[data-curtain]',root).forEach(function(el){if(el._ng)return;el._ng=1;var side=el.getAttribute('data-curtain')==='r'?'r':'l';el.className='curtain curtain--'+side;el.setAttribute('aria-hidden','true');el.innerHTML=curtainArt(side);});
  $$('[data-logo-word]',root).forEach(function(el){if(el._ng)return;el._ng=1;el.innerHTML=logoWord(el.getAttribute('data-logo-word'));});
  $$('[data-menu]',root).forEach(initMenu);
  $$('[data-bit-cycle]',root).forEach(initBitCycle);
  $$('svg[data-fit]',root).forEach(fitSvg);
  $$('svg.dg',root).forEach(capDiagram);
  $$('[data-flip]',root).forEach(initFlip);
  $$('.reveal__q',root).forEach(initReveal);
  $$('[data-tabs]',root).forEach(initTabs);
  $$('.table-wrap',root).forEach(initTable);
  $$('[data-stepper]',root).forEach(initStepper);
  $$('[data-kmap]',root).forEach(initKmap);
  $$('.table--truth[data-editable]',root).forEach(initTruth);
  $$('[data-bits]',root).forEach(initBits);
  $$('[data-gate]',root).forEach(initGate);
  $$('[data-relmap]',root).forEach(initRelmap);
  $$('[data-busgame]',root).forEach(initBusGame);
  $$('[data-rank]',root).forEach(initRank);
  $$('[data-addrcalc]',root).forEach(initAddrCalc);
  $$('[data-quiz]',root).forEach(initQuiz);
  $$('[data-stage]',root).forEach(initStage);
  $$('.comic-strip',root).forEach(initStrip);
  $$('[data-trail]',root).forEach(initTrail);
  (NG.hydrateExtra||[]).forEach(function(f){f(root);});
}
NG.hydrate=hydrate;

/* stage menu: the glove glides to whichever item is hovered or focused */
function initMenu(ul){
  if(ul._ng)return;ul._ng=1;
  var g=document.createElement('li');g.className='glove';g.setAttribute('aria-hidden','true');g.innerHTML=gloveArt();ul.appendChild(g);
  var btns=$$('.menu-btn',ul);
  function point(b){btns.forEach(function(x){x.classList.toggle('is-pointed',x===b);});
    var li=b.closest('li');g.style.setProperty('--gy',(li.offsetTop+li.offsetHeight/2-g.offsetHeight/2)+'px');}
  btns.forEach(function(b){b.addEventListener('mouseenter',function(){point(b);});b.addEventListener('focus',function(){point(b);});});
  if(btns[0]){point(btns[0]);window.addEventListener('resize',function(){var p=$('.menu-btn.is-pointed',ul)||btns[0];point(p);});}
}
/* tap Bit to see the next pose */
var POSES=['idle','explaining','pointing','thinking','careful','celebrating','confused'];
function initBitCycle(b){
  if(b._ng)return;b._ng=1;var k=0;
  b.addEventListener('click',function(){k=(k+1)%POSES.length;var span=$('[data-bit]',b)||b;span.innerHTML=bit(POSES[k],'Bit, '+POSES[k]);
    replay(b,'fx-hop');announce('Bit is '+POSES[k]);});
}

function initFlip(b){
  if(b._ng)return;b._ng=1;
  if(!b.hasAttribute('aria-pressed'))b.setAttribute('aria-pressed','false');
  var back=$('.flip__back',b),front=$('.flip__front',b);
  function sync(){var on=b.getAttribute('aria-pressed')==='true';if(back)back.setAttribute('aria-hidden',String(!on));if(front)front.setAttribute('aria-hidden',String(on));}
  sync();b.addEventListener('click',function(){b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true'));sync();});
}
function setReveal(q,open){var a=document.getElementById(q.getAttribute('aria-controls'));q.setAttribute('aria-expanded',String(open));if(a)a.hidden=!open;}
var revealN=0;
function initReveal(q){
  if(q._ng)return;q._ng=1;
  var a=q.nextElementSibling;if(a&&!a.id)a.id='reveal-'+(++revealN);
  if(a)q.setAttribute('aria-controls',a.id);
  if(!q.querySelector('.chev'))q.insertAdjacentHTML('beforeend',icon('chevron-down','chev'));
  setReveal(q,q.getAttribute('aria-expanded')==='true');
  q.addEventListener('click',function(){setReveal(q,q.getAttribute('aria-expanded')!=='true');});
}
var tabsN=0;
function initTabs(el){
  if(el._ng)return;el._ng=1;var n=++tabsN;
  var tabs=$$('.tabs__tab',el),panels=$$('.tabs__panel',el);
  var list=$('.tabs__list',el);if(list)list.setAttribute('role','tablist');
  tabs.forEach(function(t,i){t.setAttribute('role','tab');t.id='tab-'+n+'-'+i;var p=panels[i];if(p){p.id='tabp-'+n+'-'+i;p.setAttribute('role','tabpanel');p.setAttribute('aria-labelledby',t.id);t.setAttribute('aria-controls',p.id);p.tabIndex=0;}
    t.addEventListener('click',function(){select(i,false);});
    t.addEventListener('keydown',function(e){var k=e.key,j=-1;if(k==='ArrowRight')j=(i+1)%tabs.length;else if(k==='ArrowLeft')j=(i-1+tabs.length)%tabs.length;else if(k==='Home')j=0;else if(k==='End')j=tabs.length-1;
      if(j>-1){e.preventDefault();select(j,true);}});});
  function select(i,focus){tabs.forEach(function(t,k){var on=k===i;t.setAttribute('aria-selected',String(on));t.tabIndex=on?0:-1;if(panels[k])panels[k].hidden=!on;});
    if(focus)tabs[i].focus();if(panels[i])replay(panels[i],'fx-fold');}
  var start=0;tabs.forEach(function(t,k){if(t.getAttribute('aria-selected')==='true')start=k;});
  tabs.forEach(function(t,k){t.setAttribute('aria-selected',String(k===start));t.tabIndex=k===start?0:-1;if(panels[k])panels[k].hidden=k!==start;});
}

/* stepper: Previous / Next / Auto-play / Slow-mo / Show all / Reset with a "Why did that happen?" caption.
   Optional data-target="diagram-id": each step's data-on="a b" lights [data-part] a and b in that diagram and dims the rest. */
function initStepper(el){
  if(el._ng)return;
  var steps=$$('.stepper__step',el);if(!steps.length)return;
  var why=$('[data-why-text]',el);
  var tgt=el.getAttribute('data-target')?document.getElementById(el.getAttribute('data-target')):null;
  var bar=document.createElement('div');bar.className='stepper__bar no-print';
  bar.innerHTML='<button class="btn btn--small" type="button" data-act="prev">'+icon('step-back')+'Previous</button>'+
    '<button class="btn btn--small btn--primary" type="button" data-act="next">'+icon('step-forward')+'Next step</button>'+
    '<button class="btn btn--small" type="button" data-act="play">'+icon('play')+'Auto-play</button>'+
    '<button class="btn btn--small" type="button" data-act="slow" aria-pressed="false">'+icon('wind')+'Slow-mo</button>'+
    '<button class="btn btn--small" type="button" data-act="all">'+icon('expand')+'Show all</button>'+
    '<button class="btn btn--small" type="button" data-act="reset">'+icon('reset')+'Reset</button>'+
    '<span class="stepper__count" aria-live="polite"></span>';
  el.appendChild(bar);
  var i=0,timer=null,slow=false;
  function btn(a){return $('[data-act="'+a+'"]',bar);}
  function render(){
    steps.forEach(function(s,k){s.classList.toggle('is-done',k<i);s.classList.toggle('is-current',k===i);s.classList.toggle('is-ahead',k>i);
      if(k===i)s.setAttribute('aria-current','step');else s.removeAttribute('aria-current');});
    if(why)why.textContent=steps[i].getAttribute('data-why')||'';
    if(tgt){var on=(steps[i].getAttribute('data-on')||'').split(/\s+/).filter(Boolean);
      $$('[data-part]',tgt).forEach(function(p){var hit=p.getAttribute('data-part').split(/\s+/).some(function(k){return on.indexOf(k)>-1;});
        p.classList.toggle('is-on',hit);p.classList.toggle('is-dim',on.length>0&&!hit);});}
    $('.stepper__count',bar).textContent='Step '+(i+1)+' of '+steps.length;
    btn('prev').disabled=i===0;btn('next').disabled=i===steps.length-1;
  }
  function go(k){i=Math.max(0,Math.min(steps.length-1,k));render();}
  function stop(){if(timer){clearInterval(timer);timer=null;}btn('play').innerHTML=icon('play')+'Auto-play';}
  function play(){stop();if(i>=steps.length-1)go(0);
    timer=setInterval(function(){if(i>=steps.length-1){stop();return;}go(i+1);},2200*(slow?2.5:1));btn('play').innerHTML=icon('pause')+'Pause';}
  bar.addEventListener('click',function(e){var b=e.target.closest('[data-act]');if(!b)return;var a=b.getAttribute('data-act');
    if(a==='prev'){stop();go(i-1);}else if(a==='next'){stop();go(i+1);}else if(a==='all'){stop();go(steps.length-1);}
    else if(a==='reset'){stop();go(0);}else if(a==='play'){timer?stop():play();}
    else if(a==='slow'){slow=!slow;b.setAttribute('aria-pressed',String(slow));el.style.setProperty('--tempo',slow?2.5:1);if(timer)play();}});
  el._ng={showAll:function(){stop();go(steps.length-1);},go:go};
  render();
}

/* K-map: data-vars 2|3|4, data-names "ABCD", data-ones "0,2", data-dc "5", data-groups '[[0,2,8,10]]' */
var GRAY2=[0,1,3,2],GRAY1=[0,1];
function bits(v,n){var s=v.toString(2);while(s.length<n)s='0'+s;return s;}
function initKmap(el){
  if(el._ng)return;el._ng=1;
  var v=parseInt(el.getAttribute('data-vars')||'4',10);var names=(el.getAttribute('data-names')||'ABCD').slice(0,v);
  var rb=v===4?2:1,cb=v-rb;var rows=rb===2?GRAY2:GRAY1,cols=cb===2?GRAY2:GRAY1;
  var ones=list(el.getAttribute('data-ones')),dc=list(el.getAttribute('data-dc'));
  var groups=[];try{groups=JSON.parse(el.getAttribute('data-groups')||'[]');}catch(e){}
  var gcol=['var(--p-tomato)','var(--p-cobalt)','var(--p-cyan)','var(--p-magenta)'];
  function list(s){return (s||'').split(',').filter(function(x){return x.trim()!=='';}).map(function(x){return parseInt(x,10);});}
  el.classList.add('kmap');el.style.gridTemplateColumns='auto repeat('+cols.length+',auto)';
  var h='<div class="kmap__corner">'+names.slice(0,rb)+'\\'+names.slice(rb)+'</div>';
  cols.forEach(function(c){h+='<div class="kmap__hd kmap__hd--col">'+bits(c,cb)+'</div>';});
  rows.forEach(function(r){h+='<div class="kmap__hd kmap__hd--row">'+bits(r,rb)+'</div>';
    cols.forEach(function(c){var m=(r<<cb)|c;h+='<button type="button" class="kcell" data-m="'+m+'"><span class="mi">'+m+'</span><span class="kv"></span></button>';});});
  el.innerHTML=h+'<p class="sr-only" aria-live="polite" data-kout></p>';
  var out=el.getAttribute('data-output')?document.getElementById(el.getAttribute('data-output')):null;
  function val(m){return ones.indexOf(m)>-1?1:(dc.indexOf(m)>-1?'X':0);}
  function paint(){
    $$('.kcell',el).forEach(function(c){var m=+c.getAttribute('data-m');var x=val(m);
      c.classList.toggle('is-1',x===1);c.classList.toggle('is-x',x==='X');c.classList.toggle('is-0',x===0);
      $('.kv',c).textContent=x;c.setAttribute('aria-label','m'+m+' = '+(x==='X'?'don\'t care':x));
      c.classList.remove('is-grouped','g2','is-wrap');c.style.removeProperty('--g');c.style.removeProperty('--g2');
      var gi=0;groups.forEach(function(g,k){if(g.indexOf(m)>-1){if(gi===0){c.classList.add('is-grouped');c.style.setProperty('--g',gcol[k%4]);if(isWrap(g))c.classList.add('is-wrap');}
        else{c.classList.add('g2');c.style.setProperty('--g2',gcol[k%4]);}gi++;}});});
    var txt='F = \u03a3m('+ones.slice().sort(function(a,b){return a-b;}).join(', ')+')'+(dc.length?' + d('+dc.slice().sort(function(a,b){return a-b;}).join(', ')+')':'');
    if(out)out.textContent=txt;$('[data-kout]',el).textContent=txt;
  }
  function isWrap(g){var rs={},cs={};g.forEach(function(m){rs[rows.indexOf(m>>cb)]=1;cs[cols.indexOf(m&((1<<cb)-1))]=1;});
    function wraps(set,len){return set[0]&&set[len-1]&&Object.keys(set).length<len;}return wraps(rs,rows.length)||wraps(cs,cols.length);}
  el.addEventListener('click',function(e){var c=e.target.closest('.kcell');if(!c||el.hasAttribute('data-readonly'))return;var m=+c.getAttribute('data-m');
    var x=val(m);ones=ones.filter(function(k){return k!==m;});dc=dc.filter(function(k){return k!==m;});
    if(x===0)ones.push(m);else if(x===1)dc.push(m);groups=[];paint();});
  paint();
}
function initTruth(t){
  if(t._ng)return;t._ng=1;
  $$('.tt__out',t).forEach(function(c){c.tabIndex=0;c.setAttribute('role','button');paintTT(c);
    function cyc(){var v=c.textContent.trim();c.textContent=v==='0'?'1':(v==='1'?'X':'0');paintTT(c);}
    c.addEventListener('click',cyc);c.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();cyc();}});});
  $$('tbody tr',t).forEach(function(r){r.addEventListener('mouseenter',function(){r.classList.add('is-active');});r.addEventListener('mouseleave',function(){r.classList.remove('is-active');});});
}
function paintTT(c){var v=c.textContent.trim();c.classList.toggle('is-1',v==='1');c.classList.toggle('is-x',v==='X');c.setAttribute('aria-label','Output '+(v==='X'?'don\'t care':v)+', press to change');}

/* bit toggle row: data-bits="8" data-value="5" data-signed */
function initBits(el){
  if(el._ng)return;el._ng=1;
  var n=parseInt(el.getAttribute('data-bits')||'8',10),val=parseInt(el.getAttribute('data-value')||'0',10)>>>0,signed=el.hasAttribute('data-signed');
  var h='<div class="bits__row" role="group" aria-label="'+n+' bit switches">';
  for(var i=n-1;i>=0;i--){var pv=Math.pow(2,i);var lbl=(signed&&i===n-1)?'\u2212'+pv:String(pv);
    h+='<button type="button" class="bit'+(signed&&i===n-1?' bit--sign':'')+'" data-i="'+i+'" aria-label="Bit '+i+', place value '+lbl+'"><span class="bit__pv">'+lbl+'</span><span class="bit__sw"></span><span class="bit__v">0</span></button>';}
  h+='</div><div class="bits__out" aria-live="polite"></div>';
  el.classList.add('bits');el.innerHTML=h;
  function paint(){
    $$('.bit',el).forEach(function(b){var i=+b.getAttribute('data-i');var on=(val>>>i)&1;b.setAttribute('aria-pressed',String(!!on));$('.bit__v',b).textContent=on;});
    var bin=bits(val,n).replace(/(\d{4})(?=\d)/g,'$1 ');
    var hex=val.toString(16).toUpperCase();while(hex.length<Math.ceil(n/4))hex='0'+hex;
    var o='<span><b>Binary</b>'+bin+'</span><span><b>Unsigned</b>'+val+'</span><span><b>Hex</b>'+hex+'H</span>';
    if(signed){var s=(val&Math.pow(2,n-1))?val-Math.pow(2,n):val;o+='<span><b>2\'s complement</b>'+s+'</span>';}
    $('.bits__out',el).innerHTML=o;
  }
  el.addEventListener('click',function(e){var b=e.target.closest('.bit');if(!b)return;val=(val^(1<<+b.getAttribute('data-i')))>>>0;paint();});
  paint();
}

/* gate with glowing wires: data-gate="and|or|xor|nand|nor|xnor|not" */
var GATES={and:function(a,b){return a&b;},or:function(a,b){return a|b;},xor:function(a,b){return a^b;},nand:function(a,b){return 1-(a&b);},nor:function(a,b){return 1-(a|b);},xnor:function(a,b){return 1-(a^b);},not:function(a){return 1-a;}};
function initGate(el){
  if(el._ng)return;el._ng=1;
  var type=el.getAttribute('data-gate');var s={a:0,b:0,y:0};
  var pins=$$('.dg-pin',el);
  pins.forEach(function(p){p.setAttribute('tabindex','0');p.setAttribute('role','switch');
    function flip(){var k=p.getAttribute('data-in');s[k]=1-s[k];paint();}
    p.addEventListener('click',flip);p.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();flip();}});});
  function paint(){
    s.y=GATES[type](s.a,s.b);
    pins.forEach(function(p){var k=p.getAttribute('data-in');p.classList.toggle('is-on',!!s[k]);p.setAttribute('aria-checked',String(!!s[k]));p.setAttribute('aria-label','Input '+k.toUpperCase()+' is '+s[k]);
      var t=$('text',p);if(t)t.textContent=s[k];});
    $$('[data-sig]',el).forEach(function(w){w.classList.toggle('is-live',!!s[w.getAttribute('data-sig')]);});
    $$('[data-out]',el).forEach(function(o){o.textContent=s.y;});
    var r=$('[data-gate-readout]',el);if(r)r.textContent=type.toUpperCase()+': A = '+s.a+', B = '+s.b+'  so  Y = '+s.y;
  }
  paint();
}

/* relations map from JSON: {viewBox, nodes:[{id,label,x,y,color,later,note}], links:[{a,b,text}]} */
var NODE_FILL={cyan:'#4fb3f2',cobalt:'#3f5fe6',tomato:'#f05a45',yellow:'#ffcf3a',magenta:'#ef6aa8',lilac:'#a98bf5',mint:'#4cc98a',orange:'#ff9a2e',lime:'#a6d63a',kraft:'#e2b876',paper:'#f8f9ff'};
function initRelmap(el){
  if(el._ng)return;el._ng=1;
  var data;try{data=JSON.parse($('script[type="application/json"]',el).textContent);}catch(e){return;}
  var byId={};data.nodes.forEach(function(n){byId[n.id]=n;n.w=Math.max(84,n.label.length*11.6+36);});
  var vb=data.viewBox||'0 0 720 420';
  var svg='<svg class="relmap__svg" viewBox="'+vb+'" role="group" aria-label="Relations map">';
  data.links.forEach(function(l,i){var a=byId[l.a],b=byId[l.b];if(!a||!b)return;svg+='<line class="rel-link" data-i="'+i+'" x1="'+a.x+'" y1="'+a.y+'" x2="'+b.x+'" y2="'+b.y+'"/>';});
  data.nodes.forEach(function(n){var f=NODE_FILL[n.color||'paper']||n.color;var txt=n.color==='cobalt'?'#fff':'#1b1d3a';
    svg+='<g class="rel-node'+(n.later?' is-later':'')+'" data-id="'+n.id+'" tabindex="0" role="button" aria-label="'+esc(n.label)+(n.later?' (later module)':'')+'">'+
      '<rect class="shadow" x="'+(n.x-n.w/2-5)+'" y="'+(n.y-27)+'" width="'+(n.w+10)+'" height="54" rx="16"/>'+
      '<rect class="body" x="'+(n.x-n.w/2)+'" y="'+(n.y-22)+'" width="'+n.w+'" height="44" rx="12" fill="'+f+'"/>'+
      '<text x="'+n.x+'" y="'+(n.y+6.5)+'" text-anchor="middle" style="fill:'+txt+'">'+esc(n.label)+'</text></g>';});
  svg+='</svg>';
  el.classList.add('relmap');
  /* phones get the same nodes as a wrap of chips (no sideways scrolling); the panel lists the links */
  var chips='<div class="relmap__chips" role="group" aria-label="Topics in the relations map">'+data.nodes.map(function(n){var f=NODE_FILL[n.color||'paper']||n.color;
    return '<button class="relmap__chip'+(n.later?' is-later':'')+'" type="button" data-id="'+n.id+'" aria-pressed="false" style="--node:'+f+'"><span class="relmap__dot"></span>'+esc(n.label)+(n.later?'<span class="sr-only"> (later module)</span>':'')+'</button>';}).join('')+'</div>';
  el.innerHTML='<div class="relmap__frame">'+svg+'</div>'+chips+'<div class="relmap__panel" aria-live="polite"><h4>Pick a node</h4><p class="muted">Select any node to see how it connects. Dashed nodes belong to modules you have not reached yet.</p></div>';
  /* size each tag to its measured label; the estimate above is the fallback */
  $$('.rel-node',el).forEach(function(g){var t=$('text',g),w;try{w=t.getBBox().width;}catch(e){w=0;}
    if(!w)return;var n=byId[g.getAttribute('data-id')];n.w=Math.max(84,w+36);
    $$('rect',g).forEach(function(r,i){r.setAttribute('width',n.w+(i===0?10:0));r.setAttribute('x',n.x-n.w/2-(i===0?5:0));});});
  var panel=$('.relmap__panel',el);
  function activate(id){
    var n=byId[id];var links=[];
    $$('.rel-link',el).forEach(function(line){var l=data.links[+line.getAttribute('data-i')];var on=l.a===id||l.b===id;line.classList.toggle('is-hot',on);line.classList.toggle('is-dim',!on);if(on)links.push(l);});
    var near={};near[id]=1;links.forEach(function(l){near[l.a]=1;near[l.b]=1;});
    $$('.rel-node',el).forEach(function(g){var gid=g.getAttribute('data-id');g.classList.toggle('is-active',gid===id);g.classList.toggle('is-dim',!near[gid]);});
    $$('.relmap__chip',el).forEach(function(c){var cid=c.getAttribute('data-id');c.setAttribute('aria-pressed',String(cid===id));c.classList.toggle('is-near',cid!==id&&!!near[cid]);});
    panel.innerHTML='<h4>'+esc(n.label)+'</h4>'+(n.note?'<p>'+esc(n.note)+'</p>':'')+
      (links.length?'<ul>'+links.map(function(l){return '<li><b>'+esc(byId[l.a].label)+'</b> and <b>'+esc(byId[l.b].label)+'</b>: '+esc(l.text)+'</li>';}).join('')+'</ul>':'<p class="muted">No links yet.</p>');
  }
  $$('.relmap__chip',el).forEach(function(c){c.addEventListener('click',function(){activate(c.getAttribute('data-id'));});});
  $$('.rel-node',el).forEach(function(g){g.addEventListener('click',function(){activate(g.getAttribute('data-id'));});
    g.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();activate(g.getAttribute('data-id'));}});});
}

/* ---------- computer-structure widgets (Module 1) ---------- */

/* bus game: say which bus a packet rides, then watch it travel there.
   <div data-busgame><script type="application/json">[{label,what,bus:addr|data|ctrl,from:cpu|mem|io,to,why}]</script></div> */
var BUS_Y={addr:150,data:190,ctrl:230},BUS_NAME={addr:'Address bus',data:'Data bus',ctrl:'Control bus'};
/* Drawn 400 units wide so the labels stay readable on a phone (see capDiagram). */
var BOX_X={cpu:10,mem:140,io:270},BOX_NAME={cpu:'CPU',mem:'Memory',io:'I/O device'};
var TAP={addr:22,data:60,ctrl:98};
function busFigure(){
  var s='<svg class="dg busgame__svg" viewBox="0 0 400 250" role="img" aria-label="CPU, memory and an I/O device joined by the address, data and control buses">';
  ['addr','data','ctrl'].forEach(function(b){s+='<path class="dg-bus-outline" d="M10 '+BUS_Y[b]+'H390"/><path class="dg-bus dg-bus--'+b+'" data-bus="'+b+'" d="M10 '+BUS_Y[b]+'H390"/>';});
  Object.keys(BOX_X).forEach(function(k){var x=BOX_X[k];
    ['addr','data','ctrl'].forEach(function(b){s+='<path class="dg-wire" d="M'+(x+TAP[b])+' 90V'+BUS_Y[b]+'"/><circle class="dg-node" cx="'+(x+TAP[b])+'" cy="'+BUS_Y[b]+'" r="5"/>';});
    s+='<rect class="dg-part'+(k==='cpu'?' dg-part--accent':'')+'" x="'+x+'" y="20" width="120" height="70" rx="10"/>'+
      '<text x="'+(x+60)+'" y="61" text-anchor="middle"'+(k==='cpu'?' style="fill:#1b1d3a"':'')+'>'+BOX_NAME[k]+'</text>';});
  return s+'<g class="busgame__packet" opacity="0"><rect x="-36" y="-15" width="72" height="30" rx="10"/><text x="0" y="5.5" text-anchor="middle" class="dg-mono"></text></g></svg>';
}
function initBusGame(el){
  if(el._ng)return;el._ng=1;
  var data;try{data=JSON.parse($('script[type="application/json"]',el).textContent);}catch(e){return;}
  var i=0,score=0,anim=null;
  el.classList.add('busgame');
  el.innerHTML='<figure class="diagram">'+busFigure()+
    '<div class="dg-legend"><span><i style="background:var(--bus-addr)"></i>Address bus</span><span><i style="background:var(--bus-data)"></i>Data bus</span><span><i style="background:var(--bus-ctrl)"></i>Control bus</span></div></figure>'+
    '<div class="busgame__card" aria-live="polite"></div>';
  var svg=$('svg',el),pk=$('.busgame__packet',svg),card=$('.busgame__card',el);
  function place(x,y){pk.style.transform='translate('+x+'px,'+y+'px)';}
  function ride(p){
    var b=p.bus,xa=BOX_X[p.from],xb=BOX_X[p.to];
    var pts=[[xa+60,118],[xa+TAP[b],BUS_Y[b]],[xb+TAP[b],BUS_Y[b]],[xb+60,118]];
    if(anim){anim.cancel();anim=null;}
    if(isCalm()||!pk.animate){place(pts[3][0],pts[3][1]);return;}
    var d=[0],t=0;for(var k=1;k<pts.length;k++){t+=Math.hypot(pts[k][0]-pts[k-1][0],pts[k][1]-pts[k-1][1]);d.push(t);}
    anim=pk.animate(pts.map(function(q,k){return {transform:'translate('+q[0]+'px,'+q[1]+'px)',offset:d[k]/t};}),{duration:1500,easing:'ease-in-out'});
    anim.onfinish=function(){anim=null;place(pts[3][0],pts[3][1]);};
  }
  function lit(bus){$$('[data-bus]',svg).forEach(function(x){var on=x.getAttribute('data-bus')===bus;x.classList.toggle('is-on',!!bus&&on);x.classList.toggle('is-dim',!!bus&&!on);});}
  function show(){
    var p=data[i];lit(null);if(anim){anim.cancel();anim=null;}
    pk.setAttribute('opacity','1');$('text',pk).textContent=p.label;place(BOX_X[p.from]+60,118);
    card.innerHTML='<p class="busgame__count">Packet '+(i+1)+' of '+data.length+'. Score: '+score+'</p>'+
      '<p class="busgame__q"><b class="busgame__tag">'+esc(p.label)+'</b> goes from the '+BOX_NAME[p.from]+' to the '+BOX_NAME[p.to]+'. It is '+esc(p.what)+'</p>'+
      '<p class="busgame__ask">Which bus does it ride?</p>'+
      '<div class="btn-row">'+['addr','data','ctrl'].map(function(b){return '<button class="btn busgame__pick busgame__pick--'+b+'" type="button" data-pick="'+b+'">'+BUS_NAME[b]+'</button>';}).join('')+'</div>'+
      '<div class="busgame__why" hidden></div>';
  }
  card.addEventListener('click',function(e){
    var b=e.target.closest('[data-pick]');
    if(b){var p=data[i],pick=b.getAttribute('data-pick'),ok=pick===p.bus;if(ok)score++;
      $$('[data-pick]',card).forEach(function(x){x.disabled=true;var k=x.getAttribute('data-pick');x.classList.toggle('is-correct',k===p.bus);x.classList.toggle('is-wrong',k===pick&&!ok);});
      lit(p.bus);ride(p);caption(ok?'CLICK!':'MISS!',{tone:ok?'good':'bad',at:b});
      var w=$('.busgame__why',card);w.hidden=false;var last=i===data.length-1;
      w.innerHTML='<p><b>'+(ok?'Right: the ':'Not that one. It rides the ')+BUS_NAME[p.bus]+(ok?'.':'.')+'</b> '+esc(p.why)+'</p>'+
        '<div class="btn-row"><button class="btn btn--primary" type="button" data-nextp>'+icon(last?'reset':'step-forward')+(last?'Play again':'Next packet')+'</button>'+
        (last?'<span class="busgame__final">Final score: '+score+' of '+data.length+'</span>':'')+'</div>';
      $('[data-nextp]',w).focus();return;}
    if(e.target.closest('[data-nextp]')){if(i===data.length-1){i=0;score=0;}else i++;show();}
  });
  show();
}

/* rank: put items in order by dragging the grip or with the arrow buttons.
   <div data-rank data-top="Fastest" data-bottom="Slowest"><ol><li>first</li>...</ol></div>, written in the CORRECT order */
function initRank(el){
  if(el._ng)return;el._ng=1;
  var items=$$('li',el).map(function(li,k){return {k:k,html:li.innerHTML,text:li.textContent.trim()};});
  var top=el.getAttribute('data-top')||'Top',bottom=el.getAttribute('data-bottom')||'Bottom';
  el.classList.add('rank');
  el.innerHTML='<p class="rank__end">'+icon('arrow-up')+esc(top)+'</p><ol class="rank__list"></ol><p class="rank__end rank__end--bottom">'+icon('arrow-up','is-down')+esc(bottom)+'</p>'+
    '<div class="btn-row"><button class="btn btn--primary" type="button" data-rk="check">'+icon('check')+'Check my order</button>'+
    '<button class="btn" type="button" data-rk="show">'+icon('eye')+'Show the answer</button><button class="btn" type="button" data-rk="shuffle">'+icon('shuffle')+'Shuffle</button></div>'+
    '<p class="rank__out" aria-live="polite"></p>';
  var list=$('.rank__list',el),out=$('.rank__out',el);
  function build(order){
    list.innerHTML=order.map(function(it){return '<li class="rank__item" data-k="'+it.k+'"><span class="rank__grip" aria-hidden="true">'+icon('menu')+'</span><span class="rank__lbl">'+it.html+'</span>'+
      '<span class="rank__btns"><button type="button" class="rank__mv" data-mv="-1" aria-label="Move '+esc(it.text)+' up">'+icon('arrow-up')+'</button>'+
      '<button type="button" class="rank__mv" data-mv="1" aria-label="Move '+esc(it.text)+' down">'+icon('arrow-up','is-down')+'</button></span></li>';}).join('');
    out.textContent='';
  }
  function mark(li,ok){var m=$('.rank__mark',li);if(!m){m=document.createElement('span');m.className='rank__mark';li.insertBefore(m,$('.rank__btns',li));}m.innerHTML=icon(ok?'check':'cross')+'<span class="sr-only">'+(ok?'right place':'wrong place')+'</span>';}
  function clear(){$$('.rank__item',list).forEach(function(li){li.classList.remove('is-right','is-wrong');var m=$('.rank__mark',li);if(m)li.removeChild(m);});}
  function fresh(){var o;do{o=shuffle(items);}while(items.length>2&&o.every(function(it,k){return it.k===k;}));build(o);}
  fresh();
  list.addEventListener('click',function(e){var b=e.target.closest('[data-mv]');if(!b)return;var li=b.closest('li'),d=+b.getAttribute('data-mv');
    var sib=d<0?li.previousElementSibling:li.nextElementSibling;if(!sib)return;clear();
    if(d<0)list.insertBefore(li,sib);else list.insertBefore(sib,li);
    $('[data-mv="'+d+'"]',li).focus();announce(li.textContent.trim()+' is now number '+($$('.rank__item',list).indexOf(li)+1));});
  /* pointer drag on the grip (mouse, pen and touch) */
  var drag=null;
  list.addEventListener('pointerdown',function(e){var g=e.target.closest('.rank__grip');if(!g)return;e.preventDefault();
    drag=g.closest('li');drag.classList.add('is-dragging');clear();try{g.setPointerCapture(e.pointerId);}catch(x){}});
  list.addEventListener('pointermove',function(e){if(!drag)return;
    var prev=drag.previousElementSibling,next=drag.nextElementSibling;
    if(prev){var r=prev.getBoundingClientRect();if(e.clientY<r.top+r.height/2){list.insertBefore(drag,prev);return;}}
    if(next){var q=next.getBoundingClientRect();if(e.clientY>q.top+q.height/2)list.insertBefore(next,drag);}});
  function drop(){if(drag){drag.classList.remove('is-dragging');drag=null;}}
  list.addEventListener('pointerup',drop);list.addEventListener('pointercancel',drop);
  el.addEventListener('click',function(e){var b=e.target.closest('[data-rk]');if(!b)return;var a=b.getAttribute('data-rk');
    if(a==='shuffle'){fresh();return;}
    if(a==='show'){build(items);$$('.rank__item',list).forEach(function(li){li.classList.add('is-right');mark(li,true);});out.textContent='This is the correct order, from '+top.toLowerCase()+' to '+bottom.toLowerCase()+'.';return;}
    var n=0;$$('.rank__item',list).forEach(function(li,k){var ok=+li.getAttribute('data-k')===k;if(ok)n++;li.classList.toggle('is-right',ok);li.classList.toggle('is-wrong',!ok);mark(li,ok);});
    out.textContent=n===items.length?'All '+n+' in the right place.':n+' of '+items.length+' in the right place. Items marked with a cross are in the wrong spot.';
    if(n===items.length)caption('CLICK!',{tone:'good',at:b});});
}

/* address-bus calculator: <div data-addrcalc></div>; every line of working updates as you type */
function pow2Unit(k){var u=[[40,'T'],[30,'G'],[20,'M'],[10,'K']];for(var j=0;j<u.length;j++){if(k>=u[j][0])return Math.pow(2,k-u[j][0])+u[j][1];}return String(Math.pow(2,k));}
function initAddrCalc(el){
  if(el._ng)return;el._ng=1;
  el.classList.add('calc');
  el.innerHTML='<div class="calc__in"><label class="field"><span class="field__label">Address lines, n</span><input type="number" inputmode="numeric" min="1" max="40" value="16" data-n></label>'+
    '<label class="field"><span class="field__label">Bits in each location, w</span><select data-w><option value="1">1</option><option value="4">4</option><option value="8" selected>8 (byte-addressable)</option><option value="16">16</option><option value="32">32</option><option value="64">64</option></select></label></div>'+
    '<ol class="calc__out" aria-live="polite"></ol>';
  var nIn=$('[data-n]',el),wIn=$('[data-w]',el),out=$('.calc__out',el);
  function sup(k){return '2<sup>'+k+'</sup>';}
  function paint(){
    var n=Math.round(+nIn.value);if(!(n>=1&&n<=40)){out.innerHTML='<li>Enter a whole number of address lines from 1 to 40.</li>';return;}
    var w=+wIn.value,lw=Math.round(Math.log(w)/Math.LN2),loc=Math.pow(2,n);
    var hex=(loc-1).toString(16).toUpperCase();var digits=Math.ceil(n/4);while(hex.length<digits)hex='0'+hex;var zero=new Array(digits+1).join('0');
    var kb=n+lw-3;
    var bytes=kb>=0?(kb>=10?pow2Unit(kb).replace(/([A-Z])$/,' $1')+'B ('+sup(kb)+' bytes)':Math.pow(2,kb)+(kb===0?' byte':' bytes')):(loc*w/8)+' of a byte';
    out.innerHTML=
      '<li><b>Locations</b> = '+sup('n')+' = '+sup(n)+' = '+loc.toLocaleString('en-US')+(n>=10?' = '+pow2Unit(n):'')+'</li>'+
      '<li><b>Addresses</b> run from 0 to '+sup('n')+' &minus; 1, which is '+zero+'H to '+hex+'H ('+digits+' hex digit'+(digits>1?'s':'')+', the top one is '+(loc-1).toLocaleString('en-US')+')</li>'+
      '<li><b>Capacity</b> = locations &times; bits per location = '+sup(n)+' &times; '+w+' = '+sup(n)+' &times; '+sup(lw)+' = '+sup(n+lw)+' bits</li>'+
      '<li><b>In bytes</b>: divide by 8 = '+sup(3)+', so '+sup(n+lw)+' &divide; '+sup(3)+' = '+bytes+'</li>'+
      '<li><b>Data bus</b>: '+(w===8?'an ':'a ')+w+'-bit data bus moves one whole location per transfer. Widening it changes bits per transfer, never the number of locations.</li>';
  }
  nIn.addEventListener('input',paint);wIn.addEventListener('change',paint);paint();
}

/* ---------- battle quiz ---------- */
NG.banks={};
NG.registerBank=function(id,questions){NG.banks[id]=questions;};
function initQuiz(el){
  if(el._ng)return;el._ng=1;
  var id=el.getAttribute('data-quiz')||'quiz';
  var bank=[];try{bank=JSON.parse($('script[type="application/json"]',el).textContent);}catch(e){bank=NG.banks[id]||[];}
  NG.banks[id]=bank;
  var retrievalFrom=(el.getAttribute('data-retrieval')||'').split(',').filter(Boolean);
  var rec=store.quiz[id]||(store.quiz[id]={best:null,missed:[]});
  var mixed=el.hasAttribute('data-mixed'),talks=!!el.closest('.section--practice');
  var round=[],i=0,correct=0,streak=0,results=[],hintUsed=false,answered=false,order=[];
  el.innerHTML='<div class="battle"><div class="battle__arena"><div class="scene">'+scene('battle')+'</div>'+
      '<div class="fighter" data-hero><span data-hero-art></span><span class="fighter__name">Bit</span><div class="streak" aria-label="Streak"><span></span><span></span><span></span><span></span><span></span></div></div>'+
      '<div class="fighter" data-foe-f>'+foe()+'<span class="fighter__name">Static</span><div class="hpbar" role="img" aria-label="Foe health"><i></i></div></div>'+
      '<div class="battle__floor"></div></div>'+(talks?'<div class="battle__say" hidden><span class="battle__sayname">Bit</span><p></p></div>':'')+'<div class="battle__body" aria-live="polite"></div></div>';
  var body=$('.battle__body',el),hero=$('[data-hero]',el),foeEl=$('[data-foe-f]',el);
  function heroPose(p){$('[data-hero-art]',el).innerHTML=bit(p,'Bit');}
  var sayBox=$('.battle__say',el);
  function bitSays(t){if(!sayBox)return;sayBox.hidden=!t;$('p',sayBox).textContent=t||'';}
  function hud(){var total=round.length||1;$('.hpbar i',el).style.setProperty('--hp',Math.max(0,100-correct/total*100)+'%');
    $$('.streak span',el).forEach(function(s,k){s.classList.toggle('is-on',k<Math.min(streak,5));});}
  heroPose('idle');
  function topics(){var t={};bank.forEach(function(q){t[q.topic]=1;});return Object.keys(t);}
  function setup(){
    round=[];hud();heroPose('idle');bitSays(talks?'Pick a round. I will give you a hint if you use an item, and after each answer I will tell you why the wrong options are tempting.':'');
    var best=rec.best!=null?'Best so far: '+rec.best+'%.':'No rounds played yet.';
    body.innerHTML='<div class="battle__setup"><p>Answer to attack. Use an item for a hint. Flee to reveal the answer (it will not score). Every answer explains why each wrong option is tempting.</p>'+
      '<label class="field"><span class="field__label">Round size</span><select data-size><option value="5">5 questions</option><option value="10">10 questions</option><option value="all">Whole bank ('+bank.length+')</option></select></label>'+
      (mixed?'<label class="field"><span class="field__label">Round type</span><select data-mix><option value="">This module only</option><option value="mixed">Mixed with earlier modules</option></select></label>':'')+
      '<label class="field"><span class="field__label">Topic</span><select data-topic><option value="">All topics</option>'+topics().map(function(t){return '<option>'+esc(t)+'</option>';}).join('')+'</select></label>'+
      '<label class="field"><span class="field__label">Difficulty</span><select data-diff><option value="">Any</option><option>Easy</option><option>Medium</option><option>Hard</option><option>Trap</option></select></label>'+
      '<div class="btn-row"><button class="btn btn--primary" type="button" data-go>'+icon('sword')+'Start battle</button>'+
      (rec.missed&&rec.missed.length?'<button class="btn" type="button" data-missed>'+icon('reset')+'Retry the '+rec.missed.length+' I missed</button>':'')+'</div>'+
      '<p class="muted">'+best+(retrievalFrom.length?' Each round adds 3 retrieval questions from earlier modules.':'')+'</p></div>';
    $('[data-go]',body).addEventListener('click',function(){
      var size=$('[data-size]',body).value,tp=$('[data-topic]',body).value,df=$('[data-diff]',body).value;
      var pool=bank.filter(function(q){return (!tp||q.topic===tp)&&(!df||q.diff===df);});
      if(!pool.length){toast('No questions match those filters. Pick another topic or difficulty.');return;}
      pool=shuffle(pool);if(size!=='all')pool=pool.slice(0,parseInt(size,10));
      var extra=[];retrievalFrom.forEach(function(b){(NG.banks[b]||[]).forEach(function(q){extra.push(Object.assign({retrieval:b},q));});});
      var mx=$('[data-mix]',body);
      if(mx&&mx.value==='mixed'&&extra.length){var n=size==='all'?bank.length:parseInt(size,10),half=Math.ceil(n/2);
        bitSays('A mixed round: about half of these come from earlier modules, so you practise switching between topics like you will in the exam.');
        start(shuffle(bank.filter(function(q){return !df||q.diff===df;})).slice(0,half).concat(shuffle(extra).slice(0,n-half)));return;}
      start(pool.concat(shuffle(extra).slice(0,extra.length?3:0)));});
    var m=$('[data-missed]',body);
    if(m)m.addEventListener('click',function(){start(bank.filter(function(q){return rec.missed.indexOf(q.id)>-1;}));});
  }
  function start(qs){round=shuffle(qs);i=0;correct=0;streak=0;results=[];hud();ask();}
  function ask(){
    var q=round[i];hintUsed=false;answered=false;heroPose('thinking');bitSays(talks?(q.retrieval?'This one comes from an earlier module. Take your time and think back.':'Read the question carefully, then press Attack when you are ready to answer.'):'');
    order=shuffle(q.options.map(function(_,k){return k;}));
    var d=(q.diff||'Easy');
    body.innerHTML='<div class="qcard"><div class="qcard__tags"><span class="tag tag--'+d.toLowerCase()+'">'+esc(d)+'</span><span class="tag tag--topic">'+esc(q.topic||'General')+'</span>'+
      (q.retrieval?'<span class="tag tag--retrieval">Retrieval</span>':'')+'<span class="qcard__count">Question '+(i+1)+' of '+round.length+'</span></div>'+
      '<p class="qcard__q">'+q.q+'</p><div class="opts" hidden>'+order.map(function(k,pos){return '<button class="opt" type="button" data-k="'+k+'"><span class="opt__key">'+'ABCD'[pos]+'</span><span><span class="opt__txt">'+q.options[k]+'</span><span class="opt__why" hidden></span></span></button>';}).join('')+'</div>'+
      '<p class="hint" hidden></p><div class="explain" hidden></div></div>'+
      '<div class="battle__menu" role="group" aria-label="Battle menu">'+
        '<button class="cmd cmd--attack" type="button" data-cmd="attack">'+icon('sword')+'<span>ATTACK<small>Answer</small></span></button>'+
        '<button class="cmd cmd--item" type="button" data-cmd="item">'+icon('flask')+'<span>ITEM<small>Hint</small></span></button>'+
        '<button class="cmd cmd--flee" type="button" data-cmd="flee">'+icon('door')+'<span>FLEE<small>Reveal</small></span></button></div>';
    var card=$('.qcard',body);replay(card,'fx-fold');
    $('.battle__menu',body).addEventListener('click',function(e){var b=e.target.closest('[data-cmd]');if(!b||b.disabled)return;var c=b.getAttribute('data-cmd');
      if(c==='attack'){$('.opts',body).hidden=false;b.disabled=true;$('.opt',body).focus();}
      else if(c==='item'){var h=$('.hint',body);h.hidden=false;h.innerHTML=icon('flask')+' <b>Hint:</b> '+(q.hint||'No hint for this one.');hintUsed=true;b.disabled=true;
        if(talks){heroPose('pointing');bitSays('Here is a nudge: '+(q.hint||'I do not have a hint for this one, so trust your working.'));}}
      else if(c==='flee'){finish(-1);}});
    $('.opts',body).addEventListener('click',function(e){var b=e.target.closest('.opt');if(!b||answered)return;finish(+b.getAttribute('data-k'));});
  }
  function finish(k){
    if(answered)return;answered=true;var q=round[i];var ok=k===q.answer;var fled=k===-1;
    $('.opts',body).hidden=false;
    $$('.opt',body).forEach(function(b){var kk=+b.getAttribute('data-k');b.disabled=true;
      if(kk===q.answer)b.classList.add('is-correct');else if(kk===k)b.classList.add('is-wrong');
      var w=$('.opt__why',b);var txt=(q.why&&q.why[kk])||'';if(kk===q.answer)txt='Correct. '+txt;if(txt){w.hidden=false;w.textContent=txt;}});
    var ex=$('.explain',body);ex.hidden=false;
    var verdict=fled?'<span class="explain__verdict is-fled">FLED! Here is the answer</span>':(ok?'<span class="explain__verdict is-good">CLICK! Correct</span>':'<span class="explain__verdict is-bad">MISS! Not quite</span>');
    ex.innerHTML=verdict+'<p>'+(q.explain||'')+'</p>';
    results.push({q:q,ok:ok,fled:fled,hint:hintUsed});
    var card=$('.qcard',body);replay(card,'fx-glitch');
    if(talks){var plain=function(h){var d=document.createElement('div');d.innerHTML=h;return d.textContent;};
      var pick=k>-1?plain(q.options[k]):'';
      bitSays(fled?'Here is the answer: '+plain(q.options[q.answer])+'. '+((q.why&&q.why[q.answer])||'')
        :ok?'Yes, '+pick+' is right. '+((q.why&&q.why[k])||'')
        :'You picked '+pick+'. '+((q.why&&q.why[k])||'That one is not right.')+' The answer is '+plain(q.options[q.answer])+'.');}
    if(ok){correct++;streak++;heroPose('celebrating');replay(foeEl,'is-hit');caption(streak>=3?'COMBO!':'CLICK!',{tone:'good',at:foeEl});}
    else{streak=0;heroPose(fled?'idle':(talks?'careful':'confused'));if(!fled){replay(hero,'is-hit');caption('MISS!',{tone:'bad',at:hero});}}
    hud();
    var menu=$('.battle__menu',body);var last=i===round.length-1;
    menu.innerHTML='<button class="cmd cmd--attack" type="button" data-next style="grid-column:1/-1">'+icon(last?'trophy':'step-forward')+'<span>'+(last?'SEE RESULTS':'NEXT QUESTION')+'</span></button>';
    $('[data-next]',menu).addEventListener('click',function(){if(last)result();else{i++;ask();}});
    $('[data-next]',menu).focus();
  }
  function result(){
    var pct=Math.round(correct/round.length*100);
    var missed=results.filter(function(r){return !r.ok;}).map(function(r){return r.q;});
    var ids=missed.filter(function(q){return !q.retrieval;}).map(function(q){return q.id;});
    var correctIds=results.filter(function(r){return r.ok;}).map(function(r){return r.q.id;});
    rec.missed=(rec.missed||[]).filter(function(x){return correctIds.indexOf(x)===-1;});
    ids.forEach(function(x){if(rec.missed.indexOf(x)===-1)rec.missed.push(x);});
    var newBest=rec.best==null||pct>rec.best;if(newBest)rec.best=pct;store.quiz[id]=rec;save();
    heroPose(pct>=70?'celebrating':'thinking');bitSays(talks?(pct===100?'Every answer right. You are ready for the review page.':pct>=70?'Strong round. Retry the ones you missed so they stick.':'This topic needs another pass. Go back to the lesson steps for the questions you missed, then try again.'):'');if(pct>=70)caption(pct===100?'FLAWLESS!':'VICTORY!',{tone:'good',at:hero});
    body.innerHTML='<div class="battle__result"><div class="qcard"><p class="muted" style="margin:0">Round complete</p><p class="score-big">'+correct+' / '+round.length+'</p>'+
      '<p>'+pct+'% correct'+(newBest?', a new best.':'. Best so far: '+rec.best+'%.')+' Hints used: '+results.filter(function(r){return r.hint;}).length+'.</p>'+
      (missed.length?'<h4>Review these</h4><ul>'+missed.map(function(q){return '<li><b>'+esc(q.topic||'')+':</b> '+q.q+'</li>';}).join('')+'</ul>':'<p>No misses. Static is defeated.</p>')+
      '<div class="btn-row">'+(ids.length?'<button class="btn btn--primary" type="button" data-retry>'+icon('reset')+'Retry missed</button>':'')+
      '<button class="btn" type="button" data-again>'+icon('shuffle')+'New round</button></div></div></div>';
    var r=$('[data-retry]',body);if(r)r.addEventListener('click',function(){start(missed.filter(function(q){return !q.retrieval;}));});
    $('[data-again]',body).addEventListener('click',setup);
  }
  el.addEventListener('keydown',function(e){if(answered||!round.length)return;var opts=$('.opts',body);if(!opts||opts.hidden)return;
    var n='1234'.indexOf(e.key);if(n>-1){var b=$$('.opt',body)[n];if(b){e.preventDefault();b.click();}}});
  setup();
}

/* ---------- 3D stage with automatic 2D fallback ---------- */
NG.hasWebGL=function(){try{var c=document.createElement('canvas');return !!(window.WebGLRenderingContext&&(c.getContext('webgl')||c.getContext('experimental-webgl')));}catch(e){return false;}};
function supports3D(){return !!(window.CSS&&CSS.supports&&CSS.supports('transform-style','preserve-3d'));}
function initStage(el){
  if(el._ng)return;el._ng=1;
  var forced=null;var viewBtn=$('[data-stage-view]',el),openBtn=$('[data-stage-open]',el),card=$('.popcard',el);
  function flat(){return forced!==null?forced:(isCalm()||!supports3D());}
  function paint(){var f=flat();el.classList.toggle('is-flat',f);if(viewBtn){viewBtn.setAttribute('aria-pressed',String(f));}}
  if(viewBtn)viewBtn.addEventListener('click',function(){forced=!flat();paint();});
  if(openBtn&&card)openBtn.addEventListener('click',function(){var o=!card.classList.contains('is-open');card.classList.toggle('is-open',o);openBtn.innerHTML=icon(o?'collapse':'expand')+(o?'Fold the card':'Open the card');
    if(o&&!flat())setTimeout(function(){caption('POP!',{tone:'info',at:card});},500);});
  el._ngPaint=paint;paint();
}

/* comic strip: panels slide in once, in reading order */
function initStrip(strip){
  if(strip._ng)return;strip._ng=1;var panels=$$('.panel',strip);
  if(isCalm()||!('IntersectionObserver' in window)){panels.forEach(function(p){p.classList.add('is-in');});return;}
  var io=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){panels.forEach(function(p,k){p.style.animationDelay=(k*160)+'ms';p.classList.add('is-in');});io.disconnect();}});},{threshold:.25});
  io.observe(strip);
}

/* home trail: stops in a snake, joined by a dashed path drawn behind them */
function initTrail(el){
  if(el._ng)return;el._ng=1;
  var html='<svg class="trail__path" aria-hidden="true"><path d=""/></svg>';
  NG.MODULES.forEach(function(m){
    var pct=moduleProgress(m.id);var state=!m.ready?'locked':(pct===100?'done':'open');
    var tag=state==='locked'?'div':'a';
    html+='<'+tag+' class="stop is-'+state+'"'+(tag==='a'?' href="'+ROOT+m.file+'"':' aria-disabled="true"')+'>'+
      (state==='done'?'<span class="stop__seal">'+icon('star','', 'Complete')+'</span>':'')+
      '<span class="stop__num">'+m.num+'</span><h3 class="stop__title">'+esc(m.title)+'</h3><p class="stop__desc">'+esc(m.desc)+'</p>'+
      '<span class="stop__state">'+(state==='locked'?icon('lock')+'Not built yet':(state==='done'?icon('check')+'Complete':icon('unlock')+'Open, '+pct+'% done'))+'</span></'+tag+'>';
  });
  el.classList.add('trail');el.innerHTML=html;
  function draw(){
    var box=el.getBoundingClientRect();var pts=$$('.stop',el).map(function(s){var r=s.getBoundingClientRect();return [r.left-box.left+r.width/2,r.top-box.top+r.height/2];});
    var d=pts.map(function(p,k){return (k?'L':'M')+p[0].toFixed(0)+' '+p[1].toFixed(0);}).join(' ');
    var svg=$('.trail__path',el);svg.setAttribute('viewBox','0 0 '+box.width.toFixed(0)+' '+box.height.toFixed(0));$('path',svg).setAttribute('d',d);
  }
  draw();window.addEventListener('resize',draw);
}

/* ---------- boot ---------- */
document.addEventListener('DOMContentLoaded',function(){
  renderHeader();renderFooter();
  hydrate(document);
  $$('svg[data-fit]').forEach(fitSvg);
  initModule();
  refreshProgress();

  document.addEventListener('click',function(e){
    var t=e.target.closest('[data-theme-toggle]');
    if(t){store.theme=theme()==='dark'?'light':'dark';save();applyTheme();syncToggles();return;}
    t=e.target.closest('[data-calm-toggle]');
    if(t){store.calm=!isCalm();save();applyCalm();syncToggles();$$('[data-stage]').forEach(function(s){if(s._ngPaint)s._ngPaint();});
      toast(isCalm()?'Calm motion on: animations are off.':'Calm motion off: animations are on.');return;}
    t=e.target.closest('[data-expand-all]');if(t){expandAll(t.closest('[data-scope]')||document,true);return;}
    t=e.target.closest('[data-collapse-all]');if(t){expandAll(t.closest('[data-scope]')||document,false);return;}
    t=e.target.closest('[data-print]');
    if(t){document.body.classList.toggle('print-notes',t.getAttribute('data-print')==='notes');prepPrint();setTimeout(function(){window.print();},60);return;}
    t=e.target.closest('[data-caption]');if(t){caption(t.getAttribute('data-caption'),{tone:t.getAttribute('data-tone')||'good',at:t});return;}
    t=e.target.closest('[data-fx]');if(t){var target=document.getElementById(t.getAttribute('data-target'));
      if(isCalm())toast('Calm motion is on, so effects are skipped.');else replay(target,t.getAttribute('data-fx'));return;}
    t=e.target.closest('[data-reset-progress]');
    if(t){if(window.confirm('Reset all progress and quiz scores saved in this browser?')){store.done={};store.quiz={};store.last=null;save();refreshProgress();toast('Progress reset.');}return;}
  });
  window.addEventListener('beforeprint',prepPrint);
  window.addEventListener('afterprint',function(){document.body.classList.remove('print-notes');});
  if(mqLight.addEventListener)mqLight.addEventListener('change',function(){if(!store.theme){applyTheme();syncToggles();}});
  if(mqReduce.addEventListener)mqReduce.addEventListener('change',function(){if(store.calm==null){applyCalm();syncToggles();}});
});
})();
