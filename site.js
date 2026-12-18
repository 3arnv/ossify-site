(function(){
var rm=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function $(i){return document.getElementById(i)}

var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add("on");io.unobserve(x.target)}})},{threshold:.08});
document.querySelectorAll(".rv").forEach(function(n){io.observe(n)});

function rng(s){return function(){s|=0;s=s+0x6D2B79F5|0;var t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
var B=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]];
function sky(c){
var seed=+c.dataset.seed||1,r=rng(seed*977),S=7;
var W=Math.max(40,Math.ceil(c.clientWidth/S)),H=Math.max(40,Math.ceil(c.clientHeight/S));
c.width=W;c.height=H;var x=c.getContext("2d");
for(var y=0;y<H;y++){var t=y/H;x.fillStyle="rgb("+Math.round(9+t*10)+","+Math.round(17+t*22)+","+Math.round(34+t*34)+")";x.fillRect(0,y,W,1)}
for(var i=0;i<W*H*.012;i++){x.fillStyle=r()<.2?"#cfd8ee":"#5d739b";x.fillRect(Math.floor(r()*W),Math.floor(r()*H*.8),1,1)}
for(i=0;i<5;i++){var sx=Math.floor(r()*W),sy=Math.floor(r()*H*.5);x.fillStyle="#e8eefc";x.fillRect(sx,sy,1,1);x.fillRect(sx-1,sy,1,1);x.fillRect(sx+1,sy,1,1);x.fillRect(sx,sy-1,1,1);x.fillRect(sx,sy+1,1,1)}
var tones=["#1c3358","#2c4b7c","#41659f","#5f85c0","#8aaad8"];
var n=3+Math.floor(r()*2);
for(i=0;i<n;i++){var cx=r()*W,cy=H*(.55+r()*.4),k=3+Math.floor(r()*3),cs=[];
for(var j=0;j<k;j++)cs.push([cx+(r()-.5)*W*.3,cy+(r()-.5)*H*.12,H*(.11+r()*.12)]);
var x0=Math.max(0,Math.floor(cx-W*.4)),x1=Math.min(W,Math.ceil(cx+W*.4));
for(var px=x0;px<x1;px++)for(var py=0;py<H;py++){
if(inside(px,py,cs)){var ny=(py-cs[0][1])/(H*.16);var v=.6-ny*.4+(B[py&3][px&3]/16-.5)*.5;var ti=Math.max(0,Math.min(4,Math.floor(v*5)));x.fillStyle=tones[ti];x.fillRect(px,py,1,1)}}}
if(seed%2){var mx=Math.floor(W*(.65+r()*.25)),my=Math.floor(H*(.1+r()*.2)),mr=Math.max(5,Math.floor(H*.07));
for(px=mx-mr;px<=mx+mr;px++)for(py=my-mr;py<=my+mr;py++){var a=(px-mx)*(px-mx)+(py-my)*(py-my)<=mr*mr,b=(px-mx-mr*.45)*(px-mx-mr*.45)+(py-my+mr*.15)*(py-my+mr*.15)<=mr*mr*.8;if(a&&!b){x.fillStyle="#f3ead7";x.fillRect(px,py,1,1)}}}
}
function inside(px,py,cs){for(var j=0;j<cs.length;j++){var dx=(px-cs[j][0])/cs[j][2],dy=(py-cs[j][1])/(cs[j][2]*.7);if(dx*dx+dy*dy<1)return true}return false}
function skies(){document.querySelectorAll("canvas.sky").forEach(sky)}
var rt;window.addEventListener("resize",function(){clearTimeout(rt);rt=setTimeout(function(){skies();fxsize()},250)});
skies();window.addEventListener("load",skies);

var fx=$("fx"),fc,P=[],FW=0,FH=0,vis=true,dpr=Math.min(2,window.devicePixelRatio||1);
var fxsize=function(){if(!fx)return;FW=fx.clientWidth;FH=fx.clientHeight;fx.width=FW*dpr;fx.height=FH*dpr;fc.setTransform(dpr,0,0,dpr,0,0)};
if(fx){fc=fx.getContext("2d");fxsize();var fr=rng(5);
for(var i=0;i<1300;i++){var g=(fr()+fr()+fr())/3-.5;P.push({u:fr(),o:g*230,l:9+fr()*16,s:.02+fr()*.05,a:.35+fr()*.65,h:fr()<.3?1:0,w:fr()*6.28})}
function frame(ts){var t=ts/1000;fc.clearRect(0,0,FW,FH);
var by=FH*.58;
for(var i=0;i<P.length;i++){var p=P[i];if(!rm)p.u=(p.u+p.s*.0045*(1+.6*Math.sin(t*.4+p.w)))%1;
var u=p.u,x=u*(FW+160)-80,wave=Math.sin(u*7+t*.55)*FH*.1+Math.sin(u*3.1-t*.3)*FH*.06,y=by+wave+p.o*(.35+.65*Math.sin(u*Math.PI));
var ang=Math.cos(u*7+t*.55)*.55+Math.sin(p.w+t)*.25;
var fade=Math.sin(u*Math.PI);fc.strokeStyle=p.h?"rgba(180,205,255,"+p.a*fade+")":"rgba(240,246,255,"+p.a*fade*.85+")";fc.lineWidth=2;fc.beginPath();fc.moveTo(x,y);fc.lineTo(x+Math.cos(ang)*p.l,y+Math.sin(ang)*p.l);fc.stroke()}
}
function loop(ts){if(vis)frame(ts);requestAnimationFrame(loop)}
if(rm)frame(2000);else requestAnimationFrame(loop);
new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(fx)}

