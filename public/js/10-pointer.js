(function(){
 var D=document;
 if(!matchMedia("(hover:hover) and (pointer:fine)").matches)return;
 var RM=matchMedia("(prefers-reduced-motion:reduce)").matches;
 var BR='<svg class="kb %S" viewBox="0 0 24 10" aria-hidden="true"><path d="M1 9C6 1.5 14 -.5 23 3.6C15 3 8 5 1 9Z"/></svg>';
 var EYE='<div class="ke"><span class="ki"></span><span class="ks"></span></div>';
 var ptr=D.createElement("div");ptr.id="cptr";ptr.setAttribute("aria-hidden","true");
 ptr.innerHTML='<div class="kbd"><div class="key">'+BR.replace("%S","l")+BR.replace("%S","r")+EYE+EYE+'</div><span class="kl"></span></div>';
 D.body.appendChild(ptr);
 var bd=ptr.firstChild,lab=ptr.querySelector(".kl"),ins=ptr.querySelectorAll(".ki");
 var CLICK='a[href],button,[role="button"],summary,label[for],[data-site],[data-go],[data-zoom],[data-cur],#cards>*,#rb,.pill,.tgl';
 var TEXT='input,textarea,select,[contenteditable="true"]';
 var SHY=".shy,#peek,.chb,.brand .lgi,#foot .ch";
 function labelFor(el){
  var c=el.getAttribute("data-cur");if(c)return c;
  if(el.closest("#cards>*"))return "View";
  if(el.hasAttribute("data-site"))return "Preview";
  if(el.id==="rb")return "Resume";
  if(el.id==="chatbtn"||el.closest("#chatbtn"))return "Ask";
  if(el.id==="sndbtn"||el.closest("#sndbtn"))return "Sound";
  if(el.classList.contains("tgl")||el.closest(".tgl"))return "Theme";
  if(el.hasAttribute("data-zoom")||el.classList.contains("xzm"))return "Zoom";
  if(el.hasAttribute("data-go"))return "Go";
  var al=(el.getAttribute("aria-label")||"").toLowerCase();
  if(al.indexOf("close")>-1)return "Close";
  if(el.type==="submit"||/send/.test(al))return "Send";
  var h=el.getAttribute("href")||"";
  if(/^mailto:/.test(h))return "Email";
  if(/wa\.me/.test(h))return "WhatsApp";
  if(/\.pdf(\?|$)/.test(h)||el.hasAttribute("download"))return "Download";
  if(/^#/.test(h))return /^\s*←/.test(el.textContent)?"Back":"Go";
  return "Open";
 }
 var cx=0,cy=0,x=0,y=0,px=0,py=0,inside=false,shy=false,run=false,hov=false,last=0,OX=16,OY=14;
 function show(on){ptr.classList.toggle("on",on)}
 D.addEventListener("mousemove",function(e){
  if(!inside){inside=true;x=e.clientX+OX;y=e.clientY+OY}
  cx=e.clientX;cy=e.clientY;var t=e.target;
  var off=t.tagName==="IFRAME"||!!t.closest(TEXT);show(!off);
  var el=off?null:t.closest(CLICK);var h=!!el;
  if(h!==hov){hov=h;bd.classList.toggle("kh",h)}
  if(h)lab.textContent=labelFor(el);
  shy=!!t.closest(SHY);bd.classList.toggle("ksy",shy);
  if(!run){run=true;last=performance.now();requestAnimationFrame(loop)}
 },{passive:true});
 D.documentElement.addEventListener("mouseleave",function(){inside=false;show(false);bd.classList.remove("kh","kc","ksy");hov=false});
 D.addEventListener("mousedown",function(){bd.classList.add("kc")});
 D.addEventListener("mouseup",function(){setTimeout(function(){bd.classList.remove("kc")},150)});
 (function blink(){setTimeout(function(){if(inside){bd.classList.add("kz");setTimeout(function(){bd.classList.remove("kz")},130)}blink()},3200+Math.random()*3500)})();
 function loop(now){
  var dt=Math.min(.05,(now-last)/1000);last=now;
  var w=bd.offsetWidth,hh=bd.offsetHeight;
  var ox=cx>innerWidth-w-30?-(w+OX):OX, oy=cy>innerHeight-hh-30?-(hh+OY-6):OY;
  var tx=cx+ox,ty=cy+oy,k=RM?1:1-Math.exp(-dt*8);
  x+=(tx-x)*k;y+=(ty-y)*k;
  ptr.style.transform="translate("+x.toFixed(1)+"px,"+y.toFixed(1)+"px)";
  var ex=x+10,ey=y+14,vx=cx-ex,vy=cy-ey,d=Math.hypot(vx,vy)||1,m=Math.min(1,d/22)*2.6;
  var lx=vx/d*m,ly=vy/d*m;if(shy){lx=-2.6;ly=2.6}
  px+=(lx-px)*.25;py+=(ly-py)*.25;
  ins.forEach(function(p){p.style.setProperty("--px",px.toFixed(2)+"px");p.style.setProperty("--py",py.toFixed(2)+"px")});
  var still=Math.abs(tx-x)<.15&&Math.abs(ty-y)<.15&&Math.abs(lx-px)<.04&&Math.abs(ly-py)<.04;
  if(still)run=false;else requestAnimationFrame(loop)
 }
})();
