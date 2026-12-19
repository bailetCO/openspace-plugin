/* données réelles */
let DB=null,STATE=null,LIVE=false;
function setSrc(t,on){const e=$('src');e.innerHTML='<i></i>';e.append(t);e.classList.toggle('on',!!on)}
function applyState(d){if(!d||!Array.isArray(d.sessions))return;STATE=d;if(applyState.srv&&!applyState.open&&d.routine&&d.maj&&Date.now()-Date.parse(d.maj)>1800000){applyState.open=1;setTimeout(()=>{fireReg().then(ok=>{if(ok)toast('État de plus de 30 minutes : le régisseur passe mettre la page à jour.')})},1500)}if(applyState.srv)applyState.open=1;
  if(!d.sessions.length){setSrc('Régisseur : '+(d.erreurs||'aucune session lue')+' · exemple affiché');return}
  for(const k in RN)delete RN[k];for(const k in COL)delete COL[k];
  (d.salles||[]).forEach(r=>{const c=/^#[0-9a-f]{6}$/i.test(r.couleur)?r.couleur:'#8d99ae';RN[String(r.id)]=String(r.nom||r.id);COL[String(r.id)]=parseInt(c.slice(1),16);if(/^img\/[\w.-]+\.(jpe?g|png|webp)$/.test(String(r.affiche||'')))AFF[String(r.id)]=String(r.affiche)});if(!RN.DIV){RN.DIV='Divers';COL.DIV=0x8d99ae}
  const ok=x=>STL[x]?x:'sleep',old=new Map((ALLAG||AG).map(a=>[a.id,a])),nA=[],nR=[];
  NEWS=new Set(d.sessions.filter(x=>x&&x.passe&&x.passe===d.maj).map(x=>String(x.id)));
  d.sessions.forEach(x=>{const id=String(x.id||'');if(!id)return;const r=RN[x.salle]?String(x.salle):'DIV',tm=Date.parse(x.majLe)||Date.now();
    if(x.archive){nR.push({id,t:String(x.titre||''),p:x.parent||null,r});return}
    const f={id,t:String(x.titre||''),s:String(x.court||x.titre||'').slice(0,28),r,st:ok(x.statut),k:x.type==='native'?'native':'message',ctx:Math.max(0,Math.min(100,+x.contexte||0)),cp:+x.compactions||0,p:x.parent||null,cr:Date.parse(x.creeLe)||0,an:!!x.annexe,
      ch:Array.isArray(x.choix)?x.choix.map(String).slice(0,5):[],sum:String(x.resume||''),q:String(x.question||''),todo:x.aFaire?String(x.aFaire):'',u:x.nonLu?1:0,mac:x.mac?1:0,np:!!x.travailNonPousse,qAt:tm,tAt:tm};
    f.pnj=0;if(LIBRE.has(r)||x.libre){f.st='sleep';f.pnj=1;f.q='';f.todo='';f.ch=[];f.sum='Zone libre : le groupe « '+(RN[r]||r)+' » n’est pas surveillé.'}
    const a=LIVE&&old.get(id);if(a){delete a.optim;Object.assign(a,f);nA.push(a)}else nA.push(f)});
  if(LIVE&&CURV==='tout'){const was=new Set(old.keys());nA.forEach(a=>{if(!was.has(a.id)){const pa=a.p&&nA.find(x=>x.id===a.p);feed(pa?`Nouvelle recrue : « ${a.s} » prend la relève de « ${pa.s} ».`:`Nouvelle discussion : « ${a.s} ».`)}})}
  nA.sort((x,y)=>x.id<y.id?-1:1);ALLAG=nA.slice();ARCHALL=nR.slice();vilFilter();
  const first=!LIVE;LIVE=true;const tm2=new Date(d.maj);
  setSrc(`Données réelles · régisseur passé ${isNaN(tm2)?'récemment':(LANG==='fr'?'le ':'on ')+tm2.toLocaleDateString(LOC(),{day:'numeric',month:'short'})+(LANG==='fr'?' à ':' at ')+tm2.toLocaleTimeString(LOC(),{hour:'2-digit',minute:'2-digit'})}${d.erreurs?' · '+d.erreurs:''}`,true);
  if(world){if(first||sig()!==WSIG){buildWorld(!first);if(first)feed('Tes vraies discussions sont arrivées.')}else{sync();counts();if($('list').classList.contains('on'))drawList();refreshPanel()}}else counts()}
async function live(){if(!window.claude?.use)return;DB=await claude.use('db');if(!DB)return;const tm=setTimeout(()=>setSrc('La base ne répond pas encore : exemple affiché.'),10000);
  DB.doc('etat/courant').onSnapshot(s=>{if(!s.metadata.fromCache)clearTimeout(tm);if(!s.exists){if(!s.metadata.fromCache)setSrc('En attente du premier passage du régisseur : exemple affiché.');return}applyState.srv=!s.metadata.fromCache;applyState(s.data());refBtn()},()=>{clearTimeout(tm);setSrc('Données réelles indisponibles : exemple affiché.')});
  watchDecisions();watchNotes();vsWatch();watchTro();watchObj();watchPouv();
  DB.doc('config/affichage').onSnapshot(s=>{if(!s.exists)return;const m=s.data().monde,st=s.data().style;if(ORDER.includes(m))AFFMK=m;if(SVS.includes(st))AFFSV=st;if(CURV!=='tout')return;let ch=false;if(ORDER.includes(m)&&m!==MK){MK=m;ch=true}if(SVS.includes(st)&&st!==SV){SV=st;ch=true}if(ch&&world)buildWorld()},()=>{})}
let refReady=false;
async function refBtn(){if(refReady||!ROUT())return;refReady=true;const mcp=await claude.use('mcp');if(!mcp)return;
  try{const l=await mcp.listTools('Claude Code Remote');const sv=l.servers.find(x=>x.server==='Claude Code Remote');if(!sv||!sv.tools.some(t=>t.name==='fire_trigger'))return}catch(e){return}
  const b=$('ref');b.hidden=false;b.onclick=async()=>{b.disabled=true;b.textContent='Régisseur lancé…';
    try{MCP=mcp;await mcp.callTool('Claude Code Remote','fire_trigger',{trigger_id:ROUT()});if(REG){REG.fast=1;REG.i=0;REG.wait=0;REG.path=[]}regWatch();toast('Le régisseur repasse : la page se met à jour d\'elle-même d\'ici une à deux minutes.')}
    catch(e){toast('Impossible de lancer le régisseur ('+(e&&e.code||'erreur')+').')}setTimeout(()=>{b.disabled=false;b.textContent='Actualiser'},60000)}}
$('race').onclick=()=>{const ks=KEYS.filter(k=>ZONES[k]&&todoList(k).filter(a=>!A.get(a.id).race).length>=2).sort((a,b)=>todoList(b).length-todoList(a).length);if(!ks.length){toast('Il faut au moins deux actions à faire dans un même projet.');return}startRace(ks[0]);const z=ZONES[ks[0]];stopTour();C.want.copy(z.center);C.wd=24;C.wy=Math.atan2(z.center.x,z.center.z)+Math.PI+.4;C.wp=.85};
const LMODES=['jour','nuit','heure réelle'];$('light').onclick=()=>{LIGHT=LMODES[(LMODES.indexOf(LIGHT)+1)%3];$('light').textContent='Lumière : '+LIGHT};

