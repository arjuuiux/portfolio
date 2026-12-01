(function(){var D=document,sp=D.getElementById("sp");if(!sp)return;
var fr=sp.querySelector("iframe"),nm=sp.querySelector(".spn"),op=sp.querySelector(".spo"),ld=sp.querySelector(".spl"),last=null;
function close(){sp.classList.remove("on","slow");fr.removeAttribute("src");D.documentElement.style.overflow="";if(last)last.focus()}
D.addEventListener("click",function(e){
 var a=e.target.closest&&e.target.closest("a.wr[data-site]");
 if(a){if(e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;e.preventDefault();last=a;
  var u=a.getAttribute("data-site");nm.textContent=a.querySelector(".wn").textContent;op.href=u;
  sp.classList.remove("slow");sp.classList.add("on","ld");D.documentElement.style.overflow="hidden";
  fr.onload=function(){sp.classList.remove("ld");clearTimeout(fr._t)};
  clearTimeout(fr._t);fr._t=setTimeout(function(){sp.classList.add("slow")},6000);
  fr.src=u.replace(/^http:/,"https:");sp.querySelector(".spx").focus();return}
 if(sp.classList.contains("on")&&(e.target===sp||e.target.closest(".spx")))close()});
D.addEventListener("keydown",function(e){if(e.key==="Escape"&&sp.classList.contains("on"))close()});
addEventListener("hashchange",function(){if(sp.classList.contains("on"))close()});
})();
