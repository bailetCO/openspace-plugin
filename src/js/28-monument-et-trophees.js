/* ---------- lot 3 : le monument et les trophées ---------- */
let TRO=[];const MONN=['','le socle','les colonnes','les pierres des projets','la statue','la lumière'];
const troValid=()=>TRO.filter(t=>t.statut==='valide'&&vHasProj(t.projet));
function watchTro(){DB.collection('trophees').limit(300).onSnapshot(q=>{TRO=q.docs.map(s=>({...s.data(),id:s.id})).filter(t=>t&&t.projet);troGems();troBadge();monCheck()},()=>{})}
function monCompute(){const v=troValid(),P=Math.max(1,KEYS.filter(k=>k!=='DIV').length),N=8+2*Math.min(P,6),th=[1,Math.round(N*.25),Math.round(N*.5),Math.round(N*.75),N];
  const pr=new Set(v.map(t=>t.projet)),mj=new Set(v.filter(t=>t.majeur).map(t=>t.projet));let al=0;
  for(let k=0;k<5;k++){let ok=v.length>=th[k];if(k===2)ok=ok&&pr.size>=Math.min(P,3);if(k===4)ok=ok&&mj.size>=Math.min(P,3);if(!ok)break;al=k+1}return{al,N,th,v,pr,mj,P}}
function monCheck(){if(!VSready||!world)return;VS.mon=VS.mon||{stage:0,at:0};const m=monCompute();
  if(m.al>VS.mon.stage&&(VS.mon.stage===0||Date.now()-VS.mon.at>=7*864e5||window.__osFast)){VS.mon.stage++;VS.mon.at=Date.now();vsSave();monDraw();
    fete(`Le monument grandit : ${MONN[VS.mon.stage]} ${VS.mon.stage===5?'brille enfin sur la place !':'apparaît sur la place.'}`,true)}else monDraw()}
function troGems(){if(!VSready)return;let ch=false;for(const t of troValid())if(!VS.cred.includes('t:'+t.id)){VS.cred.push('t:'+t.id);VS.mat.gemme=(VS.mat.gemme||0)+1;ch=true}if(ch)vsSave()}
function monMesh(k,gems,scaf){const g=new THREE.Group(),a=(m,x,y,z)=>{m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;g.add(m);return m},C8=(rt,rb,h,c,seg=8)=>new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg),mat(c));
  a(C8(1.6,1.7,.4,0xd2c2a8),0,.2,0);a(C8(1.25,1.35,.35,0xe6dccb),0,.57,0);
  if(k>=2){for(let i=0;i<4;i++){const q=i/4*Math.PI*2+Math.PI/4;a(C8(.11,.13,1.5,0xf4efe6,10),Math.sin(q)*.85,1.5,Math.cos(q)*.85)}a(C8(1.05,1.05,.18,0xd2c2a8),0,2.33,0)}
  if(k>=3){a(C8(.35,.45,.6,0xe6dccb,10),0,2.72,0);(gems.length?gems:[0xffd23f]).slice(0,6).forEach((c,i,l)=>{const q=i/l.length*Math.PI*2;a(new THREE.Mesh(new THREE.OctahedronGeometry(.17),new THREE.MeshToonMaterial({color:c,gradientMap:grad,emissive:c,emissiveIntensity:.3})),Math.sin(q)*.9,2.55,Math.cos(q)*.9)})}
  if(k>=4){const hd=new THREE.Group();hd.position.y=3.35;g.add(hd);a(new THREE.Mesh(new THREE.SphereGeometry(.42,20,14),mat(BOTC)),0,3.35,0).visible=false;const sp=new THREE.Mesh(new THREE.SphereGeometry(.42,20,14),mat(BOTC));sp.castShadow=true;hd.add(sp);botFace(hd,.42,0x9b5de5)}
  if(k>=5){const gold=new THREE.MeshToonMaterial({color:0xffc83d,gradientMap:grad,emissive:0x5a3c00});const st=a(new THREE.Mesh(new THREE.OctahedronGeometry(.22),gold),0,4.15,0);st.scale.y=1.5;
    for(let i=0;i<4;i++){const q=i/4*Math.PI*2;a(new THREE.Mesh(new THREE.CylinderGeometry(.13,.06,.2,10),gold),Math.sin(q)*1.45,.62,Math.cos(q)*1.45)}const l=new THREE.PointLight(0xffd27a,1.1,7);l.position.set(0,4.2,0);g.add(l)}
  if(scaf){[-1,1].forEach(x=>[-1,1].forEach(z=>a(new THREE.Mesh(new THREE.BoxGeometry(.06,3.8,.06),mat(0x8a5a3b)),x*1.3,1.9,z*1.3)));[1.2,2.4,3.4].forEach(y=>a(new THREE.Mesh(new THREE.BoxGeometry(2.7,.05,.25),mat(0xc89660)),0,y,1.3))}
  return g}
function monDraw(){if(!VIL.site)return;const st=(VS.mon&&VS.mon.stage)||0,m=monCompute(),g=VIL.site.g;const key=st+'|'+[...m.pr].join()+'|'+(m.al>st);if(VIL.site.key===key)return;VIL.site.key=key;
  if(VIL.site.mon){g.remove(VIL.site.mon);VIL.site.mon=null}g.children.forEach(c=>c.visible=st===0);if(!st)return;
  const mm=monMeshV(st,[...m.pr].map(k=>COL[k]??0x8d99ae),m.al>st);mm.rotation.y=Math.atan2(-VIL.site.p.x,-VIL.site.p.z);g.add(mm);VIL.site.mon=mm}
