(function(){
var side=document.querySelector(".dside"),main=document.querySelector(".dmain");
if(!side||!main)return;
var all=function(q,e){return[].slice.call((e||document).querySelectorAll(q))};
var links=all('a[href^="#"]',side),secs=links.map(function(a){return document.getElementById(a.getAttribute("href").slice(1))});
var bar=document.createElement("nav");bar.className="dchips";bar.setAttribute("aria-label","Sections");
links.forEach(function(a){var c=document.createElement("a");c.href=a.getAttribute("href");c.textContent=a.firstChild.textContent;bar.appendChild(c)});
main.insertBefore(bar,main.firstChild);
var chips=all("a",bar),now=-1;
function spy(){var k=0;secs.forEach(function(s,i){if(s&&s.getBoundingClientRect().top<=170)k=i});if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)k=secs.length-1;if(k===now)return;now=k;
links.forEach(function(a,i){a.classList.toggle("on",i===k);if(i===k)a.setAttribute("aria-current","true");else a.removeAttribute("aria-current")});chips.forEach(function(c,i){c.classList.toggle("on",i===k)});
var on=links[k],b=side.getBoundingClientRect(),r=on.getBoundingClientRect();if(r.top<b.top+60)side.scrollTop-=b.top+60-r.top;else if(r.bottom>b.bottom-40)side.scrollTop+=r.bottom-b.bottom+40;
if(bar.scrollWidth>bar.clientWidth)bar.scrollLeft=chips[k].offsetLeft-20}
addEventListener("scroll",spy,{passive:true});addEventListener("resize",spy);spy();
var q=document.getElementById("dq"),none=document.getElementById("dnone");
if(q){q.addEventListener("input",function(){
var v=q.value.trim().toLowerCase(),any=false;
links.forEach(function(a,i){var s=secs[i],hit=!v||(a.textContent+" "+(s?s.textContent:"")).toLowerCase().indexOf(v)>-1;a.style.display=hit?"":"none";any=any||hit});
all(".ext",side).forEach(function(a){a.style.display=v?"none":""});
all(".g",side).forEach(function(g){var n=g.nextElementSibling,show=false;while(n&&!n.classList.contains("g")){if(n.tagName==="A"&&n.style.display!=="none")show=true;n=n.nextElementSibling}g.style.display=show?"":"none"});
if(none)none.style.display=any?"none":""});
q.addEventListener("keydown",function(e){if(e.key==="Enter"){var a=links.filter(function(x){return x.style.display!=="none"})[0];if(a&&q.value){location.hash=a.getAttribute("href");q.blur()}}if(e.key==="Escape"){q.value="";q.dispatchEvent(new Event("input"));q.blur()}});
addEventListener("keydown",function(e){if(e.key==="/"&&!e.ctrlKey&&!e.metaKey&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)&&q.offsetParent){e.preventDefault();q.focus()}})}
all("section[id] h2",main).forEach(function(h){var a=document.createElement("a");a.className="ha";a.href="#"+h.closest("section").id;a.setAttribute("aria-label","Link to this section");a.textContent="#";h.appendChild(a)});
function pick(box,l){var on=box.querySelector('.th button[data-l="'+l+'"]');if(!on)return;all(".th button",box).forEach(function(b){b.classList.toggle("on",b===on);b.setAttribute("aria-pressed",b===on)});all("pre",box).forEach(function(p){p.hidden=p.dataset.l!==l})}
all(".tabs.own").forEach(function(box){all(".th button",box).forEach(function(b){b.setAttribute("aria-pressed",b.classList.contains("on"));b.onclick=function(){pick(box,b.dataset.l)}})});
var boxes=all(".tabs:not(.own)");
boxes.forEach(function(box){all(".th button",box).forEach(function(b){b.setAttribute("aria-pressed",b.classList.contains("on"));b.onclick=function(){var y=box.getBoundingClientRect().top;boxes.forEach(function(x){pick(x,b.dataset.l)});scrollBy(0,box.getBoundingClientRect().top-y);try{localStorage.lang=b.dataset.l}catch(e){}}})});
var kept;try{kept=localStorage.lang}catch(e){}if(kept)boxes.forEach(function(x){pick(x,kept)});
if(!kept&&/Win/.test(navigator.platform||""))boxes.forEach(function(x){pick(x,"powershell")});
all(".code,.tabs").forEach(function(c){var b=document.createElement("button");b.type="button";b.className="copy";b.textContent="Copy";b.onclick=function(){var t=c.querySelector("pre:not([hidden]) code").textContent;(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){b.textContent="Copied"},function(){b.textContent="Press Ctrl+C"});setTimeout(function(){b.textContent="Copy"},1600)};c.appendChild(b)});
all(".kids").length&&all("section[id]",main).forEach(function(sec){var kids=all(".kids",sec);if(!kids.length)return;var h=sec.querySelector("h4");if(!h)return;var b=document.createElement("button");b.type="button";b.className="openall";b.textContent="Open all fields";b.onclick=function(){var open=!kids.every(function(k){return k.open});kids.forEach(function(k){k.open=open});b.textContent=open?"Close all fields":"Open all fields"};h.parentNode.insertBefore(b,h)});
if(location.hash){var t=document.getElementById(location.hash.slice(1));if(t)t.scrollIntoView({behavior:"instant"})}
})();
