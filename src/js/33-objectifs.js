/* ---------- objectifs par projet, et le régisseur qui vient te voir ---------- */
let OBJ={},OBJready=false;
function watchObj(){DB.collection('objectifs').limit(100).onSnapshot(q=>{OBJ={};q.docs.forEach(s=>{OBJ[s.id]=s.data()});OBJready=true},()=>{OBJready=true})}
setTimeout(()=>{if(!DB)OBJready=true},4000);
const objPending=()=>KEYS.filter(k=>k!=='DIV'&&!OBJ[k]&&!((VS.objLater||{})[k]>Date.now()));
function regBubble(txt){if(!REG)return;let b=REG.tag.querySelector('.bub');if(!b){REG.tag.insertAdjacentHTML('afterbegin','<div class="bub"></div>');b=REG.tag.querySelector('.bub')}b.textContent=txt;REG.tag.classList.toggle('talk',!!txt)}
function regRelease(){if(!REG)return;REG.visit=null;REG.face=null;REG.path=[];regBubble('')}
{const _rs=regStep;regStep=function(dt){if(REG&&REG.visit){REG.wait=1;return}_rs(dt)}}
setInterval(()=>{if(!REG||!me||!VSready||!OBJready||IDLE||!world)return;if(REG.visit){if(Date.now()-REG.visit.at>90000){VS.objLater=VS.objLater||{};VS.objLater[REG.visit.room]=Date.now()+3600e3;vsSave();regRelease()}return}
  const p=objPending().filter(k=>!LIBRE.has(k));if(!p.length||panel.classList.contains('on'))return;const room=p[0],tgt=me.g.position.clone().add(V(Math.sin(me.g.rotation.y)*1.5,0,Math.cos(me.g.rotation.y)*1.5));
  REG.visit={room,at:Date.now()};REG.fast=1;REG.path=findPath(REG.ch.g.position,tgt);REG.face=me.g.position.clone();regBubble(`Le projet ${RN[room]||room} n'a pas encore d'objectifs. On les règle ?`);feed(`Le régisseur vient te voir : le projet ${RN[room]||room} n'a pas encore d'objectifs.`)},8000);
{const _s3=select;select=function(id){if(id==='REG'&&REG&&REG.visit){openObj(REG.visit.room);return}_s3(id)}}
function openObj(room,draft){const o=draft||JSON.parse(JSON.stringify(OBJ[room]||{init:{phrase:'',date:''},etapes:[{t:'',fait:false},{t:'',fait:false},{t:'',fait:false}],fin:{date:'',critere:'',fait:false},sav:[{t:'',fait:false}],versions:[{v:'2.0',t:'',fait:false},{v:'3.0',t:'',fait:false},{v:'4.0',t:'',fait:false}]}));const was=JSON.stringify(OBJ[room]||{});
  const inp=(id,v,ph)=>`<input class="oin" data-k="${id}" value="${esc(v||'')}" placeholder="${esc(ph)}" maxlength="120">`,chk=(id,v)=>`<input type="checkbox" class="ock" data-k="${id}" ${v?'checked':''} aria-label="Fait">`;
  const row=(id,item,ph)=>`<div class="orow">${chk(id+'.fait',item.fait)}${inp(id+'.t',item.t,ph)}</div>`;
  panel.innerHTML=`<button class="x" id="cls" aria-label="Fermer">×</button><h3>Objectifs · ${esc(RN[room]||room)}</h3><p class="note">Coche une étape quand elle est franchie : elle devient un trophée.</p>
   <h4>1 · Initialisation</h4>${inp('init.phrase',o.init.phrase,'Le projet en une phrase')}${inp('init.date',o.init.date,'Date de départ')}
   <h4>2 · Étapes clés</h4><div id="oEt">${o.etapes.map((e,i)=>row('etapes.'+i,e,'Étape '+(i+1))).join('')}</div><button class="pb" id="oAdd">+ Ajouter une étape</button>
   <h4>3 · Finalisation et publication</h4><div class="orow">${chk('fin.fait',o.fin.fait)}${inp('fin.critere',o.fin.critere,'Critère de sortie')}</div>${inp('fin.date',o.fin.date,'Date visée')}
   <h4>4 · Après la sortie : SAV et mises à jour importantes</h4>${o.sav.map((e,i)=>row('sav.'+i,e,'Mise à jour importante')).join('')}
   <h4>5 · Versions suivantes</h4>${o.versions.map((e,i)=>`<div class="orow">${chk('versions.'+i+'.fait',e.fait)}<b style="min-width:34px">${esc(e.v)}</b>${inp('versions.'+i+'.t',e.t,'La grande idée de la '+e.v)}</div>`).join('')}
   <div class="mg"><button class="pb p" id="oSave">Enregistrer mes objectifs</button><button class="pb" id="oLater">Plus tard</button></div>`;
  panel.classList.add('on');sel=null;$('cls').onclick=close;
  const read=()=>{panel.querySelectorAll('[data-k]').forEach(el=>{const ks=el.dataset.k.split('.');let t=o;for(let i=0;i<ks.length-1;i++)t=t[isNaN(ks[i])?ks[i]:+ks[i]];t[ks.at(-1)]=el.type==='checkbox'?el.checked:el.value.trim()})};
  $('oAdd').onclick=()=>{read();o.etapes.push({t:'',fait:false});openObj(room,o)};
  $('oLater').onclick=()=>{VS.objLater=VS.objLater||{};VS.objLater[room]=Date.now()+24*3600e3;vsSave();if(REG&&REG.visit&&REG.visit.room===room)regRelease();close()};
  $('oSave').onclick=async()=>{read();const old=JSON.parse(was||'{}'),done=[];const fin=(a,b)=>a&&a.fait&&!(b&&b.fait);
    o.etapes.forEach((e,i)=>{if(e.t&&fin(e,(old.etapes||[])[i]))done.push({titre:e.t,majeur:false})});if(fin(o.fin,old.fin))done.push({titre:o.fin.critere||'Publication',majeur:true});
    o.sav.forEach((e,i)=>{if(e.t&&fin(e,(old.sav||[])[i]))done.push({titre:e.t,majeur:false})});o.versions.forEach((e,i)=>{if(fin(e,(old.versions||[])[i]))done.push({titre:'Version '+e.v+(e.t?' : '+e.t:''),majeur:true})});
    o.majLe=new Date().toISOString();o.etapes=o.etapes.filter((e,i)=>e.t||i<3);
    if(DB){try{await DB.doc('objectifs/'+room).set(o)}catch(e){toast('Non enregistré ('+(e&&e.code||'erreur')+').');return}}OBJ[room]=o;
    for(const d of done){const t={projet:room,titre:d.titre.slice(0,120),majeur:d.majeur,statut:'valide',par:'objectifs',creeLe:new Date().toISOString(),valideLe:new Date().toISOString()};if(DB){try{const r=await DB.collection('trophees').add(t);t.id=r.id}catch(e){}}else{t.id='t'+Date.now()+rnd();TRO.push(t)}}
    if(REG&&REG.visit&&REG.visit.room===room){regRelease();feed('Le régisseur repart, content : les objectifs de '+(RN[room]||room)+' sont réglés.')}close();
    if(done.length){troGems();fete(`${done.length} étape${done.length>1?'s':''} franchie${done.length>1?'s':''} pour ${RN[room]||room} : ${done.length>1?'autant de trophées':'un trophée'} !`,false);monCheck()}else toast('Objectifs enregistrés.')}}

function openObjPick(){const ks=KEYS.filter(k=>k!=='DIV');panel.innerHTML=`<button class="x" id="cls" aria-label="Fermer">×</button><h3>Objectifs des projets</h3>${ks.map(k=>`<button class="li" data-o="${esc(k)}"><span class="dot" style="background:${OBJ[k]?'#43aa8b':'#ff7a3d'}"></span><span class="t">${esc(RN[k]||k)}</span><span class="pc">${OBJ[k]?'Réglés':'À régler'}</span></button>`).join('')}`;
  panel.classList.add('on');sel=null;$('cls').onclick=close;panel.querySelectorAll('[data-o]').forEach(x=>x.onclick=()=>openObj(x.dataset.o))}


