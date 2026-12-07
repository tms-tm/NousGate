/* =====================================================================
   NousGate lesson engine: a teacher-led walkthrough rendered from data.
   Bit stands at the whiteboard and teaches one small step at a time.

   A lesson is data, registered with NG.lesson(id, {order, concepts:[...]}).
   Each concept:
     id, title,
     panels: {name: html | {html|fig+lab|calc, label, size}}   board pieces, built once per concept
     rule:  [[name, formula or condition], ...]   the full rule card (panel 'rule')
     more:  [[name, detail], ...]                 leftovers (panel 'more')
     alt:   ['bubble', ...]                       "Say it differently"
     steps: [{kind, label, pose, say, show, hl, set, stage, anim, reveal, tip, ask, react, goal}]
   The jump list, progress dots, Notes view, sidebar entries, review rule
   cards and tip collector are all generated from the same data.
   ===================================================================== */
(function(){
'use strict';
var NG=window.NG;if(!NG)return;
function $(s,r){return (r||document).querySelector(s);}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));}
var esc=NG.esc,icon=NG.icon,store=NG.store;

var LESSONS=NG.LESSONS={};
NG.lesson=function(id,part){var L=LESSONS[id]||(LESSONS[id]={parts:[]});L.parts.push(part);L.list=null;};
function concepts(id){var L=LESSONS[id];if(!L)return [];
  if(!L.list){L.list=[];L.parts.slice().sort(function(a,b){return (a.order||0)-(b.order||0);}).forEach(function(p){L.list=L.list.concat(p.concepts||[]);});}
  return L.list;}
NG.lessonConcepts=concepts;
NG.lessonSubs=function(sec){var id=sec.getAttribute('data-lesson');if(!id||sec.hasAttribute('data-nosubs'))return [];
  return concepts(id).map(function(c){return {id:c.id,title:c.title,anchor:'c-'+c.id};});};

/* tags: label, icon, Bit's pose when he says it */
var TAGS={speed:['Speed hack','zap','pointing'],trap:['Trap','triangle-alert','careful'],hook:['Memory hook','brain','thinking'],
  insight:['Exam insight','gem','explaining'],trick:['Trick','lightbulb','pointing'],connects:['Connects to','network','thinking']};
NG.TAGS=TAGS;
var KIND={hook:'Picture it',idea:'The idea',see:'See it',try:'Try it',cases:'Case',rule:'Full rule',check:'Quick check',more:'More detail',tip:'Aside',walk:'Step',turn:'Your turn'};
var POSE={hook:'explaining',idea:'explaining',see:'pointing',try:'pointing',cases:'pointing',rule:'explaining',check:'thinking',more:'explaining',walk:'pointing',turn:'explaining'};

/* text helpers */
function fmt(v,f){if(v===undefined||v===null)return '?';if(!f||typeof v!=='number')return String(v);
  var m=/^([bsd])(\d*)$/.exec(f);if(!m)return String(v);var w=+m[2]||4;
  if(m[1]==='b'){var s=(v>>>0).toString(2);while(s.length<w)s='0'+s;return s.slice(-w);}
  if(m[1]==='s')return String(v&(1<<(w-1))?v-(1<<w):v);return String(v);}
function fill(t,s){return String(t).replace(/\{([A-Za-z0-9_]+)(?::([a-z0-9]+))?\}/g,function(_,k,f){return fmt(s[k],f);});}
function matches(when,s){return Object.keys(when||{}).every(function(k){return JSON.stringify(when[k])===JSON.stringify(s[k]);});}
/* the board only ever shows short labels; inline marks: *bold* */
function inl(t){return esc(t).replace(/\*([^*]+)\*/g,'<b>$1</b>');}

/* what the teacher says on a step. A worked-example step ("walk") with no words of its own
   speaks the plain-words line the generator wrote for that row of working. */
function calcRows(c){var ps=c.panels||{};for(var k in ps){if(ps[k]&&ps[k].calc&&ps[k].fixed){var g=NG.labs&&NG.labs.calc[ps[k].calc];if(g){try{return g.run(ps[k].p||{}).steps||[];}catch(e){}}}}return [];}
function spoken(c,s){if(s.say)return s.say;
  if(s.kind==='walk'&&typeof s.reveal==='number'&&s.reveal>0){var r=calcRows(c)[s.reveal-1];return r&&r[2]?r[2]:'';}
  if(s.kind==='turn')return 'Now it is your turn. Change the numbers and every step below updates, so you can check your own working line by line.';
  return '';}

