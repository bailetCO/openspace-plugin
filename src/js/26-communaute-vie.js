/* ---------- la communauté, lot 1 : la vie de village quand tu t'absentes ---------- */
let IDLE_MS=120000,lastIn=Date.now(),IDLE=false,idleAt=0,idleSnap=null;
const VIL={plots:[],site:null,built:[],log:[],jobs:new Map()},VTYPES=['banc','parterre','lampadaire','arbre','kiosque'];
window.__osIdle=sec=>{IDLE_MS=Math.max(1,+sec||120)*1000};
const ADV=['Le socle d\'abord, toujours.','Mesure deux fois, coupe une fois.','Tiens bien le marteau, petit.','À mon époque, on compactait à la main.','Note tout dans ta passation.','Un trophée, ça se mérite.'],REP=['Oui, chef !','Ça tient !','Encore une planche.','Promis !'];
function roleOf(a){const st=stageOf(a.ctx);if(a.an)return{n:'Manutentionnaire',pose:'carry',acc:'box'};if(a.st==='review')return{n:'Inspecteur',pose:'clip',acc:'helmetW'};
  return[{n:'Apprenti porteur',pose:'carry',acc:'box'},{n:hash(a.id)%2?'Peintre':'Jardinier',pose:'paint',acc:'brush'},{n:'Bâtisseur',pose:'hammer',acc:'helmet'},{n:'Chef de chantier',pose:'clip',acc:'helmetW'},{n:'Sage',pose:'chat',acc:'book'}][st]}
function gradeOf(a){const d=a.cr?(Date.now()-a.cr)/864e5:0;return d>=14||a.cp>=3?'maître':d>=3||a.cp>=1?'compagnon':'apprenti'}
function vilBuild(){VIL.plots=[];if(!PLAZA)return;if(MK==='musee'){VIL.site=null;return}const Rp=PLAZA.R,isl=STYLE==='ile',sx=-Math.min(6.6,Rp*.5),sz=-1;
  const g=new THREE.Group();g.position.set(sx,0,sz);world.add(g);ob(g,'circ',0,0,1.85);
  for(let i=0;i<16;i++){const a=i/16*Math.PI*2;box(.62,.85+(i%3)*.14,.07,isl?0x8a5a3b:0xc89660,Math.sin(a)*1.7,.45,Math.cos(a)*1.7,g,a)}
  const tarp=new THREE.Mesh(new THREE.ConeGeometry(1.4,2.1,7),mat(0x6c5b9b));tarp.position.y=1.05;tarp.castShadow=true;g.add(tarp);
  const sg=sign('Chantier secret','#ffd23f','#2a2238',1.5);sg.position.set(0,2.35,0);sg.rotation.y=Math.atan2(-sx,-sz);g.add(sg);VIL.site={p:V(sx,0,sz),g};
  const cand=[];for(let i=0;i<18;i++){const a=i/18*Math.PI*2+.17,r=Rp*.6,x=Math.sin(a)*r,z=Math.cos(a)*r;if(Math.abs(x)<2.6&&z>-1.2)continue;if(Math.hypot(x,z+4.2)<4.2)continue;if(Math.hypot(x-sx,z-sz)<4.8)continue;if(cand.some(c=>Math.hypot(c.x-x,c.z-z)<3.6))continue;cand.push({x,z,a})}
  cand.slice(0,6).forEach((c,i)=>VIL.plots.push({i,p:V(c.x,0,c.z),a:c.a,prog:0,type:VTYPES[i%VTYPES.length],g:null,done:false}));
  if(OUT)OUT.angs.forEach((a,j)=>VIL.plots.push({i:100+j,p:V(Math.sin(a)*OUT.r,0,Math.cos(a)*OUT.r),a,prog:0,type:T20[j],g:null,done:false,out:true}));
  VIL.site.key=null;zooBuild();setTimeout(monDraw,0);VIL.plots.forEach(pl=>{const b=VS.built.find(x=>x.i===pl.i);if(b){pl.type=b.type;pl.done=true;pl.prog=1;vilFinish(pl,true)}else if(VS.prog[pl.i]!=null){pl.prog=VS.prog[pl.i];vilScaff(pl)}});ANIM.push(t=>netTick(t));setTimeout(netDraw,0);{const mg=VIL.plots.find(p=>p.type==='montgolfiere'&&VS.built.some(b=>b.i===p.i));if(mg&&!VIEWS.some(v=>v[0]==='Montgolfière'))VIEWS.push(['Montgolfière',mg.p.clone(),24,Math.atan2(mg.p.x,mg.p.z)+Math.PI,.32])}}
