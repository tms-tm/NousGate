/* Checks lesson data files against the teacher-voice and engine rules (docs/BRIEF.md, DESIGN.md).
   Usage: node tools/check_lessons.js m6a          every modules/lessons/m6a-*.js
          node tools/check_lessons.js path/to/file.js ...
   Exit code 1 when any ERROR is found. */
const fs=require('fs'),path=require('path'),vm=require('vm');
const ROOT=path.resolve(__dirname,'..');
const L=require(ROOT+'/labs.js');const M=L.models,C=L.calc;
const TAGS=['speed','trap','hook','insight','trick','connects'];
const KINDS=['hook','idea','see','try','cases','rule','check','more','tip','walk','turn'];
const ACR=new Set(['AND','NAND','NOR','NOT','XOR','XNOR','OR','MUX','DEMUX','BCD','SOP','POS','SOM','POM','MSB','LSB','LED','ROM','RAM','CPU','ALU','PYQ','XS3','ASCII','IC','TTL','CMOS','EX','FA','HA','FS','HS','RCA','CLA','ABC','ACin','BCin','ABCD','WRONG','WAY','RIGHT','CLK','CLR','SISO','SIPO','PISO','PIPO','ROL','ROR','LSL','LSR','ASR','FSM','MOD','II','III','IV','VI','VII','VIII']);
let files=[];const args=process.argv.slice(2);if(!args.length){console.log('Usage: node tools/check_lessons.js <module id, e.g. m6a> | <file ...>');process.exit(2);}
args.forEach(a=>{if(/\.js$/.test(a))files.push(path.resolve(a));else files=files.concat(fs.readdirSync(ROOT+'/modules/lessons').filter(f=>f.startsWith(a+'-')&&f.endsWith('.js')).map(f=>ROOT+'/modules/lessons/'+f));});
if(!files.length){console.log('No lesson files found for '+args.join(' '));process.exit(2);}
const reg={};const ctx={NG:{labs:L,lesson:(id,part)=>{(reg[id]=reg[id]||[]).push({part,file:ctx.__file});}},window:{}};vm.createContext(ctx);
let errs=0,warns=0;const ids=new Set();
function E(f,m){errs++;console.log('ERROR '+f+': '+m);}
function W(f,m){warns++;console.log('warn  '+f+': '+m);}
for(const f of files){ctx.__file=path.basename(f);const src=fs.readFileSync(f,'utf8');
  try{vm.runInContext(src,ctx,{filename:f});}catch(e){E(path.basename(f),'does not run: '+e.message);continue;}
  // file-wide text rules
  const b=path.basename(f);
  if(/\u2014/.test(src))E(b,'contains an em dash');
  if(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(src))E(b,'contains an emoji or pictograph');
  (src.match(/viewBox="0 0 (\d+) /g)||[]).forEach(v=>{if(+v.match(/0 0 (\d+)/)[1]>400)E(b,'SVG wider than 400: '+v);});
}
const words=t=>String(t).replace(/\*/g,'').trim().split(/\s+/).filter(Boolean).length;
const sentences=t=>String(t).replace(/\b(e\.g|i\.e|vs)\./g,'x').split(/[.?!](?:\s|$)/).filter(x=>x.trim()).length;
function voice(where,t,max){if(!t)return;const w=words(t),s=sentences(t);
  if(w>max)E(where,w+' words (max '+max+'): '+t.slice(0,70)+'...');
  if(s>3)E(where,s+' sentences (max 3): '+t.slice(0,70)+'...');
  if(/\u2014/.test(t))E(where,'em dash');
  const caps=(String(t).match(/\b[A-Z]{3,}\b/g)||[]).filter(x=>!ACR.has(x));if(caps.length)W(where,'all-caps words: '+caps.join(', '));
  if(/\b(etc|and so on)\b/i.test(t))E(where,'"etc" or "and so on" is not allowed');}
function hlIn(html,id){return new RegExp('data-hl="[^"]*\\b'+id.replace(/[-]/g,'\\-')+'\\b[^"]*"').test(html);}
for(const id in reg){const all=[];reg[id].forEach(r=>(r.part.concepts||[]).forEach(c=>all.push({c,file:r.file})));
  for(const {c,file} of all){const where=file+' '+c.id;
    if(ids.has(id+':'+c.id))E(where,'duplicate concept id');ids.add(id+':'+c.id);
    if(!c.title)E(where,'no title');if(!Array.isArray(c.steps)||!c.steps.length){E(where,'no steps');continue;}
    const P=c.panels||{};const html=n=>{if(n==='rule'||n==='more')return '';const d=P[n];if(d==null)return null;if(typeof d==='string')return d;return (d.html||'')+(d.fig||'');};
    (c.rule||[]).forEach(r=>{if(words(r[1])>14)W(where,'rule row over 14 words: '+r[0]);});
    (c.more||[]).forEach(r=>{if(words(r[1])>16)W(where,'more row over 16 words: '+r[0]);});
    (c.alt||[]).forEach((a,k)=>voice(where+' alt'+k,a,42));
    (c.react||[]).forEach((r,k)=>voice(where+' react'+k,r.say,42));
    if(!c.rule||!c.rule.length)W(where,'no rule card');
    if(!c.alt||!c.alt.length)W(where,'no "say it differently" text');
    const kinds=c.steps.map(s=>s.kind);
    if(!/-ex$/.test(id)){['hook','rule','check'].forEach(k=>{if(kinds.indexOf(k)<0)W(where,'no '+k+' step');});
      if(kinds.indexOf('try')<0&&Object.values(P).some(d=>d&&d.lab))W(where,'has a lab but no try step');}
    let show=null,tips=0;
    c.steps.forEach((s,si)=>{const w=where+' step'+(si+1)+'('+s.kind+')';
      if(KINDS.indexOf(s.kind)<0)E(w,'unknown kind');
      if(s.show)show=s.show;if(!show){E(w,'nothing on the board yet (first step needs show)');return;}
      show.forEach(n=>{if(html(n)===null)E(w,'show names a missing panel: '+n);if(n==='more'&&!(c.more||[]).length)E(w,'shows more but no more rows');});
      const on=show.map(n=>html(n)||'').join('\n');
      (s.hl||[]).forEach(h=>{if(!hlIn(on,h))E(w,'hl "'+h+'" is not on the board now');});
      const spoken=s.say||'';if(!spoken&&!((s.kind==='walk'&&typeof s.reveal==='number')||s.kind==='turn'))E(w,'no say text');
      voice(w,spoken,42);
      if(s.tip){tips++;const t=s.tip;if(TAGS.indexOf(t.tag)<0)E(w,'bad tip tag '+t.tag);if(!t.note)E(w,'tip has no note');
        if(t.for&&!hlIn(on,t.for))E(w,'tip "for" '+t.for+' is not on the board now');if(!t.for)W(w,'tip not tied to a board element');
        if(t.tag==='speed'&&!/not safe/i.test(t.note+' '+spoken))E(w,'speed hack must say when it is not safe');
        voice(w+' note',t.note,30);}
      if(s.ask){const a=s.ask;if(!Array.isArray(a.opts)||a.opts.length<2)E(w,'ask needs 2+ options');
        if(!(a.a>=0&&a.a<a.opts.length))E(w,'ask answer index out of range');
        if(!a.why||a.why.length!==a.opts.length)E(w,'ask.why must have one line per option');else a.why.forEach((x,k)=>voice(w+' why'+k,x,42));}
      // labs
      const labs=show.map(n=>P[n]).filter(d=>d&&d.lab);
      labs.forEach(d=>{if(!M[d.lab.model])E(w,'unknown lab model '+d.lab.model);});
      if(s.set){if(!labs.length)E(w,'set with no lab on the board');else{const inIds=new Set();labs.forEach(d=>d.lab.in.forEach(p=>inIds.add(p.id)));Object.keys(s.set).forEach(k=>{if(!inIds.has(k))E(w,'set key '+k+' is not a lab input');});}}
      if(s.anim&&!labs.some(d=>d.lab.steps&&d.lab.steps.length>1))E(w,'anim needs a lab with steps');
      // calc
      const calcs=show.map(n=>P[n]).filter(d=>d&&d.calc);
      calcs.forEach(d=>{const g=C[d.calc];if(!g){E(w,'unknown calc '+d.calc);return;}const res=g.run(d.p||{});if(res.error)E(w,'calc '+d.calc+' error: '+res.error);
        else{if(s.kind==='walk'&&typeof s.reveal==='number'&&s.reveal>res.steps.length)E(w,'reveal '+s.reveal+' > '+res.steps.length+' rows');
          if(s.kind==='walk'&&!s.say&&typeof s.reveal==='number'){const r=res.steps[s.reveal-1];if(r)voice(w+' generator row',r[2],45);}}});
      if(s.reveal!=null&&!calcs.length)E(w,'reveal with no calc on the board');
    });
    if(tips>3)W(where,tips+' tips (keep to 2 or 3)');
    // labs: react templates and when keys
    Object.keys(P).forEach(n=>{const d=P[n];if(!d||!d.lab||!M[d.lab.model])return;const v={};d.lab.in.forEach(p=>v[p.id]=p.v!==undefined?p.v:0);
      let sg;try{sg=Object.assign({},v,M[d.lab.model](v));}catch(e){E(where,'lab '+n+' model fails on defaults: '+e.message);return;}
      d.lab.in.forEach(p=>{if(p.kind==='word')for(let i=0;i<p.bits;i++)sg[p.id+i]=0;});
      const chk=(t,lbl)=>{(String(t).match(/\{([A-Za-z0-9_]+)(?::[a-z0-9]+)?\}/g)||[]).forEach(x=>{const k=x.slice(1,-1).split(':')[0];if(!(k in sg))E(where+' '+lbl,'template {'+k+'} is not a signal of '+d.lab.model);});};
      (d.lab.read||[]).forEach(t=>chk(t,'read'));(c.react||[]).forEach((r,k)=>{chk(r.say,'react'+k);Object.keys(r.when||{}).forEach(k2=>{if(!(k2 in sg))E(where,'react when key '+k2+' is not a signal');});});
      c.steps.forEach((s,si)=>{if(s.react)s.react.forEach(r=>chk(r.say,'step'+(si+1)+' react'));if(s.goal){chk(s.goal.say,'step'+(si+1)+' goal');Object.keys(s.goal.when||{}).forEach(k2=>{if(!(k2 in sg))E(where,'goal key '+k2+' is not a signal');});}});
      const fig=d.fig||'';(fig.match(/data-(?:sig|val)="([^"]+)"/g)||[]).forEach(x=>{const k=x.match(/"([^"]+)"/)[1];if(!(k in sg))E(where+' '+n,'figure data-sig/val "'+k+'" is not a signal');});
    });
  }
  const st=all.reduce((n,x)=>n+x.c.steps.length,0);console.log(id+': '+all.length+' concepts, '+st+' steps');
}
console.log(errs+' errors, '+warns+' warnings');process.exit(errs?1:0);
