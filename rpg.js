/* NousGate RPG shell: the HUD, Bit's dialogue box, glove-cursor lists, keys, the curtain between screens,
   and the code for each game screen (chosen by <body data-screen>). Plan: docs/UX-PLAN.md.
   No game rules here: numbers come from Java through NG.backend (backend-hook.js). Loaded after it. */
(function(){
'use strict';
var NG=window.NG;if(!NG)return;
var R=NG.rpg={},doc=document.documentElement,CURTAIN='nousgate:curtain',ROOT=doc.getAttribute('data-root')||'';
var $=function(s,r){return (r||document).querySelector(s);},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s));};
var B=function(){return NG.backend;};
var esc=function(t){return NG.esc(String(t==null?'':t));};

/* arriving through the curtain: hide the page until the drapes are drawn shut over it */
try{if(sessionStorage.getItem(CURTAIN)!==null&&!NG.isCalm())doc.classList.add('rpg-arriving');}catch(e){}

/* ---------- Bit's dialogue box: types out, a click finishes it, instant in Calm motion ---------- */
var typing=null;
R.say=function(text,pose,force){
  var box=$('[data-say]');if(!box||(R.asking&&!force))return;
  var out=$('.rpg-say__text',box),sr=$('.rpg-say__sr',box);
  if(pose){var face=$('.rpg-say__face',box);if(face&&face.getAttribute('data-pose')!==pose){face.setAttribute('data-pose',pose);face.innerHTML=NG.bit(pose,'Bit');}}
  clearInterval(typing);sr.textContent=text;box.classList.remove('is-typing');
  if(NG.isCalm()){out.textContent=text;return;}
  var n=0;out.textContent='';box.classList.add('is-typing');
  typing=setInterval(function(){n+=2;out.textContent=text.slice(0,n);if(n>=text.length){clearInterval(typing);box.classList.remove('is-typing');}},16);
  box._full=text;
};
/* a question in the dialogue box with two answers; Esc answers No. Resolves true for Yes */
R.ask=function(text,pose,yes,no){
  var box=$('[data-say]'),back=document.activeElement;
  R.asking=true;R.say(text,pose,true);
  var c=document.createElement('div');c.className='rpg-say__choices';c.setAttribute('role','group');c.setAttribute('aria-label',text);
  c.innerHTML='<button class="btn btn--primary btn--small" type="button" data-y>'+esc(yes||'Yes')+'</button><button class="btn btn--small" type="button" data-n>'+esc(no||'No')+'</button>';
  box.appendChild(c);$('[data-y]',c).focus();
  return new Promise(function(res){
    function key(e){if(e.key==='Escape'){e.preventDefault();e.stopPropagation();done(false);}}
    function done(v){c.remove();R.asking=false;document.removeEventListener('keydown',key,true);if(back&&document.contains(back))back.focus();res(v);}
    document.addEventListener('keydown',key,true);
    c.addEventListener('click',function(e){var y=e.target.closest('[data-y]'),n=e.target.closest('[data-n]');if(y||n)done(!!y);});
  });
};
function sayBox(){
  var box=$('[data-say]');if(!box)return;
  box.innerHTML='<span class="rpg-say__face" aria-hidden="true"></span><p class="rpg-say__text" aria-hidden="true"></p><p class="rpg-say__sr sr-only" aria-live="polite"></p>';
  box.addEventListener('click',function(){if(box.classList.contains('is-typing')){clearInterval(typing);$('.rpg-say__text',box).textContent=box._full;box.classList.remove('is-typing');}});
}

/* ---------- glove-cursor list: arrows move, Enter or click chooses, hover and focus point ---------- */
R.list=function(root,opt){
  var items=$$(opt.items,root),cur=-1,glove=null;
  if(opt.glove!==false){glove=document.createElement('span');glove.className='rpg-glove';glove.setAttribute('aria-hidden','true');glove.innerHTML=NG.gloveArt();root.appendChild(glove);root.classList.add('rpg-list');}
  function place(){if(!glove||cur<0)return;var r=root.getBoundingClientRect(),b=items[cur].getBoundingClientRect();
    glove.style.transform='translate('+(b.left-r.left-glove.offsetWidth+4)+'px,'+(b.top-r.top+b.height/2-glove.offsetHeight/2)+'px)';}
  function point(i,move){
    if(i<0||i>=items.length)return;cur=i;
    items.forEach(function(el,k){el.classList.toggle('is-pointed',k===i);el.tabIndex=k===i?0:-1;});
    place();if(move)items[i].focus();if(opt.onFocus)opt.onFocus(items[i],i);
  }
  items.forEach(function(el,i){
    el.addEventListener('mouseenter',function(){if(cur!==i)point(i,false);});
    el.addEventListener('focus',function(){if(cur!==i)point(i,false);});
    el.addEventListener('click',function(e){if(opt.onChoose)opt.onChoose(el,i,e);});
  });
  root.addEventListener('keydown',function(e){
    if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
    var back=opt.axis==='x'?['ArrowLeft']:opt.axis==='y'?['ArrowUp']:['ArrowUp','ArrowLeft'];
    var fwd=opt.axis==='x'?['ArrowRight']:opt.axis==='y'?['ArrowDown']:['ArrowDown','ArrowRight'];
    var j=-1;if(back.indexOf(e.key)>-1)j=Math.max(0,cur-1);else if(fwd.indexOf(e.key)>-1)j=Math.min(items.length-1,cur+1);
    else if(e.key==='Home')j=0;else if(e.key==='End')j=items.length-1;
    if(j>-1){e.preventDefault();point(j,true);}
  });
  window.addEventListener('resize',place);
  point(opt.start||0,false);
  return {point:point,items:items,current:function(){return cur;}};
};

