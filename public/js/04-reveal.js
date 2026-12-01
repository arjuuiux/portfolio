
(function(){var D=document,R=D.documentElement,io=null;
function reveal(){var L=[].slice.call(D.querySelectorAll("#case .rv"));if(!("IntersectionObserver" in window)){L.forEach(function(e){e.classList.add("in")});return}
 if(io)io.disconnect();io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.08,rootMargin:"0px 0px -6% 0px"});L.forEach(function(e){e.classList.remove("in");io.observe(e)})}
function route(){var hs=location.hash,k=hs==="#micro-installment"?"m":hs==="#multi-industry-crm"?"c":hs==="#creative-marketplace"?"k":hs==="#chef-cloud"?"l":hs==="#pocket"?"o":hs==="#with-prana"?"p":"",on=!!k,was=R.classList.contains("case-on"),wk=R.getAttribute("data-case")||"";
 R.classList.toggle("case-on",on);R.classList.toggle("case-m",k==="m");R.classList.toggle("case-c",k==="c");R.classList.toggle("case-k",k==="k");R.classList.toggle("case-l",k==="l");R.classList.toggle("case-o",k==="o");R.setAttribute("data-case",k);
 if(on&&(!was||wk!==k)){D.title=({m:"MJK Finance",c:"Multi-Industry CRM",k:"Creative Marketplace",l:"Chef Cloud",o:"Pocket",p:"With Prana"})[k]+" — Case study · Arjun MK";window.scrollTo(0,0);reveal()}
 if(!on&&was){D.title="Designer Chimp — Arjun MK, UI/UX & Product Designer";var t=location.hash&&D.querySelector(location.hash);requestAnimationFrame(function(){if(t)t.scrollIntoView();else window.scrollTo(0,0)})}}
addEventListener("hashchange",route);route();})();
