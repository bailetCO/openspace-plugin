/* toi : clavier, toucher, place */
const ME={path:[],final:null,ch:null};let follow=false,kbd=true;const keys=new Set();
const KM={ArrowUp:[0,1],KeyW:[0,1],ArrowDown:[0,-1],KeyS:[0,-1],ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0]};
function keyDir(){let f=0,r=0;for(const k of keys){const m=KM[k];if(m){r+=m[0];f+=m[1]}}if(!f&&!r)return null;const sy=Math.sin(C.yaw),cy=Math.cos(C.yaw),x=-sy*f+cy*r,z=-cy*f-sy*r,l=Math.hypot(x,z);return{x:x/l,z:z/l}}
function nearMe(){let b=null,bd=2.6;for(const o of A.values()){const d=o.ch.g.position.distanceTo(me.g.position);if(d<bd){bd=d;b=o}}return b}
addEventListener('pointerdown',e=>{kbd=stage.contains(e.target)},true);
addEventListener('keydown',e=>{if(e.key==='Escape'){close();$('list').classList.remove('on');return}const tg=e.target;if(!kbd||/INPUT|TEXTAREA|SELECT/.test(tg.tagName))return;
  if(KM[e.code]){keys.add(e.code);e.preventDefault();stopTour()}else if(e.code.startsWith('Shift'))keys.add(e.code);else if(e.code==='KeyE'){const n=nearMe();if(n){e.preventDefault();select(n.a.id)}}});
addEventListener('keyup',e=>keys.delete(e.code));addEventListener('blur',()=>keys.clear());
function meTick(dt,t){if(!me)return;const kd=keyDir();let P='stand';
  if(kd){ME.path=[];ME.home=false;const run=keys.has('ShiftLeft')||keys.has('ShiftRight'),sp=dt*(run?7:4),p=me.g.position;let nx=p.x+kd.x*sp,nz=p.z+kd.z*sp;
    for(const b of BODIES){if(b===me.g)continue;const dx=nx-b.position.x,dz=nz-b.position.z,d=Math.hypot(dx,dz);if(d<.6&&d>1e-4){nx+=dx/d*(.6-d);nz+=dz/d*(.6-d)}}
    if(!blocked(p.x,p.z)&&blocked(nx,nz)){if(!blocked(nx,p.z))nz=p.z;else if(!blocked(p.x,nz))nx=p.x;else{nx=p.x;nz=p.z}}
    p.x=nx;p.z=nz;me.g.rotation.y=Math.atan2(kd.x,kd.z);P=run?'jog':'walk';follow=true}
  else if(ME.path.length){stepChar(ME,dt,4.2);P='walk';if(!ME.path.length&&ME.home){me.g.rotation.y=PLAZA.meR;ME.home=false}}
  poseIt(me,P,t);if(P==='stand')me.arms[1].rotation.x=Math.sin(t*1.3)*.1;
  if(follow&&(kd||ME.path.length)){C.want.copy(me.g.position);if(C.wd>26)C.wd=18}
  const at=Math.hypot(me.g.position.x,me.g.position.z)<PLAZA.R-.3;if(at!==meAt){meAt=at;sync();feed(at?'Tu es sur la place : ceux qui ont une question viennent faire la file.':'Tu quittes la place : chacun retourne lever la main à son tableau.')}
  const home=me.g.position.distanceTo(PLAZA.me)<.9;if($('home').hidden!==home)$('home').hidden=home}
