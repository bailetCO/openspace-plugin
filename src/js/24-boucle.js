/* boucle */
const clk=new THREE.Clock(),v=V(0,0,0),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const C1=new THREE.Color(),C2=new THREE.Color();
const stars=(()=>{const g=new THREE.BufferGeometry(),n=500,p=new Float32Array(n*3);for(let i=0;i<n;i++){const a=rnd()*6.3,b=rnd()*1.3,r=280;p[i*3]=Math.cos(a)*Math.cos(b)*r;p[i*3+1]=Math.sin(b)*r*.6+20;p[i*3+2]=Math.sin(a)*Math.cos(b)*r}g.setAttribute('position',new THREE.BufferAttribute(p,3));const m=new THREE.PointsMaterial({color:0xffffff,size:1.4,transparent:true,opacity:0});const s=new THREE.Points(g,m);scene.add(s);return m})();
function nightTarget(){if(LIGHT==='jour')return 0;if(LIGHT==='nuit')return 1;const d=new Date(),h=d.getHours()+d.getMinutes()/60;return h<6.5||h>=21.5?1:h<8?(8-h)/1.5:h>20?(h-20)/1.5:0}
function moveAlong(g,path,dt,speed){const tg=path[0];v.copy(tg).sub(g.position);v.y=0;const L=v.length();if(L<.07){g.position.x=tg.x;g.position.z=tg.z;path.shift();return true}const sp=Math.min(L,dt*speed);v.normalize();g.position.addScaledVector(v,sp);g.rotation.y=Math.atan2(v.x,v.z);return false}
function poseIt(ch,P,ph,race){ch.pg.rotation.set(0,0,0);ch.pg.position.set(0,0,0);ch.legs[0].rotation.set(0,0,0);ch.legs[1].rotation.set(0,0,0);ch.tor.position.y=.46;ch.tor.rotation.set(0,0,0);ch.arms[0].rotation.set(0,0,0);ch.arms[1].rotation.set(0,0,0);ch.head.rotation.set(0,0,0);
  ch.cup.visible=ch.note.visible=ch.pad.visible=ch.rod.visible=ch.clip.visible=false;if(reduce&&P!=='sit'&&P!=='lie'&&P!=='fish')return;
  if(P==='walk'||P==='jog'){const f=P==='jog'?15:10,amp=P==='jog'?.8:.55,s=Math.sin(ph*f);ch.arms[0].rotation.x=s*amp;ch.arms[1].rotation.x=-s*amp;ch.legs[0].rotation.x=-s*amp*.8;ch.legs[1].rotation.x=s*amp*.8;ch.pg.position.y=Math.abs(Math.cos(ph*f))*(P==='jog'?.07:.03);if(P==='jog'){ch.tor.rotation.x=.15;ch.arms[0].rotation.z=-.2;ch.arms[1].rotation.z=.2;ch.note.visible=true}}
  else if(P==='type'){ch.arms[0].rotation.x=-1.1+Math.sin(ph*14)*.15;ch.arms[1].rotation.x=-1.1+Math.cos(ph*13)*.15;ch.head.rotation.x=.1}
  else if(P==='hand'){ch.arms[1].rotation.z=2.75+Math.sin(ph*5)*.2;ch.pg.position.y=Math.max(0,Math.sin(ph*4))*.05}
  else if(P==='present'){ch.arms[1].rotation.x=-2.1+Math.sin(ph*2)*.25;ch.arms[0].rotation.x=-.9;ch.note.visible=true;ch.head.rotation.y=Math.sin(ph*.7)*.4}
  else if(P==='chat'){ch.arms[0].rotation.x=-.6+Math.sin(ph*3)*.35;ch.arms[1].rotation.x=-.4+Math.cos(ph*2.5)*.4;ch.head.rotation.x=Math.sin(ph*4)*.08}
  else if(P==='paper'){ch.arms[0].rotation.x=-1.1;ch.note.visible=true}
  else if(P==='cup'){ch.arms[1].rotation.x=-1.6+Math.sin(ph*.9)*.35;ch.cup.visible=true}
  else if(P==='pong'){ch.arms[1].rotation.x=-.9;ch.arms[1].rotation.z=.4+Math.sin(ph*5)*.6;ch.pad.visible=true;ch.pg.position.y=Math.abs(Math.sin(ph*5))*.04}
  else if(P==='clip'){ch.arms[0].rotation.x=-1.1;ch.arms[1].rotation.x=-1+Math.sin(ph*12)*.12;ch.clip.visible=true;ch.head.rotation.x=.25}
  else if(P==='hammer'){ch.arms[1].rotation.x=-2.3+Math.abs(Math.sin(ph*6))*1.4;ch.arms[0].rotation.x=-.8;ch.head.rotation.x=.25;ch.tor.rotation.x=.08}
  else if(P==='carry'){ch.arms[0].rotation.x=ch.arms[1].rotation.x=-1.25;ch.pg.position.y=Math.abs(Math.sin(ph*3))*.02}
  else if(P==='paint'){ch.arms[1].rotation.x=-1.7+Math.sin(ph*3)*.45;ch.arms[1].rotation.z=Math.sin(ph*1.6)*.35;ch.head.rotation.x=-.1}
  if(P==='sit'){ch.legs[0].rotation.x=ch.legs[1].rotation.x=-1.45;ch.pg.position.z=-.08}
  if(P==='fish'){ch.pg.position.y=-.1;ch.pg.position.z=-.05;ch.arms[1].rotation.x=-1.2+Math.sin(ph*.8)*.06;ch.rod.visible=true;ch.legs[0].rotation.x=-.3;ch.legs[1].rotation.x=-.2}
  if(P==='lie'){ch.pg.rotation.x=-Math.PI/2;ch.pg.position.z=.75;ch.legs[0].rotation.x=0}
  if(P==='sprint'){const s=Math.sin(ph*20);ch.arms[0].rotation.x=s*1.1;ch.arms[1].rotation.x=-s*1.1;ch.legs[0].rotation.x=-s;ch.legs[1].rotation.x=s;ch.tor.rotation.x=.3;ch.pg.position.y=Math.abs(Math.cos(ph*20))*.1;ch.note.visible=true}
  if(P==='fall'||P==='down'||P==='up'){const k=P==='fall'?Math.min(1,race.t/.45):P==='down'?1:1-Math.min(1,race.t/.6),e=1-(1-k)**3;
    ch.pg.rotation.x=-1.45*e;ch.pg.position.y=(P==='fall'?Math.sin(k*Math.PI)*.3:0)+.16*e;ch.arms[0].rotation.z=-1.4*e;ch.arms[1].rotation.z=1.4*e;ch.legs[0].rotation.x=-.5*e;ch.legs[1].rotation.x=-.2*e;
    if(P==='down'){ch.head.rotation.y=Math.sin(ph*3)*.3;ch.legs[0].rotation.x=-.5+Math.sin(ph*4)*.15}}
  if(P==='laugh'){ch.arms[0].rotation.set(-.8,0,.55);ch.arms[1].rotation.set(-.8,0,-.55);ch.tor.rotation.z=Math.sin(ph*24)*.07;ch.head.rotation.x=-.35+Math.sin(ph*18)*.06;ch.pg.position.y=Math.abs(Math.sin(ph*12))*.05}}
