/* palette */
const norm=t=>String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
let PAL=[],PI=0;
function palItems(){const acts=[['Lancer la tournée','Ce qui t\'attend, un par un',()=>startTournee()],['Archives','Les discussions rangées',()=>openArchives()],['Liste des discussions','Vue',()=>{$('list').classList.add('on');drawList()}],['Réglages','Monde et style',()=>openSettings()],['Actualiser','Faire repasser le régisseur',()=>doRefresh()],['Raccourcis clavier','Aide',()=>openHelp()],['Me voir de face','Caméra',()=>meView()],['Le village','Réserve et constructions',()=>openVillage()],['Ménagerie','Animaux et favoris',()=>openZoo()],['Trophées','Étapes célébrées et à valider',()=>openTro()],...KEYS.filter(k=>k!=='DIV').map(k=>['Objectifs · '+(RN[k]||k),'Projet',()=>openObj(k)]),
    ...ORDER.filter(k=>k!==MK).map(k=>['Passer l\'Openspace sur '+WORLDS[k].nom,'Réglages',()=>setMonde(k)]),...[['toon','Toon cosy'],['verre','Verre'],['plan','Plan d\'architecte'],['cubes','Figurines en cubes'],['papier','Papier découpé']].filter(([k])=>k!==SV).map(([k,n])=>['Style : '+n,'Réglages',()=>setStyle(k)]),...VIEWS.map((v,i)=>['Vue : '+v[0],'Caméra',()=>{VI=i;view(i)}])];
  return[...AG.map(a=>({g:'Discussions',t:a.t,s:(RN[a.r]||'')+' · '+STL[a.st]+(a.an?' · annexe':''),c:STC[a.st],f:()=>select(a.id)})),...ARCH.map(x=>({g:'Archives',t:x.t,s:'Archives · '+(RN[x.r]||''),c:'#8d8579',f:()=>openArchives()})),...acts.map(([t,s,f])=>({g:'Actions',t,s,c:'#8d99ae',f}))]}
function drawPal(){const q=norm($('palIn').value).split(/\s+/).filter(Boolean);const all=palItems();PAL=(q.length?all.filter(x=>q.every(w=>norm(x.t+' '+x.s).includes(w))):all.filter(x=>x.g!=='Archives')).slice(0,9);PI=Math.min(PI,Math.max(0,PAL.length-1));
  let g='';$('palR').innerHTML=PAL.map((x,i)=>{const h=x.g!==g?`<div class="pgrp">${esc(x.g.toUpperCase())}</div>`:'';g=x.g;return h+`<button class="pr${i===PI?' on':''}" data-i="${i}"><i style="background:${x.c}"></i><span><b>${esc(x.t)}</b><small>${esc(x.s)}</small></span></button>`}).join('')||'<p class="note" style="padding:8px 12px">Rien ne correspond.</p>';
  $('palR').querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>runPal(+b.dataset.i))}
function runPal(i){const x=PAL[i];closeOvl();if(x)x.f()}
function openPal(){closeOvl();const p=$('pal');p.hidden=false;$('palIn').value='';PI=0;drawPal();$('palIn').focus()}
$('palIn').addEventListener('input',()=>{PI=0;drawPal()});
$('palIn').addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();PI=(PI+(e.key==='ArrowDown'?1:-1)+PAL.length)%Math.max(1,PAL.length);drawPal()}else if(e.key==='Enter'){e.preventDefault();runPal(PI)}else if(e.key==='Escape'){e.preventDefault();closeOvl()}});
document.querySelectorAll('.ovl').forEach(o=>o.addEventListener('pointerdown',e=>{if(e.target===o)closeOvl()}));
function closeOvl(){document.querySelectorAll('.ovl').forEach(o=>o.hidden=true)}
const SC=[['Question suivante','N'],['Question précédente','Maj N'],['Action à faire suivante','T'],['Lancer la tournée · suivante','Espace'],['Choisir la réponse','1 à 4'],['Envoyer le choix','Entrée'],['Écrire une réponse','R'],['Envoyer le texte','Ctrl Entrée'],['Ouvrir dans Claude','O'],['Fermer','Échap'],['Ranger','G puis R'],['Passer le relais','G puis L'],['Réveiller (archives)','G puis W'],['Marcher','Flèches · ZQSD'],['Parler au plus proche','E'],['Suivre le personnage','F'],['Me voir de face','M'],['Vue suivante','V'],['Vue d\'ensemble','0'],['Liste','L'],['Aller à…','Ctrl K · /'],['Actualiser (passage du régisseur)','P'],['Cette aide','?']];
function openHelp(){closeOvl();const h=$('help');h.querySelector('.box').innerHTML=`<button class="x" aria-label="Fermer" onclick="this.closest('.ovl').hidden=true">×</button><h3>Raccourcis clavier</h3><p class="note">Ils se taisent quand tu écris. Ranger et passer le relais demandent toujours ta confirmation.</p><div class="grid">${SC.map(([l,k])=>`<div><span>${esc(l)}</span><span>${k.split(' ').map(x=>/^(puis|à|·)$/.test(x)?esc(x):`<kbd>${esc(x)}</kbd>`).join(' ')}</span></div>`).join('')}</div>`;h.hidden=false}
function doRefresh(){const b=$('ref');if(b&&!b.hidden)b.click();else fireReg().then(ok=>toast(ok?'Le régisseur repasse.':'Le régisseur passera à l\'heure.'))}
function openMore(){closeOvl();const m=$('more');const it=[['Actualiser',doRefresh],['Salle du Conseil',()=>openConseil()],['Carte du monde',()=>openWorld()],['Musée',()=>vilGo('musee',true)],['Galerie',()=>openGalerie()],['Réglages',openSettings],['Mes groupes',()=>openGroups()],['Archives',openArchives],['Lumière : '+LIGHT,()=>$('light').click()],['Course folle',()=>$('race').click()],['Visite guidée',()=>{const t=$('tour');if(t)t.click()}],['Le village',openVillage],['Ménagerie',openZoo],['Trophées',openTro],['Objectifs',openObjPick],['Me voir de face',meView],['Retour au comptoir',()=>$('home').click()],['Aller à…',openPal]];
  m.querySelector('.box').innerHTML=it.map(([l],i)=>`<button data-i="${i}">${esc(l)}</button>`).join('');m.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{closeOvl();it[+b.dataset.i][1]()});m.hidden=false}
