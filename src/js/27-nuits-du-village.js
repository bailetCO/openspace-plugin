/* ---------- lot 2 bis : les nuits du village (fantômes et animaux) ---------- */
const zA=(g,geo,c,x,y,z,sx=1,sy=1,sz=1,m)=>{const o=new THREE.Mesh(geo,m||mat(c));o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=true;g.add(o);return o};
const zSP=r=>new THREE.SphereGeometry(r,14,10),zCY=(a,b,h,s=8)=>new THREE.CylinderGeometry(a,b,h,s),zCO=(r,h,s=8)=>new THREE.ConeGeometry(r,h,s),zBX=(a,b,c)=>new THREE.BoxGeometry(a,b,c);
const zEyes=(g,x,y,z,sp=.06,r=.025)=>{[-1,1].forEach(s=>zA(g,zSP(r),0x141414,x+s*sp,y,z))};
function zQuad(o){const g=new THREE.Group();const L=o.leg||.18,W=o.w||.3,H=o.h||.22,Ln=o.l||.45,c=o.c;
  zA(g,zSP(.5),c,0,L+H/2,0,W,H,Ln);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([sx,sz])=>zA(g,zCY(.035,.03,L),o.lc||c,sx*W*.3,L/2,sz*Ln*.3));
  const hr=o.hr||.13,hy=L+H*.9+(o.hu||0),hz=Ln*.5;zA(g,zSP(hr),o.hc||c,0,hy,hz);zEyes(g,0,hy+hr*.2,hz+hr*.85,hr*.42);
  if(o.snout)zA(g,zSP(hr*.55),o.snout,0,hy-hr*.25,hz+hr*.85,1,.8,1.1);
  if(o.ears==='pt')[-1,1].forEach(s=>zA(g,zCO(hr*.38,hr*.8,4),o.ec||c,s*hr*.55,hy+hr*.95,hz));
  if(o.ears==='long')[-1,1].forEach(s=>zA(g,zSP(.5),o.ec||c,s*hr*.4,hy+hr*1.4,hz-.02,.09,.32,.06));
  if(o.ears==='flop')[-1,1].forEach(s=>zA(g,zSP(.5),o.ec||c,s*hr*1.0,hy+hr*.1,hz,.08,.22,.12));
  if(o.tail==='bushy')zA(g,zSP(.5),o.tc||c,0,L+H*1.3,-Ln*.6,.22,.42,.22);if(o.tail==='thin'){const t=zA(g,zCY(.025,.02,.35),o.tc||c,0,L+H*.9,-Ln*.6);t.rotation.x=-.8}
  if(o.tail==='puff')zA(g,zSP(.07),o.tc||0xffffff,0,L+H*.6,-Ln*.52);
  if(o.extra)o.extra(g,{L,H,Ln,hy,hz,hr});return g}
function zBird(o){const g=new THREE.Group();const L=o.leg||.12;zA(g,zSP(.5),o.c,0,L+.15,0,.26,.3,.36);const hy=L+.36;zA(g,zSP(.11),o.hc||o.c,0,hy,.1);zEyes(g,0,hy+.03,.19,.05,.02);
  zA(g,zCO(.04,.12,6),o.bk||0xffa500,0,hy-.02,.25,1,1,1).rotation.x=Math.PI/2;[-1,1].forEach(s=>zA(g,zCY(.015,.015,L),o.lg||0xffa500,s*.06,L/2,0));
  [-1,1].forEach(s=>zA(g,zSP(.5),o.wc||o.c,s*.13,L+.17,-.02,.05,.2,.28));if(o.extra)o.extra(g,{L,hy});return g}