/* ---------- moving between screens: the stage curtain closes, then opens on arrival ---------- */
function curtain(){
  var c=document.createElement('div');c.className='page-curtain is-on';c.setAttribute('aria-hidden','true');
  c.innerHTML='<div class="page-curtain__half page-curtain__half--l">'+NG.drapeArt('l')+'</div><div class="page-curtain__half page-curtain__half--r">'+NG.drapeArt('r')+'</div><p class="page-curtain__card"></p>';
  document.body.appendChild(c);return c;
}
R.go=function(url,label){
  if(NG.isCalm()||!document.body.animate){location.href=url;return;}
  var c=curtain(),L=$('.page-curtain__half--l',c),Rh=$('.page-curtain__half--r',c),card=$('.page-curtain__card',c);
  card.textContent=label||'';
  try{sessionStorage.setItem(CURTAIN,label||'');}catch(e){}
  var shut={duration:380,easing:'cubic-bezier(.55,0,.35,1)',fill:'forwards'};
  Rh.animate([{transform:'translateX(101%)'},{transform:'translateX(0)'}],shut);
  if(label)card.animate([{opacity:0},{opacity:1}],{duration:200,delay:150,fill:'forwards'});
  L.animate([{transform:'translateX(-101%)'},{transform:'translateX(0)'}],shut).finished.then(function(){location.href=url;});
};
function arrive(){
  var label=null;try{label=sessionStorage.getItem(CURTAIN);sessionStorage.removeItem(CURTAIN);}catch(e){}
  doc.classList.remove('rpg-arriving');
  if(label===null||NG.isCalm()||!document.body.animate)return;
  var c=curtain(),L=$('.page-curtain__half--l',c),Rh=$('.page-curtain__half--r',c),card=$('.page-curtain__card',c);
  L.style.transform=Rh.style.transform='translateX(0)';card.textContent=label;card.style.opacity=label?1:0;
  var part={duration:560,easing:'cubic-bezier(.2,.8,.25,1)',fill:'forwards',delay:220};
  card.animate([{opacity:card.style.opacity},{opacity:0}],{duration:160,delay:120,fill:'forwards'});
  Rh.animate([{transform:'translateX(0)'},{transform:'translateX(101%)'}],part);
  L.animate([{transform:'translateX(0)'},{transform:'translateX(-101%)'}],part).finished.then(function(){c.remove();});
}
/* Back from a page that left through the curtain: the browser may restore it with the drapes still shut */
window.addEventListener('pageshow',function(e){if(e.persisted)$$('.page-curtain').forEach(function(c){c.remove();});});
/* plain links marked data-go also travel through the curtain */
document.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a[data-go]');if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.button)return;
  e.preventDefault();R.go(a.getAttribute('href'),a.getAttribute('data-go'));
});

/* ---------- HUD: level and coins, or Log in. Detailed numbers live in the Profile ---------- */
R.ready=Promise.resolve(null);
function hud(){
  var el=$('[data-hud]');
  if(!B()||!B().served()||!B().loggedIn()){
    if(el)el.innerHTML=B()&&B().served()?'<a class="hud hud--out" href="'+ROOT+'login.html" data-go="Choose a file">'+NG.icon('unlock')+'Log in</a>':'';
    return;
  }
  R.ready=B().api('GET','profile').then(function(p){
    if(el)el.innerHTML='<div class="hud"><span class="hud__lv"><small>Lv</small><b>'+p.level+'</b><span class="sr-only">, level '+p.level+'</span></span>'+
      '<span class="hud__coins"><span class="coin" aria-hidden="true"></span><span aria-hidden="true">&times;</span><b data-hud-coins>'+p.coins+'</b><span class="sr-only"> coins</span></span>'+
      (document.body.getAttribute('data-screen')==='menu'?'':'<a class="btn btn--small hud__menu" href="'+ROOT+'menu.html" data-go="Menu">'+NG.icon('menu')+'Menu</a>')+'</div>';
    return p;
  }).catch(function(){if(el)el.innerHTML='<a class="hud hud--out" href="'+ROOT+'login.html" data-go="Choose a file">'+NG.icon('unlock')+'Log in</a>';return null;});
}
R.setCoins=function(n){var b=$('[data-hud-coins]');if(b)b.textContent=n;};
R.addCoins=function(n){var b=$('[data-hud-coins]');if(b)b.textContent=(+b.textContent||0)+n;};
R.setLevel=function(n){var b=$('.hud__lv b');if(b)b.textContent=n;};
/* not enough coins: the HUD coin count shakes */
R.shakeCoins=function(){var c=$('.hud__coins');if(c&&!NG.isCalm())NG.replay(c,'is-short');};

/* Esc: opens the pause menu, or closes it */
document.addEventListener('keydown',function(e){
  if(e.key!=='Escape'||e.defaultPrevented||$('.battle__menu')||$('dialog[open]')||!document.body.classList.contains('rpg'))return;
  var s=document.body.getAttribute('data-screen');
  if(s==='menu'){e.preventDefault();if(history.length>1&&document.referrer.indexOf(location.host)>-1)history.back();else R.go('world.html','The corridor');}
  else if(s!=='title'&&s!=='login'&&B()&&B().loggedIn()){e.preventDefault();R.go('menu.html','Menu');}
});

/* ---------- screens ---------- */
var SCREENS={};
function boot(){
  sayBox();hud();
  var s=document.body.getAttribute('data-screen');if(SCREENS[s])SCREENS[s]();
  arrive();
}
/* module pages get this file injected by backend-hook.js, possibly after the page has loaded */
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();

/* Title: two commands. Play (or Continue) and Settings */
SCREENS.title=function(){
  var on=B()&&B().loggedIn(),served=B()&&B().served();
  var play=$('[data-play]');
  play.querySelector('[data-play-label]').textContent=on?'Continue':'Play';
  play.setAttribute('href',on||!served?'world.html':'login.html');
  play.setAttribute('data-go',on||!served?'The corridor':'Choose a file');
  var lines={play:on?'Back to the corridor, right where you left off.':'Start here. Log in to keep your coins, or play without saving.',settings:'Theme, Calm motion and your account.'};
  R.say(on?'Welcome back.':'Welcome to NousGate. I am Bit, and I will be teaching you Chapter 6.','idle');
  R.ready.then(function(p){if(p)R.say('Welcome back, '+p.nickname+'.','celebrating');});
  $$('.menu-btn').forEach(function(b){
    var k=b.hasAttribute('data-play')?'play':'settings';
    b.addEventListener('mouseenter',function(){R.say(lines[k],k==='play'?'pointing':'explaining');});
    b.addEventListener('focus',function(){R.say(lines[k],k==='play'?'pointing':'explaining');});
  });
  var menu=$('[data-menu]');
  menu.addEventListener('keydown',function(e){
    var bs=$$('.menu-btn',menu),i=bs.indexOf(document.activeElement);if(i<0)return;
    if(e.key==='ArrowDown'){e.preventDefault();bs[Math.min(bs.length-1,i+1)].focus();}
    if(e.key==='ArrowUp'){e.preventDefault();bs[Math.max(0,i-1)].focus();}
  });
  settingsWindow();
};
function settingsWindow(){
  var win=$('[data-settings-win]'),open=$('[data-settings]');if(!win||!open)return;
  function fill(){
    var t=doc.getAttribute('data-theme')==='light'?'moon':'sun',tb=$('[data-theme-toggle]',win);if(tb&&!tb.innerHTML)tb.innerHTML=NG.icon(t);
    var on=B()&&B().loggedIn(),who=on&&B().session().nickname;
    $('[data-account]',win).innerHTML=on?'<span>Logged in as <b>'+esc(who)+'</b></span><span class="btn-row"><button class="btn btn--small" type="button" data-logout>'+NG.icon('door')+'Log out</button>'+
      '<a class="btn btn--small" href="login.html" data-go="Choose a file">'+NG.icon('shuffle')+'Switch file</a></span>'
      :'<span>Not logged in</span><a class="btn btn--small" href="login.html" data-go="Choose a file">'+NG.icon('unlock')+'Log in</a>';
    var lo=$('[data-logout]',win);
    if(lo)lo.addEventListener('click',function(){B().api('POST','logout').catch(function(){}).then(function(){B().setSession(null);location.reload();});});
  }
  open.addEventListener('click',function(){fill();win.showModal();R.say('Change how NousGate looks and moves, or switch who is playing.','explaining');});
  $('[data-close]',win).addEventListener('click',function(){win.close();});
  win.addEventListener('close',function(){open.focus();});
}

/* File select: Log in, New student, or play without saving */
SCREENS.login=function(){
  if(!B().served()){R.say('Logging in needs the NousGate server. Start it with run.bat, then open http://localhost:8081/.','careful');}
  else R.say('Log in to keep your coins and XP. New here? Make a file. You can also look around without saving.','explaining');
  var tips={login:'Log in with your username and 4-digit PIN.',register:'A new file starts with 10 coins. Your nickname is what classmates see on the notice board.',guest:'Look around without saving. Lessons and battles work; coins and the shop need a file.'};
  R.list($('[data-files]'),{items:'[data-file]',axis:'grid',
    onFocus:function(el){R.say(tips[el.getAttribute('data-file')],'pointing');},
    onChoose:function(el,i,e){var f=el.querySelector('input');if(f&&e.target===el)f.focus();}});
  var demo=$('[data-demo]');
  if(demo)demo.addEventListener('click',function(){var f=$('[data-form="login"]');f.username.value='demo';f.pin.value='1234';f.querySelector('[type=submit]').focus();R.say('The demo file is filled in. Press Log in.','pointing');});
  $$('form[data-form]').forEach(function(f){
    f.addEventListener('submit',function(e){e.preventDefault();
      var kind=f.getAttribute('data-form'),btn=f.querySelector('[type=submit]'),body={};
      $$('input',f).forEach(function(i){body[i.name]=i.value.trim();});
      btn.disabled=true;
      B().api('POST',kind,body).then(function(d){B().setSession({token:d.token,nickname:d.nickname});R.say('Welcome, '+d.nickname+'.','celebrating');R.go('world.html','The corridor');})
        .catch(function(x){btn.disabled=false;R.say(x.message,'careful');var bad=f.querySelector('[name=pin]');if(bad)bad.select();});
    });
  });
};

/* The corridor: five doors on one stage floor. Bit walks to the door you point at */
var DOORS={
  m6a:{name:'Door A: Combinational circuits',chapter:1,href:'modules/m6a.html',label:'Combinational circuits'},
  m6b:{name:'Door B: Sequential circuits',chapter:1,href:'modules/m6b.html',label:'Sequential circuits'},
  battle:{name:'The battle arena',href:'battle.html',label:'Battle arena',line:'Answer questions to beat Static and win coins and XP. Press Enter to go in.'},
  shop:{name:'The shop',href:'shop.html',label:'Shop',line:'Bit sells hint scrolls, Flee charms and more here. Press Enter to go in.',lock:1},
  board:{name:'The notice board',href:'board.html',label:'Notice board',line:'See where you stand among your classmates. Press Enter to go in.',lock:1}
};
/* door props drawn as paper cut-outs; colours are palette tokens, so both themes match */
/* Shop back wall: awning, an Open sign on strings, shelves of paper circuit parts, and Bit standing behind the counter (all original art) */
function shopWall(){
  var K=' stroke="#1b1d3a" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
  var P={
    chip:[56,38,'<path d="M14 4v6M24 4v6M34 4v6M44 4v6M14 28v6M24 28v6M34 28v6M44 28v6" fill="none"'+K+'/><rect x="6" y="9" width="46" height="20" rx="3" fill="#2a2f6e"'+K+'/><circle cx="13" cy="15" r="2.5" fill="#7fe0ff"/><text x="31" y="23" text-anchor="middle" fill="#e6eaff" style="font:700 8px var(--f-display)">AND</text>'],
    led:[30,52,'<path d="M10 30v18M20 30v14" fill="none"'+K+'/><path d="M4 30V16a11 11 0 0 1 22 0v14z" fill="#f05a45" fill-opacity=".9"'+K+'/><rect x="2" y="28" width="26" height="5" rx="2" fill="#f05a45"'+K+'/><path d="M9 11q3-4 7-4" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>'],
    jar:[44,52,'<rect x="6" y="4" width="32" height="8" rx="3" fill="#a98bf5"'+K+'/><path d="M8 12h28v32a5 5 0 0 1-5 5H13a5 5 0 0 1-5-5z" fill="#cdeffd" fill-opacity=".75"'+K+'/>'+
      '<g'+K+' stroke-width="2"><rect x="12" y="30" width="14" height="6" rx="3" fill="#e2b876" transform="rotate(-20 19 33)"/><rect x="20" y="38" width="14" height="6" rx="3" fill="#e2b876" transform="rotate(15 27 41)"/><rect x="13" y="20" width="14" height="6" rx="3" fill="#e2b876" transform="rotate(8 20 23)"/></g>'],
    coins:[42,34,'<g'+K+'><ellipse cx="21" cy="26" rx="16" ry="5" fill="#e0ac10"/><ellipse cx="21" cy="20" rx="16" ry="5" fill="#ffcf3a"/><ellipse cx="19" cy="13" rx="16" ry="5" fill="#ffcf3a"/><ellipse cx="22" cy="7" rx="14" ry="4.5" fill="#ffe27f"/></g>'],
    spool:[40,44,'<rect x="4" y="4" width="32" height="7" rx="3" fill="#2e3480"'+K+'/><rect x="9" y="11" width="22" height="22" fill="#ef6aa8"'+K+'/><path d="M9 17h22M9 23h22M9 29h22" stroke="#1b1d3a" stroke-width="1.5" opacity=".45"/><rect x="4" y="33" width="32" height="7" rx="3" fill="#2e3480"'+K+'/>']
  };
  function shelf(cls,list){return '<span class="sf__shelf '+cls+'" aria-hidden="true">'+list.map(function(n){var p=P[n];return '<svg viewBox="0 0 '+p[0]+' '+p[1]+'" width="'+p[0]+'" height="'+p[1]+'">'+p[2]+'</svg>';}).join('')+'</span>';}
  return '<div class="sf__wall"><span class="sf__awning" aria-hidden="true"></span><span class="sf__sign" aria-hidden="true">Open</span>'+
    shelf('sf__shelf--a',['jar','chip','led'])+shelf('sf__shelf--b',['coins','spool'])+shelf('sf__shelf--c',['led','chip'])+
    '<span class="sf__keeper" data-keeper aria-hidden="true"></span></div>';
}