/* ---------- board pieces ---------- */
function ruleHtml(c,cls){var rows=c.rule||[];
  return '<div class="rulecard'+(cls?' '+cls:'')+'"><p class="rulecard__title">'+icon('layers')+'All the rules: '+esc(c.title)+'</p>'+
    '<table class="rulecard__table"><tbody>'+rows.map(function(r){return '<tr><th scope="row">'+inl(r[0])+'</th><td>'+inl(r[1])+'</td></tr>';}).join('')+'</tbody></table></div>';}
function moreHtml(c){var rows=c.more||[];
  return '<div class="rulecard rulecard--more"><p class="rulecard__title">'+icon('file-text')+'More detail</p>'+
    '<table class="rulecard__table"><tbody>'+rows.map(function(r){return '<tr><th scope="row">'+inl(r[0])+'</th><td>'+inl(r[1])+'</td></tr>';}).join('')+'</tbody></table></div>';}
function panelEl(c,name){
  c._panels=c._panels||{};if(c._panels[name])return c._panels[name];
  var d=name==='rule'?{html:ruleHtml(c)}:name==='more'?{html:moreHtml(c)}:(c.panels||{})[name];
  if(typeof d==='string')d={html:d};if(!d)d={html:'<p class="bpiece__missing">Missing board piece: '+esc(name)+'</p>'};
  var el=document.createElement('div');el.className='bpiece'+(d.size?' bpiece--'+d.size:'');el.setAttribute('data-panel',name);
  var h=d.label?'<p class="bpiece__label">'+inl(d.label)+'</p>':'';
  if(d.lab)h+='<div class="bd-lab" data-lab>'+(d.fig||'')+'<script type="application/json">'+JSON.stringify(d.lab).replace(/</g,'\\u003c')+'</script></div>';
  else if(d.calc)h+='<div class="calc bd-calc" data-calc="'+esc(d.calc)+'"'+(d.fixed?' data-fixed':'')+'><script type="application/json">'+JSON.stringify(d.p||{})+'</script></div>';
  else h+=d.html||'';
  el.innerHTML=h;NG.hydrate(el);
  c._panels[name]=el;return el;}

