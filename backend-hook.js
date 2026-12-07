/* NousGate: the link between the website and the Java backend.
   Every game rule lives in Java. This file only sends what the student did (an answer, an item,
   a finished lesson concept) to the /api/ endpoints and shows what Java sends back.
   It does nothing when nobody is logged in or the page was not opened through the Java server,
   so the site keeps working on its own exactly as before. Loaded after app.js. */
(function(){
'use strict';
var NG=window.NG;if(!NG)return;
var ROOT=document.documentElement.getAttribute('data-root')||'';
var SKEY='nousgate:session';

/* rpg.css styles the quiz additions and the header HUD; rpg.js fills the HUD. Game screens link both themselves. */
if(!document.querySelector('link[href$="rpg.css"]')){var css=document.createElement('link');css.rel='stylesheet';css.href=ROOT+'rpg.css';document.head.appendChild(css);}
if(!document.querySelector('script[src$="rpg.js"]')){var js=document.createElement('script');js.src=ROOT+'rpg.js';document.head.appendChild(js);}

/* ---------- session and API ---------- */
function session(){try{return JSON.parse(localStorage.getItem(SKEY))||null;}catch(e){return null;}}
function setSession(s){try{if(s)localStorage.setItem(SKEY,JSON.stringify(s));else localStorage.removeItem(SKEY);}catch(e){}}
function served(){return location.protocol==='http:'||location.protocol==='https:';}
function loggedIn(){return served()&&!!(session()&&session().token);}

/* One request to Java. Resolves with the JSON reply; rejects with an Error whose message can be shown as is. */
function api(method,path,body){
  var s=session();
  return fetch('/api/'+path,{method:method,headers:{'Content-Type':'application/json','X-Session':s?s.token:''},
      body:body?JSON.stringify(body):undefined,cache:'no-store'})
    .catch(function(){throw new Error('The NousGate server is not running. Start it with run.bat, then reload this page.');})
    .then(function(r){return r.json().catch(function(){return {};}).then(function(d){
      if(r.status===401&&path!=='login')setSession(null);
      if(!r.ok){var e=new Error(d.error||'The server could not do that (status '+r.status+').');e.status=r.status;throw e;}
      return d;});});
}
NG.backend={api:api,session:session,setSession:setSession,loggedIn:loggedIn,served:served};

/* ---------- shared bits ---------- */
function rewardText(d){
  if(!d.coins&&!d.xp)return '';
  return (d.coins?'+'+d.coins+' coin'+(d.coins===1?'':'s'):'')+(d.coins&&d.xp?', ':'')+(d.xp?'+'+d.xp+' XP':'');
}
/* level-up: the existing paper burst, then the new title and any free items */
function levelUp(d,at,before){
  if(!d.levelUp)return;
  NG.caption('LEVEL UP!',{tone:'good',at:at});
  NG.toast((before||'')+'Level up! Level '+d.level+': '+d.title+'.'+(d.gift?' '+d.gift:''));
  NG.announce('Level up. You are now level '+d.level+', '+d.title+'.');
}
function playLink(){return '<a href="'+ROOT+'shop.html">Open the shop</a>';}

/* ---------- battle quiz ---------- */
/* the battle menu last clicked, so the Flee question appears under the right quiz */
var lastMenu=null;
document.addEventListener('click',function(e){var m=e.target.closest&&e.target.closest('.battle__menu');if(m)lastMenu=m;},true);
NG.quizHook={
  /* Item button: spend a hint scroll through Java. Returns false to let the quiz show its own free hint. */
  item:function(q,body,btn,bitSays){
    if(!loggedIn()||q.retrieval)return false;
    var h=body.querySelector('.hint');btn.disabled=true;
    api('POST','items/use',{item:'hint',qid:q.id}).then(function(d){
      h.hidden=false;h.innerHTML=NG.icon('flask')+' <b>Hint:</b> '+(d.hint||q.hint||'No hint for this one.')+
        ' <span class="gh-left">'+d.left+' scroll'+(d.left===1?'':'s')+' left</span>';
      (d.remove||[]).forEach(function(k){var o=body.querySelector('.opt[data-k="'+k+'"]');if(o){o.classList.add('is-struck');o.disabled=true;o.setAttribute('aria-label','Crossed out by your hint scroll');}});
      bitSays('Here is a nudge: '+(q.hint?NG.plainText(q.hint):'trust your working.')+(d.remove&&d.remove.length?' I crossed out '+d.remove.length+' wrong option'+(d.remove.length===1?'':'s')+' for you.':''));
    }).catch(function(e){
      btn.disabled=false;h.hidden=false;
      h.innerHTML=NG.icon('flask')+' '+NG.esc(e.message)+(e.status===400?' '+playLink():'');
    });
    return true;
  },
  /* Flee button: if the student holds a Flee charm, offer to spend it so the streak survives. */
  flee:function(q,done){
    if(!loggedIn()||q.retrieval)return false;
    api('GET','inventory').then(function(d){
      var held=0;(d.items||[]).forEach(function(it){if(it.type==='FLEE')held=it.quantity;});
      if(!held){done(false);return;}
      var menu=lastMenu;if(!menu||!document.contains(menu)){done(false);return;}
      var fb=menu.querySelector('[data-cmd="flee"]');if(fb)fb.disabled=true;
      var box=document.createElement('div');box.className='gh-ask';box.setAttribute('role','group');box.setAttribute('aria-label','Use a Flee charm?');
      box.innerHTML='<p>Use a Flee charm to keep your streak? You have '+held+'.</p>'+
        '<div class="btn-row"><button class="btn btn--primary btn--small" type="button" data-y>Use a Flee charm</button>'+
        '<button class="btn btn--small" type="button" data-n>Flee without it</button></div>';
      menu.parentNode.insertBefore(box,menu.nextSibling);box.querySelector('[data-y]').focus();
      box.addEventListener('click',function(e){var y=e.target.closest('[data-y]'),n=e.target.closest('[data-n]');if(!y&&!n)return;box.remove();done(!!y);});
    }).catch(function(){done(false);});
    return true;
  },
  /* After every answer: Java grades it again and pays the reward; wrong answers get "Explain this". */
  answered:function(r,body,bitSays){
    if(!loggedIn()||r.q.retrieval)return;
    var ex=body.querySelector('.explain');
    /* the arena's rewards screen waits for the last answer to be paid before it counts up */
    NG.backend.last=api('POST','quiz/answer',{qid:r.q.id,pick:r.pick,hint:!!r.hint,charm:!!r.keep});
    NG.backend.last.then(function(d){
      if(!d.tracked||!ex)return;
      var t=rewardText(d);
      var line=document.createElement('p');line.className='gh-reward';
      line.textContent=t?(d.firstTime?t:t+' (answered right before, so no coins)'):(d.keptStreak?'Your Flee charm kept your streak.':'No reward this time.');
      ex.appendChild(line);
      levelUp(d,body.querySelector('.qcard'));
      if(!r.ok&&!r.fled)explainButton(r.q,r.pick,ex,bitSays);
    }).catch(function(e){if(ex){var p=document.createElement('p');p.className='gh-error';p.textContent=e.message;ex.appendChild(p);}});
  }
};

/* "Explain this": AI feature 1. The reply goes into Bit's bubble and under the explanation. */
function explainButton(q,pick,ex,bitSays){
  var b=document.createElement('button');b.type='button';b.className='btn btn--small gh-explain-btn';
  b.innerHTML=NG.icon('lightbulb')+'Explain this';ex.appendChild(b);
  b.addEventListener('click',function(){
    b.disabled=true;b.lastChild.textContent='Bit is thinking...';
    api('POST','quiz/explain',{qid:q.id,pick:pick}).then(function(d){
      var p=document.createElement('div');p.className='gh-ai';
      p.innerHTML='<p>'+NG.esc(d.text)+'</p>'+(d.source==='ai'?'<p class="gh-ai__note">AI answer: check it against your notes.</p>':'');
      b.replaceWith(p);bitSays(d.text);
    }).catch(function(e){b.disabled=false;b.lastChild.textContent='Explain this';NG.toast(e.message);});
  });
}

/* ---------- lessons ---------- */
var sent={};
NG.lessonHook=function(mod,concept){
  if(!loggedIn()||sent[mod+'/'+concept])return;
  sent[mod+'/'+concept]=1;
  api('POST','lessons/complete',{module:mod,concept:concept}).then(function(d){
    if(!d.tracked||!d.first)return;var msg='Concept finished: '+rewardText(d)+'. '+d.lessonsDone+' done so far. ';
    if(d.levelUp)levelUp(d,document.querySelector('.bubble'),msg);else NG.toast(msg);
  }).catch(function(){sent[mod+'/'+concept]=0;});
};

/* tags to plain text, for Bit's bubble */
NG.plainText=function(html){var d=document.createElement('div');d.innerHTML=html;return d.textContent;};
})();
