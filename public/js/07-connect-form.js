
(function(){
var FORM_ENDPOINT="/api/contact";
var WA="917560901008";
var f=document.getElementById("cf");if(!f)return;
var p=document.getElementById("cfp"),n=document.getElementById("cfn"),b=document.getElementById("cfb"),e=document.getElementById("cfe"),w=document.getElementById("cfw"),wa=document.getElementById("cfwa");
function bad(el,on){el.parentNode.classList.toggle("bad",on)}
function fail(m,sh){e.textContent=m;e.hidden=!m;if(sh){f.classList.remove("shake");void f.offsetWidth;f.classList.add("shake")}}
function wait(ms){return new Promise(function(r){setTimeout(r,ms)})}
async function store(d){
 if(FORM_ENDPOINT){var r=await fetch(FORM_ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(d)});if(!r.ok)throw new Error("http");return}
 throw new Error("none")
}
f.addEventListener("submit",async function(ev){
 ev.preventDefault();if(b.classList.contains("sending")||b.classList.contains("done"))return;
 var ph=p.value.trim(),nd=n.value.trim(),digits=ph.replace(/\D/g,"");
 var okp=digits.length>=7&&digits.length<=15&&/^[+\d\s()\-.]+$/.test(ph),okn=!!nd;
 bad(p,!okp);bad(n,!okn);w.hidden=true;b.classList.remove("err");
 if(!okp||!okn){fail(!okp?"Add a phone number I can reach you on.":"Pick what you need.",true);(!okp?p:n).focus();return}
 fail("");b.classList.add("sending");
 try{await Promise.all([store({phone:ph,need:nd}),wait(900)]);b.classList.remove("sending");b.classList.add("done");f.reset();n.selectedIndex=0}
 catch(x){b.classList.remove("sending");b.classList.add("err");b.querySelector(".cb-t").textContent="Couldn’t send";
  wa.href="https://wa.me/"+WA+"?text="+encodeURIComponent("Hi Arjun, I need "+nd+". My number: "+ph);w.hidden=false;
  setTimeout(function(){b.classList.remove("err");b.querySelector(".cb-t").textContent="Send message"},3200)}
});
[p,n].forEach(function(el){el.addEventListener("input",function(){bad(el,false);fail("")})});
})();