var dc=0,dsv=0,dl=0;
function dash(){dc+=1+Math.floor(Math.random()*3);dl+=Math.random()<.94?1+Math.floor(Math.random()*3):0;if(dl>dc)dl=dc;dsv=dl*.002;$("dc").textContent=dc.toLocaleString();$("dp").textContent=Math.round(dl/dc*100)+"%";$("ds").textContent="$"+dsv.toFixed(2)}
if($("dc")){dc=1200;dl=1128;dash();if(!rm)setInterval(dash,900)}

var R=[["my card got stolen yesterday","card got stolen","lost_or_stolen_card"],["how do i top up by bank transfer","top up by bank transfer","top_up_by_bank_transfer"],["why was my transfer reversed","transfer reversed","reverted_transfer"],["i want to cancel a payment","cancel a payment","cancel_transfer"]];
var ri=0;function rule(){var x=R[ri++%R.length],m=$("rmsg"),o=$("rout");o.style.opacity=0;m.innerHTML=x[0].replace(x[1],'<span class="hl">'+x[1]+"</span>");setTimeout(function(){o.textContent=x[2];o.style.opacity=1},700)}
if($("rmsg")){rule();if(!rm)setInterval(rule,3200)}

var M=[["why was my transfer reversed",.98,"reverted_transfer","ok"],["what is the weather like today",.31,"sent to the big AI","up"],["i lost my card abroad",.97,"lost_or_stolen_card","ok"],["can you write me a poem",.22,"sent to the big AI","up"]];
var mi=0;function mod(){var x=M[mi++%M.length];$("mmsg").textContent=x[0];$("mfill").style.width="0";$("mval").textContent="...";var o=$("mout");o.className="tag";o.innerHTML="&nbsp;";setTimeout(function(){$("mfill").style.width=x[1]*100+"%";$("mfill").style.background=x[1]>=.95?"var(--green)":"var(--peach)";$("mval").textContent=x[1].toFixed(2);o.className="tag "+x[3];o.textContent=x[2]},500)}
if($("mmsg")){mod();if(!rm)setInterval(mod,3400)}

var L=[["spot-check 1 of 20: local = big AI","g"],["agreement 97% over last 50","g"],["new case logged for retraining",""],["spot-check 1 of 20: local = big AI","g"],["agreement 71% over last 50","b"],["task switched back to big AI","r"],["retrained on 500 new calls","g"],["task back on local, agreement 96%","g"]];
var li=0,lg=$("log");function logn(){var x=L[li++%L.length],d=document.createElement("div");d.className=x[1];d.textContent="> "+x[0];lg.appendChild(d);while(lg.children.length>7)lg.removeChild(lg.firstChild)}
if(lg){for(var k=0;k<5;k++)logn();if(!rm)setInterval(logn,1300)}

var T=[["$ python3 ossify.pyz serve --shadow",1],["listening on http://127.0.0.1:8787/v1",0],["big AI still answers every call",0],["",0],["calls seen            2,400",0],["would answer locally   91%",0],["matched the big AI     95%",0],["would have saved     $4.37",2],["disagreements saved to logs.jsonl.misses",0]];
var tm=$("term");
function typeTerm(){tm.innerHTML="";var i=0;(function next(){if(i>=T.length){var c=document.createElement("span");c.className="caret";tm.lastChild.appendChild(c);setTimeout(typeTerm,5000);return}
var row=document.createElement("div"),s=T[i][0],j=0,ty=T[i][1];if(ty==2)row.style.color="var(--teal)";tm.appendChild(row);
if(rm||!s){row.textContent=s||"\u00a0";i++;next();return}
(function t(){row.textContent=s.slice(0,++j);if(j<s.length)setTimeout(t,ty==1?30:9);else{i++;setTimeout(next,ty==1?500:110)}})()})()}
if(tm){var tio=new IntersectionObserver(function(e){if(e[0].isIntersecting){typeTerm();tio.disconnect()}});tio.observe(tm)}

function calc(){var q=+$("q").value||0,c=+$("c").value||0,h=Math.min(100,Math.max(0,+$("h").value||0))/100,s=q*c*h;
$("sv").textContent="$"+Math.round(s).toLocaleString();$("sv2").textContent="$"+Math.round(s*12).toLocaleString()+" a year \u00b7 spend today $"+Math.round(q*c).toLocaleString()+" a month"}
if($("q")){["q","c","h"].forEach(function(i){$(i).addEventListener("input",calc)});calc()}
})();
