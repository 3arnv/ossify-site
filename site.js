(function(){
var rm=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function $(i){return document.getElementById(i)}

var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add("on");io.unobserve(x.target)}})},{threshold:.08});
document.querySelectorAll(".rv").forEach(function(n){io.observe(n)});

function rng(s){return function(){s|=0;s=s+0x6D2B79F5|0;var t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
var B=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]];
var P9=["#0f0a2a","#21104a","#3d1766","#6a2478","#a3347a","#d9505f","#ff7a4a","#ffa857","#ffd08a"];
var CT=["#7a3a9c","#a8449c","#dd5f84","#ff8a62","#ffbb7a"];
function inside(px,py,cs){for(var j=0;j<cs.length;j++){var dx=(px-cs[j][0])/cs[j][2],dy=(py-cs[j][1])/(cs[j][2]*.62);if(dx*dx+dy*dy<1)return true}return false}
function mk(c){
var r=rng((+c.dataset.seed||1)*977),S=6;
var W=Math.max(40,Math.ceil(c.clientWidth/S)),H=Math.max(40,Math.ceil(c.clientHeight/S)),i,px,py;
c.width=W;c.height=H;
var base=document.createElement("canvas");base.width=W;base.height=H;var x=base.getContext("2d");
var hz=Math.floor(H*.8);
for(py=0;py<H;py++){var t=Math.min(1,py/hz)*(P9.length-1.001);
for(px=0;px<W;px++){var f=t-Math.floor(t),k=Math.floor(t)+(f>B[py&3][px&3]/16?1:0);x.fillStyle=P9[Math.min(P9.length-1,k)];x.fillRect(px,py,1,1)}}
for(i=0;i<W*H*.006;i++){var sy=Math.floor(r()*H*.4);if(r()<.7){x.fillStyle=r()<.25?"#ffe6f2":"#9b7fd0";x.fillRect(Math.floor(r()*W),sy,1,1)}}
var sx=Math.floor(W*(.2+r()*.6)),sr=Math.max(7,Math.floor(H*.17));
for(px=sx-sr;px<=sx+sr;px++)for(py=hz-sr;py<=hz+sr*.9;py++){var dx=px-sx,dy=py-hz;if(dx*dx+dy*dy>sr*sr)continue;
if(dy>0&&((dy*1.0)%(Math.max(3,sr*.34))>Math.max(1,sr*.34*(1-dy/sr*.9))))continue;
var q=(py-(hz-sr))/(sr*2);x.fillStyle=q<.35?"#ffe9a8":q<.6?"#ffc169":q<.8?"#ff8a4c":"#f2505a";x.fillRect(px,py,1,1)}
var hl=document.createElement("canvas");hl.width=W;hl.height=H;var y2=hl.getContext("2d");
var hills=[["#34124d",.06,.9],["#1c0a33",.09,1.5],["#0e0620",.12,2.3]];
for(var h=0;h<3;h++){var ph=r()*6,ph2=r()*6,amp=H*hills[h][1],fr=hills[h][2];
for(px=0;px<W;px++){var hy=hz+Math.floor(H*.03*h)-Math.floor(amp*(.5+.3*Math.sin(px/W*6.28*fr+ph)+.2*Math.sin(px/W*6.28*fr*2.7+ph2)))+Math.floor(amp*.6);
if(hy<hz-amp)hy=Math.floor(hz-amp);y2.fillStyle=hills[h][0];y2.fillRect(px,hy,1,H-hy)}}
var inn=c.parentElement.querySelector(".in"),pt=(inn?parseFloat(getComputedStyle(inn).paddingTop):120)/S,cl=[],n=6+Math.floor(r()*3),ref=Math.min(H,W*.42,pt*3.2);
for(i=0;i<n;i++){var cy=3+r()*Math.max(3,pt-12),kk=3+Math.floor(r()*3),cs=[],cw=W*(.1+r()*.12);
for(var j=0;j<kk;j++)cs.push([(j-(kk-1)/2)*cw/kk*1.5+(r()-.5)*4,(r()-.5)*ref*.05,ref*(.07+r()*.07)]);
cl.push({x:r()*(W+W*.6),y:cy,v:1.6+r()*2.6,cs:cs,w:cw*1.2})}
c._s={ref:ref,base:base,hl:hl,cl:cl,W:W,H:H,x:c.getContext("2d"),vis:true,t:0}
}
function draw(c){var k=c._s,x=k.x,W=k.W,H=k.H,M=W*.5,ref=k.ref;x.drawImage(k.base,0,0);
k.cl.forEach(function(o){var ox=((o.x+o.v*k.t)%(W+2*M))-M,x0=Math.floor(ox-o.w),x1=Math.ceil(ox+o.w);if(x1<0||x0>W)return;
var cs=o.cs.map(function(b){return[ox+b[0],o.y+b[1],b[2]]});
for(var px=Math.max(0,x0);px<Math.min(W,x1);px++)for(var py=Math.floor(o.y-ref*.2);py<o.y+ref*.2;py++){
if(inside(px,py,cs)){var top=cs[0][1]-cs[0][2]*.6,v=(py-top)/(cs[0][2]*1.3)*.7+Math.min(1,o.y/(H*.4))*.35+(B[py&3][px&3]/16-.5)*.35;
x.fillStyle=CT[Math.max(0,Math.min(4,Math.floor(v*5)))];x.fillRect(px,py,1,1)}}});
x.drawImage(k.hl,0,0)}
var skyList=[],sio=new IntersectionObserver(function(e){e.forEach(function(q){if(q.target._s)q.target._s.vis=q.isIntersecting})});
function skies(){skyList=[].slice.call(document.querySelectorAll("canvas.sky"));skyList.forEach(function(c){mk(c);draw(c);sio.observe(c)})}
if(!rm)setInterval(function(){skyList.forEach(function(c){var k=c._s;if(k&&k.vis){k.t+=.14;draw(c)}})},140);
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
var fade=Math.sin(u*Math.PI)*(((x<FW*.4||FW<700)&&y>FH*.4)?.18:1);fc.strokeStyle=p.h?"rgba(180,205,255,"+p.a*fade+")":"rgba(240,246,255,"+p.a*fade*.85+")";fc.lineWidth=2;fc.beginPath();fc.moveTo(x,y);fc.lineTo(x+Math.cos(ang)*p.l,y+Math.sin(ang)*p.l);fc.stroke()}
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
