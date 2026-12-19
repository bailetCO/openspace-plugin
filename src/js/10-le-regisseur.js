/* le régisseur */
function mkReg(){const ch=mkChar(0x2b2d42,40,{seed:3,capR:true,pants:0x1d1f30});scene.add(ch.g);const tag=document.createElement('div');tag.className='tag s-reg';tag.innerHTML='<div class="bd">R</div><div class="nm">Régisseur</div>';ov.appendChild(tag);
  const hit=new THREE.Mesh(new THREE.BoxGeometry(1,1.9,1),new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));hit.position.y=.95;hit.userData.pick='REG';ch.g.add(hit);picks.push(hit);
  ch.g.position.set(-3,0,-1.5);REG={ch,tag,path:[],i:0,wait:2,fast:0,zone:ZONES.plaza};}
function regStep(dt){const R2=REG;if(!R2)return;const stops=Object.values(ZONES).filter(z=>z.door);if(R2.path.length)return;if(!stops.length){R2.wait=6;R2.pose='clip';return}
  if(R2.wait>0){R2.wait-=dt;R2.pose='clip';return}
  if(R2.fast&&R2.i>=stops.length){R2.fast=0;R2.i=0;toast('Passage terminé : '+AG.length+' discussions relevées.');feed('Le régisseur a fini sa tournée : l\'état est à jour.');sync()}
  const z=stops[R2.i%stops.length];R2.i++;const p=z.door.out.clone().add(V(.9,0,0).applyAxisAngle(V(0,1,0),z.ry));R2.path=findPath(R2.ch.g.position,p);R2.final=p;R2.wait=R2.fast?.5:2.6;R2.face=z.center;R2.pose='walk'}

let HAT=new Set(),WSIG='',LCAP=7,DCAP=3,meTag=null;
function liveAnc(a){let p=a.p,g=0;while(p&&g++<10){if(isLive(p))return findAny(p);p=findAny(p)?.p}return null}
function archRoot(a){let id=a.p,top=id,g=0;while(id&&g++<10){top=id;id=findAny(id)?.p}return top}
function hier(){HAT=new Set();const grp={};AG.forEach(a=>{if(a.p&&!liveAnc(a)){const r=archRoot(a);(grp[r]=grp[r]||[]).push(a)}});Object.values(grp).forEach(g=>{if(g.length>=2)HAT.add(g.slice().sort((x,y)=>y.ctx-x.ctx)[0].id)})}
function sig(){hier();return[MK,KEYS.join(','),KEYS.map(k=>AG.filter(a=>a.r===k).map(a=>a.id+':'+stageOf(a.ctx)+(HAT.has(a.id)?'h':'')+(descLive(a.id)?'c':'')+(a.an?'b':'')).join(';')).join('/'),ARCH.length,Math.max(7,sleepCount(false))>LCAP?'L':'',Math.max(3,Math.ceil(sleepCount(true)/2))>DCAP?'D':''].join('|')}
function buildWorld(keep){WSIG=sig();LCAP=Math.max(7,sleepCount(false));DCAP=Math.max(3,Math.ceil(sleepCount(true)/2));
  if(world){scene.remove(world);world.traverse(x=>{if(x.geometry)x.geometry.dispose()})}
  for(const o of A.values()){scene.remove(o.ch.g);o.tag.remove()}A.clear();picks=[];ZONES={};ANIM=[];M={};GLOWS.length=0;OBS=[];DOCKS=[];ISL=null;ARCHHIT=[];FX.forEach(f=>scene.remove(f.m));FX=[];
  if(REG){scene.remove(REG.ch.g);REG.tag.remove();REG=null}
  world=new THREE.Group();scene.add(world);BUILD[MK]();styleSky();vilBuild();buildNav();picks.push(...ARCHHIT);
  if(me)scene.remove(me.g);me=mkChar(0xffffff,40,{seed:1});const ring2=new THREE.Mesh(new THREE.RingGeometry(.45,.58,32),new THREE.MeshBasicMaterial({color:0xff7a3d}));ring2.rotation.x=-Math.PI/2;ring2.position.y=.08;me.g.add(ring2);scene.add(me.g);
  me.g.position.copy(PLAZA.me);me.g.rotation.y=PLAZA.meR;meAt=true;ME.path=[];ME.ch=me;if(!meTag){meTag=document.createElement('div');meTag.className='tag me';meTag.innerHTML='<div class="nm">Toi</div>';ov.appendChild(meTag)}
  AG.forEach(a=>spawn(a));mkReg();sync();
  Object.assign(sun.shadow.camera,{left:-BOUNDS,right:BOUNDS,top:BOUNDS,bottom:-BOUNDS,near:1,far:BOUNDS*4});sun.position.set(-BOUNDS*.6,BOUNDS*1.1,BOUNDS*.5);sun.shadow.camera.updateProjectionMatrix();
  $('views').innerHTML=VIEWS.map((v,i)=>`<button class="b ${i?'':'on'}" data-v="${i}">${esc(v[0])}</button>`).join('')+'<button class="b p" id="tour">Visite guidée</button>';
  $('tour').onclick=()=>tour?stopTour():startTour();if(!keep)view(0,true);
  if(sel&&!A.has(sel))close();counts();if($('list').classList.contains('on'))drawList()}