function doorArt(id){
  var K=' stroke="#1b1d3a" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"',f=function(v){return ' style="fill:var('+v+')"';};
  var arch='M20 200V52Q20 14 75 14Q130 14 130 52V200Z',panel='M33 200V58Q33 28 75 28Q117 28 117 58V200Z';
  var col={m6a:'--p-cyan',m6b:'--p-magenta',battle:'--p-tomato',shop:'--p-yellow'}[id];
  var plaque=function(t){return '<circle cx="75" cy="72" r="21" fill="#f8f9ff"'+K+'/><text x="75" y="83" text-anchor="middle" fill="#1b1d3a" style="font:800 31px var(--f-display)">'+t+'</text>';};
  var s='';
  if(id==='board'){
    s='<path d="M38 120V198M112 120V198"'+K+'/><rect x="12" y="34" width="126" height="104" rx="8"'+f('--p-kraft')+K+'/>'+
      '<rect x="24" y="46" width="44" height="36" rx="3" fill="#f8f9ff"'+K+' transform="rotate(-5 46 64)"/><rect x="80" y="44" width="46" height="40" rx="3"'+f('--p-cyan')+K+' transform="rotate(4 103 64)"/>'+
      '<rect x="44" y="92" width="52" height="36" rx="3"'+f('--p-mint')+K+' transform="rotate(-2 70 110)"/>'+
      '<circle cx="46" cy="50" r="5"'+f('--p-tomato')+K+'/><circle cx="103" cy="48" r="5"'+f('--p-yellow')+K+'/><circle cx="70" cy="96" r="5"'+f('--p-magenta')+K+'/>'+
      '<path d="M32 62h26M32 70h18M88 60h28M88 68h20M54 108h32M54 116h22" stroke="#1b1d3a" stroke-width="3" stroke-linecap="round" opacity=".55"/>';
  }else{
    s='<path d="'+arch+'" fill="#f8f9ff"'+K+'/><path d="'+panel+'"'+f(col)+K+'/>'+
      '<rect x="44" y="104" width="62" height="38" rx="7" fill="#fff" opacity=".28"/><rect x="44" y="152" width="62" height="38" rx="7" fill="#fff" opacity=".28"/>'+
      '<circle cx="104" cy="132" r="6"'+f('--p-gold')+K+'/>';
    if(id==='m6a')s+=plaque('A')+'<rect x="52" y="160" width="46" height="18" rx="9" fill="#f8f9ff"'+K+'/><circle cx="87" cy="169" r="6"'+f('--p-mint')+K+'/>';
    if(id==='m6b')s+=plaque('B')+'<circle cx="75" cy="168" r="16" fill="#f8f9ff"'+K+'/><path d="M75 168v-10M75 168l7 5"'+K+'/>';
    if(id==='battle')s+='<path d="M75 30V200"'+K+'/><circle cx="75" cy="72" r="23" fill="#f8f9ff"'+K+'/>'+
      '<path d="M62 56l8 14-6 2 10 16M88 56l-8 14 6 2-10 16" fill="none" stroke="#1b1d3a" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>'+
      '<path d="M62 56l8 14-6 2 10 16M88 56l-8 14 6 2-10 16" fill="none" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round" style="stroke:var(--p-orange)"/>';
    if(id==='shop'){var aw='';for(var i=0;i<6;i++)aw+='<path d="M'+(8+i*22.3)+' 24h22.3v22a11.15 11.15 0 0 1-22.3 0z"'+(i%2?' fill="#f8f9ff"':f('--p-tomato'))+K+'/>';
      s+=aw+'<circle cx="75" cy="90" r="17"'+f('--p-gold')+K+'/><circle cx="75" cy="90" r="9" fill="none" stroke="#fff3b8" stroke-width="3"/>';}
  }
  s+='<g class="door__lock"><path d="M62 106v-10a13 13 0 0 1 26 0v10" fill="none"'+K+'/><rect x="54" y="104" width="42" height="34" rx="7" fill="#c6cbf2"'+K+'/><path d="M75 116v10"'+K+'/></g>'+
    '<g class="door__seal"><circle cx="124" cy="28" r="17"'+f('--p-gold')+K+'/><path d="M124 17l3.4 7 7.6 1-5.5 5.3 1.3 7.6-6.8-3.6-6.8 3.6 1.3-7.6-5.5-5.3 7.6-1z" fill="#fff"'+K.replace('4"','2.5"')+'/></g>';
  return '<svg viewBox="0 0 150 204" aria-hidden="true" focusable="false">'+s+'</svg>';
}
/* shortcut: concept counts match lessons/m6a-*.js (24) and m6b-*.js (23); update if concepts are added */
var CONCEPTS={m6a:24,m6b:23};
function conceptsDone(mod){var n=0,d=NG.store.done||{};for(var k in d)if(d[k]&&k.indexOf(mod+':lesson/')===0)n++;return n;}
SCREENS.world=function(){
  var track=$('[data-track]'),walker=$('[data-walker]'),on=B()&&B().loggedIn();
  $$('[data-door]',track).forEach(function(d){
    var id=d.getAttribute('data-door'),D=DOORS[id];
    $('.door__art',d).innerHTML=doorArt(id);
    if(D.lock&&!on)d.classList.add('is-locked');
    if(D.chapter&&NG.moduleProgress(id)===100)d.classList.add('is-done');
  });
  function walkTo(x){walker.style.setProperty('--x',x+'px');}
  function centre(el){var t=track.getBoundingClientRect(),r=el.getBoundingClientRect();return r.left-t.left+r.width/2;}
  var gap=$('[data-gap]',track),inside=false;
  gap.innerHTML=NG.bit('torn','Bit');/* shown only on phones, where the walker is hidden */
  function setPose(p){if(walker.getAttribute('data-pose')!==p){walker.setAttribute('data-pose',p);walker.innerHTML=NG.bit(p,'Bit');}}
  function line(id){
    var D=DOORS[id];
    if(D.chapter){var n=conceptsDone(id);return D.name+'. '+n+' of '+CONCEPTS[id]+' concepts done. Press Enter to go in.';}
    if(D.lock&&!on)return D.name+' is locked. Log in from the title screen to open it.';
    return D.name+'. '+D.line;
  }
  var first=true;
  var list=R.list(track,{items:'[data-door]',axis:'x',glove:false,start:Math.max(0,Object.keys(DOORS).indexOf(NG.store.lastDoor||'m6a')),
    onFocus:function(el){
      var id=el.getAttribute('data-door'),ch=!!DOORS[id].chapter;
      if(ch){walkTo(centre(gap));setPose('torn');}else{walkTo(centre(el)-70);setPose('pointing');}
      if(first){first=false;inside=ch;return;}
      if(ch&&!inside)R.say('Two doors. A is combinational circuits, B is sequential. Most people start with A, because B builds on it.','torn');
      else R.say(line(id),ch?'torn':'pointing');
      inside=ch;
    },
    onChoose:function(el,i,e){
      e.preventDefault();var id=el.getAttribute('data-door'),D=DOORS[id];
      if(D.lock&&!on){R.say(line(id),'careful');return;}
      NG.store.lastDoor=id;NG.save();R.go(D.href,D.label);
    }});
  gap.addEventListener('mouseenter',function(){walkTo(centre(gap));setPose('torn');R.say('Two doors. A is combinational circuits, B is sequential. Most people start with A, because B builds on it.','torn');inside=true;});
  window.addEventListener('resize',function(){var el=list.items[list.current()];if(el)el.dispatchEvent(new Event('focus'));});
  /* phones: swiping the corridor points at the door in the middle */
  var t=null;track.parentNode.addEventListener('scroll',function(){clearTimeout(t);t=setTimeout(function(){
    var mid=window.innerWidth/2,best=0,dist=1e9;list.items.forEach(function(d,k){var r=d.getBoundingClientRect(),x=Math.abs(r.left+r.width/2-mid);if(x<dist){dist=x;best=k;}});
    if(best!==list.current())list.point(best,false);},120);},{passive:true});
  /* the opening line: resume the last lesson, or say hello */
  var last=NG.store.last,at=last&&NG.store.lessonAt&&NG.store.lessonAt[last];
  if(at&&DOORS[last]){list.point(Object.keys(DOORS).indexOf(last),true);R.say('Pick up '+at.title+' at step '+at.step+'? Press Enter to go back in.','pointing');}
  else{list.items[list.current()].focus();R.say(on?'Pick a door. Use the arrow keys, or tap one.':'You are playing without saving. Pick a door. Use the arrow keys, or tap one.','idle');}
  walker.classList.add('is-ready');
};

