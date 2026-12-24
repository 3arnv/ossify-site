(function(){
var pg=location.pathname.indexOf("docs")>-1?"docs":location.pathname.indexOf("privacy")>-1?"privacy":"home";
function send(name){var n=0;(function t(){var g=window.goatcounter;if(g&&g.count){g.count({path:name,title:name,event:true})}else if(n++<40){setTimeout(t,250)}})()}
document.addEventListener("click",function(e){
var a=e.target.closest&&e.target.closest("a");if(!a)return;
var h=a.getAttribute("href")||"";
var tx=(a.textContent||"").replace(/\s+/g," ").trim().slice(0,30);
var n;
if(h.indexOf("mailto:")===0){var m=h.slice(7).split("?");var q=/subject=([^&]*)/.exec(m[1]||"");var s="";if(q){try{s=decodeURIComponent(q[1])}catch(_){s=q[1]}}n="email/"+m[0]+(s?" - "+s.slice(0,40):"")}
else{n="click/"+pg+"/"+(tx||h)+" -> "+h.slice(0,40)}
send(n)},true);
var seen={};
var ids=["try","hosted","test","scan","noserver","full","builtin","label","server","start","shadow","results","savings","faq","contact","overview","install","quickstart","prepare","connect","learn","fixes","flags","format","langs","limits","nodata","privacy","save"];
if("IntersectionObserver" in window){
var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting&&!seen[x.target.id]){seen[x.target.id]=1;send("seen/"+pg+"/"+x.target.id);io.unobserve(x.target)}})},{threshold:0,rootMargin:"-45% 0px -45% 0px"});
ids.forEach(function(i){var el=document.getElementById(i);if(el)io.observe(el)})}
})();