const ZC={
 chat:()=>zQuad({c:0xf4a261,ears:'pt',tail:'thin',hr:.12}),
 chien:()=>zQuad({c:0x9c6644,ears:'flop',ec:0x6b4226,tail:'thin',snout:0xc8a27a,w:.34,h:.26,l:.5,hr:.14}),
 lapin:()=>zQuad({c:0xf1f1f1,ears:'long',tail:'puff',leg:.1,w:.28,h:.24,l:.34,hr:.12}),
 ecureuil:()=>zQuad({c:0xc1440e,ears:'pt',tail:'bushy',leg:.1,w:.2,h:.18,l:.3,hr:.1}),
 herisson:()=>zQuad({c:0x8d6e63,leg:.06,w:.32,h:.22,l:.36,hr:.09,hc:0xd7ccc8,snout:0x3e2723,extra:(g,d)=>{for(let i=0;i<22;i++){const a=i/22*Math.PI*2,b=(i%3)*.25;zA(g,zCO(.035,.12,4),0x5d4037,Math.sin(a)*.13,d.L+d.H*.75+Math.cos(b)*.05,Math.cos(a)*.15-.03).rotation.set(Math.cos(a)*.8,0,-Math.sin(a)*.8)}}}),
 canard:()=>zBird({c:0xffffff,hc:0x2e7d32,bk:0xffa000}),
 renard:()=>zQuad({c:0xe8711a,ears:'pt',ec:0x3e2723,tail:'bushy',tc:0xffffff,snout:0xffffff,hr:.13,l:.5}),
 hibou:()=>{const g=new THREE.Group();zA(g,zSP(.5),0x8d6e63,0,.28,0,.34,.5,.3);zA(g,zSP(.2),0x8d6e63,0,.6,0);[-1,1].forEach(s=>{zA(g,zSP(.075),0xffffff,s*.08,.63,.15);zA(g,zSP(.04),0x141414,s*.08,.63,.21);zA(g,zCO(.04,.1,4),0x6d4c41,s*.12,.8,0)});zA(g,zCO(.03,.07,4),0xffa000,0,.57,.2).rotation.x=Math.PI;return g},
 mouton:()=>zQuad({c:0xfafafa,hc:0x37474f,lc:0x37474f,ears:'flop',ec:0x37474f,w:.38,h:.3,l:.48,hr:.12,extra:(g,d)=>{for(let i=0;i<10;i++)zA(g,zSP(.12),0xffffff,(i%3-1)*.12,d.L+d.H*.95,(Math.floor(i/3)-1.3)*.13)}}),
 cerf:()=>zQuad({c:0xf5f5f5,ears:'pt',leg:.34,w:.26,h:.26,l:.55,hr:.12,hu:.18,tail:'puff',extra:(g,d)=>{const gold=new THREE.MeshToonMaterial({color:0xffc83d,gradientMap:grad,emissive:0x5a3c00});[-1,1].forEach(s=>{const b=zA(g,zCY(.015,.02,.35),0,s*.06,d.hy+.25,d.hz-.02,1,1,1,gold);b.rotation.z=-s*.4;zA(g,zCY(.012,.015,.16),0,s*.17,d.hy+.37,d.hz,1,1,1,gold).rotation.z=-s*1.1})}}),
};
const ZI={
 tortue:()=>{const g=new THREE.Group();zA(g,zSP(.5),0x558b2f,0,.18,0,.5,.3,.6);zA(g,zSP(.09),0x9ccc65,0,.16,.33);zEyes(g,0,.19,.41,.04,.018);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>zA(g,zSP(.06),0x9ccc65,a*.2,.07,b*.2,1,.7,1.3));return g},
 crabe:()=>{const g=new THREE.Group();zA(g,zSP(.5),0xe53935,0,.14,0,.36,.16,.26);[-1,1].forEach(s=>{zA(g,zSP(.06),0xe53935,s*.27,.18,.12,1,.8,1.2);zA(g,zCY(.012,.012,.1),0xe53935,s*.05,.27,.08);zA(g,zSP(.025),0x141414,s*.05,.33,.08);for(let i=0;i<3;i++){const l=zA(g,zCY(.012,.012,.16),0xc62828,s*.2,.07,-.06+i*.07);l.rotation.z=s*1}});return g},
 perroquet:()=>zBird({c:0xe53935,hc:0xe53935,wc:0x1e88e5,bk:0x212121,lg:0x5d4037,leg:.16,extra:(g,d)=>{zA(g,zSP(.5),0xffeb3b,0,d.L+.05,-.2,.06,.22,.06)}}),
 flamant:()=>zBird({c:0xf48fb1,hc:0xf48fb1,bk:0x212121,lg:0xf06292,leg:.42,extra:(g,d)=>{const n=zA(g,zCY(.03,.03,.3),0xf48fb1,0,d.L+.33,.08);n.rotation.x=.25}}),
 singe:()=>zQuad({c:0x6d4c41,hc:0x6d4c41,snout:0xd7ccc8,tail:'thin',ears:'flop',ec:0xd7ccc8,hr:.14,hu:.12,leg:.2,w:.26,h:.28,l:.3}),
 pelican:()=>zBird({c:0xfafafa,hc:0xfafafa,bk:0xffb300,lg:0xffb300,leg:.14,extra:(g,d)=>{zA(g,zSP(.5),0xffcc80,0,d.hy-.08,.22,.08,.07,.22)}}),
 iguane:()=>zQuad({c:0x43a047,leg:.07,w:.22,h:.14,l:.5,hr:.09,tail:'thin',tc:0x2e7d32,extra:(g,d)=>{for(let i=0;i<6;i++)zA(g,zCO(.025,.07,4),0x1b5e20,0,d.L+d.H+.02,.18-i*.08)}}),
 phoque:()=>{const g=new THREE.Group();zA(g,zSP(.5),0x90a4ae,0,.16,0,.34,.3,.62);zA(g,zSP(.13),0x90a4ae,0,.36,.25);zEyes(g,0,.4,.36,.05,.022);zA(g,zSP(.035),0x263238,0,.35,.38);[-1,1].forEach(s=>zA(g,zSP(.5),0x78909c,s*.18,.06,.1,.1,.04,.18));zA(g,zSP(.5),0x78909c,0,.06,-.33,.22,.04,.1);return g},
 loutre:()=>zQuad({c:0x8d6e63,hc:0xbcaaa4,snout:0xefebe9,leg:.08,w:.24,h:.2,l:.45,hr:.11,tail:'thin',tc:0x6d4c41}),
 tortueOr:()=>{const g=ZI.tortue();g.traverse(m=>{if(m.isMesh&&m.material.color&&m.material.color.getHex()===0x558b2f)m.material=new THREE.MeshToonMaterial({color:0xffc83d,gradientMap:grad,emissive:0x5a3c00})});g.scale.setScalar(1.5);return g},
};