/* Pause menu: Profile, Bit, Gear */
SCREENS.menu=function(){
  var root=$('[data-menu-root]');
  if(!B()||!B().served()||!B().loggedIn()){
    root.innerHTML='<div class="rpg-panel rpg-empty"><p>Log in to see your profile, your gear and Ask Bit.</p><a class="btn btn--primary" href="login.html" data-go="Choose a file">'+NG.icon('unlock')+'Log in</a></div>';
    R.say('The menu keeps your file. Log in first.','careful');return;
  }
  var P=null,opened={},cur='profile';
  function open(k){
    if(!P||k===cur)return;cur=k;history.replaceState(null,'','#'+k);
    if(k==='profile'&&R.profileTip)R.say(R.profileTip,'explaining');
    if(k==='bit')askBit(P,opened.bit);
    if(k==='gear')gear(opened.gear);
    opened[k]=1;
  }
  var tabs=$$('.tabs__tab',root);
  /* tabs change by click or by arrow keys (initTabs selects and focuses the new tab) */
  tabs.forEach(function(t){
    t.addEventListener('click',function(){open(t.getAttribute('data-tab'));});
    t.addEventListener('focus',function(){setTimeout(function(){if(t.getAttribute('aria-selected')==='true')open(t.getAttribute('data-tab'));},0);});
  });
  R.ready.then(function(p){if(!p)return;P=p;profile(p);
    var h=location.hash.slice(1),t=$('[data-tab="'+h+'"]',root);if(t&&h!=='profile')t.click();});
};
/* Bit tab: Ask Bit, once the Bit tutor is bought */
function askBit(p,again){
  var el=$('[data-panel="bit"]');
  if(!p.tutor){
    if(!again)el.innerHTML='<div class="askbit askbit--locked"><span class="askbit__bit" aria-hidden="true">'+NG.bit('thinking','Bit')+'</span><div><h2 class="rpg-window__h">Ask Bit</h2>'+
      '<p>I can answer your questions about Chapter 6 once you have me as your tutor. You will find me for sale in the shop.</p>'+
      '<a class="btn btn--primary" href="shop.html" data-go="Shop">'+NG.icon('flask')+'Go to the shop</a></div></div>';
    R.say('I answer questions once you have the Bit tutor. Yes, I work for coins.','thinking');return;
  }
  R.say('Pick a topic and ask me anything about it. I only talk about Chapter 6.','explaining');
  if(again)return;
  el.innerHTML='<p class="rpg-empty">Loading the topics.</p>';
  B().api('GET','tutor/topics').then(function(d){
    el.innerHTML='<form class="askbit" data-ask><h2 class="rpg-window__h">Ask Bit</h2>'+
      '<label class="field"><span class="field__label">Topic</span><select name="topic">'+(d.topics||[]).map(function(t){return '<option>'+esc(t)+'</option>';}).join('')+'</select></label>'+
      '<label class="field askbit__q"><span class="field__label">Your question</span><textarea name="question" rows="3" maxlength="300" required placeholder="For example: why is S = R = 1 not allowed in an SR latch?"></textarea>'+
        '<span class="askbit__count" data-count>0 of 300 characters</span></label>'+
      '<div class="btn-row"><button class="btn btn--primary" type="submit">'+NG.icon('help')+'Ask Bit</button></div>'+
      '<div class="askbit__reply rpg-sub" data-reply hidden><p data-reply-text aria-live="polite"></p><p class="gh-ai__note" data-ai hidden>AI answer: check it against your notes.</p></div></form>';
    var f=$('[data-ask]',el),q=f.question,count=$('[data-count]',f),box=$('[data-reply]',f);
    q.addEventListener('input',function(){count.textContent=q.value.length+' of 300 characters';});
    f.addEventListener('submit',function(e){e.preventDefault();
      var btn=$('[type=submit]',f),text=q.value.trim();if(!text){q.focus();return;}
      btn.disabled=true;R.say('Let me think about that.','thinking');
      B().api('POST','tutor/ask',{topic:f.topic.value,question:text}).then(function(r){
        box.hidden=false;$('[data-reply-text]',box).textContent=r.text;$('[data-ai]',box).hidden=r.source!=='ai';
        R.say('Here is my answer. Ask a follow-up whenever you like.','explaining');
      }).catch(function(x){box.hidden=false;$('[data-reply-text]',box).textContent=x.message;$('[data-ai]',box).hidden=true;R.say(x.message,'careful');})
        .then(function(){btn.disabled=false;});
    });
  }).catch(function(x){el.innerHTML='<p class="rpg-empty">'+esc(x.message)+'</p>';R.say(x.message,'careful');});
}
/* Gear tab: what you carry, and where each thing is used */
var ICON={TUTOR:'brain',HINT:'flask',FLEE:'door',BOOST:'zap',UPGRADE:'gem'};
var USE={HINT:'In battle, the Item command spends one to show the hint.',FLEE:'In battle, Flee asks whether to spend one so your streak survives.',
  BOOST:'It works on its own while you answer.',TUTOR:'Ask me anything from the Bit tab.',UPGRADE:'Every hint scroll you use now crosses out wrong options.'};
function gear(again){
  var el=$('[data-panel="gear"]');
  if(again){if(R.gearTip)R.say(R.gearTip,'explaining');return;}
  Promise.all([B().api('GET','inventory'),B().api('GET','shop')]).then(function(r){
    var inv=r[0],desc={},rows=[],boost=false;
    (r[1].items||[]).forEach(function(i){desc[i.id]=i.description;});
    (inv.items||[]).forEach(function(i){if(i.type==='BOOST')boost=true;
      var one=i.type==='TUTOR'||i.type==='UPGRADE';
      rows.push({icon:ICON[i.type]||'star',name:i.name,n:one?'Yours':'&times; '+i.quantity,tip:(desc[i.id]||'')+' '+(USE[i.type]||'')});});
    if(inv.boostLeft>0&&!boost)rows.push({icon:'zap',name:'Boost',n:inv.boostLeft+' left',tip:'Your next '+inv.boostLeft+' answers pay double coins. '+USE.BOOST});
    if(!rows.length){
      el.innerHTML='<div class="rpg-empty"><p>Your bag is empty.</p><a class="btn btn--primary" href="shop.html" data-go="Shop">'+NG.icon('flask')+'Go to the shop</a></div>';
      R.say('Your bag is empty. The shop sells hint scrolls, Flee charms and Boosts.','pointing');return;}
    el.innerHTML='<h2 class="sr-only">Gear</h2><ul class="gear" data-gear>'+rows.map(function(g){
      return '<li class="gear__row" data-tip="'+esc(g.tip)+'"><span class="gear__ico">'+NG.icon(g.icon)+'</span><span class="gear__name">'+esc(g.name)+'</span><b>'+g.n+'</b></li>';}).join('')+'</ul>';
    R.list($('[data-gear]',el),{items:'.gear__row',axis:'y',onFocus:function(x){R.gearTip=x.getAttribute('data-tip');R.say(R.gearTip,'explaining');}});
  }).catch(function(x){el.innerHTML='<p class="rpg-empty">'+esc(x.message)+'</p>';});
}

