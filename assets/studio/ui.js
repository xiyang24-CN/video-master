'use strict';
const $=id=>document.getElementById(id),by=id=>data.styles.find(s=>s.id===id);
const ids=['layout','material','level','camera','palette','brand','sound','mode'];
const labels={style:'主风格',layout:'排版',material:'材质',level:'动效等级',camera:'运镜',palette:'配色',sound:'声音',brand:'品牌色',mode:'模式',avoid:'排除风格'};
const levelNames=['','L1 · 极度克制','L2 · 高级简约','L3 · 商业宣传','L4 · 高能动态','L5 · 极致视觉'];
const scenes=Object.keys(data.scenes);
const modeText=['先对比方向，一次选定还没确定的内容。','由 AI 选定方向并继续制作，可随时调整。','先确认风格，再分阶段审分镜、样片和成片。','在下方填写字体、时间曲线和渲染参数。'];
function addOption(el,id,label=id){el.add(new Option(label,id))}
function node(tag,cls,content){const el=document.createElement(tag);el.className=cls;el.textContent=content||'';return el}
function name(id){return id+' '+by(id).name}
function field(k,v){
  if(['style','layout','material'].includes(k))return name(v);
  if(k==='avoid')return v.map(name).join('、')||'无';
  return k==='level'?levelNames[v]:v;
}
for(const [key,values] of Object.entries(data.options))values.forEach(v=>addOption($(key),v,key==='level'?levelNames[v]:v));
addOption($('scene'),'','自动识别场景');
scenes.forEach(v=>addOption($('scene'),v));
['全局',...scenes].forEach(v=>addOption($('scope'),v));
['全部类别',...new Set(data.styles.map(s=>s.group))].forEach(v=>addOption($('category'),v));
for(const key of ['layout','material'])data.styles.forEach(v=>addOption($(key),v.id,name(v.id)));
document.querySelectorAll('.close').forEach(b=>b.onclick=()=>b.closest('dialog').close());
let brief=data.topic, plan, choice, db={revision:0,profiles:{}},connected=false,last=0;
let playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,hold=!playing,stageTime=.23,views=[],exportPlan;
const auth=location.hash.slice(1)||history.state?.vm;
if(data.live)history.replaceState({vm:auth},'',location.pathname);
const popup=(s)=>{$('toast').textContent=s;$('toast').hidden=false;clearTimeout(popup.t);popup.t=setTimeout(()=>$('toast').hidden=true,3500)};
function values(){
  const vals={style:choice};
  for(const id of ids)vals[id]=id==='level'?+$('level').value:$(id).value;
  if(vals.palette!=='品牌配色')delete vals.brand;
  return vals;
}
function update(){
  $('hint').textContent=modeText[data.options.mode.indexOf($('mode').value)];
  $('pro').hidden=$('mode').value!=='专业自定义';
  $('brandLabel').hidden=$('palette').value!=='品牌配色';
  $('mixTitle').textContent='本片设置  ·  '+by(choice).name;
  $('inspectBtn').textContent=$('layout').value!==choice||$('material').value!==choice?'预览混搭效果 ↗':'查看大图与关键帧 ↗';
}
let manualMode=false;
ids.forEach(id=>$(id).onchange=()=>{if(id==='mode')manualMode=true;update()});
function assign(p){
  for(const id of ids)if(p[id]!==undefined)$(id).value=p[id];
  update();
}
function select(id){
  choice=id;
  const pref={...db.profiles['全局'],...db.profiles[plan.scene]};
  assign({layout:id,material:id,level:pref.level||by(id).level});
  for(const v of views){
    const on=v.s.id===id;
    v.box.classList.toggle('selected',on);
    v.btn.textContent=on?'✓  已选 · 查看预览':'选用这个方向';
    v.btn.setAttribute('aria-pressed',on);
  }
}
function drawCards(){
  const container=$('cards'); container.replaceChildren();views=[];
  $('heading').textContent=plan.scene+'  /  同题试片';
  plan.ids.forEach((id,i)=>{
    const s=by(id),box=node('article','card'),cv=node('canvas',''),body=node('div','body');
    cv.width=800;cv.height=450;cv.setAttribute('aria-label',s.name+'动态示意');
    const header=node('div','row'),h=node('h3','',s.name);
    h.prepend(node('span','num',String.fromCharCode(65+i)));
    header.append(h,node('span','tag',i===0?'首选':s.group));
    const sw=node('div','swatch');
    for(const c of s.colors){const b=node('i','');b.style.background=c;b.title=c;sw.append(b)}
    sw.append(node('small','',s.font+' · '+s.material));
    const detail=node('p','',s.motion+'，适合'+s.use+'。');
    const cost=node('div','label');
    for(let text of ['建议 L'+s.level,'制作量'+s.cost,'风格 '+s.id])cost.append(node('span','',text));
    const btn=node('button','choose','选用这个方向');
    box.onclick=()=>{if(id===choice)inspect();else select(id)};
    body.append(header,sw,detail,cost,btn);box.append(cv,body);container.append(box);
    views.push({s,cv,box,btn});frame(cv,s,brief,.24)
  });
}
function apply(next){
  plan=next;drawCards();select(plan.selection.style);assign(plan.selection);
}
function recommend(keepMode=true){
  if(!$('topic').value.trim())return popup('请先输入片名或主题');
  brief=$('topic').value.trim();
  try{apply(direct({...data,topic:brief,scene:$('scene').value,profiles:db.profiles,mode:keepMode&&manualMode?$('mode').value:data.mode,count:+$('count').value,picks:null}))}
  catch(e){popup(e.message)}
}
$('brief').onsubmit=e=>{e.preventDefault();recommend()};
$('reset').onclick=()=>{select(choice);$('palette').value='跟随风格';$('camera').value='自动编排';update()};
function gallery(){
  const key=$('filter').value.trim().toLowerCase(),group=$('category').value;
  $('gallery').replaceChildren();
  for(const s of data.styles){
    if(group!=='全部类别'&&group!==s.group||![s.name,s.id,s.use,s.material,s.group].some(v=>v.toLowerCase().includes(key)))continue;
    const b=node('button',''),c=node('canvas','');c.width=400;c.height=225;
    frame(c,s,brief,.21);b.append(c,node('b','',name(s.id)));
    b.onclick=()=>{
      if(!plan.ids.includes(s.id)){
        if(plan.ids.length>=5)plan.ids.pop();
        plan.ids.push(s.id);drawCards()
      }
      select(s.id);$('browse').close();inspect()
    };$('gallery').append(b)
  }
  if(!$('gallery').children.length)$('gallery').textContent='未找到匹配的风格';
}
$('library').onclick=()=>{gallery();$('browse').showModal()};
$('category').onchange=gallery;$('filter').oninput=gallery;
function details(p){
  const l=by(p.layout),m=by(p.material),s=by(p.style);
  return ['版式与字体 · '+l.layout+'，'+l.font,'材质与运动 · '+m.material+'，'+m.motion,
    '颜色 · '+colors(s,p).join(' / '),'转场 · '+m.transition+'，避免'+m.avoid+'。','适用 · '+s.use+'，预计制作量'+s.cost+'。'].join('\n')
}
function inspect(){
  const p=values();$('look').textContent=by(choice).name+' · '+levelNames[p.level];
  $('explain').textContent=details(p);$('inspect').showModal();showStage();
}
$('inspectBtn').onclick=inspect;
function showStage(){
  $('scrub').value=Math.floor(stageTime*4000);
  frame($('stage'),by(choice),brief,stageTime,values());
  $('hold').textContent=hold?'播放':'定格'
}
$('scrub').oninput=()=>{hold=true;stageTime=+$('scrub').value/4000;showStage()};
$('hold').onclick=()=>{hold=!hold;showStage()};
function playState(){$('pause').textContent=playing?'暂停预览':'播放预览'}
$('pause').onclick=()=>{playing=!playing;hold=!playing;playState()};
function animate(ms){
  if(ms-last>40){
    const dt=Math.min(ms-last,120)/4000;last=ms;
    if($('inspect').open){if(!hold){stageTime=(stageTime+dt)%1;showStage()}}
    else if(playing&&!document.querySelector('dialog[open]'))for(const v of views)frame(v.cv,v.s,brief,(ms%4000)/4000);
  }
  requestAnimationFrame(animate)
}
function download(url,filename){const a=node('a','');a.href=url;a.download=filename;a.click()}
$('still').onclick=()=>download($('stage').toDataURL(),'vm-'+choice+'-frame.png');
$('confirmPlan').onclick=()=>{
  if(brief!==$('topic').value.trim())return popup('主题已更改，请先点「推荐风格」刷新试片');
  const p=values();
  const summary=['本片《'+brief+'》','场景 · '+plan.scene+'    画幅 · '+$('ratio').value+'    帧率 · '+$('fps').value,
    ...Object.entries(p).map(([k,v])=>labels[k]+' · '+field(k,v)),details(p)];
  if(!$('pro').hidden)summary.push('本片参数 · '+$('custom').value);
  $('summary').value=summary.join('\n');
  exportPlan={version:2,topic:brief,scene:plan.scene,ratio:$('ratio').value,fps:$('fps').value,selection:p,summary:$('summary').value};
  $('copyMsg').textContent='';$('plan').showModal()
};
$('copy').onclick=async()=>{
  try{await navigator.clipboard.writeText($('summary').value);$('copyMsg').textContent='已复制本片方案'}
  catch{$('summary').select();$('copyMsg').textContent='按 Ctrl+C 复制已选中的方案'}
};
$('export').onclick=()=>download('data:application/json;charset=utf-8,'+encodeURIComponent(JSON.stringify(exportPlan,null,2)),'video-master-plan.json');
async function api(body){
  const res=await fetch('/prefs',{method:'POST',headers:{'Content-Type':'application/json','X-VM-Key':auth},body:JSON.stringify(body)});
  if(res.status===403)throw Error('请通过 D 盘启动器重新打开选片室');
  const state=await res.json();if(!res.ok)throw Error(state.error);
  db=state;connected=true;
}
function memory(){
  const current=db.profiles[$('scope').value]||{};
  $('existing').textContent=Object.entries(current).map(([k,v])=>labels[k]+' · '+field(k,v)).join('\n')||'此范围还没有长期偏好。';
  $('restore').disabled=$('forget').disabled=!Object.keys(current).length;
  $('checks').replaceChildren();$('avoid').value=(current.avoid||[]).join(',');
  for(const [k,v] of [...Object.entries(values()),['avoid',[]]]){
    const l=node('label',''),c=node('input','');c.type='checkbox';c.value=k;
    c.checked=['style','level'].includes(k);l.append(c,node('span','',labels[k]+(k==='avoid'?'':' · '+field(k,v))));
    $('checks').append(l)
  }
}
$('remember').onclick=async()=>{
  $('memMsg').textContent='';$('scope').value=plan.scene;
  if(data.live)try{await api({action:'show'})}catch(e){connected=false;$('memMsg').textContent=e.message}
  $('privacy').textContent=connected?'保存在本机，当前项目优先，场景偏好其次，全局偏好最后。请先选择保存范围。':'当前页面不能直接写入偏好。请双击 Video Master 2.0.cmd 打开本机选片室，或把本片方案交给 AI，明确说明想长期保存的字段和场景。';
  $('memFields').hidden=!connected;memory();$('memory').showModal();
};
$('scope').onchange=()=>{memory();$('memMsg').textContent=''};
$('avoid').oninput=()=>{$('checks').querySelector('[value="avoid"]').checked=true};
$('restore').onclick=()=>{
  let p=db.profiles[$('scope').value];if(p.style){
    if(!plan.ids.includes(p.style)){if(plan.ids.length>=5)plan.ids.pop();plan.ids.push(p.style);drawCards()}
    select(p.style)
  }
  assign(p);$('memory').close();
};
async function save(action){
  const scope=$('scope').value,vals=values(),obj={};
  if(action==='set'){
    for(const el of $('checks').querySelectorAll('input:checked')){
      const k=el.value;obj[k]=k==='avoid'?$('avoid').value.split(/[,，\s]+/).filter(Boolean).map(n=>n.padStart(2,'0')):vals[k];
    }
    if(!Object.keys(obj).length){$('memMsg').textContent='请至少选择一项';return}
  }
  if(!confirm((action==='clear'?'清空此范围的全部长期偏好':'长期保存所选偏好')+'（'+scope+'）？'))return;
  try{
    await api({action,values:obj,scope,revision:db.revision,confirm:true});memory();
    $('memMsg').textContent=action==='clear'?'此范围已清空':'已保存到本机。下次推荐时生效。'
  }catch(e){$('memMsg').textContent=e.message}
}
$('save').onclick=()=>save('set');$('forget').onclick=()=>save('clear');
async function start(){
  $('topic').value=brief;$('scene').value=data.scene||'';$('count').value=data.initial?.ids.length||data.count||3;
  if(data.live)try{await api({action:'show'})}catch(e){popup('无法读取长期偏好，请重新启动本机选片室')}
  $('state').textContent=connected?'本机 · 偏好已连接':'离线选片页';
  if(data.initial)apply(data.initial);else recommend(false);
  playState();requestAnimationFrame(animate)
}
start();