const FAUNE={campus:{c:['chat','chien','lapin','ecureuil','herisson','canard','mouton'],r:['renard','hibou'],l:['cerf']},ile:{c:['tortue','crabe','singe','pelican','iguane','loutre'],r:['perroquet','flamant','phoque'],l:['tortueOr']}};
const SPN={chat:'chat',chien:'chien',lapin:'lapin',ecureuil:'écureuil',herisson:'hérisson',canard:'canard',mouton:'mouton',renard:'renard',hibou:'hibou',cerf:'cerf blanc',tortue:'tortue',crabe:'crabe',singe:'singe',pelican:'pélican',iguane:'iguane',loutre:'loutre',perroquet:'perroquet',flamant:'flamant rose',phoque:'phoque',tortueOr:'tortue dorée'};
const NOMS=['Caramel','Filou','Biscotte','Noisette','Praline','Pistache','Moka','Galette','Plume','Réglisse','Cannelle','Bulle','Pépite','Grisou','Mistral','Lilas','Câlin','Truffe','Myrtille','Sushi','Brindille','Toffee','Nuage','Olive'];
let ZM=[],GH=[],lastTrip=0,zT=0;const GHM=new THREE.MeshBasicMaterial({color:0xbfe9ff,transparent:true,opacity:.5,depthWrite:false});
const zooList=()=>{VS.zoo=VS.zoo||{campus:[],ile:[]};return VS.zoo[STYLE==='ile'?'ile':'campus']=VS.zoo[STYLE==='ile'?'ile':'campus']||[]};
const nightKey=()=>{const d=new Date(Date.now()-12*3600e3);return d.toISOString().slice(0,10)};
const isNight=()=>NIGHT>.55;
function randPlaza(){const R=PLAZA?PLAZA.R:10;for(let k=0;k<25;k++){const a=rnd()*6.283,r=R*(.25+rnd()*.65),x=Math.sin(a)*r,z=Math.cos(a)*r;if(!blocked(x,z))return V(x,0,z)}return V(0,0,R*.5)}
function spawnAnimal(rec,pos){const set=STYLE==='ile'?ZI:ZC,f=set[rec.sp];if(!f)return null;const g=f();g.traverse(m=>{if(m.isMesh)m.castShadow=true});g.position.copy(pos||randPlaza());g.rotation.y=rnd()*6.28;world.add(g);const m={rec,g,tgt:null,wait:rnd()*4,follow:null};ZM.push(m);return m}
function zooBuild(){ZM=[];GH=[];if(!PLAZA)return;zooList().forEach(r=>spawnAnimal(r));let last=performance.now();ANIM.push(()=>{const n=performance.now(),dt=Math.min(.1,(n-last)/1000);last=n;zooTick(dt,n/1000)})}
function zooTick(dt,t){const night=isNight();
  for(const m of ZM){const g=m.g;let tgt=null,sp=.9;
    if(m.follow){const f=m.follow.ch.g.position;tgt=V(f.x,0,f.z);sp=4.2;if(g.position.distanceTo(tgt)<1.1)tgt=null}
    else if(night){const fm=VIL.plots.find(p=>p.type==='ferme'&&p.done);if(fm&&!m.atFarm){m.tgt=fm.p.clone().add(V((rnd()-.5)*2.4,0,(rnd()-.5)*2.4));m.atFarm=1}if(!fm||!m.tgt){g.position.y=0;continue}tgt=m.tgt;sp=1.4}
    else{m.atFarm=0;if(!m.tgt&&(m.wait-=dt)<=0){m.tgt=me&&rnd()<.12?me.g.position.clone().add(V(rnd()-.5,0,1.2)):randPlaza()}tgt=m.tgt}
    if(tgt){const dx=tgt.x-g.position.x,dz=tgt.z-g.position.z,d=Math.hypot(dx,dz);if(d<.15){m.tgt=null;m.wait=2+rnd()*6;g.position.y=0;continue}
      const st=Math.min(d,sp*dt),nx=g.position.x+dx/d*st,nz=g.position.z+dz/d*st;if(!m.follow&&blocked(nx,nz)){m.tgt=null;m.wait=1;continue}
      g.position.x=nx;g.position.z=nz;g.rotation.y=Math.atan2(dx,dz);g.position.y=Math.abs(Math.sin(t*11+g.id))*.05}else g.position.y=0}
  ghostSync();for(const h of GH)ghostMove(h,dt,t)}
