/* ---------- les 5 styles visuels ---------- */
function styleSky(){const isl=STYLE==='ile';if(SV==='plan')SKY=[0x1d3c6e,0x0b1730];else if(SV==='verre')SKY=[0xeef2f7,0x1b2233];else if(SV==='papier')SKY=[0xf3ead8,0x2a2440];else if(SV==='cubes')SKY=[isl?0x8fd8ff:0x9fd3ff,0x141a3a]}
let svScan=0;
setInterval(()=>{if(!world||(SV!=='cubes'&&SV!=='plan'))return;let n=0;const lm=SV==='plan'?new THREE.LineBasicMaterial({color:0xdfeaff,transparent:true,opacity:.6}):null;
  scene.traverse(m=>{if(n>350||!m.isMesh||m.userData.sv===SV)return;m.userData.sv=SV;const g=m.geometry,pr=g&&g.parameters;if(!pr)return;
    if(SV==='cubes'){if(g.type==='SphereGeometry'&&pr.radius<2.5&&(pr.thetaLength||Math.PI)>=Math.PI-.01&&(pr.phiLength||7)>=6.2){m.geometry=new THREE.BoxGeometry(pr.radius*1.75,pr.radius*1.75,pr.radius*1.75);n++}
      else if(g.type==='CylinderGeometry'&&Math.max(pr.radiusTop,pr.radiusBottom)<1.6&&!pr.openEnded){const r=Math.max(pr.radiusTop,pr.radiusBottom)*1.7;m.geometry=new THREE.BoxGeometry(r,pr.height,r);n++}}
    else{if(m.material&&m.material.map&&m.material.isMeshBasicMaterial)return;if(g.boundingSphere==null)g.computeBoundingSphere();if(g.boundingSphere.radius>12||g.attributes.position.count>900)return;m.add(new THREE.LineSegments(new THREE.EdgesGeometry(g,28),lm));n++}})},600);
async function setStyle(k){if(!SVS.includes(k)||k===SV)return;SV=k;stopTour();buildWorld();openSettings();if(DB){try{await DB.doc('config/affichage').set({monde:MK,style:k,majLe:new Date().toISOString()})}catch(e){toast('Réglage non enregistré ('+(e&&e.code||'erreur')+').')}}}

{const _sel=select;select=function(id){C.tw=null;if(TRN&&!TRN.ids.includes(id))TRN=null;if(TRN)TRN.i=TRN.ids.indexOf(id);_sel(id);
  if(TRN&&sel===id){panel.insertAdjacentHTML('afterbegin',`<div class="tourh"><span class="tb">Tournée · ${TRN.i+1} sur ${TRN.ids.length}</span><button id="tPrev" aria-label="Précédente">←</button><button id="tLater">Plus tard</button><button id="tNext">Suivante →</button></div>`);
    $('tPrev').onclick=()=>tourGo(-1);$('tLater').onclick=()=>tourGo(0,true);$('tNext').onclick=()=>tourGo(1)}}}
{const _close=close;close=function(){TRN=null;_close()}}
{const _send=sendDecision;sendDecision=async function(a,type,choix,texte,extra){const t=TRN;await _send(a,type,choix,texte,extra);if(t&&['reponse','action'].includes(type)){TRN=t;setTimeout(()=>tourGo(0),350)}}}
{let sx=0,sy=0;panel.addEventListener('pointerdown',e=>{sx=e.clientX;sy=e.clientY},true);panel.addEventListener('pointerup',e=>{if(!TRN||/TEXTAREA|INPUT/.test(e.target.tagName))return;const dx=e.clientX-sx,dy=e.clientY-sy;if(Math.abs(dx)>80&&Math.abs(dy)<50){dx>0?tourGo(1):tourGo(0,true)}},true)}
function cycle(list,dir){if(!list.length){toast('Personne ne t\'attend.');return}let i=list.findIndex(a=>a.id===sel);i=i<0?(dir>0?0:list.length-1):(i+dir+list.length)%list.length;select(list[i].id)}
function openClaude(id){if(id)window.open('https://claude.ai/code/'+encodeURIComponent(id),'_blank','noopener')}
function follow2(id){FOL=id;if(id){const a=AG.find(x=>x.id===id);toast('La caméra suit « '+(a?a.s:'')+' ». Touche le monde pour arrêter.')}}
setInterval(()=>{if(FOL&&A.has(FOL)){const o=A.get(FOL);C.want.copy(o.ch.g.position);C.wd=Math.min(C.wd,12)}else FOL=null},120);
cv.addEventListener('pointerdown',e=>{FOL=null;clearTimeout(LPT);hideRadial();if(ptr.size!==1)return;const x=e.clientX,y=e.clientY;
  LPT=setTimeout(()=>{if(moved||ptr.size!==1)return;setRay({clientX:x,clientY:y});const h=ray.intersectObjects(picks,false)[0];const id=h&&h.object.userData.pick;if(id&&A.has(id)){moved=true;openRadial(id,x,y)}},520)});
cv.addEventListener('pointermove',()=>{if(moved)clearTimeout(LPT)});cv.addEventListener('pointerup',()=>clearTimeout(LPT));cv.addEventListener('pointercancel',()=>clearTimeout(LPT));
function hideRadial(){const r=$('radial');if(r&&!r.hidden){r.hidden=true;r.innerHTML=''}}
function openRadial(id,x,y){const a=AG.find(q=>q.id===id);if(!a)return;const r=$('radial'),sr=stage.getBoundingClientRect();
  const W=sr.width,H=sr.height,cx=Math.min(W-90,Math.max(90,x-sr.left)),cy=Math.min(H-110,Math.max(110,y-sr.top));r.style.left=cx+'px';r.style.top=cy+'px';
  const nat=a.st==='wait'&&a.k==='native';
  const it=[['rep','Répondre','✎',0,-96,1],['fol','Suivre','◎',92,-30],['open','Ouvrir dans Claude','↗',58,82],...(nat?[]:[['rng','Ranger','▣',-58,82]]),...(nat||a.an?[]:[['rel','Relais','⇄',-92,-30]])];
  r.innerHTML='<div class="ring"></div>'+it.map(([k,l,ic,dx,dy,p])=>`<button data-k="${k}" class="${p?'p':''}" style="left:${dx}px;top:${dy}px"><i>${ic}</i><span>${l}</span></button>`).join('');r.hidden=false;
  if(navigator.vibrate)try{navigator.vibrate(15)}catch(e){}
  r.querySelectorAll('button').forEach(b=>b.onclick=ev=>{ev.stopPropagation();hideRadial();const k=b.dataset.k;
    if(k==='rep'){select(id);setTimeout(()=>{const t=$('rtx');if(t&&!t.closest('details'))t.focus()},50)}else if(k==='fol'){select(id);follow2(id)}else if(k==='open')openClaude(id);else if(k==='rng')confirmView(a,'ranger');else if(k==='rel')confirmView(a,'relais')})}
addEventListener('pointerdown',e=>{const r=$('radial');if(r&&!r.hidden&&!r.contains(e.target)&&e.target!==cv)hideRadial()},true);
