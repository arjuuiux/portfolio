
(function(){var D=document,R=D.documentElement,RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
function go(id){if(id==="top"){window.scrollTo({top:0,behavior:RM?"auto":"smooth"});return}var e=D.getElementById(id);if(e)e.scrollIntoView({behavior:RM?"auto":"smooth",block:"start"})}
D.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("#case [data-go]");if(b){e.preventDefault();go(b.getAttribute("data-go"))}});
var tocs=[].slice.call(D.querySelectorAll("#case .toc")).map(function(t){var bs=[].slice.call(t.querySelectorAll(".tocs button"));return{root:t,strip:t.querySelector(".tocs"),bar:t.querySelector(".tocp"),btns:bs,secs:bs.map(function(b){return D.getElementById(b.getAttribute("data-go"))}),cur:-2,first:t.parentNode.parentNode.querySelector(".ci")}}),tk=false;
function upd(){tk=false;if(!R.classList.contains("case-on"))return;
 tocs.forEach(function(T){if(!T.root.offsetParent)return;
  var y=190,i=-1;for(var k=0;k<T.secs.length;k++){if(T.secs[k]&&T.secs[k].getBoundingClientRect().top<=y)i=k}
  if(innerHeight+scrollY>=D.documentElement.scrollHeight-4)i=T.secs.length-1;
  if(i!==T.cur){T.cur=i;T.btns.forEach(function(b,k){if(k===i)b.setAttribute("aria-current","true");else b.removeAttribute("aria-current")});
   if(i>=0){var b=T.btns[i],S=T.strip,pad=48,vl=S.scrollLeft,vr=vl+S.clientWidth;if(S.scrollWidth>S.clientWidth+2){var l=null;if(b.offsetLeft-pad<vl)l=b.offsetLeft-pad;else if(b.offsetLeft+b.offsetWidth+pad>vr)l=b.offsetLeft+b.offsetWidth+pad-S.clientWidth;if(l!==null)S.scrollTo({left:Math.max(0,l),behavior:RM?"auto":"smooth"})}}}
  var s=T.first,host=T.root.closest("#case-p,#case-m,#case-c,#case-k,#case-l,#case-o");if(s&&T.bar&&host){var top=s.getBoundingClientRect().top+scrollY,end=host.getBoundingClientRect().bottom+scrollY-innerHeight;var p=(scrollY-top)/Math.max(1,end-top);T.bar.style.transform="scaleX("+Math.min(1,Math.max(0,p))+")"}})}
addEventListener("scroll",function(){if(!tk){tk=true;requestAnimationFrame(upd)}},{passive:true});addEventListener("resize",upd);addEventListener("hashchange",function(){setTimeout(upd,50)});upd();
})();
