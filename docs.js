(function(){
var side=document.querySelector(".dside"),main=document.querySelector(".dmain");
if(!side||!main)return;
var links=[].slice.call(side.querySelectorAll('a[href^="#"]'));
var secs=links.map(function(a){return document.querySelector(a.getAttribute("href"))});
var bar=document.createElement("nav");bar.className="dchips";bar.setAttribute("aria-label","Sections");
links.forEach(function(a){var c=document.createElement("a");c.href=a.getAttribute("href");c.textContent=a.textContent;bar.appendChild(c)});
main.insertBefore(bar,main.firstChild);
var chips=[].slice.call(bar.querySelectorAll("a"));
function spy(){var y=scrollY+170,k=0;secs.forEach(function(s,i){if(s&&s.offsetTop<=y)k=i});chips.forEach(function(c,i){c.classList.toggle("on",i===k)});var on=chips[k];if(on&&bar.scrollWidth>bar.clientWidth)bar.scrollLeft=on.offsetLeft-20}
addEventListener("scroll",spy,{passive:true});spy();
var q=document.getElementById("dq");
if(q)q.addEventListener("input",function(){
var v=q.value.trim().toLowerCase();
links.forEach(function(a,i){var s=secs[i],t=(a.textContent+" "+(s?s.textContent:"")).toLowerCase();a.style.display=(!v||t.indexOf(v)>-1)?"":"none"});
[].slice.call(side.querySelectorAll(".g")).forEach(function(g){var n=g.nextElementSibling,any=false;while(n&&!n.classList.contains("g")&&!n.classList.contains("dcta")){if(n.tagName==="A"&&n.style.display!=="none")any=true;n=n.nextElementSibling}g.style.display=any?"":"none"});
var none=document.getElementById("dnone");if(none)none.style.display=links.some(function(a){return a.style.display!=="none"})?"none":""});
[].slice.call(main.querySelectorAll("section[id] > h2")).forEach(function(h){var a=document.createElement("a");a.className="ha";a.href="#"+h.parentNode.id;a.setAttribute("aria-label","Link to this section");a.textContent="#";h.appendChild(a)});
[].slice.call(main.querySelectorAll("pre")).forEach(function(p){p.tabIndex=0});
})();