function vilScaff(pl){if(pl.g)return;const g=new THREE.Group();g.position.copy(pl.p);world.add(g);pl.g=g;[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]].forEach(([x,z])=>box(.06,1.7,.06,0x8a5a3b,x,.85,z,g));
  box(1.35,.05,.3,0xc89660,0,1.1,.6,g);box(.5,.25,.35,0xd2c2a8,-.2,.13,0,g);box(.35,.18,.3,0xb5543a,.3,.09,.05,g);pl.ghost=box(.9,.05,.9,0xffd23f,0,.06,0,g,0,false);pl.ghost.material=new THREE.MeshBasicMaterial({color:0xffd23f,transparent:true,opacity:.45})}
function vilFinish(pl,silent){if(pl.g){world.remove(pl.g);pl.g=null}const x=pl.p.x,z=pl.p.z,isl=STYLE==='ile';
  if(DRAW[pl.type]){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=Math.atan2(-x,-z);world.add(g);const rr=DRAW[pl.type](g,isl);ob(g,'circ',0,0,rr||1.2)}else if(pl.type==='banc')bench(world,x,z,pl.a+Math.PI);else if(pl.type==='parterre')flowers(world,x,z,.75);else if(pl.type==='lampadaire'){if(isl){ob(world,'circ',x,z,.1);box(.12,2.2,.12,0x6b4a2b,x,1.1,z);lantern(world,x,2.25,z)}else lampPost(world,x,z)}
  else if(pl.type==='arbre'){isl?palm(world,x,z,.85):roundTree(world,x,z,.9)}
  else{ob(world,'circ',x,z,1.15);cyl(1.1,1.15,.15,0xd2c2a8,x,.08,z,world,16);[0,1,2,3].forEach(k=>{const a=k/4*Math.PI*2+.78;cyl(.05,.05,1.6,0xf4efe6,x+Math.sin(a)*.9,.9,z+Math.cos(a)*.9,world,8)});const rf=new THREE.Mesh(new THREE.ConeGeometry(1.4,.8,8),mat(0xff7a3d));rf.position.set(x,2.05,z);rf.castShadow=true;world.add(rf)}
  pl.done=true;if(!silent){buildNav();if(!VS.built.some(b=>b.i===pl.i))VS.built.push({i:pl.i,type:pl.type,at:Date.now()});delete VS.prog[pl.i];const ws=[...A.values()].filter(o=>{const j=VIL.jobs.get(o.a.id);return j&&j.plot===pl.i}).map(o=>'« '+o.a.s+' »').slice(0,3);
    const msg=`${ws.length?ws.join(', ')+' ont':'Les habitants ont'} fini ${TNAME[pl.type]||pl.type}${pl.out?'':' sur la place'}.`;VIL.log.push({t:Date.now(),msg,plot:pl.i});VS.log.push({t:Date.now(),msg});VS.log=VS.log.slice(-30);if(netOn()){VS.net=Math.min(zoneOrder().length,(VS.net||0)+1);setTimeout(netDraw,0)}vsSave();feed(msg)}}
