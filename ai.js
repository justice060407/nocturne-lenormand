(()=>{
const el=id=>document.getElementById(id);
const question=el('ai-question'),prompt=el('ai-prompt'),status=el('ai-status'),answer=el('ai-answer'),send=el('api-send');
let cards=[],request=null,serial=0;
function buildPrompt(){
const q=question.value.trim()||'（请在这里填写你的问题）';
const positions=cards.length===3?['起因','现状','可能的发展']:['单张指引'];
return '请作为熟悉小雷诺曼（Lenormand）的解读助手，用中文帮助我进行娱乐与自我探索。\n\n我的问题：'+q+'\n我依次选出的牌：\n'+cards.map((id,n)=>(n+1)+'. '+positions[n]+'：'+names[id]+'（'+meanings[id][0]+'）').join('\n')+'\n\n请解释每张牌与问题的关系，再结合相邻牌说明整体线索。给出温和、具体且可供反思的建议，说明解读存在不确定性，避免断言未来或代替医疗、法律和财务专业意见。';
}
function refresh(){prompt.value=buildPrompt();status.textContent=''}
window.showAIReading=ids=>{
serial++;if(request)request.abort();request=null;cards=ids.slice();
question.value='';answer.hidden=true;answer.textContent='';send.disabled=false;
el('ai-reading').hidden=false;refresh();
};
window.hideAIReading=()=>{
serial++;if(request)request.abort();request=null;cards=[];
el('ai-reading').hidden=true;answer.hidden=true;answer.textContent='';status.textContent='';
question.value='';prompt.value='';el('api-key').value='';send.disabled=false;
};
question.addEventListener('input',refresh);
el('copy-prompt').onclick=async()=>{
if(!question.value.trim()){status.textContent='请先填写你的问题。';question.focus();return}
try{await navigator.clipboard.writeText(prompt.value);status.textContent='提示词已复制，可以粘贴到你常用的 AI。'}
catch{prompt.closest("details").open=true;prompt.focus();prompt.select();let ok=false;try{ok=document.execCommand('copy')}catch{}
status.textContent=ok?'提示词已复制。':'请复制已选中的提示词文本。'}
};
send.onclick=async()=>{
if(request)return;
if(!question.value.trim()){status.textContent='请先填写你的问题。';question.focus();return}
let url;try{url=new URL(el('api-url').value.trim())}catch{status.textContent='请输入完整的 API 接口地址。';return}
const local=['localhost','127.0.0.1','[::1]'].includes(url.hostname);
if((url.protocol!=='https:'&&!(local&&url.protocol==='http:'))||url.username||url.password){status.textContent='请使用 HTTPS 地址，或本机 HTTP 地址。';return}
const model=el('api-model').value.trim(),key=el('api-key').value.trim();
if(!model||!key){status.textContent='请填写模型名称和 API 密钥。';return}
const controller=new AbortController(),current=++serial;request=controller;send.disabled=true;
status.textContent='正在向 '+url.origin+' 发送请求…';answer.hidden=true;
const timeout=setTimeout(()=>controller.abort(),60000);
try{
const res=await fetch(url.href,{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+key},body:JSON.stringify({model,messages:[{role:'user',content:buildPrompt()}],stream:false}),signal:controller.signal,redirect:'error',credentials:'omit',referrerPolicy:'no-referrer'});
if(!res.ok)throw new Error('接口返回 HTTP '+res.status+'，请检查配置或额度。');
const data=await res.json(),text=data?.choices?.[0]?.message?.content;
if(typeof text!=='string'||!text.trim())throw new Error('接口未返回兼容的文本内容。');
if(current!==serial)return;
answer.textContent=text;answer.hidden=false;status.textContent='AI 解读已完成。';
}catch(e){
if(current!==serial)return;
status.textContent=e.name==='AbortError'?'请求已取消或超时。':e instanceof TypeError?'请求失败，请检查地址、网络和接口的跨域设置。':e.message||'请求失败。';
}finally{clearTimeout(timeout);if(current===serial){request=null;send.disabled=false}}
};
})();

