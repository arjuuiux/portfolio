
(function(){try{if("scrollRestoration" in history)history.scrollRestoration="manual"}catch(e){}
function t0(){try{window.scrollTo({top:0,left:0,behavior:"instant"})}catch(e){window.scrollTo(0,0)}}
t0();addEventListener("DOMContentLoaded",t0);addEventListener("load",t0);addEventListener("pageshow",t0);
if(location.hash){try{history.replaceState(null,"",location.pathname+location.search)}catch(e){}}})();
(function(){
var D=document,$=function(s,r){return [].slice.call((r||D).querySelectorAll(s))},sleep=function(t){return new Promise(function(r){setTimeout(r,t)})};
var W=function(){return innerWidth},H=function(){return innerHeight};
var RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
/* repeated content */
var meta=["Mobile App · 2026","Web App · 2026","Web App · 2026","Web App · 2025","Web App · 2023","Mobile App · 2024"];
var projects=["With Prana","Micro Installment Management System","Multi-Industry CRM","Creative Marketplace","Chef Cloud","Pocket"];
D.getElementById("cards").innerHTML=projects.map(function(n,i){if(i<6){var L=i===5?["/work/pocket","pr pktc","Pocket app screens preview"]:i===4?["/work/chef-cloud","pr chfc","Chef Cloud dashboard preview"]:i===3?["/work/creative-marketplace","pr mktc","Creative Marketplace screens preview"]:i===2?["/work/multi-industry-crm","pr crmc","Multi-Industry CRM dashboard preview"]:i?["/work/micro-installment","pr mj","MJK Finance installment dashboard preview"]:["/work/with-prana","pr","With Prana app preview"];return '<div class="cw" data-d="b"><i class="pk ch"></i><a class="card '+L[1]+'" href="'+L[0]+'" aria-label="'+n+' — open case study"><div class="thumb" role="img" aria-label="'+L[2]+'"></div><div class="t"><div class="ctl"><h3>'+n+'</h3><span class="tg">'+meta[i]+'</span></div><span class="m">0'+(i+1)+' <span class="arr">→</span></span></div></a></div>'}return '<div class="cw" data-d="b"><i class="pk ch"></i><article class="card"><label class="up"><input type="file" accept="image/*"><span>Add cover — '+n+'</span></label><div class="t"><div class="ctl"><h3>'+n+'</h3><span class="tg">'+meta[i]+'</span></div><span class="m">0'+(i+1)+'</span></div></article></div>'}).join("");
/* image upload */
$(".up").forEach(function(u){var f=u.querySelector("input");function set(x){if(!x||x.type.indexOf("image")!==0)return;u.style.backgroundImage="url("+URL.createObjectURL(x)+")";u.classList.add("has")}f.onchange=function(){set(f.files[0])};u.ondragover=function(e){e.preventDefault()};u.ondrop=function(e){e.preventDefault();set(e.dataTransfer.files[0])}});
/* prepare typeable text: every element's own text becomes hidden characters */
var els=$("[data-d]");
els.forEach(function(el){
 el._u=[];
 var w=D.createTreeWalker(el,NodeFilter.SHOW_TEXT,null),ns=[];
 while(w.nextNode()){var n=w.currentNode;if(n.nodeValue.trim()&&n.parentNode.closest("[data-d]")===el)ns.push(n)}
 ns.forEach(function(n){
  var s=D.createElement("s");s.className="tx";
  n.nodeValue.replace(/\s+/g," ").split("").forEach(function(c){var u=D.createElement("u");u.textContent=c;if(!RM)u.className="h";s.appendChild(u);el._u.push(u)});
  n.parentNode.replaceChild(s,n)});
});
if(!RM)D.documentElement.classList.add("js");
/* agents */
var AG=[["Pixel","#ff3a12"],["Kern","#2f6bff"],["Frame","#12a35f"],["Grid","#a855f7"],["Hue","#f59e0b"],["Vector","#0891b2"],["Snap","#ec4899"],["Layer","#6d7a00"],["Ink","#111111"],["Banana","#8a5a2b"]];
var cur=D.getElementById("cur"),lay=D.getElementById("lay");
function cl(v,m){return Math.max(6,Math.min(m-70,v))}
function mv(a,x,y,t){a.x=x;a.y=y;a.e.style.transition="transform "+t+"ms cubic-bezier(.6,0,.2,1)";a.e.style.transform="translate("+x+"px,"+y+"px)"}
var ags=AG.map(function(g,i){var e=D.createElement("div");e.className="ag";e.style.setProperty("--c",g[1]);e.innerHTML='<svg width="18" height="18" viewBox="0 0 18 18"><path d="M2 1l13 7-6 1.5L6.5 16z" fill="'+g[1]+'" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"/></svg><b>'+(g[0]=="Banana"?'<i class="mi"></i>':'')+g[0]+'</b>';cur.appendChild(e);var a={n:g[0],c:g[1],e:e,p:Promise.resolve(),q:0,rest:null};mv(a,40+i*(W()-120)/9,-10,0);return a});
function pick(){var m=Math.min.apply(null,ags.map(function(a){return a.q})),c=ags.filter(function(a){return a.q==m});return c[Math.floor(Math.random()*c.length)]}
function selbox(r,a,grow){var o=D.createElement("i");o.className="sel";o.dataset.n=a.n;o.style.cssText="--c:"+a.c+";left:"+(r.left+scrollX)+"px;top:"+(r.top+scrollY)+"px;width:"+(grow?0:r.width)+"px;height:"+(grow?0:r.height)+"px";lay.appendChild(o);return o}
async function type(el,a){
 var us=el._u,n=us.length;if(!n)return;
 var per=Math.max(1,Math.ceil(n/60)),dt=n>90?16:30;
 for(var i=0;i<n;i+=per){
  var j=Math.min(n,i+per);for(var k=i;k<j;k++)us[k].classList.remove("h");
  var r=us[j-1].getBoundingClientRect();
  if(r.bottom>0&&r.top<H()){mv(a,cl(r.right,W()),cl(r.bottom,H()),dt+50);a.rest={x:a.x,y:a.y}}
  await sleep(dt)}
}
async function work(el,a){
 var box=el.dataset.d=="b",r=el.getBoundingClientRect(),vis=r.bottom>0&&r.top<H()&&r.width>0;
 if(RM||!vis||(D.documentElement.classList.contains("case-on")&&el.closest("header"))){el.classList.add("on");el._u.forEach(function(u){u.classList.remove("h")});guide(el);return}
 var f=(!box&&el._u[0])?el._u[0].getBoundingClientRect():r;
 mv(a,cl(f.left,W()),cl(f.top,H()),400+Math.random()*400);await sleep(560);
 var o=selbox(r,a,box);
 if(box){void o.offsetWidth;o.style.width=r.width+"px";o.style.height=r.height+"px";el.classList.add("on");mv(a,cl(r.right,W()),cl(r.bottom,H()),800);await sleep(860)}
 el.classList.add("on");
 await type(el,a);
 a.rest={x:a.x,y:a.y};
 guide(el);o.classList.add("out");setTimeout(function(){o.remove()},500);
}
var gds=[];
function rc(el){if(el.dataset.d=="b"||!el._u.length)return el.getBoundingClientRect();var l=1e9,t=1e9,r=-1e9,b=-1e9;el._u.forEach(function(u){var q=u.getBoundingClientRect();if(!q.width&&!q.height)return;l=Math.min(l,q.left);t=Math.min(t,q.top);r=Math.max(r,q.right);b=Math.max(b,q.bottom)});return r<l?el.getBoundingClientRect():{left:l-10,top:t-6,width:r-l+20,height:b-t+12}}
function place(g){var r=rc(g.el);g.d.style.cssText="left:"+(r.left+scrollX)+"px;top:"+(r.top+scrollY)+"px;width:"+r.width+"px;height:"+r.height+"px"}
function guide(el){if(el.closest("header")||el.querySelector("[data-d]"))return;var d=D.createElement("i");d.className="gd";D.getElementById("gl").appendChild(d);var g={el:el,d:d};gds.push(g);place(g)}
if(window.ResizeObserver)new ResizeObserver(function(){gds.forEach(place)}).observe(D.body);
function enqueue(el){
 if(el._pr)return;
 var par=el.parentElement&&el.parentElement.closest("[data-d]");if(par)enqueue(par);
 var a=pick();a.q++;
 el._pr=a.p=a.p.then(function(){return par?par._pr:0}).then(function(){return work(el,a)}).catch(function(){}).then(function(){a.q--});
}
var go=false,pend=els.slice();
function scan(){if(!go)return;var v=[];pend=pend.filter(function(el){var r=el.getBoundingClientRect();if(r.bottom>0&&r.top<H()*.94&&r.width>0){v.push([r.top,el]);return false}return true});v.sort(function(a,b){return a[0]-b[0]}).forEach(function(x){enqueue(x[1])})}
addEventListener("scroll",scan,{passive:true});addEventListener("resize",scan);setInterval(scan,400);scan();
/* idle agents stay near their last piece of work, reviewing it */
setInterval(function(){ags.forEach(function(a){if(a.q>0||!a.rest)return;mv(a,cl(a.rest.x+(Math.random()-.5)*50,W()),cl(a.rest.y+(Math.random()-.5)*40,H()),1100)})},2600);
/* shy chimps */
/* living chimp: blinking, looking, drawing on the tablet */
(function(){
var u=getComputedStyle(D.documentElement).getPropertyValue("--chimp"),m=u.match(/base64,([^")]+)/);if(!m)return;
var s=atob(m[1]),b=s.slice(s.indexOf(">")+1,s.lastIndexOf("</svg>"));
var P={brows:b.slice(1,545),eL:b.slice(545,970),eR:b.slice(970,1395),wR:b.slice(1395,1816),wL:b.slice(1816,2241),hL:b.slice(2241,2663),hR:b.slice(2663,3089),rest:b.slice(3089,7150),pen:b.slice(7150,7493),defs:b.slice(7493)};
function mk(k){return ('<svg viewBox="0 0 101 105" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path class="sil" d="M29.08 4.08L27.67 5.00L25.33 6.83L23.17 9.00L22.25 10.08L20.67 12.33L19.83 13.75L18.75 16.00L17.75 18.75L17.17 21.00L16.67 24.17L16.58 29.25L17.17 33.33L17.58 35.00L18.17 36.58L18.17 37.67L17.92 38.33L15.00 41.33L12.92 43.83L9.75 48.33L7.33 52.50L6.58 53.42L5.75 53.83L5.17 53.92L4.58 53.83L2.58 52.75L1.00 52.25L0.42 52.42L0.17 52.67L0.00 53.08L0.00 54.25L0.50 56.33L1.17 57.58L2.75 60.00L3.17 61.00L3.17 62.17L2.50 64.92L1.92 69.58L1.83 73.00L1.75 73.08L1.83 77.92L1.92 78.00L2.08 81.08L2.42 83.58L3.25 84.42L3.50 85.08L3.50 86.08L3.17 87.42L3.00 88.83L3.00 91.67L3.17 93.00L3.83 95.42L5.17 98.08L6.75 100.25L8.83 102.17L10.00 102.92L11.42 103.58L12.42 103.92L14.08 104.25L33.50 104.25L33.92 104.00L34.75 103.83L35.33 103.92L36.00 104.25L90.17 104.25L90.83 103.50L92.42 101.25L94.42 97.75L96.75 92.67L98.25 88.17L99.08 84.50L99.50 81.92L99.83 78.75L99.92 75.75L100.00 75.67L100.00 72.75L99.92 72.67L99.92 70.92L99.83 70.83L99.75 69.00L99.25 65.67L98.33 61.67L97.42 58.67L96.00 55.00L93.92 50.75L92.33 48.08L90.58 45.50L88.58 42.92L87.50 41.75L87.42 41.83L86.83 41.75L86.25 41.50L85.42 40.67L85.17 40.00L85.08 37.33L84.58 34.58L83.58 31.67L82.17 28.92L81.33 27.67L80.00 26.00L77.50 23.58L75.00 21.83L73.17 20.92L71.83 20.50L70.92 19.83L70.58 19.33L69.75 16.92L68.33 13.92L67.42 12.33L65.33 9.42L63.00 6.92L61.33 5.50L59.17 4.00L56.75 2.67L53.08 1.25L49.58 0.42L45.92 0.00L42.58 0.00L39.33 0.33L35.58 1.17L33.00 2.08Z"/><g class="brow">'+P.brows+'</g><g class="eye">'+P.eL+'<g class="pup">'+P.wL+P.hL+'</g></g><g class="eye">'+P.eR+'<g class="pup">'+P.wR+P.hR+'</g></g>'+P.rest+'<g class="dds"></g><mask id="occ_312_703" maskUnits="userSpaceOnUse" x="-20" y="-20" width="150" height="150"><rect x="-20" y="-20" width="150" height="150" fill="white"/><polygon points="12.8,59.2 52.2,59.2 53.8,65.5 53,68.5 50.5,70.5 46,73.3 44,75.5 15.5,75.5 14.7,71.5 13.2,67 12.2,63" fill="black"/></mask><g mask="url(#occ_312_703)"><g class="pen">'+P.pen+'</g></g>'+P.defs+'</svg>').replace(/_312_703/g,"_"+k)}
[".brand .lgi",".chb","#peek .ch","#foot .ch"].forEach(function(q,k){var e=D.querySelector(q);if(e){e.classList.add("live");e.innerHTML=mk(k);if(q==".chb")e.firstChild.setAttribute("viewBox","0 0 101 104.2")}});
if(RM)return;
var all=$(".live svg"),LK={ipad:[0,0,0],user:[.8,-1.4,-.7],side:[1.4,.5,0]};
function look(n){var v=LK[n];all.forEach(function(sv){$(".pup",sv).forEach(function(p){p.style.transform="translate("+v[0]+"px,"+v[1]+"px)"});sv.querySelector(".brow").style.transform="translateY("+v[2]+"px)"})}
function blink(){var es=[];all.forEach(function(sv){$(".eye",sv).forEach(function(e){e.classList.add("bl");es.push(e)})});setTimeout(function(){es.forEach(function(e){e.classList.remove("bl")})},120)}
(async function(){while(1){var r=Math.random(),n=r<.55?"ipad":r<.88?"user":"side";look(n);await sleep(n=="ipad"?1600+Math.random()*2200:900+Math.random()*1500)}})();
(async function(){while(1){await sleep(1800+Math.random()*3800);blink();if(Math.random()<.22){await sleep(170);blink()}}})();
function pens(big,d0){var pen=big.querySelector(".pen"),g=big.querySelector(".dds"),X=11.57,Y=74.2;
g.innerHTML=["M21 67C24 61.5 27 72.5 30 67S36 61.5 39 67S45 72.5 49 66","M21 70.5L26 63L31 70.5L36 63L41 70.5L46 63L50 68","M21 64H47M21 67.8H40M21 71.6H44","M35 71C25 66 28 61 32 62.5C34 63.2 35 65 35 65C35 65 36 63.2 38 62.5C42 61 45 66 35 71Z"].map(function(d){return '<path class="dd" d="'+d+'"/>'}).join("");
var dd=$(".dd",g);dd.forEach(function(p){var L=p.getTotalLength();p.style.strokeDasharray=L;p.style.strokeDashoffset=L;p._L=L});
var pose={x:0,y:0,r:0},tg={x:0,y:0,r:0};
(function f(){pose.x+=(tg.x-pose.x)*.16;pose.y+=(tg.y-pose.y)*.16;pose.r+=(tg.r-pose.r)*.16;pen.setAttribute("transform","translate("+pose.x.toFixed(2)+" "+pose.y.toFixed(2)+") rotate("+pose.r.toFixed(2)+" "+X+" "+Y+")");requestAnimationFrame(f)})();
async function drawOne(p){var L=p._L,st=p.getPointAtLength(0);tg={x:st.x-X,y:st.y-Y,r:-10};await sleep(700);
 var dur=2400+Math.random()*1400,t0=performance.now();
 await new Promise(function(res){(function step(now){var t=Math.min(1,Math.max(0,(now-t0)/dur)),e=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,pt=p.getPointAtLength(L*e);p.style.strokeDashoffset=L*(1-e);tg.x=pt.x-X;tg.y=pt.y-Y+Math.sin(now/90)*.15;tg.r=-10+Math.sin(now/260)*3;if(t<1)requestAnimationFrame(step);else res()})(t0)});
 await sleep(700);tg={x:0,y:0,r:0};await sleep(500);p.classList.add("f");await sleep(950);
 p.style.transition="none";p.style.strokeDashoffset=L;p.classList.remove("f");void p.getBoundingClientRect();p.style.transition=""}
(async function(){var i=0;await sleep(d0);while(1){await drawOne(dd[i++%dd.length]);await sleep(1800+Math.random()*3500)}})();}
pens(D.querySelector("#peek svg"),3000);pens(D.querySelector(".chb svg"),5500);
})();
var shy=$(".shy");
var peek=D.getElementById("peek"),say=D.getElementById("say"),pch=peek.querySelector(".ch");
var rb=D.getElementById("rb");
if(RM||/^\/work\/[a-z-]+\/?$/.test(location.pathname)){D.documentElement.classList.remove("pre");peek.classList.add("in");say.classList.add("in");go=true;rb.classList.add("show")}
else(function(){
 var de=D.documentElement;de.classList.add("intro");de.classList.remove("pre");de.style.overflow="hidden";
 var R=peek.getBoundingClientRect(),cx=W()/2,cy=H()/2,sc=76/R.width,T0="translate("+(cx-(R.left+R.width/2))+"px,"+(cy-(R.top+R.height/2))+"px) scale("+sc+")";
 peek.style.transform=T0;pch.style.transition="none";peek.classList.add("in");void pch.offsetWidth;setTimeout(function(){pch.style.transition=""},60);
 var pulse=pch.animate([{scale:"1"},{scale:"1.12"},{scale:"1"}],{duration:1100,iterations:Infinity,easing:"ease-in-out"});
 var cf=ags.map(function(a,i){var bl=i%2==0,an=i/ags.length*6.283+.4,rr=88+Math.random()*34;return{a:a,an:an,rr:rr,sx:bl?-70:W()+70,sy:bl?H()+70:-70,tx:cx+Math.cos(an)*rr,ty:cy+Math.sin(an)*rr,ph:Math.random()*6.283,am:55+Math.random()*55,f:1.3+Math.random()*.9,d:2100+Math.random()*600,dl:i*95}});
 var t0=performance.now();
 function ez(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
 (function step(now){var done=true;cf.forEach(function(c){var t=Math.min(1,Math.max(0,(now-t0-c.dl)/c.d));if(t<1)done=false;var e=ez(t),dx=c.tx-c.sx,dy=c.ty-c.sy,L=Math.hypot(dx,dy),w=Math.sin(c.ph+e*6.283*c.f)*c.am*Math.pow(1-e,.7),x=c.sx+dx*e-dy/L*w,y=c.sy+dy*e+dx/L*w;c.a.e.style.transition="none";c.a.e.style.transform="translate("+x+"px,"+y+"px)";c.a.x=x;c.a.y=y});if(!done)requestAnimationFrame(step);else land()})(t0);
 function land(){pulse.cancel();peek.style.transform="";var an=peek.animate([{transform:T0},{transform:"none"}],{duration:2300,easing:"cubic-bezier(.4,0,.2,1)"});de.classList.remove("intro");setTimeout(function(){rb.classList.add("show")},1900);
 (function esc(){var p=an.effect.getComputedTiming().progress||0;if(p<.9){var r=peek.getBoundingClientRect(),ox=r.left+r.width*.5,oy=r.top+r.height*.4,rad=Math.max(100,r.width*.5);cf.forEach(function(c){var g=c.an+p*1.5,tx=ox+Math.cos(g)*(rad+c.rr*.3),ty=oy+Math.sin(g)*(rad*.8+c.rr*.3),a=c.a;a.x+=(tx-a.x)*.1;a.y+=(ty-a.y)*.1;a.e.style.transition="none";a.e.style.transform="translate("+a.x+"px,"+a.y+"px)"});requestAnimationFrame(esc)}else{go=true;scan()}})();
 an.finished.then(function(){say.classList.add("in");de.style.overflow=""})}
})();
new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)e.target.classList.add("in")})},{threshold:.3}).observe(D.getElementById("foot"));
addEventListener("mousemove",function(e){
 shy.forEach(function(s){var r=s.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),d=Math.hypot(dx,dy);s.style.setProperty("--ty",d<250?"46%":"0%");s.style.setProperty("--rot",(-Math.sign(dx)*Math.min(10,1500/Math.max(d,90)))+"deg")});
 var sy=D.getElementById("say");sy.style.opacity=(function(){var q=sy.getBoundingClientRect();return Math.hypot(e.clientX-(q.left+q.width/2),e.clientY-(q.top+q.height/2))})()<200?0:""});
})();

