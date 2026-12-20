const $=s=>document.querySelector(s);
const names=["骑士","三叶草","船","房屋","树","云","蛇","棺木","花束","镰刀","鞭子","鸟","孩子","狐狸","熊","星星","鹳","狗","塔","花园","山","道路","老鼠","心","戒指","书","信","男士","女士","百合","太阳","月亮","钥匙","鱼","锚","十字架"];
const meanings=[
["消息、行动","新的消息或来访正在靠近。留意主动沟通的机会。"],
["幸运、机遇","一个短暂而轻巧的机会出现了，适合把握当下。"],
["旅程、远方","变化与探索在路上，也可能指距离或旅行。"],
["家庭、安稳","关注熟悉的环境、归属感与安全基础。"],
["健康、成长","事情需要时间扎根，关注长期的积累。"],
["迷雾、疑惑","目前信息尚不清晰，给自己一点时间观察。"],
["迂回、复杂","情况可能有多层关系，留意绕行和策略。"],
["结束、休止","某个阶段正在收尾，允许自己暂停与整理。"],
["礼物、欣喜","善意、邀请或令人愉悦的表达值得留意。"],
["决断、切割","可能需要迅速做出取舍，避免仓促行动。"],
["争论、重复","留意反复出现的争执或习惯性模式。"],
["交谈、紧张","交流成为焦点，放慢节奏有助于减少焦虑。"],
["新开始、纯真","用初学者的眼光看待这件事，小步尝试。"],
["谨慎、机敏","多核实细节，保持灵活并保护自己的利益。"],
["力量、资源","关注影响力、支持与资源的运用。"],
["方向、希望","清晰的愿景可以帮助你找到前进方向。"],
["变化、迁移","调整环境或习惯可能带来新的阶段。"],
["友谊、忠诚","值得信任的人或可靠的支持成为关键。"],
["独立、机构","保持边界，或关注组织、制度与独处。"],
["社交、公共","群体交流与公共场合可能带来线索。"],
["阻碍、耐心","进展可能放缓，寻找可行的绕行方式。"],
["选择、分岔","有不同道路可走，比较各自的后果。"],
["消耗、琐事","小问题可能持续消耗精力，及时处理细节。"],
["情感、喜爱","感受与真诚是这件事的重要部分。"],
["承诺、循环","关注关系中的约定、合作或重复周期。"],
["知识、秘密","还有尚未揭开的信息，适合学习和研究。"],
["书信、文件","消息、文字或书面约定可能带来线索。"],
["人物、行动","关注问题中的男性人物，或主动行动的一面。"],
["人物、感受","关注问题中的女性人物，或接纳感受的一面。"],
["平和、成熟","以耐心和成熟的方式处理关系与选择。"],
["明朗、活力","事情可能变得更清晰，善用充沛的动力。"],
["直觉、认可","留意情绪、创作与外界的认可。"],
["答案、开启","一个关键线索可能帮助你打开局面。"],
["流动、财富","关注资源流动、商业或独立性。"],
["稳定、坚持","寻找能够长期维持的方向和承诺。"],
["责任、考验","面对重要的责任，给自己空间承受与理解。"]
];
// Original line engravings used for card faces.
const art=[
'<path d="M30 65 Q42 40 68 45 L88 29 99 34 94 46 83 51 78 68 89 89 M43 63 L35 89 M58 67 L56 90 M71 64 L75 89 M32 62 Q18 60 21 43"/><circle cx="88" cy="39" r="2"/>',
'<path d="M64 91 Q52 70 64 51 M64 56 C28 52 35 23 54 35 Q66 41 64 56 M64 56 C64 25 90 23 92 41 Q91 55 64 56 M64 56 C37 49 31 76 48 78 Q62 79 64 56"/>',
'<path d="M22 71 H105 L91 87 H39 Z M63 69 V21 L34 62 H63 M69 28 L96 62 H69 M18 94 Q30 89 42 94 T66 94 T90 94 T110 94"/>',
'<path d="M24 54 L64 22 104 54 M33 49 V91 H95 V49 M53 91 V65 H72 V91 M39 53 H49 V63 H39 Z M79 53 H89 V63 H79 Z"/>',
'<path d="M58 91 L62 62 M72 91 L66 62 M43 65 Q20 58 38 42 Q34 25 54 29 Q64 12 77 30 Q98 25 96 43 Q115 61 85 67 Z M48 91 H80"/>',
'<path d="M23 67 Q12 50 34 46 Q37 25 59 34 Q76 15 89 39 Q113 40 106 61 Q103 70 91 70 H28 Z M34 79 H89 M46 87 H78"/>',
'<path d="M29 82 C85 105 111 70 73 61 S32 38 76 34 Q91 26 99 36 Q100 46 84 47 M84 47 L75 51 M98 39 L109 43 102 46"/>',
'<path d="M50 23 H78 L92 48 82 94 H46 L36 48 Z M53 29 H74 L84 48 76 87 H52 L44 48 Z M64 36 V69 M53 47 H75"/>',
'<path d="M61 93 L55 49 M68 93 L76 45 M63 91 L64 39 M48 67 Q26 52 38 49 Q54 51 60 71 M71 70 Q85 48 96 53 Q94 67 71 75"/><circle cx="54" cy="39" r="12"/><circle cx="75" cy="33" r="13"/><circle cx="65" cy="48" r="11"/>',
'<path d="M34 91 L79 28 M73 28 Q110 29 105 61 Q94 40 67 40 M30 86 L39 93"/>',
'<path d="M28 83 L79 29 M76 28 Q109 22 100 43 T77 65 Q61 81 99 88 M34 86 L43 94"/>',
'<path d="M20 59 Q38 39 53 58 Q43 78 20 59 Z M53 58 L61 48 M67 44 Q84 24 102 43 Q90 61 67 44 Z M102 43 L111 33 M34 69 L29 82 M83 53 L80 67"/>',
'<circle cx="64" cy="39" r="13"/><path d="M40 87 Q43 57 64 57 Q85 57 88 87 Z M51 65 L64 77 78 65"/>',
'<path d="M32 42 L36 22 52 38 77 38 94 22 96 46 85 72 64 85 42 71 Z M40 50 L53 55 M76 55 L90 49 M59 69 L69 69 64 75 Z"/>',
'<path d="M36 40 Q24 22 39 23 L52 34 Q64 29 77 35 Q96 17 99 34 L91 46 Q107 65 88 84 L41 84 Q21 66 36 40 Z M44 52 L52 54 M76 54 L84 52 M53 68 Q64 78 75 68"/>',
'<path d="M64 20 L72 48 101 49 78 66 86 94 64 77 40 94 49 66 26 49 55 48 Z"/>',
'<path d="M28 59 Q54 37 75 51 L94 30 100 34 87 57 Q82 74 60 73 L44 65 28 59 M94 30 L112 34 100 38 M62 73 L58 94 M73 72 L76 94"/>',
'<path d="M29 58 L40 37 53 47 Q80 41 90 58 L105 49 99 69 Q87 84 60 81 L46 72 35 77 Z M44 53 L48 55"/>',
'<path d="M40 92 V34 H88 V92 M34 34 L64 17 94 34 Z M50 34 V27 M64 34 V21 M78 34 V27 M55 92 V68 Q64 55 73 68 V92 M52 45 H60 V54 H52 Z M69 45 H77 V54 H69 Z"/>',
'<path d="M26 90 V47 Q64 12 102 47 V90 M35 90 V51 Q64 24 93 51 V90 M64 35 V90 M43 47 V90 M84 47 V90 M22 90 H106"/>',
'<path d="M15 84 L50 32 70 60 82 39 113 84 Z M39 49 L49 56 57 43 M72 57 L82 61 89 51"/>',
'<path d="M58 96 L58 66 32 41 38 35 65 56 91 31 98 38 72 68 72 96 M28 40 L38 26 51 35 M82 30 L97 22 105 39"/>',
'<path d="M34 65 Q39 44 63 48 Q75 49 80 58 L96 61 91 72 Q75 84 49 76 Z M35 68 Q16 61 20 45 M57 48 Q48 33 63 37 L70 49 M87 64 L89 64"/>',
'<path d="M64 90 C51 78 23 61 29 42 Q37 22 54 33 L64 43 Q80 20 96 34 Q116 56 64 90 Z"/>',
'<circle cx="64" cy="65" r="25"/><circle cx="64" cy="65" r="18"/><path d="M52 37 L58 23 H70 L77 37 Z"/>',
'<path d="M23 37 Q44 26 64 40 Q84 26 105 37 V83 Q84 72 64 86 Q44 72 23 83 Z M64 40 V86 M30 45 Q44 39 56 47 M72 47 Q85 39 98 45 M30 56 Q44 50 56 58 M72 58 Q85 50 98 56"/>',
'<path d="M23 39 H105 V84 H23 Z M23 39 L64 65 105 39 M23 84 L51 57 M105 84 L77 57"/>',
'<circle cx="64" cy="38" r="15"/><path d="M33 91 Q37 58 64 58 Q91 58 95 91 Z"/>',
'<circle cx="64" cy="38" r="14"/><path d="M43 39 Q38 15 64 19 Q90 16 85 43 M34 92 Q40 57 64 57 Q88 57 94 92 Z"/>',
'<path d="M61 94 L64 49 M64 54 Q38 52 34 31 Q55 31 64 49 Q68 26 91 28 Q91 47 64 54 M62 74 Q40 72 34 62 Q49 58 62 74"/>',
'<circle cx="64" cy="58" r="23"/><path d="M64 21 V30 M64 86 V96 M27 58 H36 M92 58 H102 M37 31 L44 38 M84 79 L91 86 M37 86 L44 79 M84 38 L91 31"/>',
'<path d="M82 23 A36 36 0 1 0 99 82 A33 33 0 0 1 82 23 Z"/>',
'<circle cx="48" cy="42" r="17"/><circle cx="48" cy="42" r="9"/><path d="M60 54 L96 90 103 82 91 70 84 77 75 67 81 61 69 48"/>',
'<path d="M24 58 Q52 28 85 56 L106 38 V78 L85 63 Q53 90 24 58 Z M42 48 Q52 58 42 69"/><circle cx="34" cy="57" r="2"/>',
'<circle cx="64" cy="32" r="9"/><path d="M64 41 V91 M36 59 Q36 90 64 94 Q92 90 92 59 M27 67 L36 56 45 67 M83 67 L92 56 101 67 M49 48 H79"/>',
'<path d="M57 20 H71 V43 H91 V56 H71 V94 H57 V56 H37 V43 H57 Z"/>'
];
function back(){
const star=(x,y,r)=>`<path d="M${x} ${y-r} Q${x+r*.18} ${y-r*.18} ${x+r} ${y} Q${x+r*.18} ${y+r*.18} ${x} ${y+r} Q${x-r*.18} ${y+r*.18} ${x-r} ${y} Q${x-r*.18} ${y-r*.18} ${x} ${y-r} Z"/>`;
const rays=Array.from({length:96},(_,i)=>{
let a=i*Math.PI/48,inner=i%4===0?30:32,outer=i%4===0?39:36;
return `<path d="M${75+Math.cos(a)*inner} ${119+Math.sin(a)*inner} L${75+Math.cos(a)*outer} ${119+Math.sin(a)*outer}"/>`
}).join('');
const flecks=Array.from({length:64},(_,i)=>{
let x=16+(i*47%118),y=17+(i*73%212);
return i%7===0?star(x,y,2.4):`<circle cx="${x}" cy="${y}" r="${i%3===0?1:.55}"/>`
}).join('');
const sprig=`<path d="M15 68 Q31 49 24 22 Q42 35 52 18 M22 52 Q8 46 15 34 Q26 41 22 52 M26 42 Q42 42 43 30 Q29 31 26 42 M30 29 Q22 15 34 13 Q38 22 30 29 M39 28 Q47 29 51 22 Q43 20 39 28"/><path d="M16 37 Q20 43 22 49 M29 39 L40 33 M31 25 L34 17"/>`;
const corners=[[0,0,1,1],[150,0,-1,1],[0,246,1,-1],[150,246,-1,-1]].map(([x,y,sx,sy])=>`<g transform="translate(${x} ${y}) scale(${sx} ${sy})">${sprig}</g>`).join('');
const moons=[-2,-1,0,1,2].map((v)=>{
let x=75+v*11;
return v===0?`<circle cx="${x}" cy="60" r="3.6" fill="url(#foil)"/>`:`<path d="M${x} 56.5 A3.5 3.5 0 1 ${v<0?0:1} ${x} 63.5 Q${x+(v<0?3:-3)} 60 ${x} 56.5" fill="url(#foil)"/>`;
}).join('');
return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 246" aria-hidden="true">
<defs>
<linearGradient id="foil" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f5dfa0"/><stop offset=".34" stop-color="#a7793e"/><stop offset=".56" stop-color="#efd69a"/><stop offset="1" stop-color="#987044"/></linearGradient>
<radialGradient id="velvet"><stop stop-color="#325448"/><stop offset=".6" stop-color="#19372e"/><stop offset="1" stop-color="#0c211c"/></radialGradient>
<radialGradient id="halo"><stop stop-color="#59745b"/><stop offset="1" stop-color="#1a352c"/></radialGradient>
<pattern id="etch" width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><path d="M0 0 V3" stroke="#6d4e2a" stroke-width=".6"/></pattern>
<pattern id="weave" width="9" height="9" patternUnits="userSpaceOnUse"><path d="M0 4.5 L4.5 0 9 4.5 4.5 9 Z" fill="none" stroke="#a88b53" stroke-width=".45" opacity=".45"/><circle cx="4.5" cy="4.5" r=".7" fill="#c3a66b" opacity=".7"/></pattern>
</defs>
<rect width="150" height="246" rx="5" fill="url(#velvet)"/>
<rect x="5" y="5" width="140" height="236" rx="5" fill="url(#weave)" stroke="url(#foil)" stroke-width="1.6"/>
<rect x="9" y="9" width="132" height="228" rx="4" fill="#19342b" stroke="#d0b574" stroke-width=".7"/>
<g fill="#d1b879" opacity=".85">${flecks}</g>
<g fill="none" stroke="url(#foil)" stroke-width="1.05" stroke-linecap="round" stroke-linejoin="round">
${corners}
<path d="M75 16 C112 33 136 73 136 123 S112 213 75 230 C38 213 14 173 14 123 S38 33 75 16 Z"/>
<path d="M75 22 C110 42 131 78 131 123 S110 204 75 224 C40 204 19 168 19 123 S40 42 75 22 Z" stroke-width=".65"/>
<path d="M75 29 Q63 42 47 43 Q59 46 75 52 Q91 46 103 43 Q87 42 75 29 Z M75 217 Q63 204 47 203 Q59 200 75 194 Q91 200 103 203 Q87 204 75 217 Z"/>
<ellipse cx="75" cy="119" rx="50" ry="49" fill="url(#halo)"/>
<circle cx="75" cy="119" r="45" stroke-dasharray="1 2"/>
<circle cx="75" cy="119" r="41"/>
<g stroke-width=".85">${rays}</g>
<circle cx="75" cy="119" r="28" fill="#17342a"/>
<path d="M78 92 A27 27 0 1 0 98 135 A24 24 0 0 1 78 92 Z" fill="url(#foil)" stroke-width="1.3"/>
<path d="M78 92 A27 27 0 1 0 98 135 A24 24 0 0 1 78 92 Z" fill="url(#etch)" opacity=".75"/>
<path d="M53 118 Q54 136 72 142 M56 115 Q55 130 67 136" stroke="#76552c" stroke-width=".7"/>
<g stroke="none" fill="url(#foil)">${star(86,111,8)}${star(94,122,3)}${star(75,38,5)}${star(75,208,5)}${star(26,119,4)}${star(124,119,4)}</g>
<path d="M34 91 Q42 72 59 72 Q48 79 47 90 M116 91 Q108 72 91 72 Q102 79 103 90 M34 149 Q42 168 59 168 Q48 161 47 150 M116 149 Q108 168 91 168 Q102 161 103 150"/>
<path d="M38 82 Q39 71 48 66 M112 82 Q111 71 102 66 M38 156 Q39 167 48 172 M112 156 Q111 167 102 172"/>
<path d="M43 77 Q34 76 35 69 Q43 69 43 77 M107 77 Q116 76 115 69 Q107 69 107 77 M43 161 Q34 162 35 169 Q43 169 43 161 M107 161 Q116 162 115 169 Q107 169 107 161"/>
</g>
<g fill="none" stroke="#d6bd7e" stroke-width=".7"><path d="M45 60 H105 M45 186 H105" stroke-dasharray="1 3"/></g>
<g stroke="#d5b776" stroke-width=".65">${moons}<g transform="translate(0 126)">${moons}</g></g>
</svg>`;
}
function face(i){return '<svg viewBox="0 0 150 246" aria-hidden="true"><rect width="150" height="246" fill="#d8c497"/><g fill="none" stroke="#685536" stroke-width="1"><rect x="6" y="6" width="138" height="234" rx="4"/><rect x="10" y="10" width="130" height="226" rx="2"/><circle cx="75" cy="112" r="53"/><circle cx="75" cy="112" r="48" stroke-dasharray="1 3"/><g transform="translate(11 48)"><g stroke="#4d402a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+art[i]+'</g></g><path d="M23 171 H127 M37 201 H113"/></g><g fill="#493a25" text-anchor="middle"><text x="75" y="31" font-family="Georgia" font-size="13">'+String(i+1).padStart(2,'0')+'</text><text x="75" y="193" font-family="serif" font-size="18">'+names[i]+'</text><text x="75" y="218" font-family="Georgia" font-size="8" letter-spacing="2">LENORMAND</text></g></svg>'}
$('#astrolabe').innerHTML='<svg viewBox="0 0 440 440" fill="none" stroke="#a58c53" stroke-width=".7"><circle cx="220" cy="220" r="207"/><circle cx="220" cy="220" r="198"/><circle cx="220" cy="220" r="169"/><circle cx="220" cy="220" r="123"/>'+Array.from({length:120},(_,i)=>'<path d="M220 13 V'+(i%5===0?25:18)+'" transform="rotate('+i*3+' 220 220)"/>').join('')+'<path d="M220 51 L366 304 74 304 Z M220 389 L74 136 366 136 Z"/></svg>';
let mode=3, drawn=[], history=[], deck=[], selected=[], picking=false, flipping=false, pickVersion=0;
try{history=JSON.parse(localStorage.getItem('nocturne-history')||'[]')}catch{}
function render(){
let el=$('#cards');el.innerHTML='';
for(let n=0;n<mode;n++){
let b=document.createElement('button');b.className='card'+(drawn[n]!==undefined?' revealed':'');
b.setAttribute('aria-label',drawn[n]!==undefined?names[drawn[n]]:'开始选择牌');
b.innerHTML=drawn[n]!==undefined?face(drawn[n]):back();
b.onclick=()=>{if(!drawn.length&&!picking)beginPick();else if(drawn[n]!==undefined)showCard(drawn[n])};
el.append(b)
}}
function randomBelow(n){
if(globalThis.crypto?.getRandomValues){let v=new Uint32Array(1),limit=Math.floor(4294967296/n)*n;do{crypto.getRandomValues(v)}while(v[0]>=limit);return v[0]%n}
return Math.floor(Math.random()*n)
}
function beginPick(){
if(typeof hideAIReading==='function')hideAIReading();
drawn=[];selected=[];picking=true;deck=Array.from({length:36},(_,i)=>i);
for(let i=deck.length-1;i>0;i--){let j=randomBelow(i+1);[deck[i],deck[j]]=[deck[j],deck[i]]}
$('#result').hidden=true;$('#deck-picker').hidden=false;$('.table').hidden=true;
$('#draw').hidden=true;
const grid=$('#deck-grid');grid.innerHTML='';
grid.style.setProperty('--card-back','url("card-back.svg")');
grid.innerHTML='';
deck.forEach((_,i)=>{
let b=document.createElement('button');b.className='pick-card';b.dataset.index=i;
let col=i%18, row=Math.floor(i/18), mcol=i%12, mrow=Math.floor(i/12);
let t=col/17, mt=mcol/11;
for(const [key,value] of Object.entries({'--t':t,'--row':row,'--angle':(t-.5)*16+'deg','--curve':Math.pow(t-.5,2)*4,'--mt':mt,'--mrow':mrow,'--mangle':(mt-.5)*14+'deg','--mcurve':Math.pow(mt-.5,2)*4,'--delay':i*18+'ms','--layer':i+1})){
b.style.setProperty(key,value)
}
b.innerHTML='<span class="pick-number">'+String(i+1).padStart(2,'0')+'</span><span class="pick-order"></span>';
b.onclick=()=>togglePick(i);grid.append(b)
});
renderSlots();updatePicks();
$('#deck-picker').scrollIntoView({behavior:reducedMotion()?'auto':'smooth',block:'start'});
}
function reducedMotion(){return matchMedia('(prefers-reduced-motion: reduce)').matches}
function renderSlots(){
let slots=$('#pick-slots');slots.innerHTML='';slots.style.setProperty('--slot-back','url("card-back.svg")');
for(let n=0;n<mode;n++){
let b=document.createElement('button');b.className='slot'+(selected[n]!==undefined?' filled':'');
b.dataset.slot=n;b.disabled=selected[n]===undefined||flipping;
b.setAttribute('aria-label',selected[n]!==undefined?'撤回第 '+(n+1)+' 张':'第 '+(n+1)+' 张牌位');
b.innerHTML='<span class="slot-label">'+(mode===3?['一 · 起因','二 · 现状','三 · 发展'][n]:'单张指引')+'</span>';
b.onclick=()=>{if(!flipping){selected.splice(n,1);renderSlots();updatePicks()}};
slots.append(b)
}
}
function togglePick(i){
if(flipping)return;
let at=selected.indexOf(i);
if(at>=0){selected.splice(at,1);renderSlots();updatePicks();return}
if(selected.length>=mode){$('#pick-status').textContent='已选满，请点击上方牌位撤回一张。';return}
let source=$('#deck-grid').querySelector('[data-index="'+i+'"]');
let from=source.getBoundingClientRect(), slotIndex=selected.length;
selected.push(i);renderSlots();updatePicks();
let target=$('#pick-slots').querySelector('[data-slot="'+slotIndex+'"]');
if(!target||reducedMotion()||!Element.prototype.animate)return;
let to=target.getBoundingClientRect(),fly=document.createElement('div');
fly.className='flying-card';fly.style.backgroundImage='url("card-back.svg")';
Object.assign(fly.style,{left:from.left+'px',top:from.top+'px',width:from.width+'px',height:from.height+'px'});
document.body.append(fly);target.classList.add('arriving');
let animation=fly.animate([{transform:'translate(0,0) scale(1) rotate(0deg)'},{transform:'translate('+(to.left-from.left)+'px,'+(to.top-from.top)+'px) scale('+(to.width/from.width)+','+(to.height/from.height)+') rotate(0deg)'}],{duration:520,easing:'cubic-bezier(.2,.75,.25,1)'});
animation.finished.catch(()=>{}).finally(()=>{fly.remove();target.classList.remove('arriving')});
}
function updatePicks(){
document.querySelectorAll('.pick-card').forEach(b=>{
let i=Number(b.dataset.index),order=selected.indexOf(i);
b.classList.toggle('taken',order>=0);b.setAttribute('aria-pressed',String(order>=0));
b.setAttribute('aria-label','第 '+(i+1)+' 张'+(order>=0?'，已选第 '+(order+1)+' 张':''));
});
$('#pick-status').textContent='已选 '+selected.length+' / '+mode+' 张'+(selected.length===mode?'，可以确认翻牌。':'，请继续选择。');
$('#confirm-pick').disabled=selected.length!==mode||flipping
}
async function reveal(){
if(!picking||selected.length!==mode||flipping)return;
flipping=true;const version=pickVersion;
$('#confirm-pick').disabled=true;
let slots=Array.from($('#pick-slots').querySelectorAll('.slot'));
for(let n=0;n<slots.length;n++){
if(version!==pickVersion)return;
let slot=slots[n],id=deck[selected[n]], label=slot.querySelector('.slot-label').textContent;
if(!reducedMotion()&&slot.animate){
let a=slot.animate([{transform:'rotateY(0deg)'},{transform:'rotateY(90deg)'}],{duration:180,easing:'ease-in',fill:'forwards'});
await a.finished.catch(()=>{});if(version!==pickVersion)return;
slot.classList.add('face-up');slot.innerHTML=face(id)+'<span class="slot-label">'+label+'</span>';
a.cancel();
await slot.animate([{transform:'rotateY(-90deg)'},{transform:'rotateY(0deg)'}],{duration:220,easing:'ease-out'}).finished.catch(()=>{});
}else{slot.classList.add('face-up');slot.innerHTML=face(id)+'<span class="slot-label">'+label+'</span>'}
}
if(version!==pickVersion)return;
flipping=false;finishReveal()
}
function finishReveal(){
if(!picking||selected.length!==mode)return;
drawn=selected.map(i=>deck[i]);picking=false;$('#deck-picker').hidden=true;$('.table').hidden=false;$('#draw').hidden=false;
render();let r=$('#result');r.hidden=false;
r.innerHTML='<h2>牌面的启示</h2><p>'+ (mode===3?'按你选牌的先后顺序，依次阅读起因、现状与可能的发展。':'单张牌提供一个观察当下的角度。')+'</p>'+drawn.map((i,n)=>'<div class="reading"><h3>'+ (mode===3?['起因','现状','发展'][n]+' · ':'')+names[i]+' · '+meanings[i][0]+'</h3><p>'+meanings[i][1]+'</p></div>').join('');
if(typeof showAIReading==='function')showAIReading(drawn);
history.unshift({date:new Date().toISOString(),cards:drawn.slice()});history=history.slice(0,50);
try{localStorage.setItem('nocturne-history',JSON.stringify(history))}catch{}
$('#draw').innerHTML='<span>✧</span> 重新占卜 <span>✧</span>';$('#hint').textContent='牌面已揭示，点击牌面可查看单牌详解。';
$('.table').scrollIntoView({behavior:'smooth',block:'center'})
}
function reset(){
if(typeof hideAIReading==='function')hideAIReading();
pickVersion++;flipping=false;drawn=[];selected=[];deck=[];picking=false;$('#deck-picker').hidden=true;$('.table').hidden=false;
$('#result').hidden=true;$('#draw').hidden=false;$('#draw').innerHTML='<span>✧</span> 开始占卜 <span>✧</span>';
$('#hint').textContent='选择牌阵，默念问题，开始后从 36 张背面牌中选牌。';render()
}
$('#draw').onclick=beginPick;$('#confirm-pick').onclick=reveal;$('#cancel-pick').onclick=reset;
document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{mode=Number(b.dataset.mode);document.querySelectorAll('[data-mode]').forEach(x=>x.classList.toggle('selected',x===b));reset()});
const panel=$('#panel');
function openPanel(title,html){$('#panel-title').textContent=title;$('#panel-body').innerHTML=html;if(!panel.open)panel.showModal();panel.scrollTop=0}
function showLibrary(){
openPanel('雷诺曼牌典','<p class="panel-note">共 36 张牌。选择一张，查看它的象征与情境解读。</p><label class="search-label">查找牌名或关键词<input id="card-search" type="search" placeholder="例如：月亮、消息"></label><div class="library-grid" id="library-grid"></div>');
const grid=$('#library-grid');
function fill(q=''){let matches=names.map((n,i)=>i).filter(i=>(names[i]+meanings[i][0]).includes(q.trim()));grid.innerHTML=matches.length?matches.map(i=>'<button class="library-card" data-card="'+i+'"><span class="mini-card">'+face(i)+'</span><span>'+names[i]+'</span><small>'+meanings[i][0]+'</small></button>').join(''):'<p>没有找到对应的牌，请换个关键词。</p>';grid.querySelectorAll('[data-card]').forEach(b=>b.onclick=()=>showCard(Number(b.dataset.card)))}
$('#card-search').oninput=e=>fill(e.target.value);fill();
}
function showCard(i){
let d=cardDetails[i];
openPanel('单牌解读','<button class="back-link" id="back-library">← 返回牌典</button><div class="detail-top"><div class="detail-art">'+face(i)+'</div><div><p class="detail-num">NO. '+String(i+1).padStart(2,'0')+'</p><h3>'+names[i]+'</h3><p>'+meanings[i][0]+'</p></div></div><div class="detail-sections"><h4>核心含义</h4><p>'+meanings[i][1]+'</p><h4>感情情境</h4><p>'+d[0]+'</p><h4>工作与日常</h4><p>'+d[1]+'</p><h4>阅读提示</h4><p>'+d[2]+'</p></div>');
$('#back-library').onclick=showLibrary;
}
function showGuide(){
openPanel('认识雷诺曼',`<div class="guide">
<p>雷诺曼（Lenormand）是一套以日常图像为象征的卡牌占卜系统。常见的「小雷诺曼」牌组共有 36 张，每张牌代表一个具体主题，例如房屋象征家庭与安稳，信象征文字与消息。</p>
<h3>怎样读牌？</h3><p>先想一个清晰的问题，再抽牌。单张牌适合观察一个主题，三张牌可以从左至右串联成一句话。本网站也提供起因、现状、可能发展的简化读法。</p>
<h3>组合示例</h3><p>「骑士 + 信」可以理解为一则正在到来的消息。「花束 + 心」可以提示善意的表达或愉快的情感体验。实际解读会随问题和邻牌改变。</p>
<h3>新手小贴士</h3><p>雷诺曼通常重视相邻牌的组合，一般无需区分正逆位。你可以随时打开牌典查看每张牌的含义。</p>
<p class="panel-note">占卜仅供娱乐与自我探索，无法可靠预测未来。重要决定请依据现实信息与专业意见。</p>
<button class="guide-action" id="guide-library">浏览 36 张牌</button></div>`);
$('#guide-library').onclick=showLibrary;
}
document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{
if(b.dataset.view==='home'){if(panel.open)panel.close();window.scrollTo({top:0,behavior:'smooth'});return}
if(b.dataset.view==='guide'){showGuide();return}
if(b.dataset.view==='library'){showLibrary();return}
openPanel('占卜记录',history.length?history.map(h=>'<div class="entry"><strong>'+h.cards.map(i=>names[i]).join(' · ')+'</strong><p>'+new Date(h.date).toLocaleString('zh-CN')+'</p></div>').join(''):'<p>还没有占卜记录。完成一次抽牌后会保存在此浏览器中。</p>');
});
$('#close').onclick=()=>panel.close();panel.addEventListener('click',e=>{if(e.target===panel){let r=panel.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close()}});
render();

