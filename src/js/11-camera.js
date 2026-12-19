/* caméra */
const C={yaw:.45,pitch:1,dist:80,focus:V(0,0,0),want:V(0,0,0),wd:80,wy:.45,wp:1};
function view(i,snap){const v=VIEWS[i];if(!v)return;C.want.copy(v[1]);C.wd=v[2]*(cam.aspect<.9&&i===0?1.55:1);C.wy=v[3];C.wp=v[4];if(snap){C.focus.copy(C.want);C.dist=C.wd;C.yaw=C.wy;C.pitch=C.wp}
  document.querySelectorAll('#views [data-v]').forEach(b=>b.classList.toggle('on',+b.dataset.v===i))}
$('views').addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(b){stopTour();view(+b.dataset.v)}});
let tour=null;function startTour(){tour={i:0,at:0};$('tour').textContent='Arrêter la visite';nextShot()}
function stopTour(){if(!tour)return;tour=null;$('cap').style.display='none';const t=$('tour');if(t)t.textContent='Visite guidée'}
function nextShot(){if(!tour)return;const s=SHOTS[tour.i%SHOTS.length];tour.i++;tour.at=clock+6;$('cap').textContent=s[0];$('cap').style.display='block';
  if(s[1]>=0)view(s[1]);else{const k=KEYS.find(k=>ZONES[k]);const z=ZONES[k];C.want.copy(z.center);C.wd=13;C.wy=Math.atan2(z.center.x,z.center.z)+Math.PI+.5;C.wp=.75}}
function resize(){const w=stage.clientWidth,h=stage.clientHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
const ro=new ResizeObserver(resize);ro.observe(stage);resize();
const ptr=new Map();let down=null,p0=0,d0=0,moved=false;const ray=new THREE.Raycaster(),ndc=new THREE.Vector2();
const setRay=e=>{const r=cv.getBoundingClientRect();ndc.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1);ray.setFromCamera(ndc,cam)};
cv.addEventListener('pointerdown',e=>{stopTour();cv.setPointerCapture(e.pointerId);ptr.set(e.pointerId,{x:e.clientX,y:e.clientY});if(ptr.size===1){down={x:e.clientX,y:e.clientY,yaw:C.wy,pitch:C.wp,f:C.want.clone()};moved=false}else{const[a,b]=[...ptr.values()];p0=Math.hypot(a.x-b.x,a.y-b.y);d0=C.wd;moved=true}});
cv.addEventListener('pointermove',e=>{if(!ptr.has(e.pointerId)){setRay(e);const h=ray.intersectObjects(picks,false)[0];hov=h?h.object.userData.pick:null;cv.style.cursor=hov?'pointer':'grab';return}ptr.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(ptr.size===2){const[a,b]=[...ptr.values()];const d=Math.hypot(a.x-b.x,a.y-b.y);if(d)C.wd=Math.min(240,Math.max(5,d0*p0/d))}
  else if(down){const dx=e.clientX-down.x,dy=e.clientY-down.y;if(Math.abs(dx)+Math.abs(dy)>6)moved=true;if(moved){if(e.shiftKey||e.buttons===2){const k=C.wd/stage.clientHeight*1.2,cy=Math.cos(C.wy),sy=Math.sin(C.wy);C.want.copy(down.f).add(V((-dx*cy-dy*sy)*k,0,(dx*sy-dy*cy)*k))}else{C.wy=down.yaw-dx*.007;C.wp=Math.min(1.45,Math.max(.12,down.pitch+dy*.004))}}}});
const GP=new THREE.Plane(V(0,1,0),0);cv.addEventListener('pointerup',e=>{if(ptr.has(e.pointerId)&&ptr.size===1&&!moved){setRay(e);const h=ray.intersectObjects(picks,false)[0],hm=me&&ray.intersectObject(me.g,true)[0];if(hm&&(!h||hm.distance<h.distance))meView();else if(h)select(h.object.userData.pick);else if(me){const q=V(0,0,0);if(ray.ray.intersectPlane(GP,q)&&cidx(q.x,q.z)>=0){ME.path=findPath(me.g.position,q);ME.final=q;ME.home=false;follow=true}}}ptr.delete(e.pointerId);if(!ptr.size)down=null});
cv.addEventListener('pointercancel',e=>{ptr.delete(e.pointerId);if(!ptr.size)down=null});
cv.addEventListener('contextmenu',e=>e.preventDefault());
cv.addEventListener('wheel',e=>{e.preventDefault();stopTour();C.wd=Math.min(240,Math.max(5,C.wd*(1+e.deltaY*.001)))},{passive:false});