/* Shop: at most five rows on the left, the pointed item on the right, "Buy?" in the dialogue box */
SCREENS.shop=function(){
  var root=$('[data-shop]'),items=[],sel=0;
  if(!B()||!B().served()||!B().loggedIn()){
    root.innerHTML='<div class="rpg-panel rpg-empty"><p>The shop counts coins, so it needs your file.</p><a class="btn btn--primary" href="login.html" data-go="Choose a file">'+NG.icon('unlock')+'Log in</a></div>';
    R.say('Log in first, so I know whose coins to count.','careful');return;
  }
  function load(){return B().api('GET','shop').then(function(d){
    R.setCoins(d.balance);
    /* the two hint upgrades share one row: the next one you can buy */
    var up=d.items.filter(function(i){return i.type==='UPGRADE';}),next=up.filter(function(i){return !i.held;})[0]||up[up.length-1];
    items=d.items.filter(function(i){return i.type!=='UPGRADE';});if(next)items.push(next);
    draw();
  }).catch(function(x){root.innerHTML='<div class="rpg-panel rpg-empty"><p>'+esc(x.message)+'</p></div>';R.say(x.message,'careful');});}
  function owned(it){return it.permanent&&it.held>0;}
  /* Bit behind the counter takes the pose of whatever he is saying */
  function pose(p){var k=$('[data-keeper]',root);if(k&&k.getAttribute('data-pose')!==p){k.setAttribute('data-pose',p);k.innerHTML=NG.bit(p);}}
  function talk(t,p){if(R.asking)return;R.say(t,p);pose(p);}
  function draw(){
    root.innerHTML='<div class="sf">'+shopWall()+
      '<div class="sf__counter"><ul class="sf__wares" data-list aria-label="Items for sale">'+items.map(function(it,k){
        var lock=it.state==='locked'||it.state==='limit';
        return '<li class="ware'+(lock?' is-locked':'')+(owned(it)?' is-owned':'')+'" data-k="'+k+'" role="button" aria-describedby="shop-detail" aria-label="'+
          esc(it.name+', '+(owned(it)?'yours':it.price+' coins'+(lock?', locked':'')))+'">'+
          '<span class="ware__disc ico--'+it.type.toLowerCase()+'" aria-hidden="true">'+NG.icon(ICON[it.type]||'star')+(lock?'<span class="ware__lock">'+NG.icon('lock')+'</span>':'')+'</span>'+
          '<span class="ware__tag" aria-hidden="true">'+(owned(it)?NG.icon('check')+'Yours':'<span class="coin"></span>'+it.price)+'</span></li>';}).join('')+'</ul>'+
      '<section class="sf__plaque" id="shop-detail" data-detail aria-live="polite"></section></div></div>';
    pose('pointing');
    R.list($('[data-list]',root),{items:'.ware',axis:'x',glove:false,start:sel,onFocus:function(el,k){sel=k;detail(items[k]);},onChoose:function(el,k){buy(items[k]);}});
    $('[data-list]',root).addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();buy(items[sel]);}});
    $$('.ware',root)[sel].focus();
  }
  function detail(it){
    var note=owned(it)?NG.icon('check')+'Yours.':it.state==='locked'||it.state==='limit'?NG.icon('lock')+esc(it.reason||'You are carrying as many as you can.'):it.held?'You have '+it.held+'.':'';
    $('[data-detail]',root).innerHTML='<div class="sf__plaque-top"><h2 class="sf__name">'+esc(it.name)+'</h2>'+
      (owned(it)?'':'<p class="sf__price"><span class="coin" aria-hidden="true"></span>'+(it.price<it.basePrice?'<s>'+it.basePrice+'</s>':'')+'<b>'+it.price+'</b><span class="sr-only"> coins</span></p>')+'</div>'+
      '<p class="sf__desc">'+esc(it.description)+'</p>'+(note?'<p class="sf__note'+(/lock/.test(note)&&!owned(it)?' is-warn':'')+'">'+note+'</p>':'');
    var lock=it.state==='locked'||it.state==='limit';
    talk(owned(it)?'You already have '+it.name+'.':lock?it.reason||'You are carrying as many as you can.':'That one is '+it.price+' coins. Select it again to buy.',lock?'thinking':'pointing');
  }
  function buy(it){
    if(R.asking)return;
    if(it.type==='TUTOR'&&owned(it)){talk('I am already your tutor. Ask me anything from the Bit tab in the Menu.','celebrating');return;}
    if(owned(it)){talk('You already have '+it.name+'.','explaining');return;}
    if(it.state==='locked'||it.state==='limit'){talk(it.reason||'You are carrying as many '+it.name+'s as you can. Use some in battle first.','thinking');return;}
    if(it.state==='coins'){R.shakeCoins();var short=it.price-(+$('[data-hud-coins]').textContent||0);
      talk('You need '+short+' more coin'+(short===1?'':'s')+' for '+it.name+'. Win a few battles and come back.','careful');return;}
    pose('explaining');
    R.ask('Buy '+it.name+' for '+it.price+' coins?','explaining','Yes','No').then(function(yes){
      if(!yes){talk('No problem. Anything else?','pointing');return;}
      B().api('POST','shop/buy',{item:it.id}).then(function(d){R.setCoins(d.balance);return load().then(function(){talk(d.message,'celebrating');});})
        .catch(function(x){talk(x.message,'careful');if(/coin/i.test(x.message))R.shakeCoins();});
    });
  }
  R.say('Welcome to my shop. Have a look around.','pointing');
  load();
};

