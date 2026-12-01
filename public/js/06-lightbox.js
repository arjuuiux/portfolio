
(function(){var D=document,lb=D.getElementById("lb"),im=lb.querySelector("img"),last=null;
function close(){lb.classList.remove("on");im.removeAttribute("src");if(last)last.focus()}
D.addEventListener("click",function(e){var z=e.target.closest&&e.target.closest("#case .xzm");if(z){last=z;im.src=z.getAttribute("data-zoom");im.alt=z.querySelector("img").alt;lb.classList.add("on");lb.querySelector("button").focus();return}if(e.target.closest&&e.target.closest("#lb")&&lb.classList.contains("on"))close()});
D.addEventListener("keydown",function(e){if(e.key==="Escape"&&lb.classList.contains("on"))close()});
addEventListener("hashchange",function(){if(lb.classList.contains("on"))close()});
})();
