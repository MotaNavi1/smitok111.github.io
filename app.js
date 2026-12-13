(function(){
var W=window.W,app=document.getElementById("app"),stage=document.getElementById("stage"),bar=document.getElementById("bar");
var RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
function f(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,"\u00a0")}
function e(s){var d=document.createElement("div");d.textContent=s;return d.innerHTML}
var star='<svg class="dd spin" viewBox="0 0 100 100"><path d="M50 0l9 33 33-9-24 26 24 26-33-9-9 33-9-33-33 9 24-26L8 24l33 9z" fill="currentColor"/></svg>';
var eye='<svg class="dd" style="right:6cqw;bottom:6%;width:34cqw;color:#000" viewBox="0 0 120 80"><path d="M5 40C30 5 90 5 115 40 90 75 30 75 5 40z" fill="#fff" stroke="#000" stroke-width="4"/><circle cx="60" cy="40" r="20" fill="#c6ff3d" stroke="#000" stroke-width="4"/><circle cx="60" cy="40" r="8" fill="#000"/><circle cx="54" cy="33" r="4" fill="#fff"/></svg>';
var scrib='<svg class="dd" style="left:5cqw;bottom:7%;width:40cqw" viewBox="0 0 200 80" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"><path d="M10 50C30 10 120 0 175 25c25 15-20 45-90 45S5 60 25 35"/></svg>';
function P(t){return '<span class="pill r">'+t+'</span>'}
function N(n,c){var l=f(n).length;c=c||(l>6?"s":l>5?"m":"");return '<div class="num r '+c+'"><span class="cnt" data-n="'+n+'">0</span></div>'}
function B(t,c){return '<div class="big r '+(c||'')+'">'+t+'</div>'}
function T(t){return '<div class="sm r">'+t+'</div>'}
function yrs(h){return (h/8760).toFixed(1).replace(".",",")}
function rows(list,u,note){var m=list[0][1];
 return list.map(function(x,i){return '<div class="row r"><i>'+(i+1)+'</i><div><div class="nk">'+e(x[0])+'</div><div class="b"><u style="--w:'+Math.round(x[1]/m*100)+'%"></u></div></div><div class="v">'+f(x[1])+' '+u+'</div></div>'}).join("")}

var MN=["янв","фев","мар","апр","май","июн","июл","авг","сен","окт","ноя","дек"],MF=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],DM=[31,28,31,30,31,30,31,31,30,31,30,31],met=3,CM={},CK=[];
(W.cal||[]).forEach(function(r){CM[r[0]+"-"+r[1]]=r;CK.push(r)});
function lvls(k){var v=CK.map(function(r){return r[k]}).filter(function(x){return x>0}).sort(function(a,b){return a-b}),q=[.25,.5,.75,.92].map(function(p){return v[Math.floor(p*(v.length-1))]||0});return function(x){if(x<=0)return 0;return x>q[3]?4:x>q[2]?3:x>q[1]?2:1}}
function cc(m,d,k,L,mx){var r=CM[m+"-"+d];if(m===12&&d>12)return "fu";if(!r||r[k]<=0)return "";return r===mx?"pk":"l"+L(r[k])}
function mxr(){return CK.reduce(function(a,b){return b[met]>a[met]?b:a},CK[0]||[0,0,0,0])}
function calHtml(){var L=lvls(met),mx=mxr();
 return DM.map(function(n,m){var s='<div class="hr"><b>'+MN[m]+'</b>';for(var d=1;d<=n;d++)s+='<i data-c="'+(m+1)+"-"+d+'" class="'+cc(m+1,d,met,L,mx)+'"></i>';return s+"</div>"}).join("")}
function cell(t){var p=t.dataset.c.split("-"),r=CM[t.dataset.c],hi=stage.querySelector(".hi");if(!hi)return;
 hi.textContent=p[1]+" "+MF[p[0]-1]+(r?" · "+(Math.round(r[2]/6)/10)+" ч эфира · "+f(r[3])+" сообщ.":" · эфира не было")}
function recolor(){var L=lvls(met),mx=mxr();[].forEach.call(stage.querySelectorAll(".hm i"),function(i){var p=i.dataset.c.split("-");i.className=cc(+p[0],+p[1],met,L,mx)});
 [].forEach.call(stage.querySelectorAll(".chip"),function(c){c.classList.toggle("sel",c.dataset.a==="m"+met)})}