/* Notice board: a podium for the top three, pinned slips for the rest, your own slip in cobalt */
SCREENS.board=function(){
  var root=$('[data-board]');
  if(!B()||!B().served()||!B().loggedIn()){
    root.innerHTML='<div class="rpg-panel rpg-empty"><p>The notice board shows students with a file.</p><a class="btn btn--primary" href="login.html" data-go="Choose a file">'+NG.icon('unlock')+'Log in</a></div>';
    R.say('Log in to see where you stand.','careful');return;
  }
  B().api('GET','leaderboard').then(function(b){
    var top=b.top||[],inTop=top.some(function(r){return r.you;});
    if(!top.length){root.innerHTML='<div class="rpg-panel rpg-empty"><p>No one is on the board yet. Win a battle to be first.</p></div>';return;}
    function tip(r){return (r.you?'You are':r.nickname+' is')+' number '+r.rank+': level '+r.level+', '+r.title+', '+r.xp+' XP.';}
    var you='<span class="you-tag">You</span>';
    var steps=[top[1],top[0],top[2]].filter(Boolean).map(function(r){
      return '<li class="podium__step is-'+r.rank+(r.you?' is-you':'')+'" data-rank data-tip="'+esc(tip(r))+'"><span class="podium__name">'+esc(r.nickname)+(r.you?you:'')+'</span>'+
        '<span class="podium__xp">'+r.xp+' XP</span><span class="podium__block"><b>'+r.rank+'</b></span></li>';}).join('');
    function slip(r,k){return '<li class="slip'+(r.you?' is-you':'')+'" style="--tilt:'+(k%2?1.2:-1.4)+'deg" data-rank data-tip="'+esc(tip(r))+'"><span class="slip__rank">'+r.rank+'</span>'+
      '<span class="slip__name">'+esc(r.nickname)+(r.you?you:'')+'</span><span class="slip__lv">Level '+r.level+', '+esc(r.title)+'</span><b class="slip__xp">'+r.xp+' XP</b></li>';}
    var p=R.ready;
    root.innerHTML='<div class="nboard"><section class="nboard__podium" aria-label="Top three"><ol class="podium">'+steps+'</ol></section>'+
      '<section class="nboard__wall" aria-label="The rest of the top ten"><ol class="slips">'+top.slice(3).map(slip).join('')+'</ol><div data-own></div></section></div>';
    if(!inTop)p.then(function(me){if(me)$('[data-own]',root).innerHTML='<ol class="slips slips--own">'+slip({rank:b.rank,nickname:me.nickname,level:me.level,title:me.title,xp:me.xp,you:true},0)+'</ol>';hookList();});
    else hookList();
    function hookList(){R.list($('.nboard',root),{items:'[data-rank]',axis:'grid',glove:false,onFocus:function(el){R.say(el.getAttribute('data-tip'),'pointing');}});
      R.say(b.players+' students on the board. You are number '+b.rank+'. Ranked by XP; only nicknames are shown.','explaining');}
  }).catch(function(x){root.innerHTML='<div class="rpg-panel rpg-empty"><p>'+esc(x.message)+'</p></div>';R.say(x.message,'careful');});
};

/* Battle arena: pick a chapter and see your bag, fight with the existing quiz, then count up the rewards */
SCREENS.battle=function(){
  var root=$('[data-arena]'),on=B()&&B().served()&&B().loggedIn(),pick='m6a',before=null;
  var CH=[{id:'m6a',letter:'A',name:'Combinational circuits'},{id:'m6b',letter:'B',name:'Sequential circuits'}];
  function setup(){
    root.innerHTML='<div class="arena rpg-panel"><section class="arena__col"><h2 class="arena__h">Pick a chapter</h2><ul class="arena__ch" data-ch>'+CH.map(function(c){
        return '<li class="arena__row" data-mod="'+c.id+'" role="button"><span class="arena__letter">'+c.letter+'</span><span>'+c.name+'<small>'+((NG.banks[c.id]||[]).length)+' questions</small></span></li>';}).join('')+'</ul></section>'+
      '<section class="arena__col"><h2 class="arena__h">Your bag</h2><div data-bag><p class="rpg-empty">'+(on?'Checking your bag.':'You are playing without saving: no coins, no XP and no items. Battles still teach you everything.')+'</p></div>'+
      '<button class="btn btn--primary arena__go" type="button" data-fight>'+NG.icon('sword')+'To battle</button></section></div>';
    var start=CH.map(function(c){return c.id;}).indexOf(NG.store.lastDoor);
    var list=R.list($('[data-ch]',root),{items:'.arena__row',axis:'y',start:start>0?start:0,
      onFocus:function(el){pick=el.getAttribute('data-mod');var c=CH[pick==='m6a'?0:1];R.say('Chapter 6'+c.letter+', '+c.name.toLowerCase()+'. Press Enter to battle.','pointing');},
      onChoose:fight});
    $('[data-ch]',root).addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();fight();}});
    $('[data-fight]',root).addEventListener('click',fight);
    list.items[list.current()].focus();
    if(on)B().api('GET','inventory').then(function(d){
      var n={HINT:0,FLEE:0};(d.items||[]).forEach(function(i){if(n[i.type]!=null)n[i.type]=i.quantity;});
      $('[data-bag]',root).innerHTML='<ul class="bag">'+
        '<li><span class="gear__ico">'+NG.icon('flask')+'</span>Hint scrolls<b>&times; '+n.HINT+'</b></li>'+
        '<li><span class="gear__ico">'+NG.icon('door')+'</span>Flee charms<b>&times; '+n.FLEE+'</b></li>'+
        '<li><span class="gear__ico">'+NG.icon('zap')+'</span>Boosted answers<b>&times; '+d.boostLeft+'</b></li></ul>'+
        '<p class="arena__note">Item spends a hint scroll. Flee offers a Flee charm, so your streak survives.</p>';
    }).catch(function(){$('[data-bag]',root).innerHTML='<p class="rpg-empty">Your bag could not be checked.</p>';});
  }
  function fight(){
    if(on)before=B().api('GET','profile');
    root.innerHTML='<div class="arena-fight"><div data-quiz="'+pick+'"></div><div class="btn-row"><button class="btn btn--small" type="button" data-leave>'+NG.icon('chevron-left')+'Pick another chapter</button></div></div>';
    NG.hydrate(root);
    $('[data-leave]',root).addEventListener('click',setup);
    R.say('Pick a round size and a topic, then press Start battle.','pointing');
  }
  function count(el,n){
    if(NG.isCalm()||n<1){el.textContent='+'+n;return;}
    var k=0,t=setInterval(function(){k++;el.textContent='+'+k;if(k>=n)clearInterval(t);},Math.max(25,700/n));
  }
  NG.quizHook.finished=function(results,body){
    var right=results.filter(function(r){return r.ok;}).length;
    var box=document.createElement('section');box.className='rewards';box.setAttribute('aria-label','Rewards');
    body.insertBefore(box,body.firstChild);
    if(!on||!before){box.innerHTML='<p class="rewards__h">Round over: '+right+' of '+results.length+' right.</p><p>Log in from the title screen to keep coins and XP from rounds like this.</p>';
      R.say(right+' of '+results.length+' right. With a file, that would have paid coins and XP.','explaining');return;}
    box.innerHTML='<p class="rewards__h">Rewards</p><p class="rewards__row"><span class="coin" aria-hidden="true"></span>Coins<b data-c>+0</b></p>'+
      '<p class="rewards__row"><span class="rewards__xp">'+NG.icon('star')+'</span>XP<b data-x>+0</b></p><p class="rewards__lv" hidden></p>'+
      '<a class="btn btn--small" href="world.html" data-go="The corridor">'+NG.icon('chevron-left')+'Back to the corridor</a>';
    Promise.all([before,Promise.resolve(NG.backend.last).catch(function(){})]).then(function(r){return B().api('GET','profile').then(function(p){return [r[0],p];});}).then(function(r){
      var a=r[0],p=r[1],dc=Math.max(0,p.coins-a.coins),dx=Math.max(0,p.xp-a.xp);
      count($('[data-c]',box),dc);count($('[data-x]',box),dx);R.setCoins(p.coins);R.setLevel(p.level);
      if(p.level>a.level){var lv=$('.rewards__lv',box);lv.hidden=false;lv.textContent='Level up! Level '+p.level+': '+p.title+'.';}
      R.say(dc||dx?'You earned '+dc+' coin'+(dc===1?'':'s')+' and '+dx+' XP this round.':'No rewards this round: they come from right answers. Try the ones you missed again.',dc||dx?'celebrating':'thinking');
      before=Promise.resolve(p);
    }).catch(function(x){box.innerHTML='<p>'+esc(x.message)+'</p>';});
  };
  R.say('Welcome to the arena. Pick a chapter to battle Static.','pointing');
  setup();
};