function vilAssign(){const want=new Map();if(!PLAZA||!VIL.site){VIL.jobs=want;vilAcc();return}
  const busyD=id=>{const d=DECS.get(id);return d&&['ranger','relais'].includes(d.type)&&['en-attente','en-cours'].includes(d.statut)};
  const all=[...A.values()].filter(o=>!o.race&&!busyD(o.a.id)),sl=all.filter(o=>o.a.st==='sleep'&&!o.a.an&&!o.a.pnj);
  const S=VIL.site.p,toC=Math.atan2(-S.x,-S.z);
  const young=sl.filter(o=>stageOf(o.a.ctx)<=1).slice(0,4),old=young.length?sl.filter(o=>stageOf(o.a.ctx)>=3).slice(0,2):[];
  young.forEach((o,i)=>{const a=toC+(i-(young.length-1)/2)*.62,p=S.clone().add(V(Math.sin(a)*2.3,0,Math.cos(a)*2.3));want.set(o.a.id,{kind:'mon',p,r:a+Math.PI,pose:'hammer',role:{n:'Bâtisseur du monument',acc:'helmet'}})});
  old.forEach((o,i)=>{const a=toC+(i?.55:-.55)*1.6,p=S.clone().add(V(Math.sin(a)*3.4,0,Math.cos(a)*3.4));want.set(o.a.id,{kind:'sage',p,r:a+Math.PI,pose:'chat',role:{n:'Sage',acc:'book'}})});
  {const op=vsOpen(),open=op.length?op:VIL.plots.filter(p=>p.done).slice(0,3);all.filter(o=>o.a.pnj&&!want.has(o.a.id)).forEach((o,i)=>{const role={n:'Ouvrier du village',acc:'helmet'};
    if(!open.length){const a=toC+1.6+i*.7,p=S.clone().add(V(Math.sin(a)*3.1,0,Math.cos(a)*3.1));want.set(o.a.id,{kind:'mon',p,r:a+Math.PI,pose:'hammer',role});return}
    const pl=open[i%open.length],k=Math.floor(i/open.length),a=pl.a+Math.PI+(k%5-2)*.75,d=1.3+Math.floor(k/5)*.7,p=pl.p.clone().add(V(Math.sin(a)*d,0,Math.cos(a)*d));want.set(o.a.id,{kind:'plot',plot:pl.i,p,r:Math.atan2(pl.p.x-p.x,pl.p.z-p.z),pose:'hammer',role})})}
  if(IDLE){const op=vsOpen(),open=op.length?op:VIL.plots.filter(p=>p.done).slice(0,3);const rest=all.filter(o=>(o.a.st==='sleep'||o.a.st==='review')&&!want.has(o.a.id));
    if(open.length)rest.forEach((o,i)=>{const pl=open[i%open.length],k=Math.floor(i/open.length),role=roleOf(o.a);let p,r;
      if(role.pose==='carry'&&Math.floor(clock/9+hash(o.a.id)%3)%2){const a=pl.a+.5;p=pl.p.clone().multiplyScalar(1.28);p.x+=Math.sin(a)*.6;p.z+=Math.cos(a)*.6;r=Math.atan2(pl.p.x-p.x,pl.p.z-p.z)}
      else{const a=pl.a+Math.PI+(k%5-2)*.75,d=1.3+Math.floor(k/5)*.7;p=pl.p.clone().add(V(Math.sin(a)*d,0,Math.cos(a)*d));r=Math.atan2(pl.p.x-p.x,pl.p.z-p.z)}
      want.set(o.a.id,{kind:'plot',plot:pl.i,p,r,pose:role.pose,role})})}
  meetWant(want);VIL.jobs=want;vilAcc()}
function vilAcc(){for(const o of A.values()){const j=VIL.jobs.get(o.a.id),acc=j&&j.role&&j.role.acc;if(!o.accs){if(!acc)continue;const c=o.ch,hh=.27;o.accs={
    helmet:(()=>{const m=new THREE.Mesh(new THREE.SphereGeometry(hh*1.12,14,8,0,Math.PI*2,0,Math.PI*.5),mat(0xffc83d));m.position.y=hh*.18;c.head.add(m);return m})(),
    helmetW:(()=>{const m=new THREE.Mesh(new THREE.SphereGeometry(hh*1.12,14,8,0,Math.PI*2,0,Math.PI*.5),mat(0xf4efe6));m.position.y=hh*.18;c.head.add(m);return m})(),
    box:(()=>{const m=new THREE.Mesh(new THREE.BoxGeometry(.34,.26,.26),mat(0xc89660));m.position.set(0,.32,.34);c.tor.add(m);return m})(),
    brush:(()=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(.02,.02,.4,6),mat(0x8a5a3b));m.position.set(0,-.6,.1);m.rotation.x=1.3;c.arms[1].add(m);return m})(),
    book:(()=>{const m=new THREE.Mesh(new THREE.BoxGeometry(.2,.26,.06),mat(0x6c5b9b));m.position.set(0,-.55,.12);m.rotation.x=-.5;c.arms[0].add(m);return m})()}}
  for(const k in o.accs)o.accs[k].visible=k===acc&&!(k==='helmet'&&o.a.an)}}
