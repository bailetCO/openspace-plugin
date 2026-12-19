/* ---------- la communauté, lot 2 : le village se souvient, les matériaux viennent du vrai travail ---------- */
const COST={banc:{brique:2,planche:1},parterre:{brique:2},lampadaire:{brique:3},arbre:{brique:1,planche:1},kiosque:{brique:4,planche:2,pierre:1}};
const vsNew=()=>({v:1,zoo:{campus:[],ile:[]},nuit:{k:'',n:0},built:[],mat:{brique:6,planche:2,pierre:0,gemme:0},prog:{},cred:[],log:[],vu:Date.now()});
let VS=vsNew(),VSready=false,vsT=0,vsDirty=false,CINE=null,cineAt=0;
function vsSave(){if(CURV==='musee')return;if(!VSready&&DB)return;vsDirty=true;clearTimeout(vsT);vsT=setTimeout(async()=>{VS.vu=Date.now();if(DB){try{await DB.doc(vsPath()).set(JSON.parse(JSON.stringify(VS)))}catch(e){}}vsDirty=false},1500)}
const canPay=t=>{const c=COST[t]||{};return Object.keys(c).every(k=>(VS.mat[k]||0)>=c[k])};
function pay(t){const c=COST[t]||{};for(const k in c)VS.mat[k]-=c[k]}
const matTxt=m=>['brique','planche','pierre','gemme'].filter(k=>m[k]).map(k=>m[k]+' '+k+(m[k]>1?'s':'')).join(', ')||'rien';
function vsCredit(){if(!VSready)return;let ch=false;const add=(k,id)=>{VS.mat[k]=(VS.mat[k]||0)+1;VS.cred.push(id);ch=true};
  for(const d of DECS.values()){if(!d.id||d.statut!=='livré'||VS.cred.includes(d.id)||!vHasSession(d.session))continue;
    if(d.type==='ranger')add('pierre',d.id);else if(d.type==='action'&&/fait/i.test(d.choix||''))add('planche',d.id);else if(['reponse','action','tache','relais','reveiller'].includes(d.type))add('brique',d.id)}
  if(VS.cred.length>400)VS.cred=VS.cred.slice(-400);if(ch)vsSave()}
function vsOpen(){const open=VIL.plots.filter(p=>!p.done&&VS.prog[p.i]!=null);if(!VSready)return open;
  for(const p of VIL.plots){if(open.length>=2)break;if(p.done||VS.prog[p.i]!=null||!plotOk(p))continue;if(canPay(p.type)){pay(p.type);VS.prog[p.i]=0;p.prog=0;open.push(p);vsSave()}}return open}
function vsApply(){if(!world)return;let ch=false;{const L=zooList(),ids=L.map(r=>r.id).join(),cur=ZM.map(m=>m.rec.id).join();if(ids!==cur){ZM.forEach(m=>world.remove(m.g));ZM=[];L.forEach(r=>spawnAnimal(r))}}for(const pl of VIL.plots){const b=VS.built.find(x=>x.i===pl.i);if(b&&!pl.done){pl.type=b.type;pl.prog=1;vilFinish(pl,true);ch=true}else if(!pl.done&&VS.prog[pl.i]!=null){pl.prog=VS.prog[pl.i];vilScaff(pl)}}if(ch)buildNav()}
function vsWatch(){const __p=vsPath();VSUN=DB.doc(__p).onSnapshot(s=>{if(__p!==vsPath())return;if(vsDirty)return;const first=!VSready;
  if(s.exists){const d=s.data();if(d&&d.v===1){VS=Object.assign(vsNew(),d);VS.mat=Object.assign({brique:0,planche:0,pierre:0,gemme:0},d.mat||{});vsApply()}}else if(first){VSready=true;vsSave()}
  VSready=true;troGems();monCheck();if(first){const vu0=VS.vu;vsCredit();setTimeout(()=>vsOffline(vu0),3500)}},()=>{VSready=true})}
function vsOffline(vu0){const gap=Date.now()-(vu0||Date.now());const lines=[];if(gap<10*60000)return;const h=Math.min(8,gap/36e5),n=Math.min(4,Math.floor(h/.75)),done=[];
  for(let k=0;k<n;k++){const op=vsOpen();const pl=op[0];if(!pl)break;pl.prog=1;vilFinish(pl,false);done.push(pl)}
  const liv=[...DECS.values()].filter(d=>d.statut==='livré'&&Date.parse(d.livreLe)>vu0).length;
  if(liv)lines.push(`<li><b>${liv}</b> message${liv>1?'s':''} transmis par le régisseur : autant de matériaux pour le village.</li>`);
  done.forEach(pl=>lines.push(`<li>Construit pendant ton absence : ${TNAME[pl.type]||pl.type}.</li>`));
  const w=AG.filter(a=>a.st==='wait').length;if(w)lines.push(`<li><b>${w}</b> discussion${w>1?'s':''} t'attend${w>1?'ent':''} dans la file.</li>`);
  if(!lines.length||panel.classList.contains('on'))return;const hh=Math.round(gap/36e5);
  panel.innerHTML=`<button class="x" id="cls" aria-label="Fermer">×</button><h3><img class="ico" src="img/logo.png" alt="">Bon retour${hh?' · absent '+hh+' h':''}</h3><ul class="absl">${lines.join('')}</ul><p class="note">Réserve du village : ${matTxt(VS.mat)}.</p><div class="mg">${done.length?'<button class="pb p" id="vVis">Visiter</button>':''}<button class="pb" id="vOk">Merci !</button></div>`;
  panel.classList.add('on');sel=null;$('cls').onclick=close;$('vOk').onclick=close;if($('vVis'))$('vVis').onclick=()=>{const pl=done.at(-1);close();stopTour();C.want.copy(pl.p);C.wd=9;C.wy=Math.atan2(pl.p.x,pl.p.z);C.wp=.4}}
function openVillage(){const nb=VS.built.length,next=VIL.plots.find(p=>!p.done&&VS.prog[p.i]==null),cur=VIL.plots.filter(p=>!p.done&&VS.prog[p.i]!=null);
  panel.innerHTML=`<button class="x" id="cls" aria-label="Fermer">×</button><h3><img class="ico" src="img/logo.png" alt="">Le village</h3>
   <p>Réserve : <b>${matTxt(VS.mat)}</b>.</p><p class="note">Une réponse transmise donne une brique, une action faite une planche, une discussion rangée une pierre. Les gemmes viennent des trophées célébrés.</p>
   <h4>Constructions · ${nb}</h4><p class="note">Quartiers ouverts : ${gemsOpen()} sur 4 (chaque gemme ouvre un quartier de 5 constructions).</p><p class="note">${nb?VS.built.slice(-6).map(b=>b.type).join(', '):'Encore rien : laisse le village tranquille deux minutes.'}</p>
   ${(()=>{const st=(VS.mon&&VS.mon.stage)||0,m=monCompute();return st||m.v.length?`<h4>Le monument · étage ${st} sur 5</h4><p class="note">${st?'Dernier étage : '+MONN[st]+'. ':''}Trophées célébrés : ${m.v.length} sur ${m.N}. ${st<5?(m.al>st?'Le prochain étage est en chantier : il faut au moins une semaine par étage.':'Prochain étage à '+m.th[st]+' trophées'+(st===2?', dont des projets différents':st===4?', avec une étape majeure par projet':'')+'.'):'Le monument est fini. Bravo !'}</p><button class="pb" id="vTro">Trophées</button>`:'<p class="note">Un chantier secret attend sur la place…</p>'})()}
   ${cur.length?`<p>En chantier : ${cur.map(p=>p.type+' ('+Math.round((p.prog||0)*100)+' %)').join(', ')}.</p>`:''}${next?`<p class="note">Prochain chantier : ${next.type}, il faut ${matTxt(COST[next.type])}.</p>`:''}`;
  panel.classList.add('on');sel=null;$('cls').onclick=close;if($('vTro'))$('vTro').onclick=openTro}
setTimeout(()=>{if(!DB)VSready=true},4000);
setInterval(()=>{if(VSready&&!document.hidden){VS.vu=Date.now();vsSave()}},300000);
addEventListener('visibilitychange',()=>{if(document.hidden&&VSready){VS.vu=Date.now();vsSave()}});