var S=[];
S.push({t:"ink",d:7000,h:function(){var ph="I always come back ✦ молдавский агент ✦ "+W.handle+" ✦ ";
 return '<div class="tag r">twitch.tv/'+W.handle+' · итоги года</div><h1 class="r">Smitok<em>wrapped</em>'+W.year+'</h1>'+star.replace('class="dd','style="right:5cqw;top:19%" class="dd')+'<div class="stk r" style="left:7cqw;bottom:26%">молдавский агент на связи</div><div class="run"><b>'+ph.repeat(6)+'</b></div><div class="hint">тапай вправо, жми и держи, чтобы стопнуть</div>'}});
S.push({t:"lime",d:6500,h:function(){return P("Вы были в эфире")+N(f(W.hours).replace(/\u00a0/g,""))+P("часов")+T("Это ≈"+Math.round(W.hours/24)+" суток. Без перерыва на сон.")+B(f(W.streams)+"<br>стрима","")+star.replace('class="dd','style="left:6cqw;bottom:6%;width:30cqw" class="dd')}});
S.push({t:"blue",d:6500,h:function(){return P("Зрители смотрели вас")+N(W.watch)+P("часов")+T("Если подряд, то ≈"+yrs(W.watch)+" года. Вот это внимание.")+eye}});
S.push({t:"hot",d:7500,h:function(){var z=[7.5,6,5.5,5.5,5.5];return P("Чем занимались")+W.cats.map(function(c,i){return '<div class="cat r" style="font-size:'+z[i]+'cqw"><i>0'+(i+1)+'</i>'+e(c)+'</div>'}).join("")+T("Топ-5 категорий года")}});
S.push({t:"ink",d:7000,h:function(){var w=["ахахах","жесть","W","пон","мда","ну тут да","+","лол","кринж","база"],o="";for(var i=0;i<12;i++){var s="";for(var k=0;k<14;k++)s+=w[(i*3+k*5)%w.length]+" ";o+="<div>"+s+s+"</div>"}
 return '<div class="fl">'+o+'</div>'+P("Чат написал")+N(W.msgs,"s")+P("сообщений")+T("≈"+Math.round(W.msgs/W.hours)+" на каждый час эфира. Не чат, а соседи по коммуналке.")}});
