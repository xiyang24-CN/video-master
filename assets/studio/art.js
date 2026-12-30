const fonts={宋体:'Georgia,"STSong","SimSun",serif',手写:'"KaiTi",cursive',等宽:'Consolas,"Microsoft YaHei",monospace',圆体:'"Trebuchet MS","Microsoft YaHei",sans-serif',几何:'Arial,"Microsoft YaHei",sans-serif',黑体:'Arial,"Microsoft YaHei",sans-serif',细黑:'Arial,"Microsoft YaHei",sans-serif'};
const tones=[null,['#151515','#ffffff','#b0b0b0'],['#111337','#ffffff','#998aff'],['#e7eaef','#212837','#617693'],['#42281d','#ffebcf','#ff9961'],['#d9f1ff','#101e47','#3c68dc']];
function colors(s,p){
  if(!p)return s.colors;
  if(p.palette==='品牌配色')return [s.colors[0],s.colors[1],p.brand];
  return tones[data.options.palette.indexOf(p.palette)]||s.colors;
}
function frame(canvas,s,topic,t,p){
  const C=canvas.getContext('2d'),w=canvas.width/800,h=canvas.height/450;
  C.setTransform(w,0,0,h,0,0);
  const base=p?by(p.layout):s, art=p?by(p.material):s;
  const [bg,ink,a]=colors(s,p), k=art.art, tau=Math.PI*2,level=p?.level||s.level,
    r=t*tau,z=Math.sin(r),u=Math.cos(r),amp=[0,.16,.42,.72,1,1.34][level],
    q=(1-u)*.5, j=+s.id, x=565+amp*z*22,y=220+amp*u*13;
  function rect(x,y,w,h,c){C.fillStyle=c;C.fillRect(x,y,w,h)}
  function dot(x,y,r,c){C.beginPath();C.arc(x,y,r,0,tau);C.fillStyle=c;C.fill()}
  function path(points,c,l=0){C.beginPath();for(const [x,y] of points)C.lineTo(x,y);
    if(l){C.strokeStyle=c;C.lineWidth=l;C.stroke()}else{C.closePath();C.fillStyle=c;C.fill()}}
  function grad(x,y,X,Y,...cols){const g=C.createLinearGradient(x,y,X,Y);cols.forEach((c,i)=>g.addColorStop(i/(cols.length-1),c));return g}
  function glow(x,y,R,c){let g=C.createRadialGradient(x,y,0,x,y,R);g.addColorStop(0,c);g.addColorStop(1,c.slice(0,7)+'00');rect(x-R,y-R,R*2,R*2,g)}
  function ring(x,y,R,c,l=1,start=0,end=tau,ratio=1,rot=0){C.beginPath();C.ellipse(x,y,R,R*ratio,rot,start,end);C.lineWidth=l;C.strokeStyle=c;C.stroke()}
  function text(txt,x,y,size,c,font='黑体',weight=700,max=740){C.fillStyle=c;C.font=weight+' '+size+'px '+fonts[font];C.fillText(txt,x,y,max)}
  const seed=n=>{const a=Math.sin(n*182+j*14)*32802;return a-Math.floor(a)};
  rect(0,0,800,450,bg);
  if(base.art==='swiss'){
    for(let i=0;i<10;i++)rect(40+i*80,34,1,378,ink+'22');
    rect(40,90,720,2,ink);rect(40,376,720,2,ink);
    text(base.id,40,352,140,ink,'黑体',800);text('/ CH',216,350,24,ink,'等宽');
  }
  C.save();
  const cam=p?.camera||'自动编排';
  const scale=1+q*amp*({'FPV 穿越':.35,'发布会特写':.21,'平稳电影':.06,'三维自由运镜':.16,'广告快剪':.08}[cam]||.09);
  C.translate(560+(cam==='广告快剪'?Math.floor(q*3)*18:0),225);
  C.scale(scale,scale);C.rotate(cam==='三维自由运镜'?z*.26:0);C.translate(-560,-225);
  if(k==='glass'){
    glow(x+120,y-170,375,'#4f70ff');glow(x-20,y+80,310,'#8753ff');glow(x+100,y+115,240,a);
    for(let i=0;i<6;i++){
      C.save();C.translate(x-105+i*40+z*i*amp*4,y-i*9);C.rotate(-.48+.07*i+z*.13*amp);
      C.beginPath();C.roundRect(-85,-137,175,274,33);
      C.fillStyle=grad(-80,-120,60,130,'#ffffff99','#ffffff08',a+'55','#ffffff36');C.fill();
      C.strokeStyle=grad(-80,-130,80,130,'#ffffffee','#ffffff11',a);C.lineWidth=2;C.stroke();C.restore();
    }
  }else if(k==='swiss'){
    dot(601+z*30*amp,233,126,a);
    C.save();C.translate(594,222);C.rotate(-.68+z*.4*amp);rect(-18,-181,36,362,ink);C.restore();
  }else if(['horizon','planet','retro','land','film','city'].includes(k)){
    const H=263+z*amp*14;
    glow(x,H-40,315,a+'99');
    if(k==='horizon'||k==='planet'){
      for(let i=0;i<120;i++)dot(seed(i)*800,seed(i+600)*270,seed(i+30)*1.3,ink+'99');
      if(k==='planet'){dot(x,y-65,105,a);dot(x-16,y-75,98,bg);ring(x,y-65,149,ink,2,0,tau,.12,-.3)}
      else{glow(x,H,175,a);glow(x,H,83,'#ffffff');rect(44,H-3,755,4,grad(44,0,800,0,bg,a,'#ffffff',bg));}
      dot(510,2240+H,2240,bg);
      ring(510,2240+H,2240,ink,2);
      for(let i=0;i<13;i++)ring(510,2240+H,2233-i*5,a+'22',1);
    }else if(k==='retro'){
      dot(x,188,113,grad(0,80,0,290,'#fff089',a));
      for(let i=0;i<12;i++)rect(x-122,146+i*13,244,i*.85,bg);
      rect(0,H,800,230,bg);
      for(let i=-14;i<15;i++)path([[x,H],[x+i*122,460]],a+'aa',1.5);
      for(let i=0;i<12;i++)rect(0,H+Math.pow((i+t)/12,3)*200,800,1.5,a);
    }else{
      dot(x,156,68,a);
      for(let n=0;n<5;n++){
        let pts=[[-20,470]];
        for(let i=-2;i<46;i++){
          const X=i*20+n*z*amp*7,Y=210+n*44-Math.cos(i*.22+n*4)*49-seed(i+4*n)*(k==='city'?130:25);
          if(k==='city'){rect(X,Y,20,480,bg);rect(X+5,Y+6,3,8,a);rect(X+10,Y+24,4,4,a+'88')}
          else pts.push([X,Y]);
        }
        if(k!=='city')path([...pts,[880,470]],bg+['79','99','bb','cc','ff'][n]);
      }
      if(k==='film')for(let i=0;i<21;i++){rect(i*40,10,23,12,ink+'55');rect(i*40,428,23,12,ink+'55')}
    }
  }else if(['technical','hud','mandala','tunnel'].includes(k)){
    if(k!=='mandala')for(let i=0;i<25;i++){rect(i*36,0,1,460,ink+'16');rect(0,i*36,800,1,ink+'16')}
    if(k==='tunnel'){
      for(let i=0;i<17;i++){const R=14+Math.pow((i+t)/17,3)*510;C.save();C.translate(x,y);C.rotate(z*.2+i*.1);C.strokeStyle=a;C.lineWidth=1+R/100;C.strokeRect(-R,-R,R*2,R*2);C.restore()}
    }else if(k==='mandala'){
      for(let i=0;i<24;i++)ring(x,y,162,i%2===0?a:ink,3,0,tau,.27,i*tau/24+z*amp*.4);
      dot(x,y,61,bg);ring(x,y,55,ink,4);dot(x,y,28,a)
    }else{
      for(let i=0;i<7;i++){let f=r*(i%2?-1:1)+i;ring(x,y,45+i*19,i%2?a:ink,i%3===1?5:1,f,f+Math.PI*(1+i/8))}
      for(let i=0;i<72;i++){let b=i*tau/72;dot(x+Math.sin(b)*176,y+Math.cos(b)*176,i%6?1:4,a)}
      path([[x-205,y],[x+205,y]],a,1);path([[x,y-195],[x,y+195]],a,1);dot(x,y,7,a);
      if(k==='technical')for(let n=-2;n<=2;n++){rect(x+n*14-5,y-62,10,124*.9,ink)}
    }
  }else if(k==='cube'||k==='pixel'||k==='chart'){
    if(k==='pixel'){
      for(let i=0;i<12;i++)for(let l=0;l<12;l++)if(seed(i+Math.min(l,11-l)*38)>.45)rect(427+l*26,72+i*26+Math.round(z*amp)*23,25,25,(i+l)%5?a:ink);
    }else if(k==='chart'){
      for(let i=0;i<8;i++){let f=(i*.09+.15)*302*(.85+amp*.14*Math.sin(i+r));rect(393+i*44,375-f,31,f,i===7?a:ink+'bb')}
    }else{
      for(let i=0;i<3;i++)for(let l=0;l<3;l++){
        let X=562+(i-l)*65,Y=119+(i+l)*36+amp*Math.sin((i+l)*2+r)*34;
        path([[X-63,Y],[X,Y-35],[X+63,Y],[X,Y+35]],ink);
        path([[X-63,Y],[X,Y+35],[X,Y+93],[X-63,Y+58]],a);
        path([[X+63,Y],[X,Y+35],[X,Y+93],[X+63,Y+58]],grad(X,Y,X+55,Y+55,bg,a))
      }
    }
  }else if(['orb','torus','product','gem','laser'].includes(k)){
    if(k==='product'){
      C.save();C.translate(x,y);C.rotate(.33+z*amp*.26);
      for(let i=0;i<2;i++){
        C.beginPath();C.roundRect(-125+88*i,-130-i*28,166,268,32);C.fillStyle=grad(-135,0,128,0,a,ink,'#fcfcff',a,ink);C.fill();
        C.strokeStyle=bg;C.lineWidth=3;C.stroke();dot(-88+i*88,-85-i*28,18,ink);ring(-88+i*88,-85-i*28,21,'#fafafa',2)
      }C.restore()
    }else if(k==='gem'||k==='laser'){
      const N=k==='gem'?9:3;glow(x,y,183,a+'4a');
      for(let i=0;i<N;i++){
        const point=m=>[x+Math.sin(tau*m/N+amp*z*.38)*177,y-Math.cos(tau*m/N+amp*z*.38)*177];
        const [X,Y]=point(i);
        path([[x,y+19],point(i),point(i+1)],grad(X,Y,x,y+20,i%2?a:ink,bg,a+'66'));
        path([point(i),point(i+1)],a,2);
      }
      if(k==='laser'){path([[280,290],[x,y]],ink,3);for(let i=-2;i<=2;i++)path([[x,y],[835,y+i*53]],[a,'#f276ff',ink,'#ffe174',a][i+2],3)}
    }else if(k==='torus'){
      for(let i=0;i<80;i++)ring(x,y,156,grad(430,y,720,y,ink,bg,a,ink),2.6,0,tau,.28+q*.28,i*.034+z);
    }else{
      for(let i=0;i<3;i++){
        let X=x+Math.cos(r+i*2)*93,Y=y+Math.sin(r+i*2)*84,R=[45,85,125][i];
        let g=C.createRadialGradient(X-R*.4,Y-R*.5,1,X,Y,R);
        g.addColorStop(0,'#ffffff');g.addColorStop(.63,a);g.addColorStop(1,ink);
        dot(X,Y,R,g)
      }
    }
  }else if(['ink','curve','fluid','speed'].includes(k)){
    let n=k==='speed'?41:k==='ink'?13:32;
    for(let i=0;i<n;i++){
      let pts=[];
      for(let l=0;l<=125;l++){
        let X=320+l*4,b=l/16+r+i*.056;
        let Y=225+Math.sin(b)*(k==='curve'?118:83)+Math.sin(l/10-r)*34+(i-n/2)*(k==='ink'?7:4);
        if(k==='speed')Y=90+i*10-l*1.15;
        if(k==='ink')Y+=seed(l+i+Math.floor(t*12))*7;
        pts.push([X,Y])
      }
      if(k==='speed')pts=pts.slice(Math.floor(seed(i)*58+20*z)+21);
      path(pts,grad(300,0,790,0,bg,i%3?a:ink,a),k==='speed'?seed(i)*12:k==='fluid'?5:1.8);
    }
  }else if(k==='network'||k==='cell'){
    const pts=[];
    for(let i=0;i<(k==='cell'?15:70);i++){
      let b=i*2.4+.32*z*amp,R=166*Math.sqrt(i/(k==='cell'?15:70));
      let X=x+R*Math.sin(b),Y=y+Math.cos(b)*R;
      if(k==='cell'){dot(X,Y,35,a+'44');ring(X,Y,34,a,2);dot(X,Y,12,ink+'88')}
      else{for(let [A,B] of pts)if(Math.hypot(X-A,Y-B)<67)path([[X,Y],[A,B]],a+'70',1.3);
        dot(X,Y,3+2*Math.sin(i+r),i%5?a:ink);pts.push([X,Y])}
    }
  }else if(k==='arch'||k==='sun'){
    dot(x,y-28,128,a);rect(x-128,y-28,256,299,k==='arch'?a:bg);
    for(let i=0;i<9;i++)ring(x,y-28,132+i*6,ink+'85',1,Math.PI,2*Math.PI);
    for(let n=0;n<7;n++)rect(x-180+n*54,252+n*13,127,2,ink)
  }else if(k==='letters'){
    C.save();C.translate(388,135+26*z);C.rotate(-.18);
    for(let i=0;i<3;i++)text(['TYPE','MOVE','FORM'][i],0,141*i,144,i===1?a:ink,'黑体',900,410);C.restore();
  }else{
    C.save();C.translate(x,y);C.rotate(z*.34*amp);
    if(k==='confetti'||k==='sticker'){
      let pts=Array.from({length:30},(_,i)=>[Math.sin(i*tau/30)*(i%2?114:172),Math.cos(i*tau/30)*(i%2?114:172)]);
      path(pts,ink);C.scale(.9,.9);path(pts,a);text('!',-26,66,186,ink);
      for(let i=0;i<18;i++)dot(Math.sin(i)*196,Math.cos(i)*179,i%3+3,ink);
    }else{
      rect(-150,-150,157,311,ink);dot(16,-15,151,a);rect(-153,0,160,160,a);
      if(k==='paper')for(let i=0;i<20;i++)rect(-118,i*9-100,seed(i)*147+60,4,bg);
      else{dot(-73,76,51,bg);rect(7,0,153,160,ink)}
    }C.restore()
  }
  C.restore();
  const title=Array.from(topic||'未命名');
  const lines=title.length<=6?[title.join('')]:[title.slice(0,Math.min(6,Math.ceil(title.length/2))).join(''),title.slice(Math.min(6,Math.ceil(title.length/2)),12).join('')+(title.length>12?'…':'')];
  let titleY=base.art==='swiss'?156:lines.length===2?186:225;
  if(['land','film','city','horizon','planet','retro','speed','laser','letters','tunnel'].includes(k))rect(0,0,470,450,grad(0,0,470,0,bg+'99',bg+'00'));
  if(base.art==='swiss'&&k!=='swiss'){
    rect(35,35,355,346,bg+'e5');
    for(let i=0;i<5;i++)rect(40+i*80,36,1,358,ink+'35');
    rect(40,90,344,2,ink);rect(40,376,344,2,ink);
    text(base.id,40,352,140,ink,'黑体',800);text('/ CH',216,350,24,ink,'等宽');
  }
  if(base.group==='知识'){
    rect(29,112,352,174,bg+'ee');rect(29,112,4,174,a);
    text('FIG. '+base.id+'   /   INDEX',48,143,16,ink,'等宽',500)
    titleY=lines.length===2?205:230;
  }
  if(base.group==='电影'||base.group==='东方'){
    titleY=lines.length===2?173:218;
    rect(42,100,33,4,a)
  }
  text('VM   /   '+s.id,39,58,18,ink,'等宽',500);
  text('04 S',699,58,18,ink,'等宽',500);
  const weight=['细黑','宋体','手写'].includes(base.font)?400:800;
  lines.forEach((line,i)=>text(line,(base.group==='知识'?48:37)+amp*(i+1)*q*6,titleY+i*63,base.group==='东方'?48:55,ink,base.font,weight,base.art==='swiss'?346:322));
  if(base.art!=='swiss'){
    rect(41,286,48+amp*q*62,4,a);text('MOTION   STUDY',40,329,16,ink,'等宽',500);
  }
  rect(40,402,720,1,ink+'44');rect(40,401,720*t,3,a);
}
