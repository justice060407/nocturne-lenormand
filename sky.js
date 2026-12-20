(()=>{
const canvas=document.getElementById('stars'),ctx=canvas.getContext('2d');
if(!ctx)return;
const motion=matchMedia('(prefers-reduced-motion: reduce)');
let width=0,height=0,stars=[],frame=0,last=0,nextMeteor=0,meteor=null,enabled=true,manual=false;
try{const v=localStorage.getItem('nocturne-motion');if(v!==null){enabled=v==='on';manual=true}}catch{}
const toggle=document.getElementById('motion-toggle');
function active(){return enabled&&(manual||!motion.matches)&&!document.hidden}
function updateLabel(){toggle.textContent=active()?'关闭背景动效':'开启背景动效';toggle.setAttribute('aria-pressed',String(active()))}
function resize(){
width=innerWidth;height=innerHeight;let dpr=Math.min(devicePixelRatio||1,2);
canvas.width=width*dpr;canvas.height=height*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
stars=Array.from({length:Math.min(180,Math.round(width*height/6500))},()=>({x:Math.random()*width,y:Math.random()*height,r:.45+Math.random()*1.15,phase:Math.random()*6.28,speed:.4+Math.random()*.9}));
if(!active())ctx.clearRect(0,0,width,height);
}
function tick(t){
if(!active()){frame=0;ctx.clearRect(0,0,width,height);return}
if(t-last>32){
last=t;ctx.clearRect(0,0,width,height);
for(const s of stars){
let a=.22+.55*(.5+.5*Math.sin(t*.001*s.speed+s.phase));
ctx.beginPath();ctx.fillStyle='rgba(225,212,164,'+a+')';ctx.arc(s.x,s.y,s.r,0,Math.PI*2);ctx.fill();
}
if(!meteor&&t>nextMeteor){meteor={x:Math.random()*width*.85+width*.15,y:Math.random()*height*.4,start:t};nextMeteor=t+6500+Math.random()*9000}
if(meteor){let p=(t-meteor.start)/850;if(p>=1){meteor=null}else{
let x=meteor.x-p*240,y=meteor.y+p*125;
let g=ctx.createLinearGradient(x,y,x+90,y-47);g.addColorStop(0,'rgba(255,230,175,'+(1-p)*.9+')');g.addColorStop(1,'rgba(255,230,175,0)');
ctx.strokeStyle=g;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+90,y-47);ctx.stroke();
}}
}
frame=requestAnimationFrame(tick);
}
function sync(){
document.body.classList.toggle('motion-off',!enabled||(motion.matches&&!manual));
updateLabel();
if(active()&&!frame){nextMeteor=performance.now()+1800;frame=requestAnimationFrame(tick)}
else if(!active()&&frame){cancelAnimationFrame(frame);frame=0;ctx.clearRect(0,0,width,height)}
}
toggle.onclick=()=>{manual=true;enabled=!active();try{localStorage.setItem('nocturne-motion',enabled?'on':'off')}catch{}sync()};
motion.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('resize',resize);resize();sync();
})();
