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

["film","film2"].forEach(function(id){var film=$(id);
if(film&&!rm&&"IntersectionObserver" in window)new IntersectionObserver(function(e){if(e[0].isIntersecting){var p=film.play();if(p)p.catch(function(){})}else film.pause()},{threshold:.35}).observe(film)});

var dl=$("dl");if(dl){var ua=navigator.userAgent,os=/Android|iPhone|iPad|CrOS/.test(ua)||navigator.maxTouchPoints>2&&/Mac/.test(ua)?0:/Windows/.test(ua)?["Windows","windows"]:/Mac OS X/.test(ua)?["Mac","mac"]:/Linux/.test(ua)?["Linux","linux"]:0;if(os){dl.querySelector("b").textContent="Download for "+os[0];dl.querySelector("small").textContent="Free. Also for "+["Windows","Mac","Linux","Docker"].filter(function(x){return x!==os[0]}).join(", ").replace(/, (\w+)$/," and $1");dl.href=os[1]==="linux"&&/arm|aarch/i.test(ua)?"docs.html#linux":"https://github.com/3arnv/ossify-site/releases/latest/download/"+{windows:"ossify-small-windows-x64-setup.exe",mac:"ossify-macos-arm64.dmg",linux:"ossify-linux-x64.deb"}[os[1]]}}

function calc(){var p=$("m").value.split(","),q=Math.max(0,+$("q").value||0),w=Math.max(0,+$("w").value||0),h=Math.min(100,Math.max(0,+$("h").value||0))/100;
var c=(w*4/3*p[0]+5*p[1])/1e6,s=q*c*h*.95;
$("sv").textContent=Math.round(h*95)+"%";$("sv2").textContent="From about $"+Math.round(q*c).toLocaleString()+" a month down to about $"+Math.round(q*c-s).toLocaleString()}
if($("q")){["m","q","w","h"].forEach(function(i){$(i).addEventListener("input",calc)});calc()}
})();