$('troB').onclick=openTro;$('qQ').onclick=()=>cycle(queueList(),1);$('qT').onclick=()=>cycle(KEYS.flatMap(k=>todoList(k)),1);$('qTour').onclick=()=>TRN?tourGo(1):startTournee();$('qL').onclick=()=>$('lst').click();$('qM').onclick=openMore;
addEventListener('keydown',e=>{const tg=e.target,typing=/INPUT|TEXTAREA|SELECT/.test(tg.tagName),k=(e.key||'').toLowerCase(),c=e.code;
  if((e.ctrlKey||e.metaKey)&&k==='k'){e.preventDefault();e.stopImmediatePropagation();openPal();return}
  if(e.key==='Escape'){const o=[...document.querySelectorAll('.ovl')].some(x=>!x.hidden)||!$('radial').hidden;if(o){closeOvl();hideRadial();e.stopImmediatePropagation();return}return}
  if(typing){if((e.ctrlKey||e.metaKey)&&e.key==='Enter'&&tg.id==='rtx'){e.preventDefault();const b=$('rsend')||$('go');if(b)b.click()}return}
  if(!kbd||e.ctrlKey||e.metaKey||e.altKey||[...document.querySelectorAll('.ovl')].some(x=>!x.hidden))return;
  const stop=()=>{e.preventDefault();e.stopImmediatePropagation()};
  if(GCH&&Date.now()-GCH<2000){GCH=0;const a=sel&&AG.find(x=>x.id===sel);if(k==='r'||k==='l'){stop();if(!a){toast('Choisis d\'abord une discussion.');return}if(k==='l'&&a.an){toast('Une annexe ne passe pas le relais.');return}confirmView(a,k==='r'?'ranger':'relais');return}
    if(k==='w'){stop();if(!ARCH.length){toast('Aucune archive.');return}openArchives();toast('Choisis la discussion à réveiller.');return}return}
  const pn=panel.classList.contains('on');
  if(pn&&/^(Digit|Numpad)[1-5]$/.test(c)){const b=panel.querySelectorAll('.cb')[+c.slice(-1)-1];if(b){stop();b.click()}return}
  if(pn&&c==='Enter'){const go=$('go'),b=$('rsend');if(go){stop();go.click()}else if(b&&panel.querySelector('.cb[aria-pressed=true]')){stop();b.click()}return}
  if(c==='Space'){stop();TRN?tourGo(1):startTournee();return}
  if(c==='Digit0'||c==='Numpad0'){stop();VI=0;view(0);return}
  switch(k){case'n':stop();cycle(queueList(),e.shiftKey?-1:1);break;case't':stop();cycle(KEYS.flatMap(x=>todoList(x)),1);break;
    case'r':{const t=$('rtx');if(t){stop();const d=t.closest('details');if(d)d.open=true;t.focus()}break}
    case'o':if(sel){stop();openClaude(sel)}break;case'g':stop();GCH=Date.now();toast('G puis R : ranger · L : passer le relais · W : réveiller');break;
    case'v':if(VIEWS.length){stop();VI=(VI+1)%VIEWS.length;view(VI)}break;case'l':stop();$('lst').click();break;case'/':stop();openPal();break;
    case'p':stop();doRefresh();break;case'm':stop();meView();break;case'?':stop();openHelp();break;case'f':if(sel){stop();follow2(FOL===sel?null:sel)}break}},true);