S.push({t:"bone",d:7000,h:function(){return P("Самый громкий месяц")+B(e(W.month[0]),"")+T(e(W.month[1]))+P("Больше всего эфира")+B("по "+e(W.weekday[0]).replace(/ик$/,"икам"),"w")+T(e(W.weekday[1]))}});
S.push({t:"lime",d:6500,h:function(){return P("Рекорд года")+B(e(W.rec.date),"")+B(e(W.rec.a),"w")+T(e(W.rec.b))+'<div class="stk h r" style="right:6cqw;top:19%">запомнили все</div>'}});
if(CK.length)S.push({t:"ink",d:14000,h:function(){var days=CK.filter(function(r){return r[2]>0}).length;return P("Календарь года")+'<div class="r"><div class="hm">'+calHtml()+'</div></div><div class="r" style="display:flex;gap:2cqw"><button class="chip'+(met===3?' sel':'')+'" data-a="m3">Чат</button><button class="chip'+(met===2?' sel':'')+'" data-a="m2">Эфир</button></div><div class="sm r hi">Тапни по квадрату, увидишь день. Красный это рекорд.</div>'+T("Эфир был в "+days+" днях года. Чем ярче квадрат, тем жарче день.")}});
S.push({t:"blue",d:7500,h:function(){return P("Вы это сделали")+'<div class="grid">'+W.stat.map(function(x){return '<div class="r">'+N(x[0],"").replace("r ","")+'<div class="sm">'+e(x[1])+'</div></div>'}).join("")+'</div>'}});
S.push({t:"ink",d:8500,h:function(){return P("Живут в эфире")+rows(W.time,"ч")+T("Топ по времени, лидерборд канала. Боты не в зачёте.")+T("Фанаты года по версии Twitch: "+e(W.fans))}});
S.push({t:"hot",d:8500,h:function(){return P("Не могут молчать")+rows(W.msg,"сообщ.")+T("Топ по числу сообщений, лидерборд канала.")}});
function aw(a){return '<div class="aw r"><b>'+e(a[0])+'</b><div class="nk" style="font-size:'+(a[1].length>16?4.4:7)+'cqw">'+e(a[1])+'</div><p>'+e(a[2])+'</p></div>'}
for(var q=0;q<W.awards.length;q+=3){(function(q){S.push({t:q?"blue":"lime",d:8500,h:function(){return P(q?"Награды · часть 2":"Золотой агент · награды")+W.awards.slice(q,q+3).map(aw).join("")}})})(q)}
if(W.clips&&W.clips.length)S.push({t:"ink",d:9000,h:function(){return P("Клипы года")+W.clips.slice(0,4).map(function(c){return '<a class="clip r" target="_blank" rel="noopener" href="'+e(c.url)+'">'+(c.thumb?'<img src="'+e(c.thumb)+'" alt="">':'<div></div>')+'<div><b>'+e(c.title)+'</b><br><span>'+f(c.views||0)+' просмотров</span></div></a>'}).join("")}});
(W.memories||[]).forEach(function(m){S.push({t:"ink",d:m.d||15000,h:function(){
 var v=m.slug?'<iframe class="vf" style="top:16%;height:54%" src="https://clips.twitch.tv/embed?clip='+encodeURIComponent(m.slug)+'&parent='+location.hostname+'&autoplay=true&muted=true" allowfullscreen></iframe>':'<video class="vf" src="'+e(m.src)+'" preload="auto" loop playsinline></video>';
 return '<div class="vw">'+v+'<div class="vs"></div></div><span class="pill r vt">Воспоминание</span><div class="vc r">'+e(m.title||"")+'</div>'+(m.src?'<div class="vb r"><span>Звук</span><input class="vl" type="range" min="0" max="1" step="0.01" value="1" aria-label="Громкость"></div>':'')}})});
S.push({t:"lime",d:120000,h:function(){return P("Найди себя")+'<div class="big r" style="color:#0a0a0a;font-size:10cqw">Ты вообще в чате был?</div><input class="fi r" id="nick" type="text" placeholder="твой ник на Twitch" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="btn r" data-a="find">Проверить</button><div class="res r" id="res"></div>'}});
S.push({t:"hot",d:60000,h:function(){return '<h1 class="r" style="color:#0a0a0a">I always<em style="-webkit-text-stroke-color:#0a0a0a">come back</em></h1>'+T("Спасибо, что были в чате. Это ваш год, а не только его.")+'<button class="btn r" data-a="share">Скинуть другу</button><button class="btn g r" data-a="again">Смотреть заново</button>'+star.replace('class="dd','style="right:6cqw;top:16%;color:#0a0a0a" class="dd')}});
bar.innerHTML=S.map(function(){return "<i><u></u></i>"}).join("");
var cur=-1,busy=false,held=false,ht,vol=1;
function av(n){var v=n.querySelector("video");if(!v)return;var s=n.querySelector(".vl");v.muted=false;v.volume=vol;if(s)s.value=vol;
 var p=v.play();if(p&&p.catch)p.catch(function(){v.muted=true;if(s)s.value=0;v.play().catch(function(){})})}
