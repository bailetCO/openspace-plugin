/* ---------- lot C : le Musée ---------- */
let OEU=[];
const OTY={page:['Page','#e4572e','#fde3d9','🖼'],doc:['Document','#ff5d8f','#fde0ea','📖'],deck:['Présentation','#f4a261','#fdebd9','📊'],sheet:['Tableau','#43aa8b','#d7f0e7','▦'],image:['Image','#3a86ff','#dbe8fe','🖼'],video:['Vidéo','#9b5de5','#ece2fb','▶'],autre:['Lien','#8d99ae','#e9ecef','🔗']};
const oTy=o=>OTY[o.type]?o.type:'autre';
const oNew=o=>Date.now()-Date.parse(o.creeLe||o.majLe||0)<48*36e5;
const oArt=o=>/^https:\/\/claude\.ai\/(code\/)?artifact\//.test(String(o.lien))||/^[0-9a-f-]{36}$/.test(String(o.slug||''));
function oTex(o){const c=document.createElement('canvas');c.width=256;c.height=192;const g=c.getContext('2d'),T=OTY[oTy(o)];g.fillStyle=T[2];g.fillRect(0,0,256,192);g.fillStyle=T[1];g.fillRect(0,0,256,14);g.font='64px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(T[3],128,78);
  g.fillStyle='#2a2238';g.font='700 19px Nunito, sans-serif';const w=String(o.titre||'Sans titre').split(' ');let line='',y=140;for(const x of w){if(g.measureText(line+x).width>230){g.fillText(line,128,y);y+=22;line='';if(y>182)break}line+=x+' '}if(y<=182)g.fillText(line,128,y);const tx=new THREE.CanvasTexture(c);tx.anisotropy=4;return tx}
