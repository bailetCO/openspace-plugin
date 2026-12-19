/* ---------- la course folle ---------- */
let FX=[],lastRace=-30;const STARG=new THREE.OctahedronGeometry(.07,0),STARM=new THREE.MeshBasicMaterial({color:0xffd23f});
function burst(p){for(let i=0;i<9;i++){const m=new THREE.Mesh(STARG,STARM);m.position.copy(p);scene.add(m);const a=i/9*Math.PI*2;FX.push({m,v:V(Math.cos(a)*2.2,2+rnd()*1.5,Math.sin(a)*2.2),t:0,life:.9})}}
function say(o,txt,dur){o.bub.textContent=txt;o.tag.classList.add('talk');o.talkUntil=clock+dur}
function startRace(k){const l=todoList(k).map(a=>A.get(a.id)).filter(o=>o&&!o.race);if(l.length<2)return false;
  const pair=l.length>=3?l.slice(1,3):l.slice(0,2);const lp=ZONES[k].ext.loop;
  pair.forEach((o,i)=>{releaseChat(o);o.race={dir:i?1:-1,ph:'run',t:0,partner:pair[1-i]};o.mode='race';o.path=[];
    let bi=0,bd=1e9;lp.forEach((p,j)=>{const d=p.distanceTo(o.ch.g.position);if(d<bd){bd=d;bi=j}});o.li=bi;route(o,ZONES[k+'_out'],lp[bi])});
  feed(`Course folle autour de ${RN[k]} : « ${pair[0].a.s} » et « ${pair[1].a.s} » partent chacun dans un sens…`);lastRace=clock;return true}
function endRace(o){o.race=null;o.mode=null;o.key=null;o.ch.stars&&(o.ch.stars.visible=false)}
function raceTick(o,dt){const R3=o.race;R3.t+=dt;const g=o.ch.g;
  if(R3.ph==='run'){if(!o.path.length){const lp=ZONES[o.a.r].ext.loop;o.li=(o.li+R3.dir+lp.length)%lp.length;route(o,o.zone,lp[o.li])}
    stepChar(o,dt,6.2,R3.partner.ch.g);const pr=R3.partner;
    if(pr.race&&pr.race.ph==='run'&&g.position.distanceTo(pr.ch.g.position)<.72){[o,pr].forEach(q=>{q.race.ph='fall';q.race.t=0;q.path=[];const other=q===o?pr:o;v.copy(other.ch.g.position).sub(q.ch.g.position);q.ch.g.rotation.y=Math.atan2(v.x,v.z);
        const back=V(-v.x,0,-v.z).normalize().multiplyScalar(.3);const np=q.ch.g.position.clone().add(back);if(!blocked(np.x,np.z))q.ch.g.position.copy(np);say(q,'Bam !',1)});
      const mid=g.position.clone().lerp(pr.ch.g.position,.5);mid.y=1.1;burst(mid);feed(`Bam ! « ${o.a.s} » et « ${pr.a.s} » se sont rentrés dedans… et en rient.`)}
    if(R3.t>30){endRace(o);sync()}return'race'}
  if(R3.ph==='fall'){if(R3.t>.45){R3.ph='down';R3.t=0}return'fall'}
  if(R3.ph==='down'){if(R3.t>1.5){R3.ph='up';R3.t=0}return'down'}
  if(R3.ph==='up'){if(R3.t>.6){R3.ph='laugh';R3.t=0;say(o,'Ha ha ha !',2.6)}return'up'}
  if(R3.ph==='laugh'){if(R3.t>2.6){endRace(o);sync()}return'laugh'}}
function starsOn(ch,on,t){if(!ch.stars){const s=new THREE.Group();for(let i=0;i<3;i++){const m=new THREE.Mesh(STARG,STARM);s.add(m)}ch.head.add(s);s.position.y=.38;ch.stars=s}
  ch.stars.visible=on;if(on)ch.stars.children.forEach((m,i)=>{const a=t*6+i*2.1;m.position.set(Math.cos(a)*.3,Math.sin(t*9+i)*.04,Math.sin(a)*.3);m.rotation.y=t*5})}