/* ---------- one engine per [data-lesson] section ---------- */
var engines=[];
function initLesson(sec){
  if(sec._lesson)return;var id=sec.getAttribute('data-lesson');var list=concepts(id);var mount=$('[data-lesson-stage]',sec);
  if(!list.length||!mount)return;
  var mod=document.body.getAttribute('data-module')||'';var key=sec.getAttribute('data-section')||'lesson';
  var flat=[];list.forEach(function(c,ci){c.steps.forEach(function(s,si){flat.push({c:c,ci:ci,s:s,si:si});});});
  var E=sec._lesson={id:id,flat:flat,i:-1};engines.push(E);var unit=sec.getAttribute('data-unit')||'Concept';
  var labelOf=function(s){return s.label||KIND[s.kind]||'Step';};

  mount.className='lesson';
  mount.innerHTML=list.map(function(c){return '<span class="lesson__anchor" id="c-'+esc(c.id)+'"></span>';}).join('')+
    '<div class="lesson__top">'+
      '<p class="lesson__where"><span class="lesson__count"></span><b class="lesson__title"></b></p>'+
      '<div class="lesson__dots" role="group" aria-label="Steps in this concept"></div>'+
      '<div class="lesson__tools no-print">'+
        '<div class="lesson__jump"><button class="btn btn--small" type="button" data-l="jump" aria-expanded="false" aria-controls="'+id+'-jump">'+icon('map')+'Jump to a step</button>'+
          '<div class="lesson__jumplist" id="'+id+'-jump" hidden>'+list.map(function(c,ci){
            return '<details data-jc="'+ci+'"><summary><span class="lesson__jn">'+(ci+1)+'</span>'+esc(c.title)+icon('chevron-down','chev')+'</summary><ol>'+
              c.steps.map(function(s,si){var k=flatIndex(ci,si);return '<li><button type="button" data-go="'+k+'">'+esc(labelOf(s))+'</button></li>';}).join('')+'</ol></details>';}).join('')+'</div></div>'+
        '<button class="btn btn--small" type="button" data-l="notes" aria-pressed="false">'+icon('file-text')+'Notes view</button>'+
      '</div></div>'+
    '<div class="stage-l">'+
      '<div class="board" role="region" aria-label="Whiteboard">'+
        '<div class="board__grid"></div><div class="board__ask" hidden></div><div class="board__stickies" aria-label="Sticky notes"></div>'+
        '<div class="board__tray" aria-hidden="true"><i class="mk mk--blue"></i><i class="mk mk--red"></i><i class="mk mk--green"></i><i class="eraser"></i></div></div>'+
      '<div class="teacher">'+
        '<div class="teacher__bit" aria-hidden="true"></div>'+
        '<div class="bubble" tabindex="-1"><p class="bubble__tag" hidden></p><p class="bubble__text" aria-hidden="true"></p>'+
          '<p class="sr-only" aria-live="polite" data-said></p><span class="bubble__more" aria-hidden="true"></span></div>'+
      '</div>'+
      '<div class="lesson__controls no-print" role="group" aria-label="Lesson controls">'+
        '<button class="btn" type="button" data-l="back">'+icon('chevron-left')+'<span class="btn__lbl">Back</span></button>'+
        '<button class="btn" type="button" data-l="replay">'+icon('reset')+'<span class="btn__lbl">Replay step</span></button>'+
        '<button class="btn" type="button" data-l="alt">'+icon('shuffle')+'<span class="btn__lbl">Say it differently</span></button>'+
        '<button class="btn btn--primary" type="button" data-l="next"><span class="btn__lbl">Next</span>'+icon('chevron-right')+'</button>'+
      '</div>'+
    '</div>'+
    '<div class="lesson__notes" hidden></div>';
  function flatIndex(ci,si){for(var k=0;k<flat.length;k++)if(flat[k].ci===ci&&flat[k].si===si)return k;return 0;}

  var grid=$('.board__grid',mount),ask=$('.board__ask',mount),stick=$('.board__stickies',mount),board=$('.board',mount);
  var bitBox=$('.teacher__bit',mount),bubble=$('.bubble',mount),btext=$('.bubble__text',mount),btag=$('.bubble__tag',mount),said=$('[data-said]',mount);
  var curC=null,altK=-1,typing=null,animT=null,shown=[];

  /* Bit and the bubble */
  var pose0='';
  function setPose(p){if(p===pose0)return;pose0=p;bitBox.innerHTML=NG.bit(p,'Bit');}
  function talk(on){var svg=$('svg',bitBox);if(svg)svg.classList.toggle('is-talking',on);}
  function finishTyping(){if(!typing)return false;clearInterval(typing.t);btext.innerHTML=typing.html;typing=null;talk(false);bubble.classList.remove('is-typing');return true;}
  function say(text,opts){opts=opts||{};finishTyping();
    var t=String(text||'');btag.hidden=!opts.tag;btag.innerHTML=opts.tag||'';
    said.textContent=(opts.tagText?opts.tagText+': ':'')+t;
    if(opts.pose)setPose(opts.pose);
    var html=inl(t);
    if(NG.isCalm()||!t){btext.innerHTML=html;talk(false);return;}
    var words=t.split(/(\s+)/),k=0;btext.textContent='';talk(true);bubble.classList.add('is-typing');
    typing={html:html,t:setInterval(function(){k+=2;btext.textContent=words.slice(0,k).join('');if(k>=words.length)finishTyping();},48)};}
  bubble.addEventListener('click',function(){finishTyping();});

  /* stickies: at most 2 per concept on the board, newest first */
  function tipsUpTo(ci,si){var out=[];list[ci].steps.forEach(function(s,k){if(k<=si&&s.tip)out.push({s:s,k:k});});return out.slice(-2);}
  function drawStickies(ci,si){
    var ts=tipsUpTo(ci,si);
    stick.innerHTML=ts.map(function(x){var t=x.s.tip,m=TAGS[t.tag]||['Tip','lightbulb'];
      return '<div class="sticky sticky--'+esc(t.tag)+(x.k===si?' is-new':'')+'" data-for="'+esc(t.for||'')+'" tabindex="0"><p class="sticky__tag">'+icon(m[1])+esc(m[0])+'</p><p class="sticky__note">'+inl(t.note)+'</p></div>';}).join('');
    $$('.sticky',stick).forEach(function(n){var f=n.getAttribute('data-for');function on(x){$$('[data-hl~="'+f+'"]',grid).forEach(function(e){e.classList.toggle('is-tipped',x);});}
      if(!f)return;n.addEventListener('mouseenter',function(){on(true);});n.addEventListener('mouseleave',function(){on(false);});
      n.addEventListener('focus',function(){on(true);});n.addEventListener('blur',function(){on(false);});});}

  /* the board */
  function boardFor(ci,si){var c=list[ci];for(var k=si;k>=0;k--){if(c.steps[k].show)return c.steps[k].show;}return [];}
  function labIn(names,which){var c=curC;var pick=which?[which]:names;
    for(var k=0;k<pick.length;k++){var el=panelEl(c,pick[k]);var lab=$('[data-lab]',el);if(lab&&lab._lab)return lab._lab;}return null;}
  function calcIn(names){for(var k=0;k<names.length;k++){var el=panelEl(curC,names[k]);var cl=$('[data-calc]',el);if(cl&&cl._calc)return cl._calc;}return null;}

  function go(i,opts){
    opts=opts||{};if(i<0||i>=flat.length)return;
    var f=flat[i],c=f.c,s=f.s;var newC=c!==curC;E.i=i;curC=c;altK=-1;
    if(animT){clearInterval(animT);animT=null;}
    /* board */
    var names=boardFor(f.ci,f.si);
    if(newC||names.join()!==shown.join()){grid.innerHTML='';grid.scrollTop=0;names.forEach(function(n){grid.appendChild(panelEl(c,n));});shown=names.slice();
      if(!NG.isCalm())NG.replay(grid,'fx-wipe');}
    grid.setAttribute('data-count',String(names.length));
    /* live parts */
    var lab=labIn(names,s.lab);
    $$('[data-lab]',grid).forEach(function(l){if(l._lab)l._lab.onchange=react;});
    if(lab&&(s.set||s.stage!=null)){lab.set(s.set||{},s.anim?0:s.stage);}
    if(lab&&s.anim&&lab.stages>1){if(NG.isCalm())lab.stage(lab.stages-1);else{var st=0;lab.stage(0);animT=setInterval(function(){st++;lab.stage(st);if(st>=lab.stages-1){clearInterval(animT);animT=null;}},1100);}}
    var calc=calcIn(names);
    $$('[data-calc]',grid).forEach(function(cl){if(cl._calc)cl._calc.onchange=calcChanged;});
    if(calc&&s.reveal!=null)calc.reveal(s.reveal==='all'?-1:s.reveal);
    if(calc&&s.p)calc.set(s.p);
    /* highlights */
    $$('.is-hl',grid).forEach(function(e){e.classList.remove('is-hl');});
    (s.hl||[]).forEach(function(h){$$('[data-hl~="'+h+'"]',grid).forEach(function(e){e.classList.add('is-hl');});});
    /* if the board scrolls, bring what Bit points at into view */
    var hl=$('.is-hl',grid);if(hl){var gr=grid.getBoundingClientRect(),hr=hl.getBoundingClientRect();if(hr.top<gr.top||hr.bottom>gr.bottom)grid.scrollTop+=hr.top-gr.top-12;}
    drawStickies(f.ci,f.si);
    /* quick check */
    if(s.ask){ask.hidden=false;
      ask.innerHTML='<p class="board__asklabel">'+icon('help')+'Your answer</p><div class="board__opts">'+s.ask.opts.map(function(o,k){return '<button type="button" class="opt-b" data-k="'+k+'">'+inl(o)+'</button>';}).join('')+'</div>';}
    else{ask.hidden=true;ask.innerHTML='';}
    /* words */
    var tag=s.tip?TAGS[s.tip.tag]:null;
    var pose=s.pose||(tag?tag[2]:(s.hl&&s.hl.length&&!s.ask?'pointing':POSE[s.kind]||'explaining'));
    say(spoken(c,s),{pose:pose,tag:tag?icon(tag[1])+esc(tag[0]):(s.ask?icon('help')+'Quick check':''),tagText:tag?tag[0]:(s.ask?'Quick check':'')});
    /* chrome */
    $('.lesson__count',mount).textContent=(E.single?'':unit+' '+(f.ci+1)+' of '+list.length+', ')+'step '+(f.si+1)+' of '+c.steps.length;
    $('.lesson__title',mount).textContent=c.title;
    var dots=$('.lesson__dots',mount);
    if(newC||!dots.children.length)dots.innerHTML=c.steps.map(function(st,k){return '<button type="button" class="dot" data-go="'+flatIndex(f.ci,k)+'" aria-label="Step '+(k+1)+': '+esc(labelOf(st))+'"><span></span></button>';}).join('');
    $$('.dot',dots).forEach(function(d,k){d.classList.toggle('is-seen',k<f.si);if(k===f.si)d.setAttribute('aria-current','step');else d.removeAttribute('aria-current');});
    $('[data-l="back"]',mount).disabled=i===0;
    var last=i===flat.length-1;$('[data-l="next"] .btn__lbl',mount).textContent=last?'Finish':'Next';
    $('[data-l="alt"]',mount).disabled=!(c.alt&&c.alt.length);
    $$('.lesson__jumplist details',mount).forEach(function(d){var on=+d.getAttribute('data-jc')===f.ci;if(on&&newC)d.open=true;d.classList.toggle('is-here',on);});
    $$('.lesson__jumplist [data-go]',mount).forEach(function(b){var on=+b.getAttribute('data-go')===i;b.classList.toggle('is-here',on);if(on)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');});
    /* progress: a concept counts as done once you reach its last step */
    store.lessonPos=store.lessonPos||{};store.lessonPos[id]=i;
    store.lessonAt=store.lessonAt||{};store.lessonAt[id]={title:c.title,step:f.si+1};
    if(f.si===c.steps.length-1&&mod){store.done[mod+':'+key+'/'+c.id]=true;
      if(NG.lessonHook&&key==='lesson')NG.lessonHook(mod,c.id);
      if(list.every(function(x){return store.done[mod+':'+key+'/'+x.id];}))store.done[mod+':'+key]=true;
      NG.refreshProgress&&NG.refreshProgress();}
    NG.save();
    if(NG.navSub&&key==='lesson')NG.navSub(c.id);
    if(!sec.classList.contains('is-offpage')&&!opts.quiet&&location.hash!=='#c-'+c.id)history.replaceState(history.state,'','#c-'+c.id);
    if(opts.focus)bubble.focus({preventScroll:true});
  }
  E.go=go;
  function next(){if(finishTyping())return;if(E.i<flat.length-1)go(E.i+1);else say('That is the end of this part. Open the next page when you are ready, or jump back to any step from the list.',{pose:'celebrating'});}
  function back(){finishTyping();if(E.i>0)go(E.i-1);}

  /* the learner changed something on the board: the teacher comments on it */
  function react(sig){var s=flat[E.i].s,hit=null;
    if(s.goal&&matches(s.goal.when,sig)){say(fill(s.goal.say,sig),{pose:'celebrating'});return;}
    (s.react||curC.react||[]).some(function(r){if(!r.when||matches(r.when,sig)){hit=r;return true;}return false;});
    if(hit)say(fill(hit.say,sig),{pose:hit.pose||'pointing'});}
  function calcChanged(res,inputs){var s=flat[E.i].s;if(!res){say('Those numbers do not fit this example. The red note on the board says what it needs.',{pose:'careful'});return;}
    say((s.turnSay?fill(s.turnSay,inputs)+' ':'')+'With your numbers the answer is '+res.answer+'. Read the steps on the board from the top to check each one.',{pose:'pointing'});}

  /* clicks */
  mount.addEventListener('click',function(e){
    var b=e.target.closest('button');if(!b||!mount.contains(b))return;
    var l=b.getAttribute('data-l'),g=b.getAttribute('data-go');
    if(l==='next'||l==='back'||g!=null)NG.fitView(mount);
    if(g!=null){go(+g,{focus:true});var jl=$('.lesson__jumplist',mount);if(jl.contains(b)){jl.hidden=true;$('[data-l="jump"]',mount).setAttribute('aria-expanded','false');}return;}
    if(l==='next')return next();
    if(l==='back')return back();
    if(l==='replay'){finishTyping();var keep=E.i;go(keep);return;}
    if(l==='alt'){finishTyping();var a=curC.alt||[];if(!a.length)return;altK=(altK+1)%a.length;
      say(a[altK],{pose:'thinking',tag:icon('shuffle')+'Said differently'+(a.length>1?' ('+(altK+1)+' of '+a.length+')':''),tagText:'Said differently'});return;}
    if(l==='jump'){var jl2=$('.lesson__jumplist',mount);jl2.hidden=!jl2.hidden;b.setAttribute('aria-expanded',String(!jl2.hidden));return;}
    if(l==='notes'){var on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',String(on));
      var nv=$('.lesson__notes',mount);nv.hidden=!on;$('.stage-l',mount).hidden=on;$('.lesson__dots',mount).hidden=on;
      $('[data-l="jump"]',mount).disabled=on;NG.announce(on?'Notes view: all of the teacher\'s words as one page':'Back to the whiteboard');return;}
    if(b.classList.contains('opt-b')){var s=flat[E.i].s,k=+b.getAttribute('data-k'),ok=k===s.ask.a;
      b.classList.add(ok?'is-right':'is-wrong');b.setAttribute('aria-label',b.textContent+(ok?', right':', not right'));
      if(ok)$$('.opt-b',ask).forEach(function(x){x.disabled=true;});
      say((s.ask.why&&s.ask.why[k])||(ok?'Yes.':'Not this one.'),{pose:ok?'celebrating':'careful',tag:icon(ok?'check':'cross')+(ok?'Right':'Not quite'),tagText:ok?'Right':'Not quite'});return;}
  });
  document.addEventListener('keydown',function(e){
    if(sec.classList.contains('is-offpage')||$('.stage-l',mount).hidden)return;
    if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;var t=e.target;if(t&&t.closest&&t.closest('input,select,textarea,[contenteditable],.relmap'))return;
    if(e.key==='ArrowRight'){e.preventDefault();next();}else if(e.key==='ArrowLeft'){e.preventDefault();back();}
  });
  /* jump links from the sidebar and the address bar */
  function fromHash(){var h=decodeURIComponent(location.hash.slice(1));if(h.indexOf('c-')!==0)return -1;var cid=h.slice(2);
    for(var k=0;k<list.length;k++)if(list[k].id===cid)return flatIndex(k,0);return -1;}
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="#c-"]');if(!a)return;
    var cid=decodeURIComponent(a.getAttribute('href').slice(3));list.forEach(function(c,ci){if(c.id===cid)go(flatIndex(ci,0),{quiet:true});});});
  window.addEventListener('popstate',function(){var k=fromHash();if(k>-1&&flat[k].c!==curC)go(k,{quiet:true});});
  var start=fromHash();if(start<0){var pos=store.lessonPos&&store.lessonPos[id];start=typeof pos==='number'&&pos<flat.length?pos:0;}
  E.single=list.length===1;
  $('.lesson__notes',mount).innerHTML=notesHtml(id,true);
  go(start,{quiet:true});
}