function fete(msg,big){feed(msg);if(!world||!VIL.site)return;const c=VIL.site.p,parts=[],cols=[0xff7a3d,0xffd23f,0x3a86ff,0x43aa8b,0xff5d8f,0x9b5de5];
  for(let i=0;i<(big?160:70);i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(.12,.07),new THREE.MeshBasicMaterial({color:cols[i%6],side:THREE.DoubleSide}));m.position.set(c.x,3+rnd()*1.5,c.z);world.add(m);parts.push({m,v:V((rnd()-.5)*5,2+rnd()*4,(rnd()-.5)*5),r:rnd()*10})}
  const t0=performance.now(),it=setInterval(()=>{const u=(performance.now()-t0)/1000;for(const p of parts){p.v.y-=6*.03;p.m.position.addScaledVector(p.v,.03);p.m.rotation.x+=p.r*.03;p.m.rotation.y+=p.r*.02;if(p.m.position.y<.05)p.m.position.y=.05}if(u>4.5){clearInterval(it);parts.forEach(p=>world.remove(p.m))}},30);
  if(big&&!panel.classList.contains('on')){stopTour();const a=Math.atan2(-c.x,-c.z);C.tw={t0:performance.now(),dur:2600,from:{f:C.focus.clone(),d:C.dist,y:C.yaw,p:C.pitch},to:{f:c.clone(),d:10,y:C.yaw+(((a-C.yaw+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI),p:.28}}}}
function troBadge(){const n=TRO.filter(t=>t.statut==='candidat').length,b=$('troB');if(b){b.hidden=!n;b.textContent=n>1?n+' trophées à valider':'Un trophée à valider'}}
async function troSet(t,statut){t.statut=statut;t.valideLe=new Date().toISOString();if(DB){try{await DB.doc('trophees/'+t.id).set({...t})}catch(e){toast('Non enregistré ('+(e&&e.code||'erreur')+').');return}}troGems();troBadge();
  if(statut==='valide'){fete(`Trophée célébré pour ${RN[t.projet]||t.projet} : « ${t.titre} ». Une gemme rejoint la réserve.`,false);monCheck()}}
function openTro(){const c=TRO.filter(t=>t.statut==='candidat'),v=troValid().sort((a,b)=>Date.parse(b.valideLe||0)-Date.parse(a.valideLe||0));
  panel.innerHTML=`<button class="x" id="cls" aria-label="Fermer">×</button><h3>Trophées</h3>${c.length?'<p class="note">Le régisseur pense que ces étapes essentielles sont franchies. Rien n\'est compté sans toi.</p>':''}
   ${c.map((t,i)=>`<div class="arow"><b>« ${esc(t.titre)} »</b><span class="note">${esc(RN[t.projet]||t.projet)}${t.majeur?' · étape majeure':''}${t.raison?' · '+esc(t.raison):''}</span><div class="mg"><button class="pb p" data-ok="${i}">Célébrer</button><button class="pb" data-no="${i}">Pas encore</button></div></div>`).join('')}
   <h4>Déjà célébrés · ${v.length}</h4><p class="note">${v.slice(0,8).map(t=>esc(RN[t.projet]||t.projet)+' : '+esc(t.titre)).join(' · ')||'Aucun pour l\'instant. Dans la fiche d\'une discussion, « Célébrer une étape » en ajoute un.'}</p>`;
  panel.classList.add('on');sel=null;$('cls').onclick=close;panel.querySelectorAll('[data-ok]').forEach(b=>b.onclick=()=>{troSet(c[+b.dataset.ok],'valide');openTro()});panel.querySelectorAll('[data-no]').forEach(b=>b.onclick=()=>{troSet(c[+b.dataset.no],'refuse');openTro()})}
function troForm(a){panel.innerHTML=`<button class="x" id="cls" aria-label="Fermer">×</button><h3>Célébrer une étape · « ${esc(a.s)} »</h3><p class="note">Une étape essentielle du projet ${esc(RN[a.r]||'')} : une version publiée, une fonctionnalité livrée, une mise en ligne…</p>
   <div class="rep"><textarea id="ttx" maxlength="120" aria-label="L'étape franchie">${esc(a.s)}</textarea></div><label style="display:flex;gap:8px;align-items:center;margin:8px 0"><input type="checkbox" id="tmj"> Étape majeure (version publiée, mise en ligne)</label><button class="pb p" id="tgo">Célébrer</button><button class="pb" id="tback">Annuler</button>`;
  panel.classList.add('on');$('cls').onclick=close;$('tback').onclick=()=>select(a.id);
  $('tgo').onclick=async()=>{const titre=$('ttx').value.trim().slice(0,120);if(!titre){toast('Nomme l\'étape franchie.');return}const t={projet:a.r,session:a.id,titre,majeur:$('tmj').checked,statut:'valide',par:'page',creeLe:new Date().toISOString(),valideLe:new Date().toISOString()};
    if(DB){try{const r=await DB.collection('trophees').add(t);t.id=r.id}catch(e){toast('Non enregistré ('+(e&&e.code||'erreur')+').');return}}else{t.id='t'+Date.now();TRO.push(t)}
    close();troGems();fete(`Trophée célébré pour ${RN[a.r]||a.r} : « ${titre} ». Une gemme rejoint la réserve.`,false);monCheck()}}
setInterval(monCheck,60000);

