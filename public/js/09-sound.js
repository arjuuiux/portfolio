(function(){
var D=document,H=D.documentElement,btn=D.getElementById("sndbtn");if(!btn)return;
var hv=0,KEY="chimp-sound",SEEN="chimp-seen",on=false,ac=null,master=null,lastHover=0;
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
function ctx(){if(!ac){var C=window.AudioContext||window.webkitAudioContext;if(!C)return null;ac=new C();master=ac.createGain();master.gain.value=.9;master.connect(ac.destination)}
 if(ac.state==="suspended")ac.resume();return ac}
// one soft blip: freq (optionally gliding to f2), duration, wave, volume, start delay
function t(f,d,w,v,f2,at){var c=ctx();if(!c)return;var s=c.currentTime+(at||0),o=c.createOscillator(),g=c.createGain();
 o.type=w||"sine";o.frequency.setValueAtTime(f,s);if(f2)o.frequency.exponentialRampToValueAtTime(f2,s+d);
 g.gain.setValueAtTime(0.0001,s);g.gain.exponentialRampToValueAtTime(v||.06,s+.008);g.gain.exponentialRampToValueAtTime(0.0001,s+d);
 o.connect(g);g.connect(master);o.start(s);o.stop(s+d+.03)}
var S={
 tap:function(){t(620,.06,"triangle",.07,420)},
 hover:function(){var n=[1175,1319,1568,1760,1319][hv++%5];t(n,.045,"sine",.04,n*.94)},
 on:function(){t(440,.1,"triangle",.09);t(660,.14,"triangle",.09,null,.09)},
 off:function(){t(660,.1,"triangle",.09);t(330,.16,"triangle",.09,null,.09)},
 open:function(){t(300,.16,"sine",.08,760)},
 close:function(){t(760,.14,"sine",.07,300)},
 send:function(){t(560,.07,"triangle",.08,860)},
 recv:function(){t(880,.07,"sine",.08);t(1180,.11,"sine",.07,null,.07)},
 theme:function(){t(900,.05,"square",.03,300);t(300,.12,"sine",.07,600,.04)},
 peek:function(){t(380,.14,"sine",.08,980);t(1500,.05,"triangle",.025,null,.1)},
 hide:function(){t(760,.11,"sine",.07,240)},
 nav:function(){t(420,.09,"sine",.05,560)},
 success:function(){[523,659,784,1047].forEach(function(f,i){t(f,.18,"triangle",.08,null,i*.075)})},
 error:function(){t(190,.16,"square",.05,140)}
};
function play(n){if(on&&S[n])S[n]()}
function paint(){btn.setAttribute("aria-pressed",on?"true":"false");btn.setAttribute("aria-label","Sound effects "+(on?"on":"off"));btn.querySelector(".sl").textContent=on?"Sound on":"Sound off"}
btn.addEventListener("click",function(){
 if(on){S.off();on=false;ls(KEY,"0")}else{on=true;ls(KEY,"1");ctx();S.on()}paint()});
// restore preference (audio itself starts after the first tap, as browsers require)
if(ls(KEY)==="1"){on=true;paint();var wake=function(){ctx();D.removeEventListener("pointerdown",wake,true)};D.addEventListener("pointerdown",wake,true)}
// generic taps
D.addEventListener("click",function(e){var el=e.target.closest&&e.target.closest("a,button,[role=button],select,summary,.card,.wr");
 if(!el||el.closest("#sndbtn,#chatbtn,#cclose,#sp .spx,#tgl,#cfb,#lb,#sp"))return;play("tap")},true);
D.addEventListener("click",function(e){var el=e.target.closest&&e.target.closest("#chatbtn,#cclose,#sp .spx,#lb button");if(el)play(el.id==="chatbtn"?(D.getElementById("chat").classList.contains("open")?"open":"close"):"close")},false);
// subtle hover ticks (mouse only)
if(matchMedia("(hover:hover)").matches)D.addEventListener("pointerover",function(e){var el=e.target.closest&&e.target.closest("a,button,[role=button],select,summary,.card,#cards>*,.wr,.pill,.cfb");
 if(!el||el.contains(e.relatedTarget)||el.closest("#sp,#lb"))return;var n=performance.now();if(n-lastHover<70)return;lastHover=n;play("hover")},true);
// theme change
new MutationObserver(function(){play("theme")}).observe(H,{attributes:true,attributeFilter:["data-theme"]});
// popups: website preview and screenshot lightbox
["sp","lb"].forEach(function(id){var el=D.getElementById(id);if(!el)return;var was=false;
 new MutationObserver(function(){var now=el.classList.contains("on");if(now&&!was)play("open");was=now}).observe(el,{attributes:true,attributeFilter:["class"]})});
// contact form states
var cfb=D.getElementById("cfb");if(cfb){var cs="";new MutationObserver(function(){var n=cfb.classList.contains("done")?"done":cfb.classList.contains("err")?"err":cfb.classList.contains("sending")?"sending":"";
 if(n!==cs){if(n==="done")play("success");else if(n==="err")play("error");else if(n==="sending")play("send");cs=n}}).observe(cfb,{attributes:true,attributeFilter:["class"]})}
// chat: your message sent, chimp replied
var ms=D.getElementById("msgs");if(ms){var seen=new WeakSet();
 function chk(b){if(!(b instanceof HTMLElement)||!b.classList.contains("b"))return;
  if(b.classList.contains("u")){if(!seen.has(b)){seen.add(b);play("send")}}
  else if(!b.classList.contains("dots")&&!seen.has(b)&&b.dataset.rd!=="1"){seen.add(b);if(b.textContent.length)play("recv")}}
 Array.prototype.forEach.call(ms.children,function(b){seen.add(b)});
 new MutationObserver(function(rs){rs.forEach(function(r){if(r.type==="childList")r.addedNodes.forEach(chk);else chk(r.target)})}).observe(ms,{childList:true,attributes:true,attributeFilter:["class"],subtree:true})}
// the shy chimps: peeking up and ducking away as the mouse moves, plus appearing on scroll
Array.prototype.forEach.call(D.querySelectorAll(".shy"),function(el){var last=null,lt=0;
 new MutationObserver(function(){var st=el.style.getPropertyValue("--ty")==="46%"?"hid":"up";
  if(last!==null&&st!==last){var n=performance.now();if(n-lt>220){lt=n;play(st==="hid"?"hide":"peek")}}last=st}).observe(el,{attributes:true,attributeFilter:["style"]});
 var was=el.classList.contains("in");new MutationObserver(function(){var now=el.classList.contains("in");if(now&&!was)play("peek");was=now}).observe(el,{attributes:true,attributeFilter:["class"]})});
var say=D.getElementById("say");if(say){var sw=say.classList.contains("in");new MutationObserver(function(){var n=say.classList.contains("in");if(n&&!sw)play("recv");sw=n}).observe(say,{attributes:true,attributeFilter:["class"]})}
// moving between sections / case studies
addEventListener("hashchange",function(){play("nav")});
// visitor count: count each browser once, then just read
(function(){var vc=D.getElementById("vc"),vn=D.getElementById("vn");if(!vc)return;
 var bot=navigator.webdriver||/bot|crawl|spider|headless|lighthouse|vercel|preview|slurp|facebookexternalhit|whatsapp|telegram/i.test(navigator.userAgent||"");
 var fresh=!bot&&!ls(SEEN);if(fresh)ls(SEEN,"1");
 fetch("/api/visits",{method:fresh?"POST":"GET",cache:"no-store"}).then(function(r){return r.json()}).then(function(j){
  if(typeof j.count==="number"&&j.count>0){vn.textContent=j.count.toLocaleString("en-US");vc.hidden=false}else if(fresh)try{localStorage.removeItem(SEEN)}catch(e){}}).catch(function(){if(fresh)try{localStorage.removeItem(SEEN)}catch(e){}})})();
})();
