
(function(){
var D=document,btn=D.getElementById("chatbtn"),box=D.getElementById("chat"),ms=D.getElementById("msgs"),f=D.getElementById("cform"),inp=D.getElementById("cin"),sb=D.getElementById("csend"),chips=D.getElementById("chips");
var hist=[],busy=false;
var IMG={photo1:["me/about-1b.webp","Arjun in a rust shirt and white mundu"],photo2:["me/about-2.webp","Arjun viewing paintings at an art gallery"],portrait:["me/portrait.svg","Ink portrait of Arjun"],sketch:["me/draw-sketch.webp","Graphite portrait drawing"],boxer:["me/draw-boxer.webp","Graphite drawing of a boxer"],bride:["me/draw-bride.webp","Graphite portrait drawing"],collage:["me/collage.webp","Lake collage"],hand:["me/hand.webp","Silhouette by a railing"]};
function lk(el,t){t.split(/(https?:\/\/[^\s<>"]*[^\s<>".,;:!?)]|[\w.+-]+@[\w-]+\.[\w.-]*\w|\+91[\d ]{9,13}\d)/).forEach(function(x,n){if(!x)return;if(n%2==0){el.appendChild(D.createTextNode(x));return}var a=D.createElement("a");a.textContent=/^https?:/.test(x)?x.replace(/^https?:\/\/(www\.)?/,"").replace(/\/$/,""):x;if(/^https?:/.test(x)){a.href=x;a.target="_blank";a.rel="noopener"}else if(x.charAt(0)=="+")a.href="tel:"+x.replace(/\s/g,"");else a.href="mailto:"+x;el.appendChild(a)})}
function fmt(el,t){el.textContent="";t=t.replace(/\[(img:[a-z0-9]*)?$/,"").replace(/\[img:[a-z0-9]*$/,"");
 t.split(/(\[img:[a-z0-9]+\])/).forEach(function(part){if(!part)return;var m=/^\[img:([a-z0-9]+)\]$/.exec(part);
  if(m){var d=IMG[m[1]];if(d){var a=D.createElement("a");a.className="cimg";a.href="/"+d[0];a.target="_blank";a.rel="noopener";var im=D.createElement("img");im.src="/"+d[0];im.alt=d[1];im.loading="lazy";a.appendChild(im);el.appendChild(a)}return}
  part.split(/(\*[^*\n]+\*)/).forEach(function(s){if(!s)return;if(/^\*[^*\n]+\*$/.test(s)){var e=D.createElement("em");e.textContent=s.slice(1,-1);el.appendChild(e)}else lk(el,s)})})}
function add(r,t){var b=D.createElement("div");b.className="b "+(r=="user"?"u":"c");fmt(b,t);ms.appendChild(b);ms.scrollTop=ms.scrollHeight;return b}
function open(v){box.classList.toggle("open",v);btn.setAttribute("aria-expanded",v?"true":"false");if(v)setTimeout(function(){inp.focus()},300)}
btn.onclick=function(){open(!box.classList.contains("open"))};
D.getElementById("cclose").onclick=function(){open(false);btn.focus()};
D.getElementById("chuman").onclick=function(){open(false)};
D.addEventListener("keydown",function(e){if(e.key=="Escape"&&box.classList.contains("open"))open(false)});
add("c","*peeks out* …oh! Hi 🐵\n\nI’m Arjun’s shy AI chimp. Ask me anything about his work!");
["What does Arjun design?","Tell me about his projects","How does he work?","How can I hire him?"].forEach(function(q){var b=D.createElement("button");b.type="button";b.textContent=q;b.onclick=function(){ask(q)};chips.appendChild(b)});
var FB=[
[/photo|picture|pic\b|selfie|face|look like|image of him|see him/i,"*blushes* …that’s him! 🐵\n[img:photo1]\n[img:photo2]"],
[/draw|sketch|art\b|paint|collage|hobb|beyond/i,"*gets shy* …he draws graphite portraits and makes collages; they’re in “Beyond the interface” 🐵\n[img:sketch]\n[img:boxer]"],
[/insta|linkedin|social|profile|follow/i,"*waves tiny hand* …find Arjun here:\nInstagram: https://www.instagram.com/arts_of_ambrozz\nLinkedIn: https://www.linkedin.com/in/arjun-mk-4b2256248"],
[/hire|contact|reach|email|mail|whatsapp|phone|number|call|talk|available|work with|get in touch|say hi|freelance/i,"*waves tiny hand* …here you go 🐵\nEmail: arjunpc.am@gmail.com\nPhone / WhatsApp: +91 75609 01008\nWhatsApp chat: https://wa.me/917560901008\nOr leave your number in the “Say hi” section at the bottom."],
[/resume|cv\b/i,"*digs in a drawer* …here’s his resume 🍌\nhttps://designerchimp.vercel.app/Arjun-Resume.pdf"],
[/price|cost|rate|charge|budget|quote|fee/i,"*fidgets* …I don’t know prices, I just live here! Tell Arjun what you need in the “Say hi” section and he’ll reply with the details."],
[/process|how does he work|how do you work|workflow|steps/i,"His process is four steps: Watch, Sketch, Build (pixel-tight UI in Figma), then Release. You can see it in the “How I work” section ✏️"],
[/prana|mjk|crm|marketplace|chef|pocket|forge|easy ?store|saifit|cookist|installment|project|case stud|portfolio|work/i,"*peeks out* …the case studies are in “Selected work”: With Prana, Micro Installment Management System, Multi-Industry CRM, Creative Marketplace, Chef Cloud and Pocket. Tap one to see the full story! Arjun also designed ForgeERP, Easy Store, SAIFIT and Cookist 🐵"],
[/where (has|did|does) (he|arjun) work|work history|previous compan|current(ly)? work|accolades|sacrosys|employer|worked at/i,"Arjun is a UI/UX Designer at Accolades Integrated, a digital marketing agency in Kochi (March 2024 to now). Before that he was at Sacrosys, an ERP company in Malappuram (Oct 2023 to Jan 2024). The Where I’ve worked section has the details ✏️"],
[/experience|years|how long|senior|junior|fresher|how experienced/i,"Arjun has 3+ years of design experience: 30+ websites and landing pages, 3+ mobile apps and 4+ web applications so far ✏️"],
[/service|what (does|do) (he|arjun|you)|design|offer|do you do|speciali|skills?/i,"Arjun designs UI/UX for websites and landing pages, mobile apps, and web apps and dashboards. He has 3+ years of experience: 30+ websites, 3+ mobile apps and 4+ web applications ✏️"],
[/who|about|arjun|yourself|you a bot|ai\b|human|real/i,"*pokes head out* …I’m Arjun’s shy AI chimp, not a person! Arjun MK is a UI/UX and product designer. Ask me about his work, or say hi to him at the bottom of the page 🐵"],
[/^(hi|hello|hey|yo|hola|sup)\b/i,"*peeks out* …oh! Hi 🐵 Ask me about Arjun’s projects, what he designs, or how to reach him."]
];
function fallback(q){for(var i=0;i<FB.length;i++)if(FB[i][0].test(q))return FB[i][1];return null}
async function ask(q){
 q=q.trim();if(!q||busy)return;busy=true;sb.disabled=true;chips.style.display="none";
 add("user",q);hist.push({role:"user",content:q});inp.value="";
 var b=D.createElement("div");b.className="b c dots";b.innerHTML="<span></span><span></span><span></span>";ms.appendChild(b);ms.scrollTop=ms.scrollHeight;
 try{
  var m=hist.slice(-12).map(function(x){return{role:x.role,content:x.content}});
  while(m.length&&m[0].role!="user")m.shift();
  var res=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages:m})});
  if(!res.ok){var j={};try{j=await res.json()}catch(_){}throw{code:j.code||"error"}}
  var rd=res.body.getReader(),dec=new TextDecoder(),t="";
  for(;;){var x=await rd.read();if(x.done)break;t+=dec.decode(x.value,{stream:true});b.classList.remove("dots");fmt(b,t);ms.scrollTop=ms.scrollHeight}
  if(!t)throw{code:"empty"};
  b.classList.remove("dots");fmt(b,t);hist.push({role:"assistant",content:t});
 }catch(e){
  b.classList.remove("dots");hist.pop();var c=e&&e.code;
  var fbk=fallback(q);if(fbk){fmt(b,fbk);hist.push({role:"user",content:q},{role:"assistant",content:fbk});busy=false;sb.disabled=false;ms.scrollTop=ms.scrollHeight;return}
  fmt(b,c=="rate_limited"?"*hides behind a banana* …that was a lot of questions all at once. Give me a tiny breather and ask again? 🍌":(c=="none"||c=="not_granted")?"*fidgets* …I can’t chat right now, which is so embarrassing. But Arjun reads every message, so please say hi in the “Say hi” section at the bottom!":"*knocks over a pencil cup* …my words got tangled. Could you ask me again?");
 }
 busy=false;sb.disabled=false;ms.scrollTop=ms.scrollHeight;
}
f.onsubmit=function(e){e.preventDefault();ask(inp.value)};
})();
