/* fiche, fil d'événements, simulation */
const panel=$('panel');function close(){panel.classList.remove('on');sel=null;sync()}
function toast(t){const el=$('toast');el.textContent=t;el.style.display='block';clearTimeout(toast.h);toast.h=setTimeout(()=>el.style.display='none',3800)}
function feed(t){const d=document.createElement('div');d.textContent=hhmm(Date.now())+' · '+t;$('feed').prepend(d);while($('feed').children.length>3)$('feed').lastChild.remove()}
function select(id){if(id==='ARCH'){openArchives();return}if(id==='REG'){panel.innerHTML=`<button class="x" id="cls" aria-label="Fermer">×</button><h3>Le régisseur</h3><p>Il fait sa tournée des portes, carnet à la main : c'est lui qui relève l'état de toutes tes discussions, une fois par heure de 6 h à 23 h.</p><p class="note">Le bouton Actualiser le fait repasser tout de suite.</p>`;panel.classList.add('on');$('cls').onclick=close;C.want.copy(REG.ch.g.position);C.wd=Math.min(C.wd,14);return}
  const o=A.get(id);if(!o)return;sel=id;const a=o.a,st=stageOf(a.ctx);stopTour();C.want.copy(o.ch.g.position);C.wd=Math.min(C.wd,14);
  const chips=[STL[a.st],a.an?'Annexe':'',isRec(a)&&!a.an?'Nouvelle recrue':'',RN[a.r]||'',a.mac?'Sur ton Mac':'',a.u?'Non lu':'',a.np?'Travail non poussé':''].filter(Boolean).map(t=>`<span class="chip">${esc(t)}</span>`).join('');
  let body='';
  if(a.st==='wait')body=`<div class="q">${esc(a.q||'Une question t\'attend dans la conversation.')}</div><p class="note">${o.num?(meAt?`N° ${o.num} dans la file devant toi`:`N° ${o.num} : main levée au tableau des questions`)+' · ':''}depuis ${since(a.qAt)}</p>${a.k==='native'?'<p class="note">C\'est une fenêtre de l\'app (approbation ou question à choix) : elle se répond dans Claude.</p>':repForm(a,'reponse')}`;
  else if(a.st==='todo')body=`<div class="q t">À faire de ton côté : ${esc(a.todo||'une action t\'attend.')}</div><p class="note">N° ${o.num} au tableau des actions ${esc(RN[a.r]||'')} · attend depuis ${since(a.tAt)}</p>${repForm(a,'action')}`;
  else body=repForm(a,'tache');
  const kids=descLive(a.id),par=a.p?findAny(a.p):null;
  const fam=HAT.has(a.id)?'<p class="note">Chapeau de paille : chef par intérim de discussions dont le chef d\'origine est archivé.</p>':kids?`<p class="note">Couronne : chef de ${kids} discussion${kids>1?'s':''} ouverte${kids>1?'s':''}.</p>`:'';
  const parL=par?(a.an?`<p class="note">Annexe de « ${isLive(par.id)?`<a href="#" data-goto="${esc(par.id)}">${esc(par.t)}</a>`:esc(par.t)+' (archivée)'} » : une discussion temporaire, créée par elle.</p>`:`<p class="note">Lancée par « ${esc(par.t)} »${isLive(par.id)?'':' (archivée)'}</p>`):'';
  const bc=a.ctx>=88?'#ef476f':a.ctx>=70?'#ffd23f':'#2ec4b6';
  panel.innerHTML=`<button class="x" id="cls" aria-label="Fermer">×</button>${isRec(a)?'<img class="hico" src="img/recrue.png" alt="Nouvelle recrue">':''}<h3>${esc(a.t)}</h3>${o.race?'<p class="note"><b>En pleine course folle autour du bâtiment.</b></p>':''}<div class="chips">${chips}</div>
   <div class="age"><div class="bar"><i style="width:${a.ctx}%;background:${bc}"></i></div><span class="note">Contexte ${a.ctx} % · ${SN[st]}${a.cp?' · déjà compactée':''}</span></div>
   <p>${esc(a.sum)}</p>${decLine(a.id)}${noteBox(a.id)}${body}${fam}${parL}${manage(a)}<a class="pb${a.st==='wait'&&a.k==='native'?' p':''}" href="https://claude.ai/code/${encodeURIComponent(a.id)}">${a.st==='wait'?'Répondre dans Claude':'Ouvrir dans Claude'}</a>`;
  panel.classList.add('on');$('cls').onclick=close;bindRep(a);bindManage(a);panel.querySelectorAll('[data-goto]').forEach(x=>x.onclick=ev=>{ev.preventDefault();select(x.dataset.goto)});sync()}