BUILD.musee=function(){STYLE='campus';SKY=[0xcfe6f2,0x141a3a];const W=world;
  const g0=new THREE.Mesh(new THREE.PlaneGeometry(700,700),matMap(rep(TX.grass,90,90),0x9fd09a));g0.rotation.x=-Math.PI/2;g0.receiveShadow=true;W.add(g0);
  const Rp=7.5;PLAZA=plaza(Rp,false);
  for(let i=0;i<10;i++){const a=i/10*Math.PI*2+.31;if(Math.abs(Math.sin(a))<.25&&Math.cos(a)>0)continue;cyl(.22,.26,3.4,0xf4efe6,Math.sin(a)*(Rp-.4),1.7,Math.cos(a)*(Rp-.4),W,12);ob(W,'circ',Math.sin(a)*(Rp-.4),Math.cos(a)*(Rp-.4),.3)}
  const ringT=new THREE.Mesh(new THREE.TorusGeometry(Rp-.4,.18,8,48),mat(0xe6dccb));ringT.rotation.x=Math.PI/2;ringT.position.y=3.45;W.add(ringT);
  const s0=sign('Musée','#fffdf8','#2a2238',3.2);s0.position.set(0,4.3,Rp-.2);W.add(s0);
  const frame=(o,par,x,y,z,ry,w=1.5)=>{const f=new THREE.Group();f.position.set(x,y,z);f.rotation.y=ry;par.add(f);box(w+.16,w*.75+.16,.08,0x6b4a2b,0,0,0,f);const pl=new THREE.Mesh(new THREE.PlaneGeometry(w,w*.75),new THREE.MeshBasicMaterial({map:oTex(o)}));pl.position.z=.05;f.add(pl);
    const hb=new THREE.Mesh(new THREE.BoxGeometry(w+.2,w*.75+.2,.4),new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));hb.userData.pick='OE:'+o.id;f.add(hb);ARCHHIT.push(hb);
    if(oNew(o)){const nb=sign('nouveau','#9b5de5','#ffffff',.9);nb.position.set(0,w*.375+.3,.06);f.add(nb)}return f};
  const sorted=OEU.slice().sort((a,b)=>Date.parse(b.majLe||b.creeLe||0)-Date.parse(a.majLe||a.creeLe||0));
  sorted.slice(0,6).forEach((o,i)=>{const a=i/6*Math.PI*2+Math.PI/6,x=Math.sin(a)*4.4,z=Math.cos(a)*4.4;cyl(.35,.4,1,0xe6dccb,x,.5,z,W,12);ob(W,'circ',x,z,.45);frame(o,W,x,1.75,z,a+Math.PI,1.3)});
  const byG=new Map();sorted.forEach(o=>{const k=RN[o.groupe]?String(o.groupe):'_res';if(!byG.has(k))byG.set(k,[]);byG.get(k).push(o)});
  const wings=[...byG.keys()].sort((a,b)=>a==='_res'?1:b==='_res'?-1:0).slice(0,8),n=Math.max(wings.length,1),D=17;
  wings.forEach((k,i)=>{const a=i/n*Math.PI*2+Math.PI/n,cx=Math.sin(a)*D,cz=Math.cos(a)*D,g=new THREE.Group();g.position.set(cx,0,cz);g.rotation.y=a;W.add(g);const col=k==='_res'?0x8d99ae:(COL[k]??0x8d99ae),w=11,d=7;
    floorP(g,w,d,0xf4efe6,TX.pave);box(w,.12,.4,col,0,.06,-d/2+.2,g);
    [[0,d/2-.1,w,.2],[-w/2+.1,0,.2,d],[w/2-.1,0,.2,d]].forEach(([x,z,ww,dd])=>{box(ww,2.6,dd,0xfffdf8,x,1.3,z,g);ob(g,'rect',x,z,ww,dd,0)});box(w,.25,.25,col,0,2.7,d/2-.1,g);
    const lab=sign((k==='_res'?'Réserve':'Aile '+(RN[k]||k)),'#fffdf8','#2a2238',4.2);lab.position.set(0,3.35,d/2-.25);lab.rotation.y=Math.PI;g.add(lab);
    const L=byG.get(k).slice(0,9),spots=[];for(let j=0;j<5;j++)spots.push([-4+j*2,1.5,d/2-.25,Math.PI]);for(let j=0;j<2;j++){spots.push([-w/2+.25,1.55,-1.2+j*2.4,Math.PI/2]);spots.push([w/2-.25,1.55,-1.2+j*2.4,-Math.PI/2])}
    L.forEach((o,j)=>{const s=spots[j];if(!s)return;frame(o,g,s[0],s[1],s[2],s[3],1.45);
      if(oNew(o)&&o.session){const a2=(ALLAG||AG).find(x=>x.id===o.session);if(a2){const ch=mkChar(COL[a2.r]??0x8d99ae,a2.ctx,{seed:hash(a2.id)});const off=s[3]===Math.PI?[s[0]+.9,0,s[2]-1]:[s[0]+(s[3]>0?1:-1),0,s[2]+.9];ch.g.position.set(...off);ch.g.rotation.y=s[3]===Math.PI?Math.PI:s[3];g.add(ch.g)}}});
    const path=new THREE.Mesh(new THREE.PlaneGeometry(2.4,D-Rp-d/2+.6),matMap(rep(TX.pave,1,4),0xe6dccb));path.rotation.x=-Math.PI/2;path.position.set(Math.sin(a)*(Rp+(D-Rp-d/2)/2),.03,Math.cos(a)*(Rp+(D-Rp-d/2)/2));path.rotation.z=-a;W.add(path)});
  for(let i=0;i<14;i++){const a=i/14*Math.PI*2+.2,r=D+9+(i%3);roundTree(W,Math.sin(a)*r,Math.cos(a)*r,1+(i%2)*.3)}
  if(!OEU.length){const s=sign('Le Musée attend ses premières œuvres','#fffdf8','#2a2238',6);s.position.set(0,2,-3);W.add(s)}
  BOUNDS=D+12;VIEWS=[['Vue d\'ensemble',V(0,0,0),BOUNDS*1.9,.45,1.0],['La rotonde',V(0,0,0),12,.5,.7]].concat(wings.map((k,i)=>{const a=i/n*Math.PI*2+Math.PI/n;return[k==='_res'?'Réserve':'Aile '+(RN[k]||k),V(Math.sin(a)*D,0,Math.cos(a)*D),11,a+Math.PI,.6]}))};