var TINTS=['var(--p-cyan)','var(--p-magenta)','var(--p-mint)','var(--p-lilac)','var(--p-orange)','var(--p-tomato)'];
function tint(name){var h=0;for(var i=0;i<name.length;i++)h=(h*31+name.charCodeAt(i))%997;return TINTS[h%TINTS.length];}
function frac(a,b){return Math.max(0,Math.min(100,b?Math.round(a*100/b):0));}
function profile(p){
  var el=$('[data-panel="profile"]'),max=p.level>=p.maxLevel,span=p.nextLevelXp-p.levelXp;
  var toNext=max?'Top level':(p.xp-p.levelXp)+' / '+span;
  var lit=max?10:Math.max(0,Math.min(10,Math.floor((p.xp-p.levelXp)*10/(span||1))));
  var leds='';for(var i=0;i<10;i++)leds+='<span class="gm-led'+(i<lit?' is-on':'')+'"></span>';
  var acc=p.answered?Math.round(p.correct*100/p.answered)+'%':'none yet';
  function tip(t){return ' data-tip="'+esc(t)+'" tabindex="-1"';}
  function bubble(icon,label,have,t){return '<span class="pf-bubble'+(have?'':' is-empty')+'"'+tip(t)+'>'+NG.icon(icon)+'<span class="pf-bubble__txt">'+label+'</span></span>';}
  function bar(icon,label,a,b,t,cls){return '<div class="pf-bar '+(cls||'')+'"'+tip(t)+'><span class="pf-bar__ico">'+NG.icon(icon)+'</span><span class="pf-bar__label">'+label+'</span>'+
    '<span class="pf-bar__track" style="--v:'+frac(a,b)+'%"></span><b class="pf-bar__num">'+a+' / '+b+'</b></div>';}
  function stat(icon,label,v,t){return '<div class="pf-stat"'+tip(t)+'><span class="pf-stat__ico">'+icon+'</span><span>'+label+'</span><b>'+v+'</b></div>';}
  var initial=(p.nickname||'?').charAt(0).toUpperCase();
  el.innerHTML='<h2 class="sr-only">Profile</h2><div class="pf">'+
    '<section class="pf-id rpg-sub"'+tip(p.nickname+', level '+p.level+'. Your title grows with your level: '+p.title+'.')+'>'+
      '<div class="pf-name"><b>'+esc(p.nickname)+'</b><span class="pf-lv">Lv. '+p.level+'</span></div>'+
      '<p class="pf-ribbon">'+esc(p.title)+'</p>'+
      '<div class="pf-portrait" style="--tint:'+tint(p.nickname)+'"><span>'+esc(initial)+'</span></div>'+
      '<div class="pf-bubbles">'+
        bubble('brain',p.tutor?'Bit tutor':'Bit tutor?',p.tutor,p.tutor?'You own the Bit tutor. Ask Bit questions from the Bit tab.':'The Bit tutor is for sale in the shop. With it you can ask Bit anything about Chapter 6.')+
        bubble('flask','Hint level '+p.hintLevel,p.hintLevel>1,p.hintLevel>1?'Your hint scrolls also cross out '+(p.hintLevel-1)+' wrong option'+(p.hintLevel>2?'s':'')+'.':'Hint upgrades in the shop make hint scrolls cross out wrong options.')+
        bubble('zap',p.boostLeft?'Boost &times; '+p.boostLeft:'No boost',p.boostLeft>0,p.boostLeft?'Your next '+p.boostLeft+' answers pay double coins.':'A Boost from the shop doubles the coins for your next 10 answers.')+
      '</div></section>'+
    '<section class="pf-next rpg-sub"'+tip(max?'You have reached the top level.':'You need '+(p.nextLevelXp-p.xp)+' more XP for level '+(p.level+1)+'. Right answers and finished concepts give XP.')+'>'+
      '<p class="pf-next__h"><span>'+(max?'Top level':'XP to level '+(p.level+1))+'</span><b>'+toNext+'</b></p><div class="gm-leds" aria-hidden="true">'+leds+'</div></section>'+
    '<section class="pf-bars rpg-sub">'+
      bar('cpu','Combinational',p.m6aRight,p.m6aTotal,'Combinational mastery: different 6A questions you have answered right at least once, out of '+p.m6aTotal+'.','is-a')+
      bar('layers','Sequential',p.m6bRight,p.m6bTotal,'Sequential mastery: different 6B questions you have answered right at least once, out of '+p.m6bTotal+'.','is-b')+
      bar('zap','Streak',p.streak,Math.max(p.bestStreak,p.streak),'Your streak is '+p.streak+' right answers in a row. Your best is '+p.bestStreak+'. A Flee charm keeps it when you flee.','is-s')+
    '</section>'+
    '<section class="pf-stats rpg-sub">'+
      stat(NG.icon('star'),'XP','&times; '+p.xp,'XP decides your level. A first right answer gives 5 to 15 XP; a repeat gives 2.')+
      stat('<span class="coin"></span>','Coins','&times; '+p.coins,'Coins come from first right answers and finished concepts. Spend them in the shop.')+
      stat(NG.icon('book-open'),'Concepts finished',p.lessonsDone+' / '+p.lessonsTotal,'Lesson concepts you have read to the last step, across both chapters.')+
      stat(NG.icon('sword'),'Questions answered','&times; '+p.answered,'Every battle answer counts here, right or wrong.')+
      stat(NG.icon('search-check'),'Accuracy',acc,p.answered?'You got '+p.correct+' of your '+p.answered+' answers right.':'Answer a few battle questions and your accuracy appears here.')+
    '</section></div>';
  R.list($('.pf',el),{items:'[data-tip]',axis:'grid',onFocus:function(x){R.profileTip=x.getAttribute('data-tip');R.say(R.profileTip,'explaining');}});
  var first=$('[data-tip]',el);if(first)first.focus();
}
})();