document.addEventListener("input",function(ev){var s=ev.target;if(!s.classList||!s.classList.contains("vl"))return;vol=+s.value;var v=stage.querySelector("video");if(v){v.muted=vol===0;v.volume=vol;if(vol>0)v.play().catch(function(){})}});
function cnt(n){[].forEach.call(n.querySelectorAll(".cnt"),function(c){var t=+c.dataset.n;setTimeout(function(){var a=performance.now();(function q(x){var p=Math.min((x-a)/1400,1);c.textContent=f(Math.round(t*(1-Math.pow(1-p,4))));if(p<1)requestAnimationFrame(q)})(a)},500)})}
function go(i,x,y){
 if(i<0||i>=S.length||busy||i===cur)return;
 var n=document.createElement("section");n.className="slide t-"+S[i].t;n.innerHTML='<div class="in">'+S[i].h()+'</div>';
 [].forEach.call(n.querySelectorAll(".r"),function(r,k){r.style.setProperty("--i",k)});
 var old=stage.firstElementChild,w=app.offsetWidth,h=app.offsetHeight,first=cur<0;cur=i;busy=true;
 x=x==null?w/2:x;y=y==null?h*.88:y;
 stage.appendChild(n);
 [].forEach.call(bar.children,function(s,k){s.className=k<i?"done":k===i?"cur":""});
 bar.children[i].style.setProperty("--d",S[i].d+"ms");
 n.classList.add("on");cnt(n);av(n);
 function done(){if(old&&old.parentNode)old.remove();busy=false}
 if(first||RM){done();return}
 old.animate([{transform:"scale(1)",filter:"brightness(1)"},{transform:"scale(.9) translateY(-3%)",filter:"brightness(.55)"}],{duration:850,easing:"ease-out",fill:"forwards"});
 n.animate({clipPath:["circle(0px at "+x+"px "+y+"px)","circle("+Math.ceil(Math.hypot(w,h))+"px at "+x+"px "+y+"px)"]},{duration:850,easing:"cubic-bezier(.7,0,.2,1)"}).onfinish=done;
}
bar.addEventListener("animationend",function(){go(cur+1)});
app.addEventListener("pointerdown",function(ev){if(ev.target.closest("input"))return;ht=setTimeout(function(){held=true;app.classList.add("hold");vp(1)},230)});
function vp(p){[].forEach.call(stage.querySelectorAll("video"),function(v){try{p?v.pause():v.play()}catch(x){}})}
function rel(){clearTimeout(ht);app.classList.remove("hold");vp(0)}
app.addEventListener("pointercancel",function(){held=false;rel()});
app.addEventListener("pointerup",function(ev){var was=held;held=false;rel();if(was)return;
 var t=ev.target.closest("[data-a],a,input,[data-c]");
 if(t&&t.dataset.c){cell(t);return}if(t&&t.dataset.a){act(t);return}if(t)return;
 var r=app.getBoundingClientRect(),x=ev.clientX-r.left,y=ev.clientY-r.top;
 go(x<r.width*.3?cur-1:cur+1,x,y)});
function find(){var n=(document.getElementById("nick").value||"").trim().toLowerCase().replace(/^@/,""),o=document.getElementById("res");if(!n){o.textContent="Впиши ник, не стесняйся.";return}
 if((W.bots||[]).indexOf(n)>-1){o.textContent="@"+n+", ты бот. Мы тебя вычислили. Часов у тебя много, но в зачёт нельзя.";return}
 var B=W.board||{time:[],msg:[]},r=[];
 function g(l){for(var i=0;i<l.length;i++)if(l[i][0]===n)return [i+1,l[i][1]]}
 var t=g(B.time),m=g(B.msg);
 if(t)r.push("№"+t[0]+" по времени в эфире: "+f(t[1])+" ч");if(m)r.push("№"+m[0]+" по сообщениям: "+f(m[1]));
 o.innerHTML=r.length?"@"+e(n)+"<br>"+r.join("<br>"):"@"+e(n)+" в топ-"+B.msg.length+" не попал. Но ты в чате, а это уже уважение. Пиши больше, сиди дольше.";}
app.addEventListener("pointerover",function(ev){var c=ev.target.closest&&ev.target.closest("[data-c]");if(c&&ev.pointerType==="mouse")cell(c)});
function act(t){if(/^m[23]$/.test(t.dataset.a)){met=+t.dataset.a[1];recolor();return}if(t.dataset.a==="find"){find();return}if(t.dataset.a==="again"){go(0);return}
 if(t.dataset.a==="snd"){var v=stage.querySelector("video");if(v){v.muted=!v.muted;t.textContent=v.muted?"Включить звук":"Выключить звук"}return}
 var u=location.href.split("#")[0];
 try{if(navigator.share){navigator.share({title:"Smitok Wrapped "+W.year,url:u});return}navigator.clipboard.writeText(u).then(function(){t.textContent="Ссылка скопирована"})}catch(x){t.textContent="Скопируй ссылку из адресной строки"}}
document.addEventListener("keydown",function(k){if(k.target.id==="nick"){if(k.key==="Enter")find();return}if(k.key==="ArrowRight"||k.key===" ")go(cur+1);if(k.key==="ArrowLeft")go(cur-1)});
go(0);
})();