function ghostSync(){const want=isNight()&&world&&ZONES.arch?Math.min(5,ARCH.length):0;
  while(GH.length>want){const h=GH.pop();world.remove(h.ch.g);picks=picks.filter(x=>!h.hits.includes(x))}
  while(GH.length<want){const x=ARCH[GH.length],ch=mkChar(0x8d99ae,40,{seed:hash(x.id)});const hits=[];ch.g.traverse(m=>{if(m.isMesh){m.material=GHM;m.castShadow=false;m.userData.pick='ARCH';hits.push(m)}});
    const home=ZONES.arch.center.clone().add(V(Math.sin(GH.length*1.3)*1.6,0,Math.cos(GH.length*1.3)*1.6));ch.g.position.copy(home);world.add(ch.g);picks.push(...hits);GH.push({x,ch,home,state:'idle',hits,ph:rnd()*6})}}
function ghostMove(h,dt,t){const g=h.ch.g;{const o2=VIL.plots.find(p=>p.type==='observatoire'&&p.done);if(o2&&h===GH[0])h.home=o2.p.clone().add(V(1.7,0,0))}let tgt=h.state==='idle'?h.home.clone().add(V(Math.sin(t*.3+h.ph)*1.2,0,Math.cos(t*.3+h.ph)*1.2)):h.tgt;
  const dx=tgt.x-g.position.x,dz=tgt.z-g.position.z,d=Math.hypot(dx,dz),sp=h.state==='idle'?1.2:(window.__osFast?8:4);
  if(d>.05){const st=Math.min(d,sp*dt);g.position.x+=dx/d*st;g.position.z+=dz/d*st;g.rotation.y=Math.atan2(dx,dz)}
  g.position.y=.35+Math.sin(t*2+h.ph)*.12;h.ch.arms[0].rotation.z=-.3-Math.sin(t*2+h.ph)*.15;h.ch.arms[1].rotation.z=.3+Math.sin(t*2+h.ph)*.15;
  if(h.state==='out'&&d<.3){h.state='back';h.tgt=randPlaza();if(h.rec){h.an=spawnAnimal(h.rec,g.position.clone());if(h.an)h.an.follow=h}}
  else if(h.state==='back'&&d<.3){h.state='idle';if(h.an){h.an.follow=null;h.an.tgt=null;h.an.wait=3;zooAdd(h.rec,h)}else feed(`Le fantôme de « ${h.x.t.slice(0,30)} » revient bredouille : ta ménagerie est pleine de favoris.`);h.rec=null;h.an=null}}
function zooAdd(rec,h){const L=zooList();if(L.length>=15){const v=L.filter(a=>!a.fav).sort((a,b)=>a.at-b.at)[0];if(v){L.splice(L.indexOf(v),1);const m=ZM.find(z=>z.rec===v);if(m){world.remove(m.g);ZM.splice(ZM.indexOf(m),1)}feed(`« ${v.nom} » ${v.lbl} part vivre dans la forêt pour laisser sa place.`)}}
  L.push(rec);vsSave();feed(`Le fantôme de « ${h.x.t.slice(0,30)} » a ramené ${rec.nom}, ${rec.lbl}${rec.rar==='l'?' · légendaire !':rec.rar==='r'?' · rare':''}.`)}
setInterval(()=>{if(!world||!IDLE||!isNight()||!GH.length||!VSready)return;const key=nightKey();VS.nuit=VS.nuit&&VS.nuit.k===key?VS.nuit:{k:key,n:0};if(VS.nuit.n>=3)return;
  if(GH.some(h=>h.state!=='idle')||Date.now()-lastTrip<(window.__osFast?3000:40000))return;lastTrip=Date.now();VS.nuit.n++;vsSave();
  const h=GH[Math.floor(rnd()*GH.length)],L=zooList(),full=L.length>=15&&!L.some(a=>!a.fav),F=FAUNE[STYLE==='ile'?'ile':'campus'];
  const leg=rnd()<.05&&TRO.some(x=>x.statut==='valide'&&Date.now()-Date.parse(x.valideLe||0)<7*864e5),rar=leg?'l':rnd()<.25?'r':'c',pool=F[rar],sp=pool[Math.floor(rnd()*pool.length)];
  h.rec=full?null:{id:'z'+Date.now().toString(36),sp,lbl:'un'+(['tortue','loutre','tortueOr'].includes(sp)?'e':'')+' '+SPN[sp],nom:NOMS[Math.floor(rnd()*NOMS.length)],rar,by:h.x.t.slice(0,40),at:Date.now(),fav:false};
  const a=rnd()*6.283,R=Math.min(BOUNDS*.8,(PLAZA?PLAZA.R:10)*2.6);h.state='out';h.tgt=V(Math.sin(a)*R,0,Math.cos(a)*R);feed(`Le fantôme de « ${h.x.t.slice(0,30)} » part à la lisière…`)},1000);
function openZoo(){const L=zooList(),other=(VS.zoo&&VS.zoo[STYLE==='ile'?'campus':'ile']||[]).length,RN2={c:'',r:' · rare',l:' · légendaire'};
  panel.innerHTML=`<button class="x" id="cls" aria-label="Fermer">×</button><h3><img class="ico" src="img/logo.png" alt="">Ménagerie · ${L.length} / 15</h3><p class="note">Mets une étoile sur ceux que tu veux garder. Quand la carte est pleine, une nouvelle recrue remplace le plus ancien sans étoile. Les fantômes recrutent la nuit, quand tu t'absentes, 3 au plus par nuit.${other?` L'autre monde en garde ${other}.`:''}</p>
   ${L.length?L.slice().sort((a,b)=>b.at-a.at).map(r=>`<div class="zrow"><span><span><b>${esc(r.nom)}</b> · ${esc(SPN[r.sp])}${RN2[r.rar]||''}</span><small>Recruté par « ${esc(r.by)} » · ${new Date(r.at).toLocaleDateString('fr-FR',{day:'numeric',month:'short'})}</small></span><button class="zv" data-v="${r.id}" aria-label="Voir">◎</button><button class="zf${r.fav?' on':''}" data-f="${r.id}" aria-label="${r.fav?'Retirer des favoris':'Mettre en favori'}">★</button></div>`).join(''):'<p>Aucun animal pour l\'instant : les fantômes recrutent la nuit pendant ton absence.</p>'}`;
  panel.classList.add('on');sel=null;$('cls').onclick=close;
  panel.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{const r=L.find(x=>x.id===b.dataset.f);if(r){r.fav=!r.fav;vsSave();openZoo()}});
  panel.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{const m=ZM.find(z=>z.rec.id===b.dataset.v);if(m){close();stopTour();C.want.copy(m.g.position);C.wd=5;C.wp=.3}})}


