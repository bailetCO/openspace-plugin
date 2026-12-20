/* ---------- édition : Openspace (gratuit) ou Openspace Pro ---------- */
// Dans l'édition gratuite, les fonctions Pro sont remplacées par une vitrine « Openspace Pro ».
// Ce fichier s'exécute tôt : les fonctions visées sont des déclarations, donc déjà définies (hoisting).
const PRO=EDITION==='pro',PRO_MAX_GROUPES=3;
const PRO_URL='';   // lien de la page d'achat, à remplir au lancement
const PRO_LISTE=['Groupes illimités et propositions du régisseur','Jusqu’à 8 villages, Carte du monde, thèmes et monuments','L’Île et les 6 cartes au décor vivant','4 styles en plus : Verre, Plan d’architecte, Figurines en cubes, Papier découpé','Ranger, passer le relais, réveiller, archives et annexes','Le Musée et sa Galerie','La Salle du Conseil et les fiches de méthodes','Objectifs, trophées, monument et constructions','La Ménagerie et le travelling caméra'];
function proVitrine(quoi){try{stopTour()}catch(e){}
  panel.innerHTML=`<button class="x" id="cls" aria-label="Fermer">×</button><h3>Openspace Pro</h3><p class="note">${quoi?'« '+esc(tr(quoi))+' » '+tr('fait partie d’Openspace Pro.'):tr('Débloque tout l’Openspace.')}</p><ul class="prol">${PRO_LISTE.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><p class="note">${tr('Paiement unique, mises à jour comprises. Ton village, tes groupes et tes réglages sont conservés.')}</p><div class="opts">${PRO_URL?`<a class="opt" href="${PRO_URL}" target="_blank" rel="noopener">${tr('Découvrir Openspace Pro')}</a>`:`<span class="note">${tr('Bientôt disponible.')}</span>`}</div>`;
  panel.classList.add('on');$('cls').onclick=close}
if(!PRO){
  const vit=q=>()=>proVitrine(q);
  openConseil=vit('Salle du Conseil');openGalerie=vit('Galerie du Musée');openWorld=vit('Carte du monde');
  openZoo=vit('Ménagerie');openTro=vit('Trophées');troForm=vit('Célébrer une étape');openObj=vit('Objectifs');openObjPick=vit('Objectifs');
  openArchives=vit('Archives');openVillage=vit('Réserve et constructions');meView=vit('Caméra');
  regBubble=()=>{};spawnAnimal=()=>{};ghostSync=()=>{};
  {const o=vilGo;vilGo=(id,...r)=>id==='tout'?o(id,...r):proVitrine(id==='musee'?'Musée':'Mes villages')}
  {const o=setStyle;setStyle=k=>k==='toon'?o(k):proVitrine('Styles')}
  {const o=setMonde;setMonde=k=>k==='campus'?o(k):proVitrine('L’Île et les cartes')}
  {const o=buildWorld;buildWorld=(...r)=>{MK='campus';SV='toon';try{if(typeof CURV!=='undefined'&&CURV!=='tout')CURV='tout'}catch(e){}return o(...r)}}
  {const o=sendDecision;sendDecision=(a,type,...r)=>['ranger','relais','reveiller','proposer-groupes'].includes(type)?proVitrine({ranger:'Ranger',relais:'Passer le relais',reveiller:'Réveiller','proposer-groupes':'Proposer des groupes'}[type]):o(a,type,...r)}
  {const o=grpSave;grpSave=(salles,...r)=>(salles||[]).filter(g=>g.id!=='DIV').length>PRO_MAX_GROUPES&&(salles||[]).filter(g=>g.id!=='DIV').length>((GRP&&GRP.salles)||[]).filter(g=>g.id!=='DIV').length?(proVitrine('Plus de 3 groupes'),false):o(salles,...r)}
  {const PV_PRO=['ranger','trophees','oeuvres','rendus','conseil','depots'];const o=pouvBind;pouvBind=(...r)=>{const x=o(...r);
    panel.querySelectorAll('input[data-pv]').forEach(i=>{if(PV_PRO.includes(i.dataset.pv)){i.checked=false;i.disabled=true;const b=i.parentNode.querySelector('b');if(b&&!b.querySelector('.pro'))b.insertAdjacentHTML('beforeend',' <span class="pro">Pro</span>')}});
    panel.querySelectorAll('[data-s],[data-m]').forEach(b=>{const k=b.dataset.s||b.dataset.m;if(k!=='toon'&&k!=='campus'&&!b.querySelector('.pro'))b.insertAdjacentHTML('afterbegin','<span class="pro">Pro</span> ')});
    if(!panel.querySelector('#proB')){const h=panel.querySelector('h3');if(h)h.insertAdjacentHTML('afterend','<div class="opts"><button class="opt" id="proB"><span class="pro">Pro</span> Openspace Pro</button></div>')}
    if($('proB'))$('proB').onclick=()=>proVitrine();return x}}
}
