(function(){var r=document.documentElement,K="dc-theme",mq=matchMedia("(prefers-color-scheme: dark)"),b=document.getElementById("tgl");if(!b)return;
function dark(){var t=r.getAttribute("data-theme");return t?t==="dark":mq.matches}
function sync(){var d=dark();b.dataset.m=d?"dark":"light";b.setAttribute("aria-label",d?"Switch to light mode":"Switch to dark mode");b.setAttribute("aria-pressed",d?"true":"false")}
b.addEventListener("click",function(e){var v;if(e.shiftKey){r.removeAttribute("data-theme");v=null}else{v=dark()?"light":"dark";r.setAttribute("data-theme",v)}
try{v?localStorage.setItem(K,v):localStorage.removeItem(K)}catch(x){}sync()});
(mq.addEventListener?mq.addEventListener("change",sync):mq.addListener(sync));sync()})()