
(function(){var D=document,R=D.documentElement,io=null;
/* each case study has its own address (/work/<slug>); opening and closing it in the page works exactly as before */
var CS={"with-prana":"p","micro-installment":"m","multi-industry-crm":"c","creative-marketplace":"k","chef-cloud":"l","pocket":"o"};
var TT={p:"With Prana — Wellness App UI/UX Case Study · Arjun MK",m:"MJK Finance — Installment Management System UI/UX Case Study · Arjun MK",c:"Multi-Industry CRM — B2B SaaS UI/UX Case Study · Arjun MK",k:"Creative Marketplace — Two-Sided Marketplace UI/UX Case Study · Arjun MK",l:"Chef Cloud — Restaurant Reporting Dashboard UI/UX Case Study · Arjun MK",o:"Pocket — Mobile POS App UI/UX Case Study · Arjun MK"};
function slug(p){var m=/^\/work\/([a-z-]+)\/?$/.exec(p||location.pathname);return m&&CS[m[1]]?m[1]:""}
function reveal(){var L=[].slice.call(D.querySelectorAll("#case .rv"));if(!("IntersectionObserver" in window)){L.forEach(function(e){e.classList.add("in")});return}
 if(io)io.disconnect();io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.08,rootMargin:"0px 0px -6% 0px"});L.forEach(function(e){e.classList.remove("in");io.observe(e)})}
function route(){var hs=location.hash||(slug()?"#"+slug():""),k=hs==="#micro-installment"?"m":hs==="#multi-industry-crm"?"c":hs==="#creative-marketplace"?"k":hs==="#chef-cloud"?"l":hs==="#pocket"?"o":hs==="#with-prana"?"p":"",on=!!k,was=R.classList.contains("case-on"),wk=R.getAttribute("data-case")||"";
 R.classList.toggle("case-on",on);R.classList.toggle("case-m",k==="m");R.classList.toggle("case-c",k==="c");R.classList.toggle("case-k",k==="k");R.classList.toggle("case-l",k==="l");R.classList.toggle("case-o",k==="o");R.setAttribute("data-case",k);
 if(on&&(!was||wk!==k)){D.title=TT[k];window.scrollTo(0,0);reveal()}
 if(!on&&was){D.title="Freelance UI/UX Designer in Kerala, India — Arjun MK";var t=location.hash&&D.querySelector(location.hash);requestAnimationFrame(function(){if(t)t.scrollIntoView();else window.scrollTo(0,0)})}}
/* moving between case study addresses inside the page: the same in-page transition as the old # links,
   announced as a hashchange so every listener (sound, lightbox, website popup, progress bar) reacts as before */
var dup=null;
function fire(){try{dispatchEvent(new HashChangeEvent("hashchange"))}catch(e){var ev=D.createEvent("Event");ev.initEvent("hashchange",false,false);dispatchEvent(ev)}}
function nav(url){dup=null;history.pushState(null,"",url);fire()}
/* if the browser also fires its own hashchange for a step we already announced, let it through only once */
addEventListener("hashchange",function(e){if(e.isTrusted&&dup===location.href){dup=null;e.stopImmediatePropagation()}});
D.addEventListener("click",function(e){
 if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 var a=e.target.closest&&e.target.closest("a[href]");if(!a||(a.target&&a.target!=="_self")||a.hasAttribute("download"))return;
 var h=a.getAttribute("href"),u;try{u=new URL(h,location.href)}catch(x){return}
 if(u.origin!==location.origin)return;
 var s=slug(u.pathname);
 /* the logo: go to the top without leaving "#top" in the address */
 if(h==="#top"){e.preventDefault();if(slug()){nav("/")}else{if(location.hash)history.replaceState(null,"",location.pathname+location.search);window.scrollTo({top:0,behavior:"smooth"})}return}
 /* a case study card */
 if(s&&!u.hash){e.preventDefault();if(slug()!==s||location.hash)nav("/work/"+s);return}
 /* "← All work", the header menu and other # links while on a case study address go back to the home page sections */
 if(slug()&&h.charAt(0)==="#"){e.preventDefault();nav("/"+h)}
});
/* back/forward between these addresses often fires no hashchange on its own, so announce every step once */
addEventListener("popstate",function(){fire();dup=location.href});
addEventListener("hashchange",route);route();
/* an old /#slug link loads the home page's <title>; put the case study's title back once the page has settled */
function fixTitle(){var k=R.getAttribute("data-case");if(k&&TT[k]&&D.title!==TT[k])D.title=TT[k]}
addEventListener("load",function(){fixTitle();setTimeout(fixTitle,1200)});})();
