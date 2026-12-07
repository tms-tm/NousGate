/* NousGate Play page: shop, profile, leaderboard and Ask Bit.
   Every number and rule comes from the Java backend through NG.backend.api (backend-hook.js).
   This file only draws what Java sends back and sends what the student clicks. */
(function(){
'use strict';
var NG=window.NG;
var TABS=['shop','profile','leaderboard','ask'];
var ICON={TUTOR:'brain',HINT:'flask',FLEE:'door',BOOST:'zap',UPGRADE:'gem'};
var app,shown=0,data={};

document.addEventListener('DOMContentLoaded',function(){
  app=document.getElementById('gm-app');
  if(!NG||!NG.backend){app.innerHTML='<p>This page needs backend-hook.js.</p>';return;}
  if(!NG.backend.served()){
    say('The counter is closed. Open this page through the Java server.');
    app.innerHTML='<div class="gm-card"><h2 class="gm-h">The NousGate server is not running here</h2>'+
      '<p>This page talks to the Java backend, so it only works when the site is opened through it.</p>'+
      '<ol><li>Open the <code>backend</code> folder and run <code>run.bat</code> (or <code>sh run.sh</code>).</li>'+
      '<li>Go to <a href="http://localhost:8081/game.html">http://localhost:8081/game.html</a>.</li></ol></div>';
    return;
  }
  if(NG.backend.loggedIn())loadAll();else loginCard();
});

/* ---------- small helpers ---------- */
var esc=function(t){return NG.esc(String(t==null?'':t));};
function coins(n){return n+' coin'+(n===1?'':'s');}
function say(t,pose){var b=document.querySelector('[data-gm-say]');if(b)b.textContent=t;
  var bit=document.querySelector('[data-gm-bit]');if(bit&&pose){bit.innerHTML=NG.bit(pose);}}
function failed(e,where){(where||app).innerHTML='<div class="gm-card gm-card--error"><p>'+esc(e.message)+'</p>'+
  '<button class="btn btn--small" type="button" data-gm-retry>'+NG.icon('reset')+'Try again</button></div>';
  var r=(where||app).querySelector('[data-gm-retry]');if(r)r.addEventListener('click',function(){if(NG.backend.loggedIn())loadAll();else loginCard();});}

/* the coin count in the hero: counts down (or up) to the new balance; shakes when you are short */
function setBalance(n){
  var box=document.querySelector('[data-gm-coins]'),b=document.querySelector('[data-gm-balance]');
  box.hidden=false;var from=+b.textContent||0;
  if(!shown||NG.isCalm()||from===n){b.textContent=n;shown=1;return;}
  var step=from>n?-1:1,t=setInterval(function(){from+=step;b.textContent=from;if(from===n)clearInterval(t);},Math.max(30,400/Math.abs(n-from)));
}
function shakeCoins(){var box=document.querySelector('[data-gm-coins]');if(!NG.isCalm())NG.replay(box,'is-short');}

/* ---------- logged out: log in or register ---------- */
function loginCard(){
  document.querySelector('[data-gm-coins]').hidden=true;
  say('What can I get you? Log in first so I know whose coins to count.','pointing');
  app.innerHTML='<div class="gm-login">'+
    '<form class="gm-card" data-gm-form="login"><h2 class="gm-h">Log in</h2>'+
      field('Username','username','text','username',20)+field('PIN','pin','password','current-password',4,true)+
      '<p class="gm-err" role="alert" hidden></p><button class="btn btn--primary" type="submit">'+NG.icon('unlock')+'Log in</button>'+
      '<p class="muted gm-small">Trying it out? Use <b>demo</b> with PIN <b>1234</b>.</p></form>'+
    '<form class="gm-card" data-gm-form="register"><h2 class="gm-h">New student</h2>'+
      field('Username','username','text','username',20)+field('PIN (4 digits)','pin','password','new-password',4,true)+
      field('Nickname (shown on the leaderboard)','nickname','text','nickname',12)+
      '<p class="gm-err" role="alert" hidden></p><button class="btn" type="submit">'+NG.icon('star')+'Make my account</button>'+
      '<p class="muted gm-small">You start with 10 coins.</p></form></div>';
  Array.prototype.forEach.call(app.querySelectorAll('form'),function(f){
    f.addEventListener('submit',function(e){e.preventDefault();
      var kind=f.getAttribute('data-gm-form'),err=f.querySelector('.gm-err'),btn=f.querySelector('[type=submit]'),body={};
      Array.prototype.forEach.call(f.querySelectorAll('input'),function(i){body[i.name]=i.value.trim();});
      err.hidden=true;btn.disabled=true;
      NG.backend.api('POST',kind,body).then(function(d){NG.backend.setSession({token:d.token,nickname:d.nickname});loadAll();})
        .catch(function(x){err.hidden=false;err.textContent=x.message;btn.disabled=false;});
    });
  });
}
function field(label,name,type,auto,max,digits){
  return '<label class="field gm-field"><span class="field__label">'+label+'</span><input name="'+name+'" type="'+type+'" autocomplete="'+auto+'" maxlength="'+max+'" required'+
    (digits?' inputmode="numeric" pattern="[0-9]{4}"':'')+' autocapitalize="off" spellcheck="false"></label>';
}

/* ---------- logged in: four tabs ---------- */
function loadAll(){
  var api=NG.backend.api;
  Promise.all([api('GET','profile'),api('GET','shop'),api('GET','inventory'),api('GET','leaderboard'),api('GET','tutor/topics')])
    .then(function(r){data={profile:r[0],shop:r[1],inv:r[2],board:r[3],topics:r[4].topics||[]};render();})
    .catch(function(e){if(e.status===401)loginCard();else failed(e);});
}
function render(){
  var p=data.profile,hash=location.hash.slice(1),start=Math.max(0,TABS.indexOf(hash));
  setBalance(p.coins);
  say('What can I get you, '+p.nickname+'?','pointing');
  app.innerHTML='<div class="gm-who"><span>Logged in as <b>'+esc(p.nickname)+'</b>, level '+p.level+' '+esc(p.title)+'</span>'+
      '<button class="btn btn--small" type="button" data-gm-logout>'+NG.icon('door')+'Log out</button></div>'+
    '<div class="tabs gm-tabs" data-tabs><div class="tabs__list">'+
      ['Shop','Profile','Leaderboard','Ask Bit'].map(function(t,i){return '<button class="tabs__tab" type="button" data-gm-tab="'+TABS[i]+'"'+(i===start?' aria-selected="true"':'')+'>'+t+'</button>';}).join('')+'</div>'+
      '<div class="tabs__panel" data-gm-panel="shop"></div><div class="tabs__panel" data-gm-panel="profile"></div>'+
      '<div class="tabs__panel" data-gm-panel="leaderboard"></div><div class="tabs__panel" data-gm-panel="ask"></div></div>';
  drawShop();drawProfile();drawBoard();drawAsk();
  NG.hydrate(app);
  Array.prototype.forEach.call(app.querySelectorAll('[data-gm-tab]'),function(t){
    t.addEventListener('click',function(){history.replaceState(null,'','#'+t.getAttribute('data-gm-tab'));});});
  app.querySelector('[data-gm-logout]').addEventListener('click',function(){
    NG.backend.api('POST','logout').catch(function(){}).then(function(){NG.backend.setSession(null);history.replaceState(null,'',location.pathname);loginCard();});});
}
function panel(name){return app.querySelector('[data-gm-panel="'+name+'"]');}
function goTab(name){var t=app.querySelector('[data-gm-tab="'+name+'"]');if(t){t.click();t.focus();}}
/* after a purchase: fetch the numbers again and redraw only what changed */
function refresh(){
  var api=NG.backend.api;
  return Promise.all([api('GET','profile'),api('GET','shop'),api('GET','inventory')]).then(function(r){
    data.profile=r[0];data.shop=r[1];data.inv=r[2];setBalance(r[0].coins);drawShop();drawProfile();drawAsk();NG.hydrate(app);});
}

/* ---------- Shop: items stand on two shelves; Bit tutor has the top shelf to itself ---------- */
function drawShop(){
  var items=data.shop.items||[],top=items.filter(function(i){return i.type==='TUTOR';}),rest=items.filter(function(i){return i.type!=='TUTOR';});
  var p=data.profile;
  panel('shop').innerHTML='<h2 class="sr-only">Shop</h2>'+
    (p.discount?'<p class="gm-note">'+NG.icon('star')+'Level '+p.level+' gives you '+p.discount+'% off everything.</p>':'')+
    '<div class="gm-shelves"><ul class="gm-shelf gm-shelf--top">'+top.map(itemCard).join('')+'</ul>'+
    '<ul class="gm-shelf">'+rest.map(itemCard).join('')+'</ul></div>';
  Array.prototype.forEach.call(panel('shop').querySelectorAll('.gm-item'),wireItem);
}
function itemCard(it){
  var tutor=it.type==='TUTOR',owned=tutor&&it.held>0;
  var price='<span class="gm-tag">'+(it.price<it.basePrice?'<s>'+it.basePrice+'</s> ':'')+'<b>'+it.price+'</b><span class="sr-only"> coins</span></span>';
  var held=it.held&&!owned?'<p class="gm-held">You have '+it.held+(it.state==='limit'?', the most you can hold':'')+'.</p>':'';
  var act;
  if(owned)act='<p class="gm-held">'+NG.icon('check')+'Yours.</p><button class="btn btn--small" type="button" data-gm-go="ask">'+NG.icon('help')+'Open Ask Bit</button>';
  else if(it.state==='locked'||(it.state==='limit'&&it.permanent))act='<p class="gm-why">'+NG.icon('lock')+esc(it.reason)+'</p><button class="btn btn--small" type="button" disabled>Buy for '+coins(it.price)+'</button>';
  else if(it.state==='limit')act='<button class="btn btn--small" type="button" disabled>Buy for '+coins(it.price)+'</button>';
  else act='<button class="btn btn--primary btn--small" type="button" data-gm-buy>Buy for '+coins(it.price)+'</button>';
  return '<li class="gm-item gm-item--'+it.type.toLowerCase()+(it.state==='locked'?' is-locked':'')+'" data-id="'+esc(it.id)+'">'+
    '<span class="gm-item__icon" aria-hidden="true">'+NG.icon(ICON[it.type]||'star')+'</span>'+price+
    '<h3 class="gm-item__name">'+esc(it.name)+'</h3><p class="gm-item__desc">'+esc(it.description)+'</p>'+held+
    '<div class="gm-item__act">'+act+'</div></li>';
}
function itemById(id){var f=null;(data.shop.items||[]).forEach(function(i){if(i.id===id)f=i;});return f;}
function wireItem(li){
  var it=itemById(li.getAttribute('data-id')),act=li.querySelector('.gm-item__act'),go=li.querySelector('[data-gm-go]');
  if(go)go.addEventListener('click',function(){goTab('ask');});
  var buy=li.querySelector('[data-gm-buy]');if(!buy)return;
  buy.addEventListener('click',function(){
    if(it.state==='coins'){shakeCoins();var short=it.price-data.shop.balance;
      say('You need '+short+' more '+(short===1?'coin':'coins')+' for '+it.name+'. Answer a few quiz questions and come back.','careful');NG.announce('Not enough coins. You need '+short+' more.');return;}
    var keep=act.innerHTML;
    say('Buy '+it.name+' for '+coins(it.price)+'?','explaining');
    act.innerHTML='<p class="gm-ask">Buy '+esc(it.name)+' for '+coins(it.price)+'?</p><div class="btn-row">'+
      '<button class="btn btn--primary btn--small" type="button" data-y>Buy for '+coins(it.price)+'</button>'+
      '<button class="btn btn--small" type="button" data-n>Not now</button></div>';
    act.querySelector('[data-y]').focus();
    act.querySelector('[data-n]').addEventListener('click',function(){act.innerHTML=keep;wireItem(li);say('No problem. What else can I get you?','pointing');li.querySelector('[data-gm-buy]').focus();});
    act.querySelector('[data-y]').addEventListener('click',function(){
      this.disabled=true;
      NG.backend.api('POST','shop/buy',{item:it.id}).then(function(d){
        say(d.message,'celebrating');NG.toast(d.message);NG.announce(d.message);
        return refresh().then(function(){var again=panel('shop').querySelector('[data-id="'+it.id+'"] button');if(again)again.focus();});
      }).catch(function(e){say(e.message,'careful');NG.toast(e.message);if(/coins/i.test(e.message))shakeCoins();refresh();});
    });
  });
}

/* ---------- Profile: a paper ID card ---------- */
function drawProfile(){
  var p=data.profile,max=p.level>=p.maxLevel,span=p.nextLevelXp-p.levelXp;
  var lit=max?10:Math.max(0,Math.min(10,Math.floor((p.xp-p.levelXp)*10/(span||1))));
  var leds='';for(var i=0;i<10;i++)leds+='<span class="gm-led'+(i<lit?' is-on':'')+'"></span>';
  var inv=(data.inv.items||[]).filter(function(i){return i.quantity>0;});
  panel('profile').innerHTML='<h2 class="sr-only">Profile</h2><div class="gm-id">'+
    '<div class="gm-id__seal" aria-hidden="true"><small>Level</small><b>'+p.level+'</b></div>'+
    '<div class="gm-id__main"><p class="gm-id__name">'+esc(p.nickname)+'</p><p class="gm-id__title">Level '+p.level+': '+esc(p.title)+'</p>'+
      '<div class="gm-leds" role="img" aria-label="'+(max?'Top level reached':lit+' of 10 lights to level '+(p.level+1))+'">'+leds+'</div>'+
      '<p class="gm-small">'+(max?p.xp+' XP. You have reached the top level.':p.xp+' XP. Level '+(p.level+1)+' at '+p.nextLevelXp+' XP ('+(p.nextLevelXp-p.xp)+' to go).')+'</p></div></div>'+
    '<dl class="gm-stats">'+
      stat('Coins',p.coins)+stat('Lesson concepts',p.lessonsDone+' of '+p.lessonsTotal)+stat('Streak',p.streak)+
      stat('Hint level',p.hintLevel)+stat('Boosted answers left',p.boostLeft)+stat('Shop discount',p.discount+'%')+'</dl>'+
    (p.perk?'<p class="gm-note">'+NG.icon('star')+'Level '+p.level+' perk: '+esc(p.perk)+'</p>':'')+
    '<h3 class="gm-h3">Your items</h3>'+(inv.length?'<ul class="gm-inv">'+inv.map(function(i){
      return '<li class="chip">'+NG.icon(ICON[i.type]||'star')+esc(i.name)+(i.type==='TUTOR'||i.type==='UPGRADE'?'':' <b>x'+i.quantity+'</b>')+'</li>';}).join('')+'</ul>'
      :'<p class="muted">Nothing yet. <button class="btn btn--small" type="button" data-gm-go="shop">'+NG.icon('flask')+'Go to the shop</button></p>');
  var go=panel('profile').querySelector('[data-gm-go]');if(go)go.addEventListener('click',function(){goTab('shop');});
}
function stat(k,v){return '<div><dt>'+k+'</dt><dd>'+esc(v)+'</dd></div>';}

/* ---------- Leaderboard: the backstage callboard ---------- */
function drawBoard(){
  var b=data.board,top=b.top||[],p=data.profile;
  if(!top.length){panel('leaderboard').innerHTML='<p>No one is on the board yet. Answer a question to be first.</p>';return;}
  var podium=[top[1],top[0],top[2]].filter(Boolean);
  var row=function(r){return '<li class="gm-row'+(r.you?' is-you':'')+'"><span class="gm-row__rank">'+r.rank+'</span><span class="gm-row__name">'+esc(r.nickname)+(r.you?' <span class="gm-you">You</span>':'')+'</span>'+
    '<span class="gm-row__lvl">Level '+r.level+', '+esc(r.title)+'</span><span class="gm-row__xp">'+r.xp+' XP</span></li>';};
  var inTop=top.some(function(r){return r.you;});
  panel('leaderboard').innerHTML='<h2 class="sr-only">Leaderboard</h2><div class="gm-callboard">'+
    '<p class="board-title">Callboard</p><p class="gm-small gm-callboard__sub">'+b.players+' students. You are number '+b.rank+'. Ranked by XP; only nicknames are shown.</p>'+
    '<ol class="gm-podium">'+podium.map(function(r){return '<li class="gm-step gm-step--'+r.rank+(r.you?' is-you':'')+'"><span class="gm-step__name">'+esc(r.nickname)+(r.you?' <span class="gm-you">You</span>':'')+'</span>'+
      '<span class="gm-step__xp">'+r.xp+' XP</span><span class="gm-step__block"><b>'+r.rank+'</b></span></li>';}).join('')+'</ol>'+
    (top.length>3?'<ol class="gm-rows" start="4">'+top.slice(3).map(row).join('')+'</ol>':'')+
    (inTop?'':'<ol class="gm-rows gm-rows--pinned">'+row({rank:b.rank,nickname:p.nickname,level:p.level,title:p.title,xp:p.xp,you:true})+'</ol>')+'</div>';
}

/* ---------- Ask Bit: the lesson whiteboard, with Bit's reply in the bubble ---------- */
function drawAsk(){
  var p=data.profile,el=panel('ask');
  if(!p.tutor){
    var t=itemById('tutor'),need=t&&t.state==='locked'?t.reason:'';
    el.innerHTML='<h2 class="sr-only">Ask Bit</h2>'+teacher('thinking','I can answer your questions about Chapter 6 once you have me as your tutor. '+
      (t?'I cost '+coins(t.price)+' in the shop. ':'')+(need?need:'You can buy me now.'))+
      '<div class="btn-row"><button class="btn btn--primary" type="button" data-gm-go="shop">'+NG.icon('flask')+'Go to the shop</button></div>';
    el.querySelector('[data-gm-go]').addEventListener('click',function(){goTab('shop');});
    return;
  }
  el.innerHTML='<h2 class="sr-only">Ask Bit</h2><form class="board gm-askboard" data-gm-ask>'+
      '<label class="field gm-field"><span class="field__label">Topic</span><select name="topic">'+data.topics.map(function(t){return '<option>'+esc(t)+'</option>';}).join('')+'</select></label>'+
      '<label class="field gm-field gm-field--wide"><span class="field__label">Your question</span><textarea name="question" rows="3" maxlength="300" required placeholder="For example: why is S=R=1 not allowed in an SR latch?"></textarea>'+
      '<span class="gm-small muted" data-gm-count>0 of 300 characters</span></label>'+
      '<button class="btn btn--primary" type="submit">'+NG.icon('help')+'Ask Bit</button></form>'+
    teacher('explaining','Pick a topic and ask me anything about it. I only talk about Chapter 6 and the modules before it.');
  var f=el.querySelector('form'),q=f.querySelector('textarea'),count=f.querySelector('[data-gm-count]');
  q.addEventListener('input',function(){count.textContent=q.value.length+' of 300 characters';});
  f.addEventListener('submit',function(e){e.preventDefault();
    var btn=f.querySelector('[type=submit]'),text=q.value.trim();if(!text){q.focus();return;}
    btn.disabled=true;bubble(el,'thinking','Let me think about that...',false);
    NG.backend.api('POST','tutor/ask',{topic:f.topic.value,question:text}).then(function(d){bubble(el,'explaining',d.text,d.source==='ai');})
      .catch(function(x){bubble(el,'careful',x.message,false);}).then(function(){btn.disabled=false;});
  });
}
function teacher(pose,text){
  return '<div class="teacher gm-teacher"><div class="teacher__bit" aria-hidden="true">'+NG.bit(pose)+'</div>'+
    '<div class="bubble" tabindex="-1"><p class="bubble__tag">'+NG.icon('help')+'Bit</p><p class="bubble__text" aria-live="polite">'+esc(text)+'</p>'+
    '<p class="gm-ai-note" hidden>AI answer: check it against your notes.</p></div></div>';
}
function bubble(el,pose,text,ai){
  el.querySelector('.teacher__bit').innerHTML=NG.bit(pose);
  el.querySelector('.bubble__text').textContent=text;el.querySelector('.gm-ai-note').hidden=!ai;
}
})();
