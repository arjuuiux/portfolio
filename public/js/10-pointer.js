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
  if(h)return "Open";
  return "Open";
 }
 var tx=0,ty=0,x=0,y=0,vx=0,vy=0,dx=0,dy=0,px=0,py=-.8,inside=false,shy=false,run=false,hov=false;
 function show(on){ptr.classList.toggle("on",on)}
 D.addEventListener("mousemove",function(e){
  if(!inside){inside=true;x=e.clientX;y=e.clientY;D.documentElement.classList.add("hascur")}
  tx=e.clientX;ty=e.clientY;var t=e.target;
  var off=t.tagName==="IFRAME"||!!t.closest(TEXT);show(!off);
  var el=off?null:t.closest(CLICK);var h=!!el;
  if(h!==hov){hov=h;bd.classList.toggle("kh",h)}
  if(h)lab.textContent=labelFor(el);
  shy=!!t.closest(SHY);bd.classList.toggle("ksy",shy);
  if(!run){run=true;requestAnimationFrame(loop)}
 },{passive:true});
 D.documentElement.addEventListener("mouseleave",function(){inside=false;show(false);bd.classList.remove("kh","kc","ksy");hov=false;D.documentElement.classList.remove("hascur")});
 D.addEventListener("mousedown",function(){bd.classList.add("kc")});
 D.addEventListener("mouseup",function(){setTimeout(function(){bd.classList.remove("kc")},150)});
 function loop(){
  var k=RM?1:.3,nx=x+(tx-x)*k,ny=y+(ty-y)*k;vx+=((nx-x)-vx)*.25;vy+=((ny-y)-vy)*.25;x=nx;y=ny;
  ptr.style.transform="translate("+x.toFixed(1)+"px,"+y.toFixed(1)+"px)";
  var sp=Math.hypot(vx,vy);
  if(sp>.4){dx+=((vx/sp)-dx)*.22;dy+=((vy/sp)-dy)*.22}else{dx*=.94;dy*=.94}
  var ex=dx*4,ey=dy*4-.8;if(shy){ex=-4;ey=4}
  px+=(ex-px)*.25;py+=(ey-py)*.25;
  ins.forEach(function(p){p.style.setProperty("--px",px.toFixed(2)+"px");p.style.setProperty("--py",py.toFixed(2)+"px")});
  var still=Math.abs(tx-x)<.2&&Math.abs(ty-y)<.2&&Math.abs(ex-px)<.05&&Math.abs(ey-py)<.05&&sp<.05;
  if(still)run=false;else requestAnimationFrame(loop)
 }
})();