/* ---------- notes view: every bubble as a plain page ---------- */
function notesHtml(id,withPrint){var list=concepts(id);
  var h=(withPrint?'<div class="btn-row no-print"><button class="btn btn--small" type="button" data-print-lesson>'+icon('printer')+'Print these notes</button></div>':'')+'<div class="lnotes">';
  list.forEach(function(c,ci){
    h+='<section class="lnotes__c"><h3>'+(list.length>1?(ci+1)+'. ':'')+esc(c.title)+'</h3>';
    var kind='';
    c.steps.forEach(function(s){
      if(s.kind&&s.kind!==kind&&KIND[s.kind]&&s.kind!=='tip'){kind=s.kind;h+='<p class="lnotes__kind">'+esc(KIND[s.kind])+'</p>';}
      if(s.tip){var m=TAGS[s.tip.tag]||['Tip'];h+='<p class="lnotes__tip lnotes__tip--'+esc(s.tip.tag)+'"><b>'+esc(m[0])+':</b> '+inl(s.tip.note)+(s.say?' '+inl(s.say):'')+'</p>';return;}
      var w=spoken(c,s);if(w)h+='<p>'+inl(w)+'</p>';
      if(s.ask){h+='<ul class="lnotes__opts">'+s.ask.opts.map(function(o,k){return '<li'+(k===s.ask.a?' class="is-right"':'')+'><b>'+inl(o)+(k===s.ask.a?' (answer)':'')+'.</b> '+inl((s.ask.why||[])[k]||'')+'</li>';}).join('')+'</ul>';}
    });
    if(c.rule&&c.rule.length)h+=ruleHtml(c,'rulecard--notes');
    if(c.more&&c.more.length)h+=moreHtml(c);
    if(c.alt&&c.alt.length)h+='<p class="lnotes__kind">Said differently</p>'+c.alt.map(function(a){return '<p>'+inl(a)+'</p>';}).join('');
    h+='</section>';});
  return h+'</div>';}