setInterval(()=>{if(!world||!VIL.plots.length)return;for(const pl of VIL.plots){if(pl.done)continue;let n=0;for(const o of A.values()){const j=VIL.jobs.get(o.a.id);if(j&&j.plot===pl.i&&!o.path.length&&o.ch.g.position.distanceTo(pl.p)<2.4)n++}
  if(n&&VS.prog[pl.i]!=null){if(!pl.g)vilScaff(pl);pl.prog=Math.min(1,pl.prog+n*.5/150);VS.prog[pl.i]=pl.prog;if(rnd()<.04)vsSave();if(pl.ghost)pl.ghost.scale.set(1,1+pl.prog*20,1);if(pl.prog>=1){vilFinish(pl,false);vilAssign();sync()}}}
  for(const o of A.values()){const j=VIL.jobs.get(o.a.id);if(!j||o.path.length||o.talkUntil>clock)continue;if(j.kind==='sage'&&rnd()<.05)say(o,ADV[Math.floor(rnd()*ADV.length)],3.2);else if(j.kind==='mon'&&rnd()<.012)say(o,REP[Math.floor(rnd()*REP.length)],2)}},500);
function vilIdleStart(){IDLE=true;idleAt=Date.now();idleSnap={wait:AG.filter(a=>a.st==='wait').length,todo:AG.filter(a=>a.st==='todo').length,log:VIL.log.length,ids:new Set(AG.map(a=>a.id))};
  feed('Tu t\'es éloigné : le village s\'éveille.');vilAssign();sync();if(!panel.classList.contains('on')&&!C.tw){C.want.set(0,0,0);C.wd=Math.max(Math.min(C.wd,40),PLAZA?PLAZA.R*2.4:26);C.wp=.62}}
function vilReturn(){IDLE=false;CINE=null;C.tw=null;const mins=Math.round((Date.now()-idleAt)/60000);for(const o of A.values())o.rush=clock+6;vilAssign();sync();
  const built=VIL.log.slice(idleSnap?idleSnap.log:0),nw=AG.filter(a=>a.st==='wait').length,nt=AG.filter(a=>a.st==='todo').length,neu=AG.filter(a=>idleSnap&&!idleSnap.ids.has(a.id));
  const lines=[nw>idleSnap.wait?`<li><b>${nw-idleSnap.wait}</b> nouvelle${nw-idleSnap.wait>1?'s':''} question${nw-idleSnap.wait>1?'s':''} dans la file.</li>`:'',nt>idleSnap.todo?`<li><b>${nt-idleSnap.todo}</b> nouvelle${nt-idleSnap.todo>1?'s':''} action${nt-idleSnap.todo>1?'s':''} à faire.</li>`:'',neu.length?`<li>${neu.length} nouvelle${neu.length>1?'s':''} discussion${neu.length>1?'s':''} : ${neu.slice(0,3).map(a=>'« '+esc(a.s)+' »').join(', ')}.</li>`:'',...built.map(b=>`<li>${esc(b.msg)}</li>`)].filter(Boolean);
  if(!lines.length){toast('Bon retour !');return}if(panel.classList.contains('on'))return;
  panel.innerHTML=`<button class="x" id="cls" aria-label="Fermer">×</button><h3><img class="ico" src="img/logo.png" alt="">Pendant ton absence${mins?' · '+mins+' min':''}</h3><ul class="absl">${lines.join('')}</ul><div class="mg">${built.length?'<button class="pb p" id="vVis">Visiter</button>':''}<button class="pb" id="vOk">Merci !</button></div>`;
  panel.classList.add('on');sel=null;$('cls').onclick=close;$('vOk').onclick=close;if($('vVis'))$('vVis').onclick=()=>{const pl=VIL.plots[built.at(-1).plot];close();if(pl){stopTour();C.want.copy(pl.p);C.wd=9;C.wy=Math.atan2(pl.p.x,pl.p.z);C.wp=.4}}}
{const poke=()=>{lastIn=Date.now();if(IDLE)vilReturn()};['pointerdown','keydown','wheel','touchstart'].forEach(ev=>addEventListener(ev,poke,{capture:true,passive:true}));let pm=0;addEventListener('pointermove',()=>{const n=Date.now();if(n-pm>400){pm=n;poke()}},{capture:true,passive:true})}
setInterval(()=>{if(!IDLE&&world&&Date.now()-lastIn>IDLE_MS&&!document.hidden)vilIdleStart()},1000);
setInterval(()=>{if(IDLE&&!C.tw&&!panel.classList.contains('on')&&!(typeof tour!=='undefined'&&tour))C.wy+=.0012},50);
{const _sel2=select;select=function(id){_sel2(id);const j=VIL.jobs.get(id),a=AG.find(x=>x.id===id);if(j&&a&&sel===id){const h=panel.querySelector('h3');if(h)h.insertAdjacentHTML('afterend',`<p class="note">Dans la communauté : <b>${esc(j.role.n)}</b>, ${gradeOf(a)}.</p>`)}}}


