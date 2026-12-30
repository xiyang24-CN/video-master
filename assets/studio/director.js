function direct(cfg){
  const {styles,scenes,options,topic}=cfg;
  const lower=topic.toLowerCase(),has=s=>lower.includes(s.toLowerCase());
  const score=tag=>tag.split(' ').reduce((n,w)=>n+(w==='ai'||w==='app'?new RegExp('\\b'+w+'\\b').test(lower):has(w)?Math.min(w.length,3):0),0);
  const ranked=Object.keys(scenes).filter(k=>k!=='综合').sort((a,b)=>score(scenes[b][0])-score(scenes[a][0]));
  const scene=cfg.scene||(score(scenes[ranked[0]][0])?ranked[0]:'综合');
  const pref={...cfg.profiles?.['全局'],...cfg.profiles?.[scene]};
  const negatives=new Set();
  const explicit=styles.filter(s=>{
    if(!has(s.name))return false;
    if(/(不要|避免|排除|不想用|不用)\s*$/.test(lower.slice(0,lower.indexOf(s.name)))){negatives.add(s.id);return false}
    return true
  }).map(s=>s.id);
  for(const [key,id] of Object.entries({'瑞士':'16','苹果式':'22','黑金':'23','水墨':'50','激光':'28','极光':'10','科技感':'10','医学':'55','算法':'58','数学':'54','数据':'56','汽车':'25','美妆':'27','珠宝':'26','运动':'66','像素':'13','茶文化':'52'})){
    if(has(key)&&!explicit.includes(id)&&!negatives.has(id)&&!pref.avoid?.includes(id))explicit.push(id);
  }
  const priorities=scenes[scene][1].split(' ');
  const used=explicit.slice(0,2);
  const queue=[...used,pref.style,...priorities,...styles.map(s=>s.id)];
  const ids=cfg.picks?.length?cfg.picks:[...new Set(queue.filter(i=>i&&!negatives.has(i)&&(used.includes(i)||!pref.avoid?.includes(i))))].slice(0,cfg.count||3);
  if(!ids.length)throw Error('当前范围排除了全部风格，请调整偏好。');
  const chosen=styles.find(s=>s.id===ids[0]);
  const level=Number(lower.match(/\bl([1-5])\b/)?.[1]||lower.match(/l([1-5])/i)?.[1])||pref.level||chosen.level;
  const useMix=!explicit.length&&!cfg.picks?.length;
  const selection={style:chosen.id,layout:useMix&&!negatives.has(pref.layout)&&!pref.avoid?.includes(pref.layout)&&pref.layout||chosen.id,material:useMix&&!negatives.has(pref.material)&&!pref.avoid?.includes(pref.material)&&pref.material||chosen.id,
    level,mode:cfg.mode||pref.mode||options.mode[0],palette:pref.palette||options.palette[0],
    brand:pref.brand||'#3568ee',sound:/无声|静音/.test(topic)?options.sound[1]:pref.sound||options.sound[0],
    camera:pref.camera||options.camera[0]};
  return {scene,ids,selection};
}
if(typeof module!=='undefined'&&module.exports){
  const fs=require('node:fs');
  process.stdout.write(JSON.stringify(direct(JSON.parse(fs.readFileSync(0,'utf8')))));
}