function tick(){const dt=Math.min(clk.getDelta(),.05);clock+=dt;const t=clock;
  if(t-lastLife>3.2){lastLife=t;life()}if(tour&&clock>tour.at)nextShot();if(Math.floor(t)%20===0&&Math.floor(t-dt)%20!==0)drawScreen();
  BODIES=[...A.values()].map(o=>o.ch.g);if(REG)BODIES.push(REG.ch.g);if(me&&me.g.visible)BODIES.push(me.g);
  for(const o of A.values()){const g=o.ch.g,ph=t+o.ph;let P;
    if(o.talkUntil&&o.talkUntil<clock){o.tag.classList.remove('talk');o.talkUntil=0}
    if(o.race){const r=raceTick(o,dt);P=r==='race'?'sprint':r;}
    else if(o.path.length){const arrived=stepChar(o,dt,(o.rush>clock?2.2:1)*(o.mode==='wander'?3.4:2.7));P=o.mode==='wander'||o.rush>clock?'jog':'walk';
      if(arrived&&!o.path.length){if(o.mode==='wander'){if(o.chatAt){o.chatUntil=clock+4.5;g.rotation.y=o.chatAt.s.r}}else if(o.target){g.rotation.y=o.target.spot.r}}}
    else if(o.mode==='wander'){const e=ZONES[o.a.r].ext;
      if(o.chatAt&&o.chatUntil>clock)P='chat';
      else{if(o.chatAt)releaseChat(o);
        const stand=todoList(o.a.r)[0];const fi=e.busy.indexOf(null);
        if(stand&&fi>=0&&rnd()<.3&&clock-(o.lastChat||-99)>12){o.chatAt={i:fi,s:e.chat[fi]};e.busy[fi]=o.a.id;o.lastChat=clock;route(o,o.zone,e.chat[fi].p);feed(`« ${o.a.s} » s'arrête au tableau ${RN[o.a.r]} pour échanger avec « ${stand.s} ».`)}
        else{o.li=(o.li+1)%e.loop.length;route(o,o.zone,e.loop[o.li])}P='jog'}}
    else P=o.target?o.target.spot.pose:'stand';
    if(P==='present'){const ch=[...A.values()].find(x=>x.chatAt&&x.a.r===o.a.r&&x.chatUntil>clock);if(ch){v.copy(ch.ch.g.position).sub(g.position);o.ch.head.rotation.y=0}}
    poseIt(o.ch,P,ph,o.race);if(P==='lie'&&o.target)o.ch.pg.position.y=o.target.spot.h||.6;o.pose=P;starsOn(o.ch,P==='down'||(P==='up'&&o.race&&o.race.t<.3),t);
    const sc=o.a.st==='work'||o.a.st==='review';const z=ZONES[o.a.r];if(z&&z.item.sc){const i=AG.filter(x=>x.r===o.a.r).indexOf(o.a);const m=z.item.sc[i];if(m)m.material.color.setHex(sc&&!o.path.length&&o.zone===z?(Math.sin(ph*8)>.9?0x9ff0ff:0x7fe3ff):0x1c2030)}}
  // ping-pong
  const L=ZONES.lounge;if(L&&L.item.ball){const b=L.item.ball;if(PONG&&PONG.pl.every(o=>!o.path.length&&o.act&&o.act.kind==='pong')){b.visible=true;const k=(t*1.1)%2,u=k<1?k:2-k;b.position.set(-1.3+u*2.6,.85+Math.sin(u*Math.PI)*.45,Math.sin(t*1.7)*.25)}else b.visible=false}
  // régisseur
  if(REG){const g=REG.ch.g;let P='stand';if(REG.path.length){stepChar(REG,dt,REG.fast?5:2.4);P=REG.fast?'jog':'walk';if(!REG.path.length&&REG.face){v.copy(REG.face).sub(g.position);g.rotation.y=Math.atan2(v.x,v.z)}}else{regStep(dt);P=REG.visit?'hand':REG.wait>0?'clip':'walk'}poseIt(REG.ch,P,t);if(P==='jog')REG.ch.note.visible=false}
  meTick(dt,t);
  ANIM.forEach(f=>f(t,dt));
  FX=FX.filter(f=>{f.t+=dt;f.v.y-=6*dt;f.m.position.addScaledVector(f.v,dt);f.m.rotation.y+=dt*8;f.m.scale.setScalar(Math.max(.01,1-f.t/f.life));if(f.t>=f.life){scene.remove(f.m);return false}return true});
  // jour et nuit
  NIGHT+=(nightTarget()-NIGHT)*(1-Math.exp(-dt*1.8));C1.setHex(SKY[0]).lerp(C2.setHex(SKY[1]),NIGHT);scene.background=C1.clone();scene.fog=new THREE.Fog(C1.getHex(),BOUNDS*2.2,BOUNDS*4.5);
  hemi.intensity=(.55-.27*NIGHT)*LK[SV].h;GLOWS.forEach(m=>m.opacity=NIGHT*.85);hemi.color.setHex(0xfff3e0).lerp(C2.setHex(0x8fa3ff),NIGHT);sun.intensity=(.62-.42*NIGHT)*LK[SV].s;sun.color.setHex(0xfff0dc).lerp(C2.setHex(0x9fb4ff),NIGHT);
  LAMP.color.setHex(0xf3eee0).lerp(C2.setHex(0xffc94d),NIGHT);GLASS.color.setHex(0xbfe6ff).lerp(C2.setHex(0xffd98a),NIGHT);GLASS.opacity=.35+NIGHT*.3;stars.opacity=NIGHT;
  // caméra
  if(C.tw){const w=C.tw,u=Math.min(1,(performance.now()-w.t0)/w.dur),e=u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2,e2=Math.min(1,Math.max(0,(u-.15)/.85)),ey=e2<.5?4*e2*e2*e2:1-Math.pow(-2*e2+2,3)/2;if(w.track&&me)w.to.f.set(me.g.position.x,0,me.g.position.z);C.focus.lerpVectors(w.from.f,w.to.f,e);C.dist=w.from.d+(w.to.d-w.from.d)*e;C.yaw=w.from.y+(w.to.y-w.from.y)*ey;C.pitch=w.from.p+(w.to.p-w.from.p)*e;if(u>=1){C.want.copy(w.to.f);C.wd=w.to.d;C.wy=w.to.y;C.wp=w.to.p;C.tw=null}}
  else{const k=1-Math.exp(-dt*3.6),k2=1-Math.exp(-dt*4.8);C.focus.lerp(C.want,k);C.dist+=(C.wd-C.dist)*k;C.yaw+=(C.wy-C.yaw)*k2;C.pitch+=(C.wp-C.pitch)*k2}
  const cp=Math.cos(C.pitch);cam.position.set(C.focus.x+Math.sin(C.yaw)*C.dist*cp,C.focus.y+C.dist*Math.sin(C.pitch),C.focus.z+Math.cos(C.yaw)*C.dist*cp);cam.lookAt(C.focus.x,C.focus.y+.5,C.focus.z);
  R.render(scene,cam);
  const W=cv.clientWidth,H=cv.clientHeight,near=C.dist<20;
  const put=(tag,g,top,show)=>{v.copy(g.position);v.y+=top;v.project(cam);if(v.z>1||Math.abs(v.x)>1.2||Math.abs(v.y)>1.2){tag.style.display='none';return}tag.style.display='';tag.style.transform=`translate(${(v.x+1)/2*W}px,${(1-v.y)/2*H}px) translate(-50%,-100%)`;tag.classList.toggle('show',show)};
  for(const o of A.values())put(o.tag,o.ch.g,o.ch.top+(o.pose==='lie'?-.2+(o.target&&o.target.spot.h||0):.2),o.a.id===hov||(near&&o.ch.g.position.distanceTo(C.focus)<6));
  if(REG)put(REG.tag,REG.ch.g,REG.ch.top+.2,hov==='REG'||near);
  if(me&&meTag)put(meTag,me.g,me.top+.2,true);
  requestAnimationFrame(tick)}

