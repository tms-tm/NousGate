/* Lesson outline and coverage map, built straight from the lesson data, so step numbers match the page.
   Usage:
     node tools/coverage.js m6a outline        every step: concept, number, label, start of the bubble
     node tools/coverage.js m6a                checklist (tools/coverage/m6a.js) -> steps, MISSING lines first
     node tools/coverage.js m6a md             the same as a markdown table for docs/mN-coverage.md
   A checklist row is [topic, item, source, concept id, /pattern/]. The pattern is matched against each step's
   label, bubble text, tip and quick-check options in that concept, plus its rule card and more card. */
const fs=require('fs'),path=require('path'),vm=require('vm');
const ROOT=path.resolve(__dirname,'..'),mod=process.argv[2],mode=process.argv[3]||'';
if(!mod){console.log('Usage: node tools/coverage.js <module id> [outline|md]');process.exit(2);}
const reg={};const ctx={NG:{labs:require(ROOT+'/labs.js'),lesson:(id,p)=>{(reg[id]=reg[id]||[]).push(p);}},window:{}};vm.createContext(ctx);
fs.readdirSync(ROOT+'/modules/lessons').filter(f=>f.startsWith(mod+'-')&&f.endsWith('.js')).sort()
  .forEach(f=>vm.runInContext(fs.readFileSync(ROOT+'/modules/lessons/'+f,'utf8'),ctx));
const S=[];
for(const id in reg)reg[id].sort((a,b)=>a.order-b.order).forEach(p=>p.concepts.forEach(c=>{
  c.steps.forEach((s,i)=>S.push({lesson:id,c:c.id,n:i+1,kind:s.kind,text:[s.label||'',s.say||'',s.tip?s.tip.tag+': '+s.tip.note:'',s.ask?s.ask.opts.join(' | '):''].join(' '),say:s.say||'',label:s.label||s.kind}));
  if((c.rule||[]).length)S.push({lesson:id,c:c.id,n:'rule',text:c.rule.map(r=>r.join(': ')).join(' ; ')});
  if((c.more||[]).length)S.push({lesson:id,c:c.id,n:'more',text:c.more.map(r=>r.join(': ')).join(' ; ')});
}));
if(!S.length){console.log('No lesson data for '+mod);process.exit(2);}
if(mode==='outline'){S.filter(s=>typeof s.n==='number').forEach(s=>console.log(s.c+' '+s.n+' ['+s.label+'] '+s.say.slice(0,110)));process.exit(0);}
const listFile=path.join(__dirname,'coverage',mod+'.js');
if(!fs.existsSync(listFile)){console.log('No checklist yet: write '+path.relative(ROOT,listFile)+' (see tools/coverage/m6a.js)');process.exit(2);}
const I=require(listFile);let miss=0,last='';const lines=[];
I.forEach(([g,item,src,c,re])=>{
  const nums=S.filter(s=>s.c===c&&re.test(s.text)).map(s=>s.n);if(!nums.length)miss++;
  const st=nums.filter(n=>typeof n==='number'),cards=nums.filter(n=>typeof n!=='number');
  const where=(st.length?(st.length>1?'steps ':'step ')+st.slice(0,6).join(', '):'')+(cards.length?(st.length?'; ':'')+cards.join(' and ')+' card':'');
  if(mode==='md')lines.push('| '+(g!==last?g:'')+' | '+item+' | '+src+' | `'+c+'` '+(where||'**not taught**')+' |');
  else lines.push((nums.length?'':'MISSING ')+g+' | '+item+' | '+c+' | '+(where||'-'));
  last=g;});
if(mode!=='md')lines.sort((a,b)=>(b.startsWith('MISSING')?1:0)-(a.startsWith('MISSING')?1:0));
console.log(lines.join('\n'));if(mode!=='md')console.log(I.length+' items, '+miss+' not taught');
process.exit(miss?1:0);