function openGalerie(filt){filt=filt||'tout';const box=$('wmap').querySelector('.wb'),L=OEU.slice().sort((a,b)=>Date.parse(b.majLe||b.creeLe||0)-Date.parse(a.majLe||a.creeLe||0)).filter(o=>filt==='tout'||oTy(o)===filt||(filt==='doc'&&['doc','deck','sheet'].includes(oTy(o))));
  box.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center"><h3>🏛 Galerie du Musée</h3><button class="x" id="wcls" aria-label="Fermer" style="position:static">×</button></div><p class="note">${OEU.length} œuvre${OEU.length>1?'s':''} produite${OEU.length>1?'s':''} par tes discussions. Touche une vignette pour l’ouvrir ici même.</p>
   <div class="wrow">${[['tout','Tout'],['page','Pages'],['doc','Documents'],['image','Images'],['video','Vidéos']].map(([k,l])=>`<button class="chip${k===filt?' on':''}" data-f="${k}">${l}</button>`).join('')}<button class="chip" id="gMus">Visiter le Musée</button></div>
   <div class="gal">${L.map(o=>{const T=OTY[oTy(o)];return`<button class="gt2" data-o="${esc(o.id)}"><div class="th" style="background:${T[2]};color:${T[1]}">${T[3]} ${T[0]}</div><div class="tx">${esc(String(o.titre||'Sans titre').slice(0,60))}${oNew(o)?'<span class="nvb">nouveau</span>':''}<small><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#${(COL[o.groupe]??0x8d99ae).toString(16).padStart(6,'0')};margin-right:4px"></span>${esc(RN[o.groupe]||'Réserve')}</small></div></button>`}).join('')||'<p class="note">Rien encore. Coche « Lister mes artefacts » et « Chercher les rendus » dans Réglages → Pouvoirs du régisseur : il remplira le Musée à son prochain passage.</p>'}</div>`;
  $('wmap').hidden=false;$('wcls').onclick=()=>$('wmap').hidden=true;box.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>openGalerie(b.dataset.f));$('gMus').onclick=()=>vilGo('musee',true);box.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>openOeuvre(b.dataset.o))}
let OEMB=null;
async function openOeuvre(id){const o=OEU.find(x=>x.id===id);if(!o)return;const box=$('wmap').querySelector('.wb'),T=OTY[oTy(o)],lien=String(o.lien);if(OEMB){try{OEMB.remove()}catch(e){}OEMB=null}
  box.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;gap:10px"><h3 style="font-size:20px">${T[3]} ${esc(o.titre||'Sans titre')}</h3><button class="x" id="wcls" aria-label="Fermer" style="position:static">×</button></div><p class="note">${T[0]} · ${esc(RN[o.groupe]||'Réserve')}${o.session&&(ALLAG||AG).find(a=>a.id===o.session)?' · par « '+esc((ALLAG||AG).find(a=>a.id===o.session).s)+' »':''}</p>
   <div id="oview"></div><div class="wrow"><a class="chip" href="${esc(lien)}" target="_blank" rel="noopener">Ouvrir dans un nouvel onglet</a><button class="chip" id="oBack">Retour à la galerie</button></div>`;
  $('wmap').hidden=false;$('wcls').onclick=()=>{if(OEMB){try{OEMB.remove()}catch(e){}OEMB=null}$('wmap').hidden=true};$('oBack').onclick=()=>{if(OEMB){try{OEMB.remove()}catch(e){}OEMB=null}openGalerie()};
  const v=$('oview'),fb=()=>{v.innerHTML=`<p class="note" style="padding:16px">Cette œuvre ne peut pas s’afficher ici. <a href="${esc(lien)}" target="_blank" rel="noopener">Ouvre-la dans un nouvel onglet</a>.</p>`};
  if(oArt(o)){v.innerHTML=`<a href="${esc(lien)}" target="_blank" rel="noopener" style="display:block;padding:16px">Ouvrir « ${esc(o.titre||'')} »</a>`;v.style.height='70vh';try{const em=await claude.use('embed');if(em&&em.render){OEMB=await em.render(v,{server:'Artifacts',tool:'render_artifact',input:{slug:o.slug||lien},editable:false})}}catch(e){}}
  else if(oTy(o)==='image'){v.style.height='';v.innerHTML=`<img alt="${esc(o.titre||'')}" src="${esc(lien)}">`;v.querySelector('img').onerror=fb}
  else if(oTy(o)==='video'){v.style.height='';v.innerHTML=`<video controls playsinline src="${esc(lien)}"></video>`;v.querySelector('video').onerror=fb}
  else fb()}
{const _s4=select;select=function(id){if(typeof id==='string'&&id.startsWith('OE:')){openOeuvre(id.slice(3));return}_s4(id)}}