NG.lessonNotes=notesHtml;
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-print-lesson]');if(!b)return;
  var box=b.closest('.lesson__notes,.review-notes');var sheet=$('.print-sheet')||document.body.appendChild(document.createElement('div'));
  sheet.className='print-sheet';sheet.innerHTML='<h1>'+esc(document.title)+'</h1>'+$('.lnotes',box).outerHTML;document.body.classList.add('print-lesson');
  setTimeout(function(){window.print();},60);});
window.addEventListener('afterprint',function(){document.body.classList.remove('print-lesson');});

/* ---------- review: rule cards, tip collector, notes ---------- */
function initReview(box){
  if(box._ng)return;box._ng=1;var id=box.getAttribute('data-lesson-review'),what=box.getAttribute('data-show');var list=concepts(id);
  if(what==='rules'){box.innerHTML='<div class="rulecards">'+list.filter(function(c){return c.rule&&c.rule.length;}).map(function(c){
      return '<div class="rulecards__item">'+ruleHtml(c,'rulecard--review')+'<a class="rulecard__from" href="#c-'+esc(c.id)+'">'+icon('chevron-right')+'Teach me this again</a></div>';}).join('')+'</div>';}
  else if(what==='tips'){var tips=[];list.forEach(function(c){c.steps.forEach(function(s){if(s.tip)tips.push({c:c,s:s});});});
    box.innerHTML='<div class="review__filters" role="group" aria-label="Filter tips by type"><button type="button" class="chip" data-tf="" aria-pressed="true">All ('+tips.length+')</button>'+
      Object.keys(TAGS).map(function(k){var n=tips.filter(function(t){return t.s.tip.tag===k;}).length;return n?'<button type="button" class="chip" data-tf="'+k+'" aria-pressed="false">'+icon(TAGS[k][1])+esc(TAGS[k][0])+' ('+n+')</button>':'';}).join('')+'</div>'+
      '<ul class="review__tips">'+tips.map(function(t){var m=TAGS[t.s.tip.tag];return '<li class="sticky sticky--'+t.s.tip.tag+'" data-tag="'+t.s.tip.tag+'"><p class="sticky__tag">'+icon(m[1])+esc(m[0])+'</p><p class="sticky__note">'+inl(t.s.tip.note)+'</p>'+
        (t.s.say?'<p class="sticky__said">'+inl(t.s.say)+'</p>':'')+'<a class="rulecard__from" href="#c-'+esc(t.c.id)+'">'+esc(t.c.title)+'</a></li>';}).join('')+'</ul>';
    box.addEventListener('click',function(e){var b=e.target.closest('[data-tf]');if(!b)return;var k=b.getAttribute('data-tf');
      $$('[data-tf]',box).forEach(function(x){x.setAttribute('aria-pressed',String(x===b));});
      $$('.review__tips>li',box).forEach(function(li){li.hidden=!!k&&li.getAttribute('data-tag')!==k;});NG.announce((k?TAGS[k][0]:'All')+' tips shown');});}
  else if(what==='notes'){box.classList.add('review-notes');box.innerHTML=notesHtml(id,true);}
  NG.hydrate(box);
}

NG.hydrateExtra=(NG.hydrateExtra||[]).concat([function(root){
  $$('[data-lesson]',root).forEach(initLesson);
  $$('[data-lesson-review]',root).forEach(initReview);
}]);
})();
