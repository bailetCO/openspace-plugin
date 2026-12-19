{
const $=i=>document.getElementById(i);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const AG=[
 {id:'d01',t:'Boutique · Lancement de la boutique',s:'Lancement boutique',r:'BTQ',st:'work',ctx:62,cp:1,sum:'Coordonne le paiement, les fiches produits et la livraison.'},
 {id:'d02',t:'Boutique · Paiement en ligne',s:'Paiement',r:'BTQ',st:'wait',k:'relais',ctx:41,cp:0,p:'d01',sum:'Le paiement test fonctionne, reste à choisir le prestataire.',q:'Je branche le paiement par carte seulement, ou aussi le virement ?',ch:['Carte seulement','Carte et virement','On en parle demain']},
 {id:'d03',t:'Boutique · Fiches produits',s:'Fiches produits',r:'BTQ',st:'todo',ctx:28,cp:0,p:'d01',sum:'12 fiches rédigées, photos à ajouter.',todo:'Envoyer les photos des 12 produits.'},
 {id:'d04',t:'Boutique · Calcul des frais de port',s:'Frais de port',r:'BTQ',st:'work',ctx:19,cp:0,p:'d01',an:true,sum:'Annexe : compare les grilles de tarifs.'},
 {id:'d05',t:'Boutique · Page d\'accueil',s:'Page d\'accueil',r:'BTQ',st:'sleep',ctx:91,cp:3,sum:'Page d\'accueil livrée et en ligne.'},
 {id:'d06',t:'Météo · Appli principale',s:'Appli météo',r:'MET',st:'work',ctx:73,cp:2,sum:'Écran d\'accueil et prévisions à 7 jours en cours.'},
 {id:'d07',t:'Météo · Alertes de pluie',s:'Alertes pluie',r:'MET',st:'wait',k:'relais',ctx:33,cp:0,p:'d06',sum:'Les alertes arrivent bien sur le téléphone de test.',q:'J\'envoie l\'alerte 30 minutes ou 1 heure avant la pluie ?',ch:['30 minutes','1 heure','Laisse le choix']},
 {id:'d08',t:'Météo · Radar animé',s:'Radar',r:'MET',st:'review',ctx:55,cp:0,p:'d06',sum:'Radar terminé, à relire avant publication.'},
 {id:'d09',t:'Météo · Icônes du ciel',s:'Icônes',r:'MET',st:'sleep',ctx:12,cp:0,p:'d06',an:true,sum:'Annexe : 24 icônes dessinées.'},
 {id:'d10',t:'Blog · Recettes de Noël',s:'Recettes de Noël',r:'BLG',st:'todo',ctx:47,cp:0,sum:'Six recettes rédigées.',todo:'Relire et valider les six recettes.'},
 {id:'d11',t:'Blog · Newsletter',s:'Newsletter',r:'BLG',st:'sleep',ctx:22,cp:0,sum:'Newsletter de décembre envoyée.'},
 {id:'d12',t:'Blog · Référencement',s:'Référencement',r:'BLG',st:'work',ctx:84,cp:2,sum:'Optimise les titres et descriptions de 40 articles.'},
 {id:'d13',t:'Blog · Photos des plats',s:'Photos',r:'BLG',st:'todo',ctx:16,cp:0,sum:'Liste des photos manquantes prête.',todo:'Prendre les photos des desserts.'},
 {id:'d14',t:'Jeu · Niveau 3 : la forêt',s:'Niveau forêt',r:'JEU',st:'work',ctx:58,cp:1,sum:'Plateformes et ennemis du niveau 3.'},
 {id:'d15',t:'Jeu · Sons et musique',s:'Sons',r:'JEU',st:'wait',k:'relais',ctx:24,cp:0,p:'d14',sum:'Trois ambiances proposées pour la forêt.',q:'Quelle ambiance pour la forêt ?',ch:['Calme et magique','Rythmée','Mystérieuse']},
 {id:'d16',t:'Jeu · Boss final',s:'Boss final',r:'JEU',st:'todo',ctx:66,cp:1,sum:'Le boss est jouable, à tester.',todo:'Tester le boss et noter sa difficulté.'},
 {id:'d17',t:'Jeu · Menus',s:'Menus',r:'JEU',st:'fail',ctx:38,cp:0,sum:'Le test des menus a échoué, à relancer.'},
 {id:'d18',t:'Jeu · Sauvegarde',s:'Sauvegarde',r:'JEU',st:'sleep',ctx:95,cp:4,sum:'Sauvegarde automatique terminée.'},
 {id:'d19',t:'Podcast · Épisode 12',s:'Épisode 12',r:'POD',st:'work',ctx:44,cp:0,sum:'Montage et notes de l\'épisode 12.'},
 {id:'d20',t:'Podcast · Invités du mois',s:'Invités',r:'POD',st:'todo',ctx:31,cp:0,sum:'Trois invités contactés.',todo:'Confirmer la date avec l\'invitée de janvier.'},
 {id:'d21',t:'Podcast · Transcriptions',s:'Transcriptions',r:'POD',st:'sleep',ctx:8,cp:0,p:'d19',an:true,sum:'Annexe : transcription de l\'épisode 11.'},
 {id:'d22',t:'Podcast · Jingle',s:'Jingle',r:'POD',st:'sleep',ctx:52,cp:0,sum:'Nouveau jingle prêt.'},
 {id:'d23',t:'Boutique · Avis clients',s:'Avis clients',r:'BTQ',st:'sleep',ctx:76,cp:1,p:'d30',sum:'Module d\'avis terminé.'}
];
const ARCH=[
 {id:'d30',t:'Boutique · Première version (archivée)',r:'BTQ'},
 {id:'d31',t:'Météo · Prototype',r:'MET'},
 {id:'d32',t:'Blog · Ancien thème',r:'BLG'},
 {id:'d33',t:'Jeu · Niveau 1',r:'JEU'},
 {id:'d34',t:'Jeu · Niveau 2',r:'JEU'},
 {id:'d35',t:'Podcast · Saison 1',r:'POD'}
];

let KEYS=['BTQ','MET','BLG','JEU','POD'],RN={BTQ:'Boutique en ligne',MET:'Appli météo',BLG:'Blog cuisine',JEU:'Jeu de plateforme',POD:'Podcast'};
const COL={BTQ:0xe4572e,MET:0x3a86ff,BLG:0xff5d8f,JEU:0x43aa8b,POD:0x9b5de5};
const STL={wait:'T\'attend',work:'Au travail',todo:'À faire de ton côté',review:'À relire',sleep:'Au repos',fail:'En panne'};
const SYM={wait:'!',work:'',todo:'',review:'✓',sleep:'zzz',fail:'×'};
const stageOf=c=>c<20?0:c<45?1:c<70?2:c<88?3:4,SN=['enfant','ado','adulte','senior','ancien'];
function sampleInit(){const NOW=Date.now();
AG.filter(a=>a.st==='wait').forEach((a,i)=>a.qAt=NOW-(40-i*12)*60000);
AG.filter(a=>a.st==='todo').forEach((a,i)=>a.tAt=NOW-((i*37)%11+1)*3600000-i*60000);
{const j=AG.find(a=>a.s==='Prompts auto');if(j)j.ctx=86;const k=AG.find(a=>a.s==='Cartes Noël');if(k)k.ctx=78;const w=AG.find(a=>a.s==='5 idées');if(w)w.st='work';const h=AG.find(a=>a.s==='Histoire Saint-Barth');if(h){h.st='work'}}}sampleInit();
const isLive=id=>AG.some(a=>a.id===id);const findAny=id=>AG.find(a=>a.id===id)||ARCH.find(a=>a.id===id);
function descLive(id){let n=0;for(const k of [...AG,...ARCH].filter(a=>a.p===id)){if(isLive(k.id))n++;n+=descLive(k.id)}return n}
const hhmm=t=>new Date(t).toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'});
const since=t=>{const m=Math.max(1,Math.round((Date.now()-t)/60000));return m<60?m+' min':m<2880?Math.round(m/60)+' h':Math.round(m/1440)+' j'};
const hash=s=>{let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))|0;return Math.abs(h)};
const WORLDS={campus:{nom:'Campus',sous:'Bâtiments vitrés autour d\'une grande place'},ile:{nom:'Île',sous:'Village de bois, feu de camp et phare'}};
const ORDER=['campus','ile'];let MK=ORDER.includes(location.hash.slice(1))?location.hash.slice(1):'campus';

if(!window.THREE){$('load').textContent='La bibliothèque 3D n\'a pas pu se charger.'}
else{
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const cv=$('cv'),ov=$('ov'),stage=$('stage');
const OS_VERSION='1.2.1';const PHONE=matchMedia('(pointer:coarse)').matches||innerWidth<700;let QUAL=PHONE?'eco':'std';
const R=new THREE.WebGLRenderer({canvas:cv,antialias:!PHONE});R.setPixelRatio(Math.min(devicePixelRatio,QUAL==='eco'?1:1.5));R.shadowMap.enabled=QUAL!=='eco';R.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(40,1,.1,600);
const hemi=new THREE.HemisphereLight(0xfff3e0,0x6a5a7a,.55);scene.add(hemi);
const sun=new THREE.DirectionalLight(0xfff0dc,.62);sun.position.set(-30,50,26);sun.castShadow=QUAL!=='eco';sun.shadow.mapSize.set(PHONE?1024:2048,PHONE?1024:2048);sun.shadow.bias=-.0006;scene.add(sun,sun.target);
const grad=(()=>{const t=new THREE.DataTexture(new Uint8Array([110,185,255]),3,1,THREE.LuminanceFormat);t.minFilter=t.magFilter=THREE.NearestFilter;t.generateMipmaps=false;t.needsUpdate=true;return t})();
let SV='toon';const SVS=['toon','verre','plan','cubes','papier'],LK={toon:{h:1,s:1},verre:{h:1.55,s:.75},plan:{h:1,s:1},cubes:{h:1.1,s:1.12},papier:{h:1.25,s:1.1}};
const paperTex=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,128,128);for(let i=0;i<1400;i++){const v=225+Math.random()*30|0;x.fillStyle=`rgb(${v},${v},${v-6})`;x.fillRect(Math.random()*128,Math.random()*128,1+Math.random()*2,1)}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t})();
function smat(c){const col=new THREE.Color(c),h={};col.getHSL(h);switch(SV){
  case'verre':col.setHSL(h.h,h.s*.5,Math.min(.93,h.l*.5+.45));return new THREE.MeshStandardMaterial({color:col,roughness:.2,metalness:.05,transparent:true,opacity:.9});
  case'plan':return new THREE.MeshBasicMaterial({color:new THREE.Color().setHSL(.6,.55,.2+h.l*.33)});
  case'cubes':col.setHSL(h.h,Math.min(1,h.s*1.15),h.l);return new THREE.MeshLambertMaterial({color:col,flatShading:true});
  case'papier':col.setHSL(h.h,h.s*.72,Math.min(.9,h.l*.8+.15));return new THREE.MeshLambertMaterial({color:col,map:paperTex});
  default:return new THREE.MeshToonMaterial({color:c,gradientMap:grad})}}
let M={};const mat=c=>M[c]||(M[c]=smat(c));
const matMap=(tex,c=0xffffff)=>{if(SV==='toon')return new THREE.MeshToonMaterial({color:c,map:tex,gradientMap:grad});const m=smat(c);if(SV==='verre'||SV==='cubes')m.map=tex;return m};
const GLOWS=[];const glowTex=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');const r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,220,140,1)');r.addColorStop(1,'rgba(255,200,120,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)})();
const LAMP=new THREE.MeshBasicMaterial({color:0xf3eee0}),GLASS=new THREE.MeshToonMaterial({color:0xbfe6ff,gradientMap:grad,transparent:true,opacity:.35,depthWrite:false});
const tint=(c,k)=>new THREE.Color(c).lerp(new THREE.Color(0xfaf5ec),k).getHex();
function ctex(n,draw){const c=document.createElement('canvas');c.width=c.height=n;const g=c.getContext('2d');draw(g,n);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;return t}
const rnd=(()=>{let s=7;return()=>(s=(s*16807)%2147483647)/2147483647})();
const TX={
 grass:ctex(256,(g,n)=>{g.fillStyle='#fff';g.fillRect(0,0,n,n);for(let i=0;i<900;i++){g.fillStyle=`rgba(40,90,30,${.05+rnd()*.08})`;g.fillRect(rnd()*n,rnd()*n,2+rnd()*3,2+rnd()*5)}}),
 pave:ctex(128,(g,n)=>{g.fillStyle='#fff';g.fillRect(0,0,n,n);g.strokeStyle='rgba(120,100,80,.22)';g.lineWidth=2;for(let y=0;y<4;y++){for(let x=0;x<4;x++){g.strokeRect(x*n/4+(y%2)*n/8,y*n/4,n/4,n/4)}}}),
 wood:ctex(128,(g,n)=>{g.fillStyle='#fff';g.fillRect(0,0,n,n);for(let i=0;i<6;i++){g.fillStyle=i%2?'rgba(110,70,40,.08)':'rgba(110,70,40,.02)';g.fillRect(0,i*n/6,n,n/6);g.fillStyle='rgba(90,55,30,.25)';g.fillRect(0,(i+1)*n/6-2,n,2);g.fillRect((i*47)%n,i*n/6,2,n/6)}}),
 carpet:ctex(128,(g,n)=>{g.fillStyle='#fff';g.fillRect(0,0,n,n);for(let i=0;i<400;i++){g.fillStyle=`rgba(0,0,0,${rnd()*.05})`;g.fillRect(rnd()*n,rnd()*n,2,2)}}),
 dirt:ctex(256,(g,n)=>{g.fillStyle='#fff';g.fillRect(0,0,n,n);for(let i=0;i<500;i++){g.fillStyle=`rgba(110,80,40,${.05+rnd()*.1})`;g.beginPath();g.arc(rnd()*n,rnd()*n,1+rnd()*3,0,7);g.fill()}})
};
const rep=(t,x,y)=>{const c=t.clone();c.needsUpdate=true;c.repeat.set(x,y);return c};
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function sign(text,bg,fg,w){const c=document.createElement('canvas');c.width=512;c.height=128;const g=c.getContext('2d');g.fillStyle=bg;rr(g,6,6,500,116,30);g.fill();g.lineWidth=8;g.strokeStyle='rgba(42,34,56,.85)';g.stroke();
  let fs=64;g.font=`600 ${fs}px Fredoka, Nunito, sans-serif`;while(g.measureText(text).width>440&&fs>28){fs-=4;g.font=`600 ${fs}px Fredoka, Nunito, sans-serif`}
  g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';g.fillText(text,256,70);const t=new THREE.CanvasTexture(c);t.anisotropy=4;
  return new THREE.Mesh(new THREE.PlaneGeometry(w,w/4),new THREE.MeshBasicMaterial({map:t,transparent:true}))}
function disc(n){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.fillStyle='#fff3e0';g.beginPath();g.arc(64,64,58,0,7);g.fill();g.lineWidth=8;g.strokeStyle='#ff7a3d';g.stroke();g.fillStyle='#2a2238';g.font='800 64px Nunito, sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(n,64,70);
  const m=new THREE.Mesh(new THREE.CircleGeometry(.36,24),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true}));m.rotation.x=-Math.PI/2;return m}

const AFF={};
let OBS=[],DOCKS=[],ISL=null,ARCHHIT=[];function ob(g,t,...a){OBS.push({g,t,a})}
let world=null,ANIM=[],ZONES={},VIEWS=[],SHOTS=[],BOUNDS=40,STYLE='campus',SCREEN=null;
function box(w,h,d,c,x,y,z,par,ry=0,cast=true){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),typeof c==='number'?mat(c):c);m.position.set(x,y,z);m.rotation.y=ry;m.castShadow=cast;m.receiveShadow=true;(par||world).add(m);return m}
function cyl(rt,rb,h,c,x,y,z,par,seg=16){const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg),typeof c==='number'?mat(c):c);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;(par||world).add(m);return m}
function sph(r,c,x,y,z,par){const m=new THREE.Mesh(new THREE.SphereGeometry(r,14,10),typeof c==='number'?mat(c):c);m.position.set(x,y,z);m.castShadow=true;(par||world).add(m);return m}
function cone(r,h,c,x,y,z,par,seg=8){const m=new THREE.Mesh(new THREE.ConeGeometry(r,h,seg),mat(c));m.position.set(x,y,z);m.castShadow=true;(par||world).add(m);return m}

/* ---------- mobilier ---------- */
function plant(g,x,z,s=1){ob(g,'circ',x,z,.3*s);cyl(.2*s,.15*s,.4*s,0xe8e2d4,x,.2*s,z,g);sph(.36*s,0x4f9d69,x,.68*s,z,g);sph(.22*s,0x6ab47c,x+.12*s,.88*s,z-.05,g)}
function glow(g,x,y,z,s){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending}));sp.position.set(x,y,z);sp.scale.set(s,s,1);g.add(sp);GLOWS.push(sp.material)}
function lampPost(g,x,z,h=2.6){ob(g,'circ',x,z,.12);cyl(.06,.08,h,0x3a3550,x,h/2,z,g,8);const b=sph(.2,LAMP,x,h+.1,z,g);b.castShadow=false;glow(g,x,h+.1,z,2.6);cyl(.24,.24,.06,0x3a3550,x,h+.3,z,g)}
function lantern(g,x,y,z){box(.18,.24,.18,0x6b4a2b,x,y,z,g);const b=sph(.09,LAMP,x,y,z,g);b.castShadow=false;glow(g,x,y,z,1.6)}
function bench(g,x,z,ry){const b=new THREE.Group();b.position.set(x,0,z);b.rotation.y=ry;g.add(b);ob(b,'rect',0,0,1.6,.5,0);box(1.6,.08,.5,0xb07a4a,0,.45,0,b);box(1.6,.4,.08,0xb07a4a,0,.7,-.23,b);[-.7,.7].forEach(s=>box(.08,.45,.45,0x3a3550,s,.22,0,b))}
function tree(g,x,z,s=1){ob(g,'circ',x,z,.22*s);cyl(.14*s,.2*s,1*s,0x8a5a3b,x,.5*s,z,g,8);const c1=cone(.95*s,1.8*s,0x4f9d69,x,1.7*s,z,g);const c2=cone(.7*s,1.3*s,0x5fae73,x,2.4*s,z,g)}
function roundTree(g,x,z,s=1){ob(g,'circ',x,z,.22*s);cyl(.12*s,.18*s,1.1*s,0x8a5a3b,x,.55*s,z,g,8);sph(.8*s,0x5aa86a,x,1.6*s,z,g);sph(.55*s,0x6fbf7c,x+.4*s,1.9*s,z+.2*s,g)}
function palm(g,x,z,s=1){ob(g,'circ',x,z,.25*s);const p=new THREE.Group();p.position.set(x,0,z);p.rotation.y=rnd()*6;g.add(p);let y=0,dx=0;for(let i=0;i<6;i++){const c=cyl(.16*s-.01*i,.18*s-.01*i,.6*s,0xa0784f,dx,y+.3*s,0,p,8);c.rotation.z=-.08*i;y+=.56*s;dx+=.06*i*s}
  for(let i=0;i<6;i++){const l=new THREE.Mesh(new THREE.ConeGeometry(.28*s,1.9*s,4),mat(i%2?0x4f9d69:0x5fae73));l.position.set(dx,y,0);l.rotation.set(0,i/6*Math.PI*2,1.25);l.translateY(.8*s);l.castShadow=true;p.add(l)}sph(.15*s,0x6b4a2b,dx,y-.05,0,p)}
function flowers(g,x,z,r=1){ob(g,'circ',x,z,r+.1);const cols=[0xff7a3d,0xffd23f,0xff5d8f,0xffffff,0x9b5de5];cyl(r,r+.08,.25,0x8a5a3b,x,.12,z,g,20);for(let i=0;i<14;i++){const a=rnd()*6.3,d=rnd()*r*.85;sph(.11,cols[i%5],x+Math.sin(a)*d,.32,z+Math.cos(a)*d,g)}}
function deskMesh(g,x,z,ry){const d=new THREE.Group();d.position.set(x,0,z);d.rotation.y=ry;g.add(d);ob(d,'rect',0,.55,1.3,.62,0);
  box(1.3,.07,.62,STYLE==='ile'?0xc89660:0xf1ede6,0,.76,.55,d);[-.58,.58].forEach(s=>box(.06,.76,.5,STYLE==='ile'?0x6b4a2b:0x8a8f9c,s,.38,.55,d));
  box(.6,.38,.05,0x2b2440,0,1.03,.72,d);box(.1,.16,.06,0x2b2440,0,.86,.72,d);const sc=new THREE.Mesh(new THREE.PlaneGeometry(.54,.32),new THREE.MeshBasicMaterial({color:0x1c2030}));sc.position.set(0,1.03,.69);sc.rotation.y=Math.PI;d.add(sc);
  box(.3,.03,.12,0x444455,.15,.8,.45,d,0,false);cyl(.04,.04,.1,0xffffff,-.4,.84,.5,d,8);
  box(.48,.08,.46,0x3a3550,0,.46,-.32,d);box(.48,.5,.07,0x3a3550,0,.75,-.56,d);cyl(.04,.04,.42,0x666677,0,.23,-.32,d,6);return sc}
function boardMesh(g,x,z,ry,w,col,notes=3,noteCol=0xffffff){const b=new THREE.Group();b.position.set(x,0,z);b.rotation.y=ry;g.add(b);ob(b,'rect',0,0,w+.2,.14,0);
  box(w+.2,1.4,.1,0x8a5a3b,0,1.5,0,b);box(w,1.2,.12,col,0,1.5,.02,b,0,false);box(.08,.8,.08,0x8a5a3b,-w/2+.2,.4,0,b);box(.08,.8,.08,0x8a5a3b,w/2-.2,.4,0,b);
  for(let i=0;i<notes;i++){const n=box(.3,.3,.02,noteCol===0xffffff?0xffffff:[0xffd23f,0xffe680,0xffc93d][i%3],-w/2+.35+(i%Math.max(1,Math.floor(w/.42)))*.42,1.85-Math.floor(i/Math.max(1,Math.floor(w/.42)))*.4,.1,b,0,false);if(noteCol===0xffffff){n.scale.set(1.6,.15,1)}}return b}

/* ---------- murs ---------- */
function walls(g,w,d,col,opt={}){const gap=opt.gap??2.1,isl=STYLE==='ile';
  const seg=(x1,z1,x2,z2)=>{const L=Math.hypot(x2-x1,z2-z1);if(L<.05)return;ob(g,'seg',x1,z1,x2,z2,.18);const ry=-Math.atan2(z2-z1,x2-x1),cx=(x1+x2)/2,cz=(z1+z2)/2;
    if(isl){const m=box(L,.95,.16,matMap(rep(TX.wood,L/2,.6),tint(col,.35)),cx,.47,cz,g,ry)}
    else{box(L,.72,.18,tint(col,.55),cx,.36,cz,g,ry);const gl=box(L,.82,.06,GLASS,cx,1.13,cz,g,ry,false);box(L,.12,.22,tint(col,.15),cx,1.6,cz,g,ry)}};
  seg(-w/2,-d/2,w/2,-d/2);seg(-w/2,-d/2,-w/2,d/2);seg(w/2,-d/2,w/2,d/2);seg(-w/2,d/2,-gap/2,d/2);seg(gap/2,d/2,w/2,d/2);
  const ph=isl?2.4:1.7;[[-w/2,-d/2],[w/2,-d/2],[-w/2,d/2],[w/2,d/2],[-gap/2,d/2],[gap/2,d/2]].forEach(([x,z])=>{ob(g,'rect',x,z,.26,.26,0);box(.26,ph,.26,isl?0x8a5a3b:tint(col,.1),x,ph/2,z,g);if(isl)lantern(g,x,ph+.12,z)});
  if(!isl)box(gap,.12,.22,tint(col,.15),0,1.6,d/2,g)}
function floorP(g,w,d,c,tex){const f=new THREE.Mesh(new THREE.BoxGeometry(w,.12,d),tex?matMap(rep(tex,w/3,d/3),c):mat(c));f.position.y=.06;f.receiveShadow=true;g.add(f);return f}
function doorSign(g,w,d,text,col){const isl=STYLE==='ile';const s=sign(text,'#'+tint(col,isl?.55:.05).toString(16).padStart(6,'0'),isl?'#3b2a1e':'#ffffff',isl?2.6:3);
  if(isl){box(.1,2.5,.1,0x6b4a2b,-1.45,1.25,d/2+.35,g);box(.1,2.5,.1,0x6b4a2b,1.45,1.25,d/2+.35,g);box(2.9,.78,.08,0x8a5a3b,0,2.3,d/2+.33,g);s.position.set(0,2.3,d/2+.38)}
  else{s.position.set(0,2.05,d/2+.14);box(3.1,.82,.1,tint(col,.1),0,2.05,d/2+.06,g);[-1.3,1.3].forEach(x=>box(.08,.5,.08,0x3a3550,x,1.75,d/2+.06,g))}
  g.add(s)}

/* ---------- lieux (repère local : porte vers +z) ---------- */
const TXL={};function texURL(u){if(!TXL[u])TXL[u]=new THREE.TextureLoader().load(u);return TXL[u]}
function posterMesh(g,x,z,url,col){const p=new THREE.Group();p.position.set(x,0,z);g.add(p);ob(p,'rect',0,0,1.5,.3,0);const isl=STYLE==='ile';
  [-.55,.55].forEach(k=>box(.08,1.1,.08,isl?0x6b4a2b:0x3a3550,k,.55,0,p));box(1.4,1.8,.08,isl?0x8a5a3b:tint(col,.15),0,1.95,-.02,p);
  const m=new THREE.MeshBasicMaterial({map:texURL(url)}),pl=new THREE.Mesh(new THREE.PlaneGeometry(1.24,1.65),m);pl.position.set(0,1.95,.03);p.add(pl);
  ANIM.push(()=>{const k=1-NIGHT*.5;m.color.setRGB(k,k,k)});return p}
function office(proj,n){const cols=Math.max(2,Math.ceil(Math.sqrt(n*1.2))),rowsN=Math.ceil(n/cols),pairs=Math.max(1,Math.ceil(rowsN/2)),dw=1.55;
  const aw=cols*dw,w=Math.max(9,aw+1.6+3.4),d=1.8+pairs*3.2+2.8,col=COL[proj],ax0=-w/2+.8;
  const seat=i=>{const p=Math.floor(i/(2*cols)),k=i%(2*cols),row=k<cols?0:1,c=k%cols;const zA=-d/2+2.9+p*3.2;return{x:ax0+dw*(c+.5),z:row?zA+1.72:zA,r:row?Math.PI:0}};
  const mx=w/2-1.7,mz=-d/2+2.3;
  return{w,d,kind:'office',proj,
   draw(g){floorP(g,w,d,tint(col,STYLE==='ile'?.6:.8),STYLE==='ile'?TX.wood:TX.carpet);walls(g,w,d,col);doorSign(g,w,d,RN[proj],col);
     boardMesh(g,ax0+aw/2,-d/2+.25,0,Math.min(aw-.4,3.4),0x2f4f3f,4,0xffffff);
     this.sc=[];for(let i=0;i<n;i++){const s=seat(i);this.sc.push(deskMesh(g,s.x,s.z,s.r))}
     ob(g,'circ',mx,mz,.78);ob(g,'rect',w/2-.55,mz+2.3,.7,.5,0);cyl(.75,.75,.07,STYLE==='ile'?0xc89660:0xffffff,mx,.74,mz,g,24);cyl(.08,.12,.72,0x666677,mx,.37,mz,g,8);
     for(let i=0;i<5;i++){const a=i/5*Math.PI*2;cyl(.2,.2,.42,tint(col,.2),mx+Math.sin(a)*1.25,.21,mz+Math.cos(a)*1.25,g,10)}
     plant(g,w/2-.6,-d/2+.6);plant(g,-w/2+.6,d/2-.7,.9);plant(g,w/2-.6,d/2-.7,.9);box(.7,1.2,.5,0xd9d4cc,w/2-.55,.6,mz+2.3,g);box(.5,.08,.4,0x444455,w/2-.55,1.24,mz+2.3,g);
     // parvis et tableau des actions
     const ap=new THREE.Mesh(new THREE.BoxGeometry(w+2.4,.06,4.4),STYLE==='ile'?matMap(rep(TX.dirt,3,1.5),0xd9c49b):matMap(rep(TX.pave,4,2),0xe6dccb));ap.position.set(0,.03,d/2+2.2);ap.receiveShadow=true;g.add(ap);
     boardMesh(g,w/2-1.6,d/2+1.5,0,2.2,0xffffff,0);const tb=this.todoBoard=new THREE.Group();tb.position.set(w/2-1.6,0,d/2+1.5);g.add(tb);
     const hd=sign('Actions à faire','#ffd23f','#2a2238',2.2);hd.position.set(w/2-1.6,2.45,d/2+1.56);g.add(hd);
     if(AG.some(x=>x.an&&x.r===proj))this.padsX().forEach(x=>{cyl(.34,.36,.06,0x3a3550,x,.03,d/2+3.05,g,20);const rg=new THREE.Mesh(new THREE.RingGeometry(.22,.3,24),new THREE.MeshBasicMaterial({color:0x4cc9f0}));rg.rotation.x=-Math.PI/2;rg.position.set(x,.07,d/2+3.05);g.add(rg);ob(g,'circ',x,d/2+2.62,.1);box(.12,.55,.12,0x3a3550,x,.28,d/2+2.62,g);sph(.07,0xffd23f,x,.62,d/2+2.62,g)});if(AFF[proj])posterMesh(g,-w/2+1.5,d/2+1.3,AFF[proj],col)},
   slots(){const s={desk:[],board:[],meet:[]};for(let i=0;i<n;i++){const q=seat(i);s.desk.push({x:q.x,z:q.z,r:q.r,pose:'type'})}
     for(let i=0;i<Math.max(6,n);i++){const row=Math.floor(i/4),k=i%4;s.board.push({x:ax0+aw/2-1.35+k*.9+(row%2)*.45,z:-d/2+1.25+row*.75,r:Math.PI,pose:'hand'})}
     for(let i=0;i<6;i++){const a=i/6*Math.PI*2+.3,x=mx+Math.sin(a)*1.25,z=mz+Math.cos(a)*1.25;s.meet.push({x,z,r:Math.atan2(mx-x,mz-z),pose:'chat'})}return s},
   padsX(){const r=[];for(let x=-w/2+.9;x<-1.7&&r.length<6;x+=.85)r.push(x);return r},
   ext(){return{pads:this.padsX().map(x=>({x,z:d/2+3.05,r:0})),board:{x:w/2-1.6,z:d/2+1.5},stand:{x:w/2-1.6,z:d/2+2.35,r:Math.PI,pose:'present'},chat:[{x:w/2-2.6,z:d/2+2.5},{x:w/2-.6,z:d/2+2.5}],
     loop:[{x:-w/2-1.3,z:-d/2-1.3},{x:w/2+1.3,z:-d/2-1.3},{x:w/2+1.3,z:d/2+3.9},{x:-w/2-1.3,z:d/2+3.9}]}}}}
function lounge(cap){const extra=Math.max(0,cap-7),w=11,d=8+(extra>0?1.4:0);const isl=false;
  return{w,d,kind:'lounge',
   draw(g){floorP(g,w,d,0xf6e7c8,TX.carpet);walls(g,w,d,0xc9a86a);doorSign(g,w,d,'Salon & café',0x6c5b9b);
     const rug=new THREE.Mesh(new THREE.CylinderGeometry(2.2,2.2,.03,32),mat(0xd98c6a));rug.position.set(-2.6,.13,.2);g.add(rug);
     const sofa=(x,z,ry,len=2.1)=>{const s=new THREE.Group();s.position.set(x,0,z);s.rotation.y=ry;g.add(s);ob(s,'rect',0,-.05,len+.3,.95,0);box(len,.42,.85,0x6c5b9b,0,.21,0,s);box(len,.62,.22,0x5a4a88,0,.55,-.42,s);[-len/2,len/2].forEach(a=>box(.2,.55,.85,0x5a4a88,a,.3,0,s))};
     sofa(-2.6,-1.4,0);sofa(-2.6,1.8,Math.PI);sofa(-4.6,.2,Math.PI/2,1.2);ob(g,'circ',-2.6,.2,.58);cyl(.55,.55,.38,0xd9a066,-2.6,.19,.2,g,16);cyl(.06,.06,.12,0xffffff,-2.4,.44,.1,g,8);
     if(extra>0)for(let i=0;i<Math.ceil(extra/3);i++){box(2.2,.42,.7,0x8a7bbf,-3.6+i*2.4,.21,-d/2+.6,g);ob(g,'rect',-3.6+i*2.4,-d/2+.6,2.2,.7,0)}
     ob(g,'rect',2.9,-d/2+.6,3.8,.95,0);box(3.6,1,.7,0x8a5a3b,2.9,.5,-d/2+.55,g);box(3.8,.08,.9,0xf1ede6,2.9,1.02,-d/2+.6,g);box(.6,.7,.5,0x2b2440,2,1.4,-d/2+.5,g);box(.3,.12,.05,0xff7a3d,2,1.55,-d/2+.24,g);
     for(let i=0;i<3;i++)cyl(.07,.06,.12,[0xffffff,0xff7a3d,0x2ec4b6][i],3+i*.4,1.12,-d/2+.6,g,8);
     const T=new THREE.Group();T.position.set(2.9,0,1.2);g.add(T);ob(T,'rect',0,0,2.4,1.3,0);box(2.4,.07,1.3,0x2a7d5e,0,.76,0,T);box(.03,.15,1.3,0xffffff,0,.86,0,T);box(2.4,.02,.04,0xffffff,0,.8,0,T);[[-1,-.5],[1,-.5],[-1,.5],[1,.5]].forEach(([a,b])=>box(.06,.74,.06,0x3a3550,a,.37,b,T));
     const ball=sph(.06,0xffffff,0,1,0,T);ball.visible=false;this.ball=ball;this.tbl=T;
     ob(g,'rect',-w/2+.3,-2.2,.4,1.6,0);box(.4,1.8,1.6,0x8a5a3b,-w/2+.3,.9,-2.2,g);for(let i=0;i<9;i++)box(.18,.3,.08,[0xe4572e,0x3a86ff,0xffd23f,0x43aa8b][i%4],-w/2+.52,.5+Math.floor(i/3)*.5,-2.8+(i%3)*.5,g);
     plant(g,w/2-.6,d/2-.7);plant(g,-w/2+.6,d/2-.7);lampPost(g,-w/2+.8,-d/2+.8,1.6)},
   slots(){const s={sit:[],coffee:[],pong:[]};[-3.2,-2.6,-2].forEach(x=>{s.sit.push({x,z:-1.32,r:0,pose:'sit'});s.sit.push({x,z:1.72,r:Math.PI,pose:'sit'})});s.sit.push({x:-4.55,z:.2,r:Math.PI/2,pose:'sit'});
     for(let i=0;i<extra;i++)s.sit.push({x:-4.3+i*.75,z:-d/2+.65,r:0,pose:'sit'});
     [1.8,2.8,3.8].forEach(x=>s.coffee.push({x,z:-d/2+1.5,r:Math.PI,pose:'cup'}));s.pong=[{x:1.35,z:1.2,r:Math.PI/2,pose:'pong'},{x:4.45,z:1.2,r:-Math.PI/2,pose:'pong'}];return s}}}
function dorm(cap){const bunks=Math.max(3,Math.ceil(cap/2)),w=Math.max(8,bunks*1.55+2),d=6.4;
  return{w,d,kind:'dorm',
   draw(g){floorP(g,w,d,STYLE==='ile'?0xd9b98c:0xdfe6f2,STYLE==='ile'?TX.wood:TX.carpet);walls(g,w,d,0x8fa3c9);doorSign(g,w,d,STYLE==='ile'?'Cabane dortoir':'Dortoir',0x8fa3c9);
     for(let i=0;i<bunks;i++){const x=-w/2+1.2+i*1.55,z=-d/2+1.3;ob(g,'rect',x,z,1.1,2.2,0);[.45,1.3].forEach(y=>{box(1,.12,2.1,0x8a5a3b,x,y,z,g);box(.94,.14,1.95,0xffffff,x,y+.12,z,g);box(.8,.14,.4,0xdfe6f2,x,y+.22,z-.75,g);box(.96,.06,1.2,[0x7fb2e5,0xf7a8b8,0xb5e48c][i%3],x,y+.2,z+.35,g)});
       [[-.5,-1.05],[.5,-1.05],[-.5,1.05],[.5,1.05]].forEach(([a,b])=>box(.08,1.7,.08,0x6b4a2b,x+a,.85,z+b,g));for(let k=0;k<4;k++)box(.3,.04,.04,0x6b4a2b,x+.55,.45+k*.3,z+.6,g)}
     ob(g,'rect',w/2-.7,d/2-.8,.4,.4,0);const nl=sph(.12,LAMP,w/2-.7,.9,d/2-.8,g);nl.castShadow=false;box(.4,.6,.4,0x8a5a3b,w/2-.7,.3,d/2-.8,g);const rug=new THREE.Mesh(new THREE.BoxGeometry(w-2,.02,1.2),mat(0xc9b6e4));rug.position.set(0,.13,1.2);g.add(rug)},
   slots(){const s={lie:[]};for(let i=0;i<bunks;i++){const x=-w/2+1.2+i*1.55,z=-d/2+1.3;s.lie.push({x,z,r:0,pose:'lie',h:.66});s.lie.push({x,z,r:0,pose:'lie',h:1.51})}return s}}}
function archive(count){const shelves=Math.max(3,Math.ceil(count/8)),w=Math.max(8,shelves*1.5+2.4),d=6;
  return{w,d,kind:'archive',
   draw(g){floorP(g,w,d,0xe3ddd2,TX.pave);walls(g,w,d,0x8d8579);doorSign(g,w,d,'Archives · '+count,0x8d8579);{const hb=new THREE.Mesh(new THREE.BoxGeometry(w,2.4,d),new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));hb.position.y=1.2;hb.userData.pick='ARCH';g.add(hb);ARCHHIT.push(hb)}
     for(let i=0;i<shelves;i++){const x=-w/2+1.3+i*1.5,z=-d/2+1.1;ob(g,'rect',x,z,1.2,.5,0);box(1.2,2.1,.5,0x9b8a72,x,1.05,z,g);for(let k=0;k<8;k++){const idx=i*8+k;const lit=idx<count;box(.45,.3,.06,lit?[0xe4572e,0x3a86ff,0xffd23f,0x43aa8b,0x9b5de5][idx%5]:0x7d6f5c,x-.27+(k%2)*.54,.35+Math.floor(k/2)*.48,z+.27,g,0,false)}}
     ob(g,'rect',w/2-1.4,d/2-1.4,1.6,.7,0);box(1.6,.8,.7,0xb08a5a,w/2-1.4,.4,d/2-1.4,g);box(.5,.05,.35,0xffffff,w/2-1.4,.83,d/2-1.4,g);plant(g,-w/2+.6,d/2-.7)},slots(){return{}}}}
function campfire(cap){const n=Math.max(8,cap+2),R0=2.4,w=8,d=8;
  return{w,d,kind:'lounge',open:true,
   draw(g){const pl=new THREE.Mesh(new THREE.CylinderGeometry(3.6,3.8,.08,32),matMap(rep(TX.dirt,2,2),0xd9c49b));pl.position.y=.04;pl.receiveShadow=true;g.add(pl);
     ob(g,'circ',0,0,.98);for(let i=0;i<8;i++){const a=i/8*Math.PI*2;sph(.22,0x8d8579,Math.sin(a)*.75,.12,Math.cos(a)*.75,g)}
     const f=new THREE.Group();g.add(f);const fl=[0xff9a3d,0xffc83d,0xff6b3d].map((c,i)=>{const m=new THREE.Mesh(new THREE.ConeGeometry(.42-i*.1,1-i*.2,6),new THREE.MeshBasicMaterial({color:c}));m.position.y=.5-i*.05;f.add(m);return m});this.flames=fl;
     const pl2=new THREE.PointLight(0xff9a3d,.6,9);pl2.position.y=1.2;g.add(pl2);this.light=pl2;
     for(let i=0;i<4;i++){const a=i/4*Math.PI*2+.4;ob(g,'rect',Math.sin(a)*R0,Math.cos(a)*R0,1.9,.44,a);const l=cyl(.22,.22,1.9,0x8a5a3b,Math.sin(a)*R0,.22,Math.cos(a)*R0,g,10);l.rotation.z=Math.PI/2;l.rotation.y=a}
     const st=new THREE.Group();st.position.set(0,0,-3.4);g.add(st);ob(st,'rect',0,0,2.7,.9,0);box(2.6,.9,.8,0xd9a066,0,.45,0,st);[-1.2,1.2].forEach(x=>box(.1,2.2,.1,0x6b4a2b,x,1.1,.3,st));box(2.9,.1,1.2,0xe4572e,0,2.2,.15,st);
     for(let i=0;i<4;i++)sph(.14,[0xff9a3d,0xffd23f,0xb5e48c,0xff5d8f][i],-.8+i*.5,1.02,0,st);
     const s2=sign('Jus & feu de camp','#ffd8a8','#3b2a1e',2.4);s2.position.set(0,2.6,-3.2);g.add(s2)},
   slots(){const s={sit:[],coffee:[]};for(let i=0;i<n;i++){const a=i/n*Math.PI*2+.2;s.sit.push({x:Math.sin(a)*(R0-.45),z:Math.cos(a)*(R0-.45),r:a+Math.PI,pose:'sit'})}[-.8,0,.8].forEach(x=>s.coffee.push({x,z:-2.6,r:Math.PI,pose:'cup'}));return s}}}
function dock(len){const w=3.4,d=len;
  return{w,d,kind:'dock',open:true,
   draw(g){DOCKS.push({g,w:1.5,d});box(2,.12,d,matMap(rep(TX.wood,1,d/2),0xc89660),0,.32,0,g);for(let z=-d/2+.5;z<d/2;z+=2)[-1,1].forEach(x=>cyl(.1,.1,1.4,0x6b4a2b,x,-.1,z,g,8));
     const bt=new THREE.Group();bt.position.set(1.9,-.2,-d/2+1.6);g.add(bt);box(.9,.4,2.2,0xe4572e,0,.2,0,bt);box(.8,.1,2,0xf1ede6,0,.42,0,bt);cyl(.04,.04,1.6,0x6b4a2b,0,1.1,.2,bt,6);this.boat=bt;
     const s=sign('Ponton de pêche','#bfe6ff','#1d3557',2.2);s.position.set(0,1.6,d/2-.6);g.add(s);[-.9,.9].forEach(x=>box(.08,1.4,.08,0x6b4a2b,x,.9,d/2-.62,g))},
   slots(){const s={fish:[]};[[-.75,-d/2+.6],[.75,-d/2+.6],[-.75,-d/2+2],[.75,-d/2+2]].forEach(([x,z])=>s.fish.push({x:x*1.25,z,r:Math.PI+(x<0?.4:-.4),pose:'fish'}));return s}}}
function lighthouse(count){const w=6,d=6;
  return{w,d,kind:'archive',open:true,
   draw(g){ob(g,'circ',0,-.4,2.9);{const hb=new THREE.Mesh(new THREE.BoxGeometry(5,7,5),new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));hb.position.set(0,3.5,-.4);hb.userData.pick='ARCH';g.add(hb);ARCHHIT.push(hb)}cyl(2.6,2.9,.5,0x8d8579,0,.25,-.4,g,10);const t=new THREE.Group();t.position.set(0,.5,-.4);g.add(t);
     for(let i=0;i<5;i++)cyl(1.15-i*.08,1.22-i*.08,1.2,i%2?0xe4572e:0xffffff,0,.6+i*1.2,0,t,20);cyl(.95,.95,.9,GLASS,0,6.45,0,t,16);const lm=sph(.45,LAMP,0,6.45,0,t);lm.castShadow=false;cone(1.15,.9,0xe4572e,0,7.35,0,t,16);
     const bm=new THREE.Mesh(new THREE.ConeGeometry(2.2,16,24,1,true),new THREE.MeshBasicMaterial({color:0xfff1b0,transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false}));bm.rotation.z=Math.PI/2;bm.position.x=8;const piv=new THREE.Group();piv.position.y=6.45;piv.add(bm);t.add(piv);this.beam=bm;this.pivot=piv;
     box(.9,1.5,.2,0x6b4a2b,0,1.2,.75,g);const sh=new THREE.Group();sh.position.set(-2.4,0,1.4);g.add(sh);ob(sh,'rect',0,0,1.8,1.2,0);box(1.8,1.3,1.2,0xb08a5a,0,.65,0,sh);for(let k=0;k<6;k++)box(.3,.22,.05,[0xe4572e,0x3a86ff,0xffd23f][k%3],-.55+(k%3)*.55,.4+Math.floor(k/3)*.4,.62,sh,0,false);
     const s=sign('Phare des archives · '+count,'#ffffff','#3b2a1e',2.8);s.position.set(0,2.6,1.3);g.add(s);[-1.2,1.2].forEach(x=>box(.08,2.5,.08,0x6b4a2b,x,1.25,1.25,g))},slots(){return{}}}}

/* placement */
function place(item,x,z,ry,id){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;world.add(g);item.draw(g);g.updateMatrixWorld(true);
  const tw=p=>({p:V(p.x,0,p.z).applyMatrix4(g.matrixWorld),r:(p.r||0)+ry,pose:p.pose,h:p.h});
  const S={},sl=item.slots();for(const k in sl)S[k]=sl[k].map(tw);
  const door=item.open?null:{in:tw({x:0,z:item.d/2-.9}).p,out:tw({x:0,z:item.d/2+1.4}).p};
  const zn={id,kind:item.kind,proj:item.proj,g,item,slots:S,door,center:tw({x:0,z:0}).p,ry};
  if(item.ext){const e=item.ext();const st=tw(e.stand);zn.ext={pads:(e.pads||[]).map(tw),stand:st,chat:e.chat.map(c=>{const q=tw(c);q.r=Math.atan2(st.p.x-q.p.x,st.p.z-q.p.z);q.pose='chat';return q}),loop:e.loop.map(q=>tw(q).p),board:tw(e.board).p,busy:[null,null]};
    ZONES[id+'_out']={id:id+'_out',door:null,center:st.p,owner:id}}
  ZONES[id]=zn;return zn}

/* ---------- mondes ---------- */
const sleepCount=old=>AG.filter(a=>a.st==='sleep'&&(a.ctx>=70)===old).length;
function ring(items,Rmin){// items {id,item,W}: angles proportionnels à l'emprise
  const per=items.reduce((s,i)=>s+i.W,0);const Rf=Math.max(Rmin,per/(2*Math.PI)*1.08);let a=-Math.PI*.5+(items.length%2?0:.15);
  items.forEach(it=>{const span=it.W/per*Math.PI*2;it.th=a+span/2;a+=span});return Rf}
function plaza(Rp,isl){const pz=new THREE.Mesh(new THREE.CylinderGeometry(Rp,Rp+.2,.1,64),isl?matMap(rep(TX.dirt,Rp/3,Rp/3),0xdcc79c):matMap(rep(TX.pave,Rp/1.5,Rp/1.5),0xece2d0));pz.position.y=.05;pz.receiveShadow=true;world.add(pz);
  if(!isl){const ring2=new THREE.Mesh(new THREE.RingGeometry(Rp-.6,Rp,64),mat(0xd2c2a8));ring2.rotation.x=-Math.PI/2;ring2.position.y=.11;world.add(ring2)}
  // fontaine ou puits
  if(!isl){ob(world,'circ',0,-4.2,2.45);cyl(2.2,2.4,.5,0xd2c2a8,0,.25,-4.2,world,32);const w=new THREE.Mesh(new THREE.CylinderGeometry(2,2,.1,32),new THREE.MeshToonMaterial({color:0x7fc8f8,gradientMap:grad}));w.position.set(0,.48,-4.2);world.add(w);cyl(.3,.4,1.6,0xd2c2a8,0,.8,-4.2,world,12);cyl(.8,.6,.2,0xd2c2a8,0,1.6,-4.2,world,16);
    const jet=new THREE.Mesh(new THREE.CylinderGeometry(.05,.25,1.2,10,1,true),new THREE.MeshBasicMaterial({color:0xbfe6ff,transparent:true,opacity:.7}));jet.position.set(0,2.2,-4.2);world.add(jet);
    const drops=[...Array(14)].map((_,i)=>{const d=sph(.06,0xbfe6ff,0,0,-4.2);d.castShadow=false;return{d,a:i/14*Math.PI*2,o:i/14}});ANIM.push(t=>{jet.scale.y=1+Math.sin(t*3)*.15;drops.forEach(q=>{const k=(t*.6+q.o)%1;q.d.position.set(Math.sin(q.a)*k*1.5,2.7-(k*1.6)**2+k*.8,-4.2+Math.cos(q.a)*k*1.5)})})}
  else{ob(world,'circ',0,-4.2,1.25);cyl(.95,1,.85,0x9b948a,0,.43,-4.2,world,14);const w=new THREE.Mesh(new THREE.CylinderGeometry(.75,.75,.1,16),mat(0x4fb3d9));w.position.set(0,.84,-4.2);world.add(w);[-.85,.85].forEach(x=>box(.1,1.8,.1,0x6b4a2b,x,.9,-4.2));box(2,.12,.5,0xb5543a,0,1.85,-4.2);cyl(.05,.05,1.8,0x6b4a2b,0,1.5,-4.2,world,6).rotation.z=Math.PI/2}
  // ton comptoir, l'écran et la file
  const cg=new THREE.Group();cg.position.set(0,0,2.2);world.add(cg);ob(cg,'rect',0,0,isl?2.9:3.1,.95,0);
  if(isl){box(2.8,.95,.9,0xd9a066,0,.48,0,cg);[-1.3,1.3].forEach(x=>{box(.1,2.3,.1,0x6b4a2b,x,1.15,-.4,cg);box(.1,2.3,.1,0x6b4a2b,x,1.15,.4,cg)});box(3.1,.12,1.4,0xe4572e,0,2.3,0,cg)}
  else{box(3,.95,.85,0xd97757,0,.48,0,cg);box(3.2,.08,1,0xf4e3c3,0,.98,0,cg)}
  const sc=document.createElement('canvas');sc.width=512;sc.height=256;const st=new THREE.CanvasTexture(sc);SCREEN={c:sc,t:st};
  box(1.6,.95,.08,0x2b2440,0,1.55,-.2,cg);const sm=new THREE.Mesh(new THREE.PlaneGeometry(1.5,.85),new THREE.MeshBasicMaterial({map:st}));sm.position.set(0,1.55,-.15);sm.rotation.y=0;cg.add(sm);const sm2=sm.clone();sm2.rotation.y=Math.PI;sm2.position.z=-.25;cg.add(sm2);
  const qn=8;for(let i=0;i<qn;i++){const dz=3.4+i*1;const d=disc(String(i+1));d.position.set(0,.12,dz);world.add(d)}
  for(let i=0;i<=qn;i++){[-.75,.75].forEach(x=>{cyl(.05,.07,.95,0xc9b26a,x,.48,3+i*1,world,8);sph(.08,0xc9b26a,x,.98,3+i*1)})}
  [-.75,.75].forEach(x=>{ob(world,'seg',x,3,x,3+qn,.1);const r=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,qn,6),mat(0xc0392b));r.rotation.x=Math.PI/2;r.position.set(x,.85,3+qn/2);world.add(r)});
  ZONES.plaza={id:'plaza',door:null,center:V(0,0,0)};
  return{R:Rp,me:V(0,0,1.25),meR:0,queue:i=>({p:V(0,0,3.4+i*1),r:Math.PI,pose:'hand'})}}
function decoPlaza(Rp,items,isl){const ok=a=>Math.abs(Math.atan2(Math.sin(a),Math.cos(a)))>.55&&items.every(it=>Math.abs(Math.atan2(Math.sin(a-it.th),Math.cos(a-it.th)))>.32);
  for(let i=0;i<16;i++){const a=i/16*Math.PI*2+.1;if(!ok(a))continue;const r=Rp-2.2;const x=Math.sin(a)*r,z=Math.cos(a)*r;if(isl){if(i%2)palm(world,x,z,.8);else bench(world,x*.85,z*.85,a+Math.PI)}else{if(i%3===0)flowers(world,x,z,1.1);else if(i%3===1)roundTree(world,x,z,1);else bench(world,x,z,a+Math.PI)}}
  for(let i=0;i<10;i++){const a=i/10*Math.PI*2;if(!ok(a)&&Math.abs(Math.atan2(Math.sin(a),Math.cos(a)))<.55)continue;const r=Rp-.4;isl?(()=>{ob(world,'circ',Math.sin(a)*r,Math.cos(a)*r,.1);box(.12,2.2,.12,0x6b4a2b,Math.sin(a)*r,1.1,Math.cos(a)*r);lantern(world,Math.sin(a)*r,2.25,Math.cos(a)*r)})():lampPost(world,Math.sin(a)*r,Math.cos(a)*r)}}

let PLAZA=null;
const BUILD={
 campus(){STYLE='campus';SKY=[0xbfe3f5,0x141a3a];
  const g0=new THREE.Mesh(new THREE.PlaneGeometry(700,700),matMap(rep(TX.grass,90,90),0x8fcf7a));g0.rotation.x=-Math.PI/2;g0.receiveShadow=true;world.add(g0);
  const c={};KEYS.forEach(k=>c[k]=AG.filter(a=>a.r===k).length);
  const items=KEYS.filter(k=>c[k]).map(k=>({id:k,item:office(k,c[k])}));
  items.push({id:'lounge',item:lounge(sleepCount(false))},{id:'dorm',item:dorm(sleepCount(true))},{id:'arch',item:archive(ARCH.length)});
  items.forEach(it=>it.W=it.item.w+2*1.6+3.2);
  const Rp0=12;let Rf=ring(items,Rp0+6.2);const Rp=Rf-6.2;
  PLAZA=plaza(Rp,false);
  let outer=0;items.forEach(it=>{const r=Rf+it.item.d/2,x=Math.sin(it.th)*r,z=Math.cos(it.th)*r;place(it.item,x,z,it.th+Math.PI,it.id);outer=Math.max(outer,Rf+it.item.d+1.6);
    const L=Rf-Rp+.3,pth=new THREE.Mesh(new THREE.BoxGeometry(2.6,.08,L),matMap(rep(TX.pave,1,L/2),0xe6dccb));pth.position.set(Math.sin(it.th)*(Rp+L/2-.3),.04,Math.cos(it.th)*(Rp+L/2-.3));pth.rotation.y=it.th;pth.receiveShadow=true;world.add(pth)});
  decoPlaza(Rp,items,false);
  const pr=outer+2.2,prm=new THREE.Mesh(new THREE.RingGeometry(pr,pr+1.8,96),matMap(rep(TX.pave,30,1),0xe6dccb));prm.rotation.x=-Math.PI/2;prm.position.y=.03;world.add(prm);
  OUT={r:pr+5.6,ring:outer+1.1,angs:Array.from({length:20},(_,i)=>i/20*Math.PI*2+.08)};for(let i=0;i<46;i++){const a=i/46*Math.PI*2+rnd()*.05,r=pr+3+rnd()*5;if(OUT.angs.some(b=>Math.abs(Math.atan2(Math.sin(a-b),Math.cos(a-b)))<.11))continue;(i%3?tree:roundTree)(world,Math.sin(a)*r,Math.cos(a)*r,.9+rnd()*.5)}
  for(let i=0;i<10;i++){const a=i/10*Math.PI*2+.3;lampPost(world,Math.sin(a)*(pr+2),Math.cos(a)*(pr+2),2.8)}
  BOUNDS=pr+8;views(Rp,pr)},
 ile(){STYLE='ile';SKY=[0xa8dcf0,0x101a3a];
  const c={};KEYS.forEach(k=>c[k]=AG.filter(a=>a.r===k).length);
  const items=KEYS.filter(k=>c[k]).map(k=>({id:k,item:office(k,c[k])}));
  items.push({id:'lounge',item:campfire(sleepCount(false))},{id:'dorm',item:dorm(sleepCount(true))},{id:'arch',item:lighthouse(ARCH.length)},{id:'dock',item:dock(10)});
  items.forEach(it=>it.W=it.item.w+2*1.6+3.2);
  const order=[...items];// le ponton entre le phare et le salon
  const Rp0=11;let Rf=ring(order,Rp0+6.2);const Rp=Rf-6.2;
  const maxD=Math.max(...items.filter(i=>i.id!=='dock').map(i=>i.item.d));const IR=Rf+maxD+1.6+4.5;
  // l'île
  ISL={IR,f:a=>IR*(1+.05*Math.sin(3*a+1)+.03*Math.sin(7*a+2))};const shape=new THREE.Shape();const N=90;for(let i=0;i<=N;i++){const a=i/N*Math.PI*2,r=IR*(1+.05*Math.sin(3*a+1)+.03*Math.sin(7*a+2));const x=Math.cos(a)*r,y=Math.sin(a)*r;i?shape.lineTo(x,y):shape.moveTo(x,y)}
  const sandG=new THREE.ExtrudeGeometry(shape,{depth:1.4,bevelEnabled:true,bevelThickness:.4,bevelSize:2.2,bevelSegments:2,curveSegments:4});sandG.rotateX(-Math.PI/2);
  const sand=new THREE.Mesh(sandG,mat(0xf2d9a0));sand.position.y=-1.85;sand.receiveShadow=true;world.add(sand);
  const grG=new THREE.ShapeGeometry(shape,4);grG.rotateX(-Math.PI/2);const gr=new THREE.Mesh(grG,matMap(rep(TX.grass,IR/5,IR/5),0x8ccf7e));gr.position.y=.0;gr.scale.set(.985,1,.985);gr.receiveShadow=true;world.add(gr);
  const wg=new THREE.PlaneGeometry(IR*5,IR*5,70,70);wg.rotateX(-Math.PI/2);const water=new THREE.Mesh(wg,new THREE.MeshToonMaterial({color:0x4fb3d9,gradientMap:grad}));water.position.y=-.45;world.add(water);
  const wp=wg.attributes.position,base=Float32Array.from(wp.array);ANIM.push(t=>{for(let i=0;i<wp.count;i++){const x=base[i*3],z=base[i*3+2];wp.array[i*3+1]=Math.sin(x*.25+t*1.2)*.12+Math.cos(z*.22+t)*.1}wp.needsUpdate=true});
  PLAZA=plaza(Rp,true);
  // le ponton doit atteindre l'eau
  const dk=items.find(i=>i.id==='dock');dk.item=dock(IR-Rf+7);
  items.forEach(it=>{const r=Rf+it.item.d/2,x=Math.sin(it.th)*r,z=Math.cos(it.th)*r;place(it.item,x,z,it.th+Math.PI,it.id);
    if(it.id!=='dock'){const L=Rf-Rp+.3,pth=new THREE.Mesh(new THREE.BoxGeometry(2.2,.06,L),matMap(rep(TX.dirt,1,L/2),0xd9c49b));pth.position.set(Math.sin(it.th)*(Rp+L/2-.3),.03,Math.cos(it.th)*(Rp+L/2-.3));pth.rotation.y=it.th;world.add(pth)}});
  decoPlaza(Rp,items,true);
  const dth=dk.th;OUT={r:Rf+maxD+3.5,ring:Rf+maxD+1.1,angs:Array.from({length:24},(_,i)=>i/24*Math.PI*2+.08).filter(b=>Math.abs(Math.atan2(Math.sin(b-dth),Math.cos(b-dth)))>.3).slice(0,20)};for(let i=0;i<70;i++){const a=i/70*Math.PI*2+rnd()*.04;if(Math.abs(Math.atan2(Math.sin(a-dth),Math.cos(a-dth)))<.2)continue;if(OUT.angs.some(b=>Math.abs(Math.atan2(Math.sin(a-b),Math.cos(a-b)))<.12))continue;const r=Rf+maxD+2.4+rnd()*2.6;palm(world,Math.sin(a)*r,Math.cos(a)*r,.8+rnd()*.5)}
  for(let i=0;i<14;i++){const a=rnd()*6.3,r=IR+1+rnd()*2;const rk=sph(.6+rnd()*.7,0x9b948a,Math.sin(a)*r,-.2,Math.cos(a)*r)}
  for(let b=0;b<2;b++){const bt=new THREE.Group(),a=b*2.4+1,r=IR+9;bt.position.set(Math.sin(a)*r,-.35,Math.cos(a)*r);world.add(bt);box(1.2,.5,3,0xffffff,0,.25,0,bt);box(1.1,.12,2.8,0x3a86ff,0,.52,0,bt);cyl(.05,.05,2.6,0x6b4a2b,0,1.8,0,bt,6);const sl=new THREE.Mesh(new THREE.PlaneGeometry(1.2,1.8),new THREE.MeshToonMaterial({color:0xfff6e6,gradientMap:grad,side:THREE.DoubleSide}));sl.position.set(0,2,.5);sl.rotation.y=Math.PI/2;bt.add(sl);ANIM.push(t=>{bt.position.y=-.35+Math.sin(t*1.3+b)*.12;bt.rotation.z=Math.sin(t*1.1+b)*.06})}
  for(let s=0;s<4;s++){const gl=new THREE.Group();world.add(gl);[-1,1].forEach(k=>{const w=box(.5,.04,.14,0xffffff,k*.25,0,0,gl,0,false);w.rotation.z=k*.35});const rr2=IR*.6+s*3,sp=.12+s*.03,ph=s*1.7;ANIM.push(t=>{const a=t*sp+ph;gl.position.set(Math.sin(a)*rr2,9+s*.8+Math.sin(t*2+s)*.3,Math.cos(a)*rr2);gl.rotation.y=a+Math.PI/2;gl.children.forEach((w,i)=>w.rotation.z=(i?1:-1)*(.2+Math.sin(t*6+s)*.25))})}
  const LH=ZONES.arch.item;ANIM.push((t)=>{LH.pivot.rotation.y=t*.8;LH.beam.material.opacity=NIGHT*.28});
  const CF=ZONES.lounge.item;ANIM.push(t=>{CF.flames.forEach((f,i)=>{f.scale.set(1+Math.sin(t*9+i)*.12,1+Math.sin(t*11+i*2)*.2,1+Math.cos(t*8+i)*.12)});CF.light.intensity=.12+NIGHT*1.7+Math.sin(t*13)*.1*(.3+NIGHT)});
  BOUNDS=IR+6;views(Rp,IR)}
};
let SKY=[0xbfe3f5,0x141a3a];
function views(Rp,outer){const z=k=>ZONES[k]&&ZONES[k].center;const ang=p=>Math.atan2(p.x,p.z);const fr=k=>{const p=ZONES[k].ext?ZONES[k].ext.stand.p:ZONES[k].center;return p};
  const big=KEYS.filter(k=>ZONES[k]).sort((a,b)=>AG.filter(x=>x.r===b&&x.st==='todo').length-AG.filter(x=>x.r===a&&x.st==='todo').length)[0];
  VIEWS=[['Vue d\'ensemble',V(0,0,0),outer*2.25,.45,1.0],['La place et la file',V(0,0,4),15,.55,.62],[`Actions ${RN[big]}`,fr(big).clone().lerp(ZONES[big].center,.2),15,ang(fr(big))+Math.PI+.55,.62],
    [STYLE==='ile'?'Feu de camp':'Salon',z('lounge'),15,ang(z('lounge'))+Math.PI+.4,.8],[STYLE==='ile'?'Cabane dortoir':'Dortoir',z('dorm'),12,ang(z('dorm'))+Math.PI+.3,.85],[STYLE==='ile'?'Phare des archives':'Archives',z('arch'),STYLE==='ile'?20:12,ang(z('arch'))+Math.PI+.3,STYLE==='ile'?.45:.85]];
  if(ZONES.dock)VIEWS.splice(4,0,['Ponton de pêche',ZONES.dock.center,18,ang(ZONES.dock.center)+Math.PI+.6,.6]);
  SHOTS=[['Bienvenue dans ton '+(STYLE==='ile'?'île':'campus'),0],['Ceux qui ont une question font la file devant toi, dans l\'ordre',1],['Devant chaque bâtiment, le tableau des actions qui t\'attendent',2],['Les bureaux, en îlots par projet',-1],[STYLE==='ile'?'Au feu de camp, on se repose':'Au salon : café et ping-pong',3],...(ZONES.dock?[['Et parfois, une pause pêche',4]]:[]),['Les plus âgés dorment avant de passer le relais',ZONES.dock?5:4],['Et toutes les discussions rangées, aux archives',ZONES.dock?6:5]]}

/* ---------- personnages ---------- */
const HAIR=[0x5a3a22,0x3b2a1e,0x24180f,0x9aa0a6,0xf0f0f0],SKIN=[0xf1c7a3,0xe0b088,0xc68e64,0x8d5a3b,0xf6d5b8];
const BOTC=0xf3e9dc;
function botFace(head,hh,col){const vis=new THREE.Mesh(new THREE.SphereGeometry(hh*1.012,18,12,Math.PI*.14,Math.PI*.72,Math.PI*.3,Math.PI*.42),mat(0x1d1b2e));head.add(vis);
  const glow=new THREE.MeshBasicMaterial({color:0xffd23f});[-1,1].forEach(sd=>{const e=new THREE.Mesh(new THREE.TorusGeometry(.042,.013,6,12,Math.PI),glow);e.position.set(sd*.34*hh,-.01,hh*.985);e.rotation.y=sd*.34;head.add(e)});
  [-1,1].forEach(sd=>{const cup=new THREE.Mesh(new THREE.CylinderGeometry(hh*.36,hh*.36,.08,14),mat(0xff9f1c));cup.rotation.z=Math.PI/2;cup.position.x=sd*hh*1.0;head.add(cup);const cap=new THREE.Mesh(new THREE.CylinderGeometry(hh*.26,hh*.26,.03,14),mat(col));cap.rotation.z=Math.PI/2;cap.position.x=sd*(hh*1.0+.05);head.add(cap)});
  const top=new THREE.Mesh(new THREE.BoxGeometry(hh*.7,hh*.32,hh*.5),mat(col));top.position.set(0,hh*.92,.02);head.add(top);
  const ant=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,.14,6),mat(0x4a4458));ant.position.y=hh*1.12+.07;head.add(ant);const bl=new THREE.Mesh(new THREE.SphereGeometry(.035,8,8),glow);bl.position.y=hh*1.12+.15;head.add(bl)}
function mkChar(shirt,ctx,o={}){const st=o.bot?2:stageOf(ctx),sc=o.bot?.78:[.66,.84,1,1,.95][st],g=new THREE.Group(),pg=new THREE.Group();g.add(pg);const h=o.seed||0,skin=SKIN[h%5],hh=o.bot?.31:.27*(st===0?1.15:1);
  const leg=sd=>{const p=new THREE.Group();p.position.set(sd*.1,.46,0);pg.add(p);const l=new THREE.Mesh(new THREE.CylinderGeometry(.09,.08,.42,8),mat(o.bot?0x4a4458:o.pants||0x2b2f3a));l.position.y=-.21;l.castShadow=true;p.add(l);const sh=new THREE.Mesh(new THREE.BoxGeometry(.15,.09,.24),mat(0x3a2a22));sh.position.set(0,-.44,.04);p.add(sh);return p};
  const legs=[leg(-1),leg(1)];
  const tor=new THREE.Group();tor.position.y=.46;pg.add(tor);const t=new THREE.Mesh(new THREE.CylinderGeometry(.2,.26,.6,12),mat(o.bot?BOTC:shirt));t.position.y=.3;t.castShadow=true;tor.add(t);
  if(o.bot){const lt=new THREE.Mesh(new THREE.CircleGeometry(.065,16),new THREE.MeshBasicMaterial({color:tint(shirt,.15)}));lt.position.set(0,.36,.238);tor.add(lt)}
  const col=new THREE.Mesh(new THREE.TorusGeometry(.13,.04,6,14),mat(o.bot?shirt:tint(shirt,.7)));col.rotation.x=Math.PI/2;col.position.y=.6;tor.add(col);
  const arms=[-1,1].map(sd=>{const p=new THREE.Group();p.position.set(sd*.29,.54,0);const a=new THREE.Mesh(new THREE.CylinderGeometry(.065,.06,.46,8),mat(o.bot?BOTC:shirt));a.position.y=-.23;a.castShadow=true;p.add(a);const hd=new THREE.Mesh(new THREE.SphereGeometry(.07,8,8),mat(o.bot?shirt:skin));hd.position.y=-.48;p.add(hd);tor.add(p);return p});
  const head=new THREE.Group();head.position.y=.6+hh;tor.add(head);const hm=new THREE.Mesh(new THREE.SphereGeometry(hh,16,12),mat(o.bot?BOTC:skin));hm.castShadow=true;head.add(hm);
  if(o.bot)botFace(head,hh,shirt);else{const hc=o.hair??HAIR[st],v=h%5;const top=new THREE.Mesh(new THREE.SphereGeometry(hh*1.07,16,10,0,Math.PI*2,0,Math.PI*.5),mat(hc));top.rotation.x=-.35;top.position.z=-.02;head.add(top);
  if(st<3){if(v===1)for(let i=0;i<5;i++){const c=new THREE.Mesh(new THREE.ConeGeometry(.07,.18,5),mat(hc));c.position.set(-.14+i*.07,hh*.95,-.02);c.rotation.z=(i-2)*.2;head.add(c)}
    if(v===2){const b=new THREE.Mesh(new THREE.SphereGeometry(.11,10,8),mat(hc));b.position.set(0,hh*.7,-hh*.75);head.add(b)}
    if(v===3){const cp=new THREE.Mesh(new THREE.CylinderGeometry(hh*1.05,hh*1.08,.12,16),mat(tint(shirt,.1)));cp.position.y=hh*.55;head.add(cp);const vi=new THREE.Mesh(new THREE.BoxGeometry(.3,.03,.2),mat(tint(shirt,.1)));vi.position.set(0,hh*.5,hh*.95);head.add(vi)}
    if(v===4){const bk=new THREE.Mesh(new THREE.BoxGeometry(hh*1.7,.45,.12),mat(hc));bk.position.set(0,-.08,-hh*.8);head.add(bk)}}
  [-1,1].forEach(sd=>{const e=new THREE.Mesh(new THREE.SphereGeometry(.032,6,6),mat(0x141414));e.position.set(sd*.36*hh,.03,.92*hh);head.add(e);const ck=new THREE.Mesh(new THREE.SphereGeometry(.035,6,6),mat(0xf3a6a6));ck.position.set(sd*.55*hh,-.07,.8*hh);ck.scale.z=.4;head.add(ck)});
  const mo=new THREE.Mesh(new THREE.BoxGeometry(.08,.018,.02),mat(0x6b2a2a));mo.position.set(0,-.1,hh*.96);head.add(mo)}
  if(st===4&&!o.bot){const b=new THREE.Mesh(new THREE.SphereGeometry(.13,10,8,0,Math.PI*2,Math.PI*.45,Math.PI*.55),mat(0xf0f0f0));b.position.set(0,-.06,.1);head.add(b);const cane=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,.9,6),mat(0x6b4a2b));cane.position.set(.42,.45,.12);pg.add(cane)}
  if(o.crown){const gold=new THREE.MeshToonMaterial({color:0xffc83d,gradientMap:grad,emissive:0x3a2600});const cr=new THREE.Group();cr.add(new THREE.Mesh(new THREE.CylinderGeometry(.16,.18,.1,12,1,true),gold));for(let i=0;i<5;i++){const a=i/5*Math.PI*2,c=new THREE.Mesh(new THREE.ConeGeometry(.04,.12,6),gold);c.position.set(Math.cos(a)*.16,.1,Math.sin(a)*.16);cr.add(c)}cr.position.y=hh+.02;head.add(cr)}
  if(o.hat){const hg=new THREE.Group(),sw=mat(0xe9c46a);const b2=new THREE.Mesh(new THREE.CylinderGeometry(.38,.38,.025,20),sw);b2.castShadow=true;hg.add(b2);const t2=new THREE.Mesh(new THREE.CylinderGeometry(.16,.19,.16,16),sw);t2.position.y=.08;hg.add(t2);const bd=new THREE.Mesh(new THREE.CylinderGeometry(.194,.194,.05,16),mat(0xc0392b));bd.position.y=.035;hg.add(bd);hg.position.y=hh*.82;hg.rotation.z=.14;head.add(hg)}
  if(o.capR){const cp=new THREE.Mesh(new THREE.CylinderGeometry(hh*1.05,hh*1.08,.14,16),mat(0x2b2d42));cp.position.y=hh*.55;head.add(cp);const vi=new THREE.Mesh(new THREE.BoxGeometry(.32,.03,.22),mat(0x2b2d42));vi.position.set(0,hh*.48,hh*.95);head.add(vi)}
  const cup=new THREE.Mesh(new THREE.CylinderGeometry(.06,.05,.12,10),mat(0xffffff));cup.position.set(0,-.52,.06);cup.visible=false;arms[1].add(cup);
  const note=new THREE.Mesh(new THREE.PlaneGeometry(.22,.28),new THREE.MeshBasicMaterial({color:0xffd23f,side:THREE.DoubleSide}));note.position.set(0,-.55,.1);note.rotation.x=-.5;note.visible=false;arms[0].add(note);
  const pad=new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,.03,12),mat(0xc0392b));pad.rotation.x=Math.PI/2;pad.position.set(0,-.6,.05);pad.visible=false;arms[1].add(pad);
  const rod=new THREE.Mesh(new THREE.CylinderGeometry(.015,.02,1.8,6),mat(0x6b4a2b));rod.position.set(0,-.5,.8);rod.rotation.x=1.2;rod.visible=false;arms[1].add(rod);
  const clip=new THREE.Mesh(new THREE.BoxGeometry(.26,.34,.03),mat(0x8a5a3b));clip.position.set(0,-.5,.12);clip.rotation.x=-.6;clip.visible=false;arms[0].add(clip);
  g.scale.setScalar(sc);return{g,pg,legs,tor,arms,head,cup,note,pad,rod,clip,top:(1.06+hh*2+.15)*sc}}


/* ---------- navigation : grille, A*, collisions ---------- */
const NAV={cs:.3,ox:0,oz:0,nx:0,nz:0,g:null},INF=.27;
const cidx=(x,z)=>{const i=Math.floor((x-NAV.ox)/NAV.cs),j=Math.floor((z-NAV.oz)/NAV.cs);return(i<0||j<0||i>=NAV.nx||j>=NAV.nz)?-1:j*NAV.nx+i};
const blocked=(x,z)=>{const i=cidx(x,z);return i<0||NAV.g[i]===1};
const yawOf=m=>Math.atan2(m.elements[8],m.elements[10]);
function rast(x0,z0,x1,z1,test){const cs=NAV.cs,i0=Math.max(0,Math.floor((x0-NAV.ox)/cs)),i1=Math.min(NAV.nx-1,Math.floor((x1-NAV.ox)/cs)),j0=Math.max(0,Math.floor((z0-NAV.oz)/cs)),j1=Math.min(NAV.nz-1,Math.floor((z1-NAV.oz)/cs));
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const x=NAV.ox+(i+.5)*cs,z=NAV.oz+(j+.5)*cs;const r=test(x,z);if(r!==undefined)NAV.g[j*NAV.nx+i]=r}}
function buildNav(){const B=BOUNDS+6;NAV.ox=-B;NAV.oz=-B;NAV.nx=NAV.nz=Math.ceil(2*B/NAV.cs);NAV.g=new Uint8Array(NAV.nx*NAV.nz);world.updateMatrixWorld(true);
  if(ISL)rast(-B,-B,B,B,(x,z)=>{const a=Math.atan2(-z,x);return Math.hypot(x,z)>ISL.f(a)+.6?1:undefined});
  for(const o of OBS){const m=o.g.matrixWorld,yw=yawOf(m);
    if(o.t==='circ'){const[x,z,r]=o.a,p=V(x,0,z).applyMatrix4(m),R2=r+INF;rast(p.x-R2,p.z-R2,p.x+R2,p.z+R2,(X,Z)=>(X-p.x)**2+(Z-p.z)**2<=R2*R2?1:undefined)}
    else if(o.t==='rect'){const[x,z,w,d,ry]=o.a,p=V(x,0,z).applyMatrix4(m),a=yw+ry,c=Math.cos(a),s=Math.sin(a),hw=w/2+INF,hd=d/2+INF,ext=Math.hypot(hw,hd);
      rast(p.x-ext,p.z-ext,p.x+ext,p.z+ext,(X,Z)=>{const dx=X-p.x,dz=Z-p.z,lx=dx*c-dz*s,lz=dx*s+dz*c;return Math.abs(lx)<=hw&&Math.abs(lz)<=hd?1:undefined})}
    else{const[x1,z1,x2,z2,th]=o.a,p=V(x1,0,z1).applyMatrix4(m),q=V(x2,0,z2).applyMatrix4(m),r=th/2+INF,ex=p.x-q.x,ez=p.z-q.z,l2=ex*ex+ez*ez||1e-6;
      rast(Math.min(p.x,q.x)-r,Math.min(p.z,q.z)-r,Math.max(p.x,q.x)+r,Math.max(p.z,q.z)+r,(X,Z)=>{let t=((X-q.x)*ex+(Z-q.z)*ez)/l2;t=Math.max(0,Math.min(1,t));const dx=X-(q.x+ex*t),dz=Z-(q.z+ez*t);return dx*dx+dz*dz<=r*r?1:undefined})}}
  for(const dk of DOCKS){const m=dk.g.matrixWorld,a=yawOf(m),p=V(0,0,0).applyMatrix4(m),c=Math.cos(a),s=Math.sin(a),hw=dk.w/2-INF,hd=dk.d/2,ext=Math.hypot(hw,hd);
    rast(p.x-ext,p.z-ext,p.x+ext,p.z+ext,(X,Z)=>{const dx=X-p.x,dz=Z-p.z,lx=dx*c-dz*s,lz=dx*s+dz*c;return Math.abs(lx)<=hw&&Math.abs(lz)<=hd?0:undefined})}}
function nearestFree(i){if(i<0)return -1;if(!NAV.g[i])return i;const nx=NAV.nx,x0=i%nx,z0=(i/nx)|0;for(let r=1;r<14;r++)for(let dz=-r;dz<=r;dz++)for(let dx=-r;dx<=r;dx++){if(Math.max(Math.abs(dx),Math.abs(dz))!==r)continue;const x=x0+dx,z=z0+dz;if(x<0||z<0||x>=nx||z>=NAV.nz)continue;const k=z*nx+x;if(!NAV.g[k])return k}return -1}
let AS=null;
function astar(s,goal){const nx=NAV.nx,N=NAV.g.length,G=NAV.g;if(!AS||AS.N!==N)AS={N,g:new Float32Array(N),from:new Int32Array(N),seen:new Int32Array(N),closed:new Int32Array(N),run:0,hf:[],hi:[]};
  const S=AS,run=++S.run,gx=goal%nx,gz=(goal/nx)|0,hf=S.hf,hi=S.hi;hf.length=0;hi.length=0;
  const H=i=>{const dx=Math.abs(i%nx-gx),dz=Math.abs(((i/nx)|0)-gz);return dx+dz-.5858*Math.min(dx,dz)};
  const sw=(a,b)=>{let t=hf[a];hf[a]=hf[b];hf[b]=t;t=hi[a];hi[a]=hi[b];hi[b]=t};
  const push=(f,i)=>{let k=hf.length;hf.push(f);hi.push(i);while(k>0){const p=(k-1)>>1;if(hf[p]<=hf[k])break;sw(p,k);k=p}};
  const pop=()=>{const r=hi[0],lf=hf.pop(),li=hi.pop();if(hf.length){hf[0]=lf;hi[0]=li;let k=0;for(;;){const l=2*k+1,rr=l+1;let m=k;if(l<hf.length&&hf[l]<hf[m])m=l;if(rr<hf.length&&hf[rr]<hf[m])m=rr;if(m===k)break;sw(m,k);k=m}}return r};
  const DX=[1,-1,0,0,1,1,-1,-1],DZ=[0,0,1,-1,1,-1,1,-1],DC=[1,1,1,1,1.4142,1.4142,1.4142,1.4142];
  S.g[s]=0;S.seen[s]=run;S.from[s]=-1;push(H(s),s);let n=0;
  while(hf.length&&n<120000){const c=pop();if(S.closed[c]===run)continue;S.closed[c]=run;n++;
    if(c===goal){const out=[];let k=c;while(k!==-1){out.push(k);k=S.from[k]}return out.reverse()}
    const cx=c%nx,cz=(c/nx)|0;for(let k=0;k<8;k++){const x=cx+DX[k],z=cz+DZ[k];if(x<0||z<0||x>=nx||z>=NAV.nz)continue;const i=z*nx+x;if(G[i]||S.closed[i]===run)continue;if(k>=4&&(G[cz*nx+x]||G[z*nx+cx]))continue;
      const ng=S.g[c]+DC[k];if(S.seen[i]!==run||ng<S.g[i]){S.seen[i]=run;S.g[i]=ng;S.from[i]=c;push(ng+H(i),i)}}}
  return null}
function los(x1,z1,x2,z2){const d=Math.hypot(x2-x1,z2-z1),n=Math.ceil(d/(NAV.cs*.45));for(let k=1;k<n;k++){if(blocked(x1+(x2-x1)*k/n,z1+(z2-z1)*k/n))return false}return true}
function findPath(a,b){if(!NAV.g)return[b.clone()];const y=b.y;
  if(los(a.x,a.z,b.x,b.z))return[b.clone()];
  const s=nearestFree(cidx(a.x,a.z)),t=nearestFree(cidx(b.x,b.z));if(s<0||t<0)return[b.clone()];
  const c=astar(s,t);if(!c)return[b.clone()];const nx=NAV.nx,P=c.map(i=>V(NAV.ox+(i%nx+.5)*NAV.cs,y,NAV.oz+(((i/nx)|0)+.5)*NAV.cs));
  const out=[];let cur=a.clone(),i=0;while(i<P.length){let j=Math.min(P.length-1,i+60);while(j>i&&!los(cur.x,cur.z,P[j].x,P[j].z))j--;cur=P[j];out.push(cur);i=j+1}
  const last=out[out.length-1];if(!last||last.distanceTo(b)>.05)out.push(b.clone());return out}
let BODIES=[];
function stepChar(c,dt,speed,ignore){const g=c.ch.g,tg=c.path[0];v.copy(tg).sub(g.position);v.y=0;const L=v.length(),last=c.path.length===1;
  if(L<.08){g.position.x=tg.x;g.position.z=tg.z;c.path.shift();c.lastL=undefined;c.stuck=0;return!c.path.length}
  v.normalize();const px=g.position.x,pz=g.position.z,stp=Math.min(L,dt*speed);let sx=v.x*stp,sz=v.z*stp;const ghost=(c.ghost||0)>clock,near=last&&L<1.15;
  if(!ghost&&!(last&&L<.6))for(const b of BODIES){if(b===g||b===ignore)continue;const dx=px-b.position.x,dz=pz-b.position.z,d=Math.hypot(dx,dz);if(d<1e-4||d>1.2)continue;
    if(d<.62){const k=(.62-d)/.62;sx+=dx/d*k*dt*3.2;sz+=dz/d*k*dt*3.2}
    if((-dx*v.x-dz*v.z)/d>.55){sx+=-v.z*stp*.45;sz+=v.x*stp*.45}}
  let qx=px+sx,qz=pz+sz;
  if(!ghost&&!near&&!blocked(px,pz)&&blocked(qx,qz)){if(!blocked(qx,pz))qz=pz;else if(!blocked(px,qz))qx=px;else{qx=px;qz=pz}}
  g.position.x=qx;g.position.z=qz;g.rotation.y=Math.atan2(v.x,v.z);
  c.st=(c.st||0)+dt;if(c.st>1.2){c.st=0;const prog=(c.lastL===undefined?99:c.lastL)-L;c.lastL=L;if(prog<.2){c.stuck=(c.stuck||0)+1;if(c.stuck>=3){c.ghost=clock+1.8;c.stuck=0}else if(c.final)c.path=findPath(g.position,c.final)}}
  return false}


/* ---------- la course folle ---------- */
let FX=[],lastRace=-30;const STARG=new THREE.OctahedronGeometry(.07,0),STARM=new THREE.MeshBasicMaterial({color:0xffd23f});
function burst(p){for(let i=0;i<9;i++){const m=new THREE.Mesh(STARG,STARM);m.position.copy(p);scene.add(m);const a=i/9*Math.PI*2;FX.push({m,v:V(Math.cos(a)*2.2,2+rnd()*1.5,Math.sin(a)*2.2),t:0,life:.9})}}
function say(o,txt,dur){o.bub.textContent=txt;o.tag.classList.add('talk');o.talkUntil=clock+dur}
function startRace(k){const l=todoList(k).map(a=>A.get(a.id)).filter(o=>o&&!o.race);if(l.length<2)return false;
  const pair=l.length>=3?l.slice(1,3):l.slice(0,2);const lp=ZONES[k].ext.loop;
  pair.forEach((o,i)=>{releaseChat(o);o.race={dir:i?1:-1,ph:'run',t:0,partner:pair[1-i]};o.mode='race';o.path=[];
    let bi=0,bd=1e9;lp.forEach((p,j)=>{const d=p.distanceTo(o.ch.g.position);if(d<bd){bd=d;bi=j}});o.li=bi;route(o,ZONES[k+'_out'],lp[bi])});
  feed(`Course folle autour de ${RN[k]} : « ${pair[0].a.s} » et « ${pair[1].a.s} » partent chacun dans un sens…`);lastRace=clock;return true}
function endRace(o){o.race=null;o.mode=null;o.key=null;o.ch.stars&&(o.ch.stars.visible=false)}
function raceTick(o,dt){const R3=o.race;R3.t+=dt;const g=o.ch.g;
  if(R3.ph==='run'){if(!o.path.length){const lp=ZONES[o.a.r].ext.loop;o.li=(o.li+R3.dir+lp.length)%lp.length;route(o,o.zone,lp[o.li])}
    stepChar(o,dt,6.2,R3.partner.ch.g);const pr=R3.partner;
    if(pr.race&&pr.race.ph==='run'&&g.position.distanceTo(pr.ch.g.position)<.72){[o,pr].forEach(q=>{q.race.ph='fall';q.race.t=0;q.path=[];const other=q===o?pr:o;v.copy(other.ch.g.position).sub(q.ch.g.position);q.ch.g.rotation.y=Math.atan2(v.x,v.z);
        const back=V(-v.x,0,-v.z).normalize().multiplyScalar(.3);const np=q.ch.g.position.clone().add(back);if(!blocked(np.x,np.z))q.ch.g.position.copy(np);say(q,'Bam !',1)});
      const mid=g.position.clone().lerp(pr.ch.g.position,.5);mid.y=1.1;burst(mid);feed(`Bam ! « ${o.a.s} » et « ${pr.a.s} » se sont rentrés dedans… et en rient.`)}
    if(R3.t>30){endRace(o);sync()}return'race'}
  if(R3.ph==='fall'){if(R3.t>.45){R3.ph='down';R3.t=0}return'fall'}
  if(R3.ph==='down'){if(R3.t>1.5){R3.ph='up';R3.t=0}return'down'}
  if(R3.ph==='up'){if(R3.t>.6){R3.ph='laugh';R3.t=0;say(o,'Ha ha ha !',2.6)}return'up'}
  if(R3.ph==='laugh'){if(R3.t>2.6){endRace(o);sync()}return'laugh'}}
function starsOn(ch,on,t){if(!ch.stars){const s=new THREE.Group();for(let i=0;i<3;i++){const m=new THREE.Mesh(STARG,STARM);s.add(m)}ch.head.add(s);s.position.y=.38;ch.stars=s}
  ch.stars.visible=on;if(on)ch.stars.children.forEach((m,i)=>{const a=t*6+i*2.1;m.position.set(Math.cos(a)*.3,Math.sin(t*9+i)*.04,Math.sin(a)*.3);m.rotation.y=t*5})}

/* ---------- moteur de vie ---------- */
let A=new Map(),me=null,meAt=true,sel=null,hov=null,picks=[],REG=null,clock=0,NIGHT=0,LIGHT='heure réelle';
const todoList=r=>AG.filter(x=>x.r===r&&x.st==='todo').sort((a,b)=>a.tAt-b.tAt);
const queueList=()=>AG.filter(x=>x.st==='wait').sort((a,b)=>a.qAt-b.qAt);
function rangeList(){return[...DECS.values()].filter(x=>x.type==='ranger'&&(x.statut==='en-attente'||x.statut==='en-cours'))}
function desired(o){const a=o.a;
  {const vj=VIL.jobs.get(a.id);if(vj&&a.st!=='wait'&&(vj.kind==='meet'||(a.st!=='todo'&&a.st!=='work')))return{zone:ZONES.plaza,spot:{p:vj.p,r:vj.r,pose:vj.pose},num:0}}
  {const dc=DECS.get(a.id);if(dc&&dc.type==='ranger'&&(dc.statut==='en-attente'||dc.statut==='en-cours')&&ZONES.arch){const z=ZONES.arch,ry=z.ry||0,base=z.door?z.door.out:z.center.clone().multiplyScalar(.8),k=Math.max(0,rangeList().findIndex(x=>x.session===a.id));
    const off=V(((k%3)-1)*.95,0,Math.floor(k/3)*.95).applyAxisAngle(V(0,1,0),ry);return{zone:z,spot:{p:base.clone().add(off),r:ry+Math.PI,pose:'paper'},num:0}}}
  if(o.act&&o.act.until>clock&&(a.st==='work'||(a.st==='sleep'&&a.ctx<70)))return{zone:o.act.zone,spot:o.act.spot,act:o.act.kind};
  if(a.st==='wait'){if(meAt){const i=queueList().indexOf(a);return{zone:ZONES.plaza,spot:PLAZA.queue(i),num:i+1}}
    const z=ZONES[a.r],l=queueList().filter(x=>x.r===a.r);return{zone:z,spot:z.slots.board[l.indexOf(a)%z.slots.board.length]}}
  if(a.st==='todo'){const l=todoList(a.r),i=l.indexOf(a),z=ZONES[a.r];if(i===0)return{zone:ZONES[a.r+'_out'],spot:z.ext.stand,num:1};return{zone:ZONES[a.r+'_out'],wander:true,num:i+1}}
  if(a.st==='sleep'&&a.an&&ZONES[a.r]&&ZONES[a.r].ext&&ZONES[a.r].ext.pads.length){const pd=ZONES[a.r].ext.pads,l=AG.filter(x=>x.st==='sleep'&&x.an&&x.r===a.r);return{zone:ZONES[a.r+'_out'],spot:{...pd[l.indexOf(a)%pd.length],pose:'stand'}}}
  if(a.st==='sleep'){const old=a.ctx>=70,z=ZONES[old?'dorm':'lounge'],k=old?'lie':'sit';const l=AG.filter(x=>x.st==='sleep'&&(x.ctx>=70)===old);return{zone:z,spot:z.slots[k][l.indexOf(a)%z.slots[k].length]}}
  const z=ZONES[a.r],l=AG.filter(x=>x.r===a.r),s=z.slots.desk[l.indexOf(a)%z.slots.desk.length];return{zone:z,spot:{...s,pose:a.st==='review'?'paper':'type'}}}
function route(o,tz,dest){o.path=findPath(o.ch.g.position,dest);o.final=dest.clone();o.zone=tz;o.lastL=undefined}
function releaseChat(o){if(o.chatAt){const e=ZONES[o.a.r].ext;e.busy[o.chatAt.i]=null;o.chatAt=null;o.chatUntil=0}}
function sync(){for(const o of A.values()){if(o.race){o.num=todoList(o.a.r).indexOf(o.a)+1;continue}const d=desired(o);if(!d)continue;o.num=d.num||0;
    const key=d.wander?'w|'+d.zone.id:d.zone.id+'|'+d.spot.p.x.toFixed(2)+'|'+d.spot.p.z.toFixed(2)+'|'+(d.spot.h||0);
    if(o.key===key)continue;o.key=key;releaseChat(o);
    if(d.wander){const lp=ZONES[o.a.r].ext.loop;let bi=0,bd=1e9;lp.forEach((p,i)=>{const dd=p.distanceTo(o.ch.g.position);if(dd<bd){bd=dd;bi=i}});o.mode='wander';o.li=bi;route(o,d.zone,lp[bi]);o.target=null}
    else{o.mode=null;o.target=d;route(o,d.zone,d.spot.p)}}
  KEYS.forEach(k=>{const z=ZONES[k];if(!z||!z.item.todoBoard)return;const tb=z.item.todoBoard,n=todoList(k).length;if(tb.userData.n===n)return;tb.userData.n=n;while(tb.children.length)tb.remove(tb.children[0]);for(let i=0;i<Math.min(n,10);i++)box(.32,.32,.02,[0xffd23f,0xffe680,0xffc93d][i%3],-.8+(i%5)*.4,1.78-Math.floor(i/5)*.42,.09,tb,0,false)});
  for(const o of A.values()){const st=o.a.st;o.tag.className='tag s-'+st+(o.a.id===sel?' sel':'')+(isRec(o.a)&&!o.a.an?' rec':'')+(o.a.an?' an':'')+(o.a.pnj?' pnj':'');o.bd.textContent=(st==='wait'||st==='todo')&&o.num?String(o.num):SYM[st]}
  drawScreen()}
function spawn(a){const ch=mkChar(COL[a.r]??0x8d99ae,a.ctx,{crown:descLive(a.id)>0&&!HAT.has(a.id),hat:HAT.has(a.id),seed:hash(a.id),bot:a.an});scene.add(ch.g);
  const tag=document.createElement('div');tag.className='tag';tag.innerHTML=`<div class="bub"></div><div class="bd"></div><img class="rc" src="img/recrue.png" alt="" aria-hidden="true"><div class="nm">${esc(a.s)}</div>`;ov.appendChild(tag);
  const hit=new THREE.Mesh(new THREE.BoxGeometry(1,1.9,1),new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));hit.position.y=.95;hit.userData.pick=a.id;ch.g.add(hit);picks.push(hit);
  const o={a,ch,tag,bd:tag.children[1],bub:tag.firstChild,path:[],pose:'stand',ph:rnd()*9,zone:null,key:null};A.set(a.id,o);
  const d=desired(o);if(d){const p=d.wander?ZONES[a.r].ext.loop[hash(a.id)%4]:d.spot.p;ch.g.position.copy(p);ch.g.rotation.y=d.wander?0:d.spot.r;o.zone=d.zone;o.pose=d.wander?'jog':d.spot.pose;
    if(d.wander){o.mode='wander';o.li=hash(a.id)%4}else o.target=d;o.key=d.wander?'w|'+d.zone.id:d.zone.id+'|'+d.spot.p.x.toFixed(2)+'|'+d.spot.p.z.toFixed(2)+'|'+(d.spot.h||0)}return o}
function drawScreen(){if(!SCREEN)return;const g=SCREEN.c.getContext('2d'),W=512,H=256;g.fillStyle='#14182b';g.fillRect(0,0,W,H);g.fillStyle='#ff7a3d';g.font='800 44px Nunito, sans-serif';
  const q=queueList().length,t=AG.filter(a=>a.st==='todo').length,w=AG.filter(a=>a.st==='work').length;g.fillText(q+' en file',28,70);g.fillStyle='#ffd23f';g.fillText(t+' à faire',28,140);g.fillStyle='#7fe3ff';g.fillText(w+' au travail',28,210);
  g.fillStyle='rgba(255,255,255,.5)';g.font='600 28px Nunito, sans-serif';g.fillText(hhmm(Date.now()),W-110,46);SCREEN.t.needsUpdate=true}

/* le régisseur */
function mkReg(){const ch=mkChar(0x2b2d42,40,{seed:3,capR:true,pants:0x1d1f30});scene.add(ch.g);const tag=document.createElement('div');tag.className='tag s-reg';tag.innerHTML='<div class="bd">R</div><div class="nm">Régisseur</div>';ov.appendChild(tag);
  const hit=new THREE.Mesh(new THREE.BoxGeometry(1,1.9,1),new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));hit.position.y=.95;hit.userData.pick='REG';ch.g.add(hit);picks.push(hit);
  ch.g.position.set(-3,0,-1.5);REG={ch,tag,path:[],i:0,wait:2,fast:0,zone:ZONES.plaza};}
function regStep(dt){const R2=REG;if(!R2)return;const stops=Object.values(ZONES).filter(z=>z.door);if(R2.path.length)return;if(!stops.length){R2.wait=6;R2.pose='clip';return}
  if(R2.wait>0){R2.wait-=dt;R2.pose='clip';return}
  if(R2.fast&&R2.i>=stops.length){R2.fast=0;R2.i=0;toast('Passage terminé : '+AG.length+' discussions relevées.');feed('Le régisseur a fini sa tournée : l\'état est à jour.');sync()}
  const z=stops[R2.i%stops.length];R2.i++;const p=z.door.out.clone().add(V(.9,0,0).applyAxisAngle(V(0,1,0),z.ry));R2.path=findPath(R2.ch.g.position,p);R2.final=p;R2.wait=R2.fast?.5:2.6;R2.face=z.center;R2.pose='walk'}

let HAT=new Set(),WSIG='',LCAP=7,DCAP=3,meTag=null;
function liveAnc(a){let p=a.p,g=0;while(p&&g++<10){if(isLive(p))return findAny(p);p=findAny(p)?.p}return null}
function archRoot(a){let id=a.p,top=id,g=0;while(id&&g++<10){top=id;id=findAny(id)?.p}return top}
function hier(){HAT=new Set();const grp={};AG.forEach(a=>{if(a.p&&!liveAnc(a)){const r=archRoot(a);(grp[r]=grp[r]||[]).push(a)}});Object.values(grp).forEach(g=>{if(g.length>=2)HAT.add(g.slice().sort((x,y)=>y.ctx-x.ctx)[0].id)})}
function sig(){hier();return[MK,KEYS.join(','),KEYS.map(k=>AG.filter(a=>a.r===k).map(a=>a.id+':'+stageOf(a.ctx)+(HAT.has(a.id)?'h':'')+(descLive(a.id)?'c':'')+(a.an?'b':'')).join(';')).join('/'),ARCH.length,Math.max(7,sleepCount(false))>LCAP?'L':'',Math.max(3,Math.ceil(sleepCount(true)/2))>DCAP?'D':''].join('|')}
function buildWorld(keep){WSIG=sig();LCAP=Math.max(7,sleepCount(false));DCAP=Math.max(3,Math.ceil(sleepCount(true)/2));
  if(world){scene.remove(world);world.traverse(x=>{if(x.geometry)x.geometry.dispose()})}
  for(const o of A.values()){scene.remove(o.ch.g);o.tag.remove()}A.clear();picks=[];ZONES={};ANIM=[];M={};GLOWS.length=0;OBS=[];DOCKS=[];ISL=null;ARCHHIT=[];FX.forEach(f=>scene.remove(f.m));FX=[];
  if(REG){scene.remove(REG.ch.g);REG.tag.remove();REG=null}
  world=new THREE.Group();scene.add(world);BUILD[MK]();styleSky();vilBuild();buildNav();picks.push(...ARCHHIT);
  if(me)scene.remove(me.g);me=mkChar(0xffffff,40,{seed:1});const ring2=new THREE.Mesh(new THREE.RingGeometry(.45,.58,32),new THREE.MeshBasicMaterial({color:0xff7a3d}));ring2.rotation.x=-Math.PI/2;ring2.position.y=.08;me.g.add(ring2);scene.add(me.g);
  me.g.position.copy(PLAZA.me);me.g.rotation.y=PLAZA.meR;meAt=true;ME.path=[];ME.ch=me;if(!meTag){meTag=document.createElement('div');meTag.className='tag me';meTag.innerHTML='<div class="nm">Toi</div>';ov.appendChild(meTag)}
  AG.forEach(a=>spawn(a));mkReg();sync();
  Object.assign(sun.shadow.camera,{left:-BOUNDS,right:BOUNDS,top:BOUNDS,bottom:-BOUNDS,near:1,far:BOUNDS*4});sun.position.set(-BOUNDS*.6,BOUNDS*1.1,BOUNDS*.5);sun.shadow.camera.updateProjectionMatrix();
  $('views').innerHTML=VIEWS.map((v,i)=>`<button class="b ${i?'':'on'}" data-v="${i}">${esc(v[0])}</button>`).join('')+'<button class="b p" id="tour">Visite guidée</button>';
  $('tour').onclick=()=>tour?stopTour():startTour();if(!keep)view(0,true);
  if(sel&&!A.has(sel))close();counts();if($('list').classList.contains('on'))drawList()}

/* caméra */
const C={yaw:.45,pitch:1,dist:80,focus:V(0,0,0),want:V(0,0,0),wd:80,wy:.45,wp:1};
function view(i,snap){const v=VIEWS[i];if(!v)return;C.want.copy(v[1]);C.wd=v[2]*(cam.aspect<.9&&i===0?1.55:1);C.wy=v[3];C.wp=v[4];if(snap){C.focus.copy(C.want);C.dist=C.wd;C.yaw=C.wy;C.pitch=C.wp}
  document.querySelectorAll('#views [data-v]').forEach(b=>b.classList.toggle('on',+b.dataset.v===i))}
$('views').addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(b){stopTour();view(+b.dataset.v)}});
let tour=null;function startTour(){tour={i:0,at:0};$('tour').textContent='Arrêter la visite';nextShot()}
function stopTour(){if(!tour)return;tour=null;$('cap').style.display='none';const t=$('tour');if(t)t.textContent='Visite guidée'}
function nextShot(){if(!tour)return;const s=SHOTS[tour.i%SHOTS.length];tour.i++;tour.at=clock+6;$('cap').textContent=s[0];$('cap').style.display='block';
  if(s[1]>=0)view(s[1]);else{const k=KEYS.find(k=>ZONES[k]);const z=ZONES[k];C.want.copy(z.center);C.wd=13;C.wy=Math.atan2(z.center.x,z.center.z)+Math.PI+.5;C.wp=.75}}
function resize(){const w=stage.clientWidth,h=stage.clientHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
const ro=new ResizeObserver(resize);ro.observe(stage);resize();
const ptr=new Map();let down=null,p0=0,d0=0,moved=false;const ray=new THREE.Raycaster(),ndc=new THREE.Vector2();
const setRay=e=>{const r=cv.getBoundingClientRect();ndc.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1);ray.setFromCamera(ndc,cam)};
cv.addEventListener('pointerdown',e=>{stopTour();cv.setPointerCapture(e.pointerId);ptr.set(e.pointerId,{x:e.clientX,y:e.clientY});if(ptr.size===1){down={x:e.clientX,y:e.clientY,yaw:C.wy,pitch:C.wp,f:C.want.clone()};moved=false}else{const[a,b]=[...ptr.values()];p0=Math.hypot(a.x-b.x,a.y-b.y);d0=C.wd;moved=true}});
cv.addEventListener('pointermove',e=>{if(!ptr.has(e.pointerId)){setRay(e);const h=ray.intersectObjects(picks,false)[0];hov=h?h.object.userData.pick:null;cv.style.cursor=hov?'pointer':'grab';return}ptr.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(ptr.size===2){const[a,b]=[...ptr.values()];const d=Math.hypot(a.x-b.x,a.y-b.y);if(d)C.wd=Math.min(240,Math.max(5,d0*p0/d))}
  else if(down){const dx=e.clientX-down.x,dy=e.clientY-down.y;if(Math.abs(dx)+Math.abs(dy)>6)moved=true;if(moved){if(e.shiftKey||e.buttons===2){const k=C.wd/stage.clientHeight*1.2,cy=Math.cos(C.wy),sy=Math.sin(C.wy);C.want.copy(down.f).add(V((-dx*cy-dy*sy)*k,0,(dx*sy-dy*cy)*k))}else{C.wy=down.yaw-dx*.007;C.wp=Math.min(1.45,Math.max(.12,down.pitch+dy*.004))}}}});
const GP=new THREE.Plane(V(0,1,0),0);cv.addEventListener('pointerup',e=>{if(ptr.has(e.pointerId)&&ptr.size===1&&!moved){setRay(e);const h=ray.intersectObjects(picks,false)[0],hm=me&&ray.intersectObject(me.g,true)[0];if(hm&&(!h||hm.distance<h.distance))meView();else if(h)select(h.object.userData.pick);else if(me){const q=V(0,0,0);if(ray.ray.intersectPlane(GP,q)&&cidx(q.x,q.z)>=0){ME.path=findPath(me.g.position,q);ME.final=q;ME.home=false;follow=true}}}ptr.delete(e.pointerId);if(!ptr.size)down=null});
cv.addEventListener('pointercancel',e=>{ptr.delete(e.pointerId);if(!ptr.size)down=null});
cv.addEventListener('contextmenu',e=>e.preventDefault());
cv.addEventListener('wheel',e=>{e.preventDefault();stopTour();C.wd=Math.min(240,Math.max(5,C.wd*(1+e.deltaY*.001)))},{passive:false});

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
/* ---------- répondre depuis la page (étape 4) ---------- */
function manage(a){if(a.st==='wait'&&a.k==='native')return'';const d=DECS.get(a.id);if(d&&['ranger','relais'].includes(d.type)&&['en-attente','en-cours'].includes(d.statut))return'';
  return`<h4>Gérer</h4><div class="mg"><button class="pb" id="mRanger"><img class="ico" src="img/parchemin.png" alt="">Ranger et archiver</button>${a.an?'':'<button class="pb" id="mRelais"><img class="ico" src="img/recrue.png" alt="">Passer le relais</button>'}${a.an?'':'<button class="pb" id="mTro">Célébrer une étape</button><button class="pb" id="mObj">Objectifs du projet</button>'}</div>`}
function bindManage(a){const r=$('mRanger'),l=$('mRelais'),tb=$('mTro');if(tb)tb.onclick=()=>troForm(a);{const ob2=$('mObj');if(ob2)ob2.onclick=()=>openObj(a.r)}if(r)r.onclick=()=>confirmView(a,'ranger');if(l)l.onclick=()=>confirmView(a,'relais')}
function isRec(a){return!!a.p&&a.cr>0&&Date.now()-a.cr<24*3600e3}
function noteBox(id){const n=NOTES.get(id);return n?`<details><summary class="note"><img class="ico" src="img/parchemin.png" alt="">Note de passation du ${esc(new Date(n.date).toLocaleDateString('fr-FR'))}</summary><p class="nt">${esc(n.note)}</p></details>`:''}
function confirmView(a,type){const kids=descLive(a.id);
  const steps=type==='ranger'?['Elle écrit sa note de passation : ce qui est fait, ce qui reste, les liens et les décisions.','Elle sauvegarde son travail ; le régisseur vérifie qu\'il ne reste rien de non poussé.','Le régisseur range la note aux archives, puis archive la discussion. Tu pourras la réveiller.']
    :['Elle écrit une note de passation complète pour sa relève.','Le régisseur ouvre une nouvelle discussion avec cette note et tes consignes, sur le même projet.','La recrue arrive dans le même bâtiment ; l\'ancienne prend la couronne et part se reposer.'];
  const warn=[a.np?'Du travail n\'est pas encore poussé : elle devra le sauvegarder avant d\'être archivée.':'',a.st==='todo'?`Une action t'attend encore ici : ${a.todo}`:'',a.st==='wait'?'Elle attend encore ta réponse à une question.':'',type==='ranger'&&kids?`Elle est cheffe de ${kids} discussion${kids>1?'s':''} : celles qui travaillent restent ouvertes, l'une d'elles prendra le chapeau de paille.`:'',type==='ranger'&&annOf(a).length?`Ses ${annOf(a).length} annexe${annOf(a).length>1?'s':''} au repos partiront avec elle aux archives.`:''].filter(Boolean);
  panel.innerHTML=`<button class="x" id="cls" aria-label="Fermer">×</button><h3><img class="ico" src="img/${type==='ranger'?'parchemin':'recrue'}.png" alt="">${type==='ranger'?'Ranger et archiver':'Passer le relais'} : « ${esc(a.s)} »</h3><ol class="steps">${steps.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>${warn.map(w=>`<p class="dst ko">${esc(w)}</p>`).join('')}
   <div class="rep"><textarea id="rtx" maxlength="2000" placeholder="${type==='ranger'?'Un mot à ajouter à la note (facultatif)…':'Consignes pour la recrue (facultatif)…'}" aria-label="Consignes"></textarea></div><button class="pb p" id="go">Je lance</button><button class="pb" id="back">Annuler</button>`;
  panel.classList.add('on');$('cls').onclick=close;$('back').onclick=()=>select(a.id);$('go').onclick=()=>sendDecision(a,type,'',$('rtx').value.trim(),type==='ranger'&&annOf(a).length?{annexes:annOf(a).map(x=>x.id)}:undefined)}
function annOf(a){return AG.filter(x=>x.an&&x.p===a.id&&x.st==='sleep')}
let NOTES=new Map();
function watchNotes(){DB.collection('notes').limit(300).onSnapshot(q=>{NOTES=new Map();q.docs.forEach(s=>{const d=s.data();if(d&&d.note)NOTES.set(s.id,d)})},()=>{})}
function openArchives(){sel=null;const z=ZONES.arch;if(z){stopTour();C.want.copy(z.center);C.wd=Math.min(C.wd,18)}
  const rows=ARCH.map((x,i)=>`<div class="arow"><b>${esc(x.t)}</b><span class="note">${esc(RN[x.r]||'')}</span>${decLine(x.id)}${noteBox(x.id)}<div class="mg"><button class="pb" data-w="${i}">Réveiller</button><a class="pb" href="https://claude.ai/code/${encodeURIComponent(x.id)}">Ouvrir</a></div></div>`).join('');
  panel.innerHTML=`<button class="x" id="cls" aria-label="Fermer">×</button><h3><img class="ico" src="img/parchemin.png" alt="">Archives · ${ARCH.length}</h3><p class="note">Les discussions rangées, avec leur note de passation quand elles en ont une. « Réveiller » demande au régisseur de la désarchiver et de lui faire dire où elle en était.</p>${rows||'<p>Aucune archive pour l\'instant.</p>'}`;
  panel.classList.add('on');$('cls').onclick=close;panel.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{const x=ARCH[+b.dataset.w];sendDecision({id:x.id,t:x.t,s:x.t.slice(0,28),st:'archive'},'reveiller','','')})}
const DEFCH={reponse:['C\'est bon, tu peux continuer','Pas encore, attends','Je te réponds dans la discussion'],action:['C\'est fait','Pas encore, garde-la en tête'],tache:[]};
let DECS=new Map();
function repForm(a,type){const ch=(Array.isArray(a.ch)&&a.ch.length?a.ch:DEFCH[type]).slice(0,5);
  const lab={reponse:'Ta réponse',action:'Dis-lui où tu en es',tache:'Confier une nouvelle tâche'}[type],ph={reponse:'Ou réponds avec tes mots…',action:'Un mot pour la discussion (facultatif)…',tache:'Décris la tâche…'}[type];
  const old=type==='tache'&&a.ctx>=75?'<p class="note">Contexte presque plein : pour un gros chantier, une nouvelle discussion fera mieux (étape 5).</p>':'';
  return`<div class="rep" data-type="${type}"><h4>${lab}</h4>${old}${ch.length?`<div class="cho">${ch.map((c,i)=>`<button class="cb" data-c="${i}" aria-pressed="false">${esc(c)}</button>`).join('')}</div>`:''}${a.an&&ch.length?`<details class="more"><summary>Écrire quand même</summary><textarea id="rtx" maxlength="2000" placeholder="${ph}" aria-label="${lab}"></textarea></details>`:`<textarea id="rtx" maxlength="2000" placeholder="${ph}" aria-label="${lab}"></textarea>`}<button class="pb p" id="rsend">${type==='tache'?'Confier la tâche':'Envoyer'}</button><p class="note">Le régisseur transmet ton message à la discussion, en général dans les deux minutes.</p></div>`}
function bindRep(a){const box=panel.querySelector('.rep');if(!box)return;const type=box.dataset.type,ch=(Array.isArray(a.ch)&&a.ch.length?a.ch:DEFCH[type]).slice(0,5);let pick=null;
  box.querySelectorAll('.cb').forEach(b=>b.onclick=()=>{const on=b.getAttribute('aria-pressed')!=='true';box.querySelectorAll('.cb').forEach(x=>x.setAttribute('aria-pressed','false'));b.setAttribute('aria-pressed',String(on));pick=on?ch[+b.dataset.c]:null});
  $('rsend').onclick=()=>{const txt=$('rtx').value.trim();if(!pick&&!txt){toast(type==='tache'?'Décris la tâche à confier.':'Choisis une réponse ou écris un mot.');$('rtx').focus();return}sendDecision(a,type,pick,txt)}}
async function sendDecision(a,type,choix,texte,extra){const btn=$('rsend');if(btn){btn.disabled=true;btn.textContent='Envoi…'}
  const d={session:a.id,titre:a.t,type,choix:choix||'',texte:texte||'',creeLe:new Date().toISOString(),statut:'en-attente',par:'page',livreLe:'',raison:'',...(extra||{})};
  if(!DB){toast('Exemple : sans la base, rien n\'est envoyé.');if(btn){btn.disabled=false;btn.textContent='Envoyer'}return}
  try{const ref=await DB.collection('decisions').add(d);DECS.set(a.id,{...d,id:ref.id})}catch(e){toast('Message non enregistré ('+(e&&e.code||'erreur')+'). Réessaie.');if(btn){btn.disabled=false;btn.textContent='Envoyer'}return}
  if((a.st==='wait'||a.st==='todo')&&['reponse','action','tache'].includes(type)){a.st='work';a.optim=true}
  close();sync();counts();
  feed({tache:`Nouvelle tâche confiée à « ${a.s} » : il se remet au travail.`,ranger:`« ${a.s} » range ses affaires et part vers les archives avec sa note de passation.`,relais:`« ${a.s} » prépare sa note de passation pour sa relève.`,reveiller:`Réveil demandé pour « ${a.s} ».`}[type]||`Réponse envoyée à « ${a.s} » : il retourne à son bureau.`);
  const ok=await fireReg();toast(ok?'Message enregistré. Le régisseur est relancé et va le transmettre.':'Message enregistré. Il partira au prochain passage du régisseur (toutes les heures de 6 h à 23 h).')}
function decLine(id){const d=DECS.get(id);if(!d)return'';const t=x=>{const q=new Date(x);return isNaN(q)?'':q.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})};const what=esc(d.choix||d.texte).slice(0,80);
  const lab={ranger:'Rangement',relais:'Passage de relais',reveiller:'Réveil'}[d.type];
  if(lab){if(d.statut==='livré')return`<div class="dst ok">${d.type==='ranger'?`Rangée à ${t(d.livreLe)} : note de passation aux archives, discussion archivée.`:d.type==='relais'?`Relève lancée à ${t(d.livreLe)}${d.nouvelle?` : <a href="https://claude.ai/code/${encodeURIComponent(d.nouvelle)}">ouvrir la nouvelle discussion</a>`:''}.`:`Réveillée à ${t(d.livreLe)}.`}</div>`;
    if(d.statut==='refusé')return`<div class="dst ko">${lab} non abouti : ${esc(d.raison||'raison inconnue')}.</div>`;
    if(d.statut==='en-cours')return`<div class="dst">${lab} en cours : ${esc(d.etape||'le régisseur s\'en occupe')}.</div>`;
    return`<div class="dst">${lab} demandé à ${t(d.creeLe)} : en attente du régisseur.</div>`}
  if(d.statut==='livré')return`<div class="dst ok">Ton message « ${what} » a été transmis à ${t(d.livreLe)}.</div>`;
  if(d.statut==='refusé')return`<div class="dst ko">Message non transmis : ${esc(d.raison||'raison inconnue')}.</div>`;
  return`<div class="dst">Message envoyé à ${t(d.creeLe)} : en attente du régisseur.</div>`}
let MCP=null;
function ROUT(){return(STATE&&STATE.routine)||(REGI&&REGI.routine)||''}
let RW=null;function regWatch(){const m0=STATE&&STATE.maj;clearTimeout(RW&&RW.h);RW={m0,n:0};const chk=async()=>{if(!RW||(STATE&&STATE.maj!==RW.m0)){RW=null;return}if(RW.n===0){RW.n=1;try{await MCP.callTool('Claude Code Remote','fire_trigger',{trigger_id:ROUT()})}catch(e){}toast('Le régisseur n\'a pas répondu en 5 minutes : je le relance une fois.');RW.h=setTimeout(chk,300000)}else{RW=null;toast('Le régisseur ne répond toujours pas. Ouvre sa discussion (Réglages, puis « sa discussion » sous les Pouvoirs) et écris « Passage du régisseur ».')}};RW.h=setTimeout(chk,300000)}
async function fireReg(){try{if(!MCP)MCP=await claude.use('mcp');if(!MCP||!ROUT())return false;await MCP.callTool('Claude Code Remote','fire_trigger',{trigger_id:ROUT()});if(REG){REG.fast=1;REG.i=0;REG.wait=0;REG.path=[]}regWatch();return true}catch(e){return false}}
function watchDecisions(){DB.collection('decisions').orderBy('creeLe','desc').limit(80).onSnapshot(q=>{const seen=new Set(),prev=DECS;DECS=new Map();
  q.docs.forEach(s=>{const d=s.data();if(!d||!d.session||seen.has(d.session))return;seen.add(d.session);DECS.set(String(d.session),{...d,id:s.id});
    const p=prev.get(String(d.session));if(p&&p.id===s.id&&p.statut!==d.statut&&d.statut==='livré'){const a=AG.find(x=>x.id===d.session);feed(`Message transmis à « ${a?a.s:d.titre} ».`)}});
  sync();refreshPanel();vsCredit()},()=>{})}
function refreshPanel(){if(!sel||!A.has(sel)||!panel.classList.contains('on'))return;const tx=panel.querySelector('#rtx'),pr=panel.querySelector('.cb[aria-pressed=true]');if((tx&&(tx.value||document.activeElement===tx))||pr)return;select(sel)}
const STC={wait:'#ff7a3d',todo:'#ffd23f',work:'#4cc9f0',review:'#2ec4b6',sleep:'#8d99ae',fail:'#ef476f'};
function counts(){const c=k=>AG.filter(a=>a.st===k&&!a.an&&!a.pnj).length,na=AG.filter(a=>a.an).length,nw=AG.filter(a=>a.pnj).length;$('counts').innerHTML=[['wait','t\'attendent'],['todo','à faire'],['work','au travail'],['sleep','au repos']].map(([k,l])=>`<span class="cnt"><i style="background:${STC[k]}"></i><b>${c(k)}</b>${l}</span>`).join('')+(na?`<span class="cnt an"><i style="background:#f3e9dc"></i><b>+${na}</b>annexe${na>1?'s':''}</span>`:'')+(nw?`<span class="cnt an"><i style="background:#ffc83d"></i><b>${nw}</b>ouvrier${nw>1?'s':''}</span>`:'');
  const qb=$('qQ');if(qb){qb.querySelector('b').textContent=AG.filter(a=>a.st==='wait').length||'';$('qT').querySelector('b').textContent=AG.filter(a=>a.st==='todo').length||''}}
let NEWS=new Set();function drawList(){const L=$('list'),rank={wait:0,todo:1,review:2,fail:2,work:3,sleep:4};
  L.innerHTML='<button class="x" id="lcl" aria-label="Fermer la liste">×</button><h2>Suivi des discussions</h2><p class="suivi">'+(STATE&&STATE.maj?'Mis à jour à '+new Date(STATE.maj).toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})+(NEWS.size?' · '+NEWS.size+(NEWS.size>1?' lignes modifiées':' ligne modifiée'):' · RAS'):'')+'</p><details class="how"><summary>Comment ça marche ?</summary><p>Le régisseur passe toutes les 2 h (6 h–22 h), à l’ouverture de la page si le suivi a plus de 30 min, et quand tu appuies sur Actualiser ou réponds à une discussion.</p><p>Il vérifie d’abord s’il y a du nouveau. Sinon il répond « RAS » et ne touche à rien. Sinon il met à jour seulement les lignes concernées, marquées « nouveau ». Il ne t’écrit pas de message : tout est ici.</p><p>Il ne transmet, range ou réveille qu’après ta confirmation dans sa discussion. Il ne supprime et ne paie jamais rien.</p></details>'+KEYS.map(k=>{const l=AG.filter(a=>a.r===k).sort((x,y)=>rank[x.st]-rank[y.st]||(x.st==='wait'?x.qAt-y.qAt:x.st==='todo'?x.tAt-y.tAt:0));if(!l.length)return'';
    {const top=l.filter(a=>!(a.an&&l.some(x=>x.id===a.p)));const out=[];top.forEach(a=>{out.push(a);l.filter(x=>x.an&&x.p===a.id).forEach(x=>out.push(x))});l.splice(0,l.length,...out)}
    return`<h3>${esc(RN[k]||k)}</h3>`+l.map(a=>{const o=A.get(a.id),n=o&&o.num&&(a.st==='wait'||a.st==='todo')?' n° '+o.num:'';return`<button class="li${a.an?' an':''}" data-id="${esc(a.id)}"><span class="dot" style="background:${STC[a.st]}"></span><span class="t">${esc(a.t)}${NEWS.has(a.id)?' <b class="nv">nouveau</b>':''}</span><span class="pc">${esc(a.pnj?'Ouvrier · zone libre':STL[a.st]+n)}</span></button>`}).join('')}).join('')+(ARCH.length?`<button class="li" id="larch"><span class="dot" style="background:#8d8579"></span><span class="t">Archives : ${ARCH.length} discussions rangées</span><span class="pc">Voir</span></button>`:'');
  $('lcl').onclick=()=>L.classList.remove('on');if($('larch'))$('larch').onclick=()=>{L.classList.remove('on');openArchives()};L.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>{L.classList.remove('on');select(b.dataset.id)})}
$('lst').onclick=()=>{const L=$('list');if(L.classList.toggle('on'))drawList()};
addEventListener('claude:export',e=>e.detail.setRows('#list',AG.map(a=>({Projet:RN[a.r]||a.r,Discussion:a.t,Statut:STL[a.st],Contexte:a.ctx+' %','Où il en est':a.sum,'À faire':a.todo||'',Question:a.st==='wait'?a.q:'',Lien:'https://claude.ai/code/'+a.id}))));
function openSettings(){const sty=[['toon','Toon cosy',1],['verre','Verre',0],['plan','Plan d\'architecte',0],['cubes','Figurines en cubes',0],['papier','Papier découpé',0]];
  panel.innerHTML=`<button class="x" id="cls" aria-label="Fermer">×</button><h3>Réglages</h3><h4>Monde</h4><div class="opts">${ORDER.map(k=>`<button class="opt ${k===MK?'on':''}" data-m="${k}">${WORLDS[k].nom}<small>${WORLDS[k].sous}</small></button>`).join('')}</div>
   <h4>Style</h4><div class="opts">${sty.map(([k,n])=>`<button class="opt ${k===SV?'on':''}" data-s="${k}">${n}<small>${k===SV?'actuel':'essayer'}</small></button>`).join('')}</div>
   <p class="note" style="margin-top:12px">Tu peux aussi le demander au régisseur, dans sa discussion : « passe l'openspace sur l'Île ».</p><p class="note">Régisseur : un passage toutes les 2 h de 6 h à 22 h, à l'ouverture de la page si le suivi a plus de 30 min, et à la demande avec Actualiser.</p>${santeHtml()}<h4>Qualité graphique</h4><div class="opts">${[['eco','Économie','fluide sur téléphone'],['std','Standard','ombres douces'],['beau','Beau','ombres et détails maximum']].map(([k,n,s])=>`<button class="opt ${k===QUAL?'on':''}" data-q="${k}">${n}<small>${s}</small></button>`).join('')}</div><p class="note" id="fpsN">Mesure de fluidité…</p><h4>Sauvegarde</h4><div class="opts"><button class="opt" id="bkOut">Sauvegarder mes réglages<small>un fichier à garder</small></button><button class="opt" id="bkIn">Restaurer une sauvegarde<small>depuis ce fichier</small></button></div><input type="file" id="bkFile" accept="application/json,.json" hidden><p class="note" id="bkNote"></p><h4>Mes groupes et villages</h4><div class="opts"><button class="opt" id="grpB">Mes groupes<small>surveiller, ajouter, supprimer</small></button><button class="opt" id="vilB">Mes villages<small>carte du monde, nouveau village</small></button></div>${pouvHtml()}`;
  panel.classList.add('on');sel=null;$('cls').onclick=close;panel.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>setMonde(b.dataset.m));panel.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>setStyle(b.dataset.s));pouvBind()}

const PV=[['relayer','Transmettre mes réponses','Il recopie mot pour mot ce que tu écris depuis l’Openspace dans la discussion visée.'],['ranger','Ranger, passer le relais, réveiller','Il demande une note de passation, archive, crée une relève ou réveille une archive, seulement sur ta demande depuis la page.'],['trophees','Proposer des trophées','Il propose ; toi seul valides.'],['oeuvres','Lister mes artefacts pour le Musée','Il liste tes artefacts (titre, type, lien) et les range par groupe dans le Musée. Rien n’est copié ni partagé.'],['rendus','Chercher les rendus dans les derniers messages','Pour les discussions qui ont changé, il cherche dans leurs derniers messages les liens d’artefacts, d’images et de vidéos.'],['conseil','Tenir les fiches et réunir le Conseil','Il tient à jour une fiche de méthodes par groupe et, quand tu convoques le Conseil, interroge au plus un représentant par groupe. Il transmet le compte rendu seulement quand tu appuies sur « Diffuser ».'],['depots','Lire les dépôts des projets','Pour remplir les fiches, il lit en lecture seule le CLAUDE.md et le dossier des skills du dépôt d’un projet, au plus un par passage.'],['passation','Se renouveler tout seul','Après 7 jours ou au-delà de 220 000 mots-machine retenus : il crée son successeur (une discussion et sa tâche planifiée), lui passe la main, désactive son ancienne tâche ; le successeur archive l’ancien régisseur. Rien d’autre.']];
let POUV=null,REGI=null,pvArm=0;
function pouvHtml(){const p=POUV||{};const ok=p.confirmeLe?'Confirmé le '+new Date(p.confirmeLe).toLocaleString('fr-FR',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}):'Pas encore confirmé';
 const r=REGI?`<p class="note">Régisseur en service depuis le ${new Date(REGI.depuis).toLocaleDateString('fr-FR',{day:'numeric',month:'short'})}${REGI.taille?' · '+Math.round(REGI.taille/1000)+' 000 mots-machine retenus':''} · <a href="https://claude.ai/code/${esc(REGI.session||'')}" target="_blank" rel="noopener">sa discussion</a></p>`:'';
 return `<p class="note">Openspace Plugin · version ${OS_VERSION}${REGI&&REGI.versionPack&&REGI.versionPack!==OS_VERSION?' · le régisseur a lu les consignes de la version '+esc(REGI.versionPack):''}. Pour mettre à jour : suis UPDATE.md du dépôt du pack ; ton village, tes groupes et ton Musée sont conservés.</p><h4>Pouvoirs du régisseur</h4><p class="note">Il ne fait que ce que tu coches ici. Jamais de suppression ni de paiement. Toi seul peux modifier cette fiche.</p><label class="pv"><span><b>Ton prénom</b><small>Le régisseur signe tes messages avec : « écrit par … dans l’Openspace ».</small><input id="pvNom" maxlength="30" value="${esc(p.prenom||'')}" placeholder="Prénom" style="margin-top:4px;width:100%;padding:6px 8px;border-radius:8px;border:1px solid #d8cfbf;font:inherit"></span></label>`+PV.map(([k,n,d])=>`<label class="pv"><input type="checkbox" data-pv="${k}" ${p[k]?'checked':''}><span><b>${n}</b><small>${d}</small></span></label>`).join('')+`<p class="note">${ok}</p><div class="opts"><button class="opt" id="pvSave">Confirmer ces pouvoirs</button><button class="opt" id="pvNew">Renouveler le régisseur maintenant<small>nouvelle discussion</small></button></div>`+r}
function pouvBind(){bkBind();panel.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>setQual(b.dataset.q));fpsShow();if($('grpB'))$('grpB').onclick=openGroups;if($('vilB'))$('vilB').onclick=openWorld;const s=$('pvSave'),n=$('pvNew');if(!s)return;
 s.onclick=async()=>{if(!DB){toast('Base indisponible.');return}if(Date.now()-pvArm>5000){pvArm=Date.now();s.textContent='Appuie encore pour confirmer';return}
  const v={par:'page',confirmeLe:new Date().toISOString(),prenom:String(($('pvNom')||{}).value||'').trim().slice(0,30)};panel.querySelectorAll('[data-pv]').forEach(c=>v[c.dataset.pv]=c.checked);
  try{await DB.doc('config/pouvoirs').set(v);POUV=v;toast('Pouvoirs confirmés : le régisseur les lira à son prochain passage.');openSettings()}catch(e){toast('Non enregistré ('+(e&&e.code||'erreur')+').')}};
 n.onclick=async()=>{if(!(POUV&&POUV.passation)){toast('Coche d’abord « Se renouveler tout seul » et confirme.');return}if(!DB)return;
  try{const id='renouveler-'+Date.now();await DB.doc('decisions/'+id).set({type:'renouveler',titre:'Régisseur',statut:'en-attente',par:'page',creeLe:new Date().toISOString(),texte:''});await fireReg();toast('Demande envoyée : le régisseur va passer la main à une nouvelle discussion.')}catch(e){toast('Non envoyé ('+(e&&e.code||'erreur')+').')}}}
function watchPouv(){if(!DB)return;DB.collection('fiches').limit(60).onSnapshot(q=>{FICH=new Map(q.docs.map(s=>[s.id,{...s.data(),id:s.id}]))},()=>{});DB.collection('conseils').orderBy('creeLe','desc').limit(10).onSnapshot(q=>{const prev=CONS[0];CONS=q.docs.map(s=>({...s.data(),id:s.id}));const c=CONS[0];if(c&&prev&&c.id===prev.id&&prev.statut!=='redige'&&c.statut==='redige')meetStart(c,true);if(panel.classList.contains('on')&&panel.dataset.v==='cons')openConseil(panel.dataset.cid)},()=>{});DB.collection('oeuvres').limit(400).onSnapshot(q=>{const k0=OEU.map(o=>o.id+o.majLe).join();OEU=q.docs.map(s=>({...s.data(),id:s.id})).filter(o=>o&&o.lien&&/^https:\/\//.test(String(o.lien)));if(CURV==='musee'&&world&&OEU.map(o=>o.id+o.majLe).join()!==k0)buildWorld();vbtn()},()=>{});DB.doc('config/villages').onSnapshot(s=>{VDOC=s.exists?(s.data()||{}):{};VILS=(VDOC.villages||[]).filter(v=>v&&v.id&&v.id!=='tout');if(CURV!=='tout'&&!curVil()){vilGo('tout');return}if(CURV==='tout'&&(VDOC.tout||{}).carte!==SUB&&world){SUB=(VDOC.tout||{}).carte||'';buildWorld()}vbtn()},()=>{});DB.doc('config/salles').onSnapshot(s=>{GRP=s.exists?s.data():null;const nl=new Set(((GRP&&GRP.salles)||[]).filter(x=>x&&x.surveille===false).map(x=>String(x.id)));const ch=[...nl].join()!==[...LIBRE].join();LIBRE=nl;if(ch&&STATE){applyState(STATE);if(world)buildWorld()}if(panel.classList.contains('on')&&panel.dataset.v==='grp')openGroups()},()=>{});DB.doc('config/pouvoirs').onSnapshot(s=>{POUV=s.exists?s.data():null},()=>{});DB.doc('config/regisseur').onSnapshot(s=>{REGI=s.exists?s.data():null;if(REGI)refBtn()},()=>{})}

let GRP=null,LIBRE=new Set(),grpArm={};
const GPAL=['#e4572e','#3a86ff','#ff5d8f','#43aa8b','#9b5de5','#f4a261','#2ec4b6','#8d6e63'];
function grpList(){const s=(GRP&&Array.isArray(GRP.salles))?GRP.salles.map(x=>Object.assign({},x)):Object.keys(RN).map(k=>({id:k,nom:RN[k],couleur:'#'+(COL[k]??0x8d99ae).toString(16).padStart(6,'0'),prefixes:[],motsCles:[]}));if(!s.some(x=>x.id==='DIV'))s.push({id:'DIV',nom:'Divers',couleur:'#8d99ae',prefixes:[],motsCles:[]});return s}
async function grpSave(salles,extra,msg){if(!DB){toast('Base indisponible.');return false}const v=Object.assign({},GRP||{},extra||{},{salles,majLe:new Date().toISOString()});try{await DB.doc('config/salles').set(v);GRP=v;if(msg)toast(msg);return true}catch(e){toast('Non enregistré ('+(e&&e.code||'erreur')+').');return false}}
function grpId(nom,ex){let b=String(nom).normalize('NFD').replace(/[^A-Za-z]/g,'').toUpperCase().slice(0,5)||'G';let id=b,i=2;while(ex.some(x=>x.id===id))id=b.slice(0,4)+i++;return id}
function openGroups(){const L=grpList(),n=id=>AG.filter(a=>a.r===id).length;panel.dataset.v='grp';sel=null;
 const prop=((GRP&&GRP.propositions)||[]).filter(p=>p&&p.nom&&!L.some(x=>x.nom===p.nom)).slice(0,5);
 panel.innerHTML=`<button class="x" id="cls" aria-label="Fermer">×</button><h3>Mes groupes</h3><p class="note">Interrupteur vert : groupe surveillé et visible. Éteint : <b>zone libre</b>, ses discussions deviennent des ouvriers du village et le régisseur ne les relit plus (passages moins chers).</p>`+
 L.map(g=>{const on=g.surveille!==false,fixe=g.id==='DIV';return`<div class="grow${on?'':' off'}" data-g="${esc(g.id)}"><i style="background:${esc(g.couleur||'#8d99ae')}"></i><span class="gt"><b>${esc(g.nom||g.id)}</b><small>${n(g.id)} discussion${n(g.id)>1?'s':''} · ${on?'surveillé':'zone libre'}${(g.prefixes||[]).length?' · « '+esc(g.prefixes.join(' », « '))+' »':''}</small></span>${fixe?'':`<button class="tg${on?' on':''}" data-t="${esc(g.id)}" aria-label="Surveiller ${esc(g.nom)}"></button>`}</div>`}).join('')+
 `<div class="opts"><button class="opt" id="gAdd">+ Ajouter un groupe</button><button class="opt" id="gProp">Proposer des groupes<small>le régisseur regarde « Divers »</small></button></div>`+
 (prop.length?`<h4>Propositions du régisseur</h4>`+prop.map((p,i)=>`<div class="grow"><i style="background:${GPAL[i%8]}"></i><span class="gt"><b>${esc(p.nom)}</b><small>${+p.nb||0} discussions · « ${esc((p.prefixes||[]).join(' », « '))} »</small></span><button class="opt" data-pa="${i}" style="flex:none;padding:6px 10px">Ajouter</button></div>`).join(''):'')+
 `<p class="note">Touche un groupe pour le modifier ou le supprimer. Les changements de noms et de mots sont pris en compte au prochain passage du régisseur (ou avec Actualiser).</p>`;
 panel.classList.add('on');$('cls').onclick=()=>{panel.dataset.v='';close()};
 panel.querySelectorAll('[data-t]').forEach(b=>b.onclick=async e=>{e.stopPropagation();const id=b.dataset.t,l=grpList(),g=l.find(x=>x.id===id);if(!g)return;g.surveille=g.surveille===false;await grpSave(l,null,g.surveille?`« ${g.nom} » est de nouveau surveillé : ses discussions retrouvent leur vrai statut au prochain passage.`:`« ${g.nom} » passe en zone libre : ses discussions deviennent des ouvriers du village.`);openGroups()});
 panel.querySelectorAll('[data-g]').forEach(r=>r.onclick=()=>{if(r.dataset.g!=='DIV')grpEdit(r.dataset.g)});
 $('gAdd').onclick=()=>grpEdit(null);
 $('gProp').onclick=async()=>{if(!DB)return;try{await DB.doc('decisions/groupes-'+Date.now()).set({type:'proposer-groupes',titre:'Groupes',statut:'en-attente',par:'page',creeLe:new Date().toISOString(),texte:''});await fireReg();toast('Le régisseur regarde tes discussions « Divers » et proposera des groupes ici.')}catch(e){toast('Non envoyé.')}};
 panel.querySelectorAll('[data-pa]').forEach(b=>b.onclick=async()=>{const p=prop[+b.dataset.pa],l=grpList();l.splice(Math.max(0,l.length-1),0,{id:grpId(p.nom,l),nom:String(p.nom).slice(0,40),couleur:GPAL[l.length%8],prefixes:(p.prefixes||[]).map(String).slice(0,5),motsCles:(p.motsCles||[]).map(String).slice(0,8)});await grpSave(l,null,`Groupe « ${p.nom} » ajouté.`);openGroups()})}
function grpEdit(id){const L=grpList(),g=id?L.find(x=>x.id===id):{id:null,nom:'',couleur:GPAL[L.length%8],prefixes:[],motsCles:[]};if(!g)return;let col=g.couleur||'#8d99ae';
 panel.innerHTML=`<button class="x" id="cls" aria-label="Fermer">×</button><h3>${id?'Modifier le groupe':'Nouveau groupe'}</h3><div class="gf"><label for="gN">Nom</label><input type="text" id="gN" maxlength="40" value="${esc(g.nom||'')}"><label>Couleur</label><div class="sw">${GPAL.map(c=>`<button data-c="${c}" class="${c===col?'on':''}" style="background:${c}" aria-label="Couleur ${c}"></button>`).join('')}</div><label for="gP">Débuts de titre qui le reconnaissent (séparés par des virgules)</label><input type="text" id="gP" value="${esc((g.prefixes||[]).join(', '))}" placeholder="ex. Boutique, Shop"><label for="gK">Mots-clés dans le titre (facultatif)</label><input type="text" id="gK" value="${esc((g.motsCles||[]).join(', '))}" placeholder="ex. panier, commande"></div><div class="opts"><button class="opt" id="gOk">Enregistrer</button>${id?'<button class="opt" id="gDel">Supprimer ce groupe<small>ses discussions passent dans « Divers »</small></button>':''}<button class="opt" id="gBack">Retour</button></div>`;
 $('cls').onclick=()=>{panel.dataset.v='';close()};$('gBack').onclick=openGroups;
 panel.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{col=b.dataset.c;panel.querySelectorAll('[data-c]').forEach(x=>x.classList.toggle('on',x===b))});
 const sp=v=>String(v||'').split(',').map(s=>s.trim()).filter(Boolean).slice(0,8);
 $('gOk').onclick=async()=>{const nom=$('gN').value.trim().slice(0,40);if(!nom){toast('Donne un nom au groupe.');return}const l=grpList();let x=id?l.find(y=>y.id===id):null;if(!x){x={id:grpId(nom,l),surveille:true};l.splice(Math.max(0,l.length-1),0,x)}Object.assign(x,{nom,couleur:col,prefixes:sp($('gP').value),motsCles:sp($('gK').value)});if(await grpSave(l,null,'Groupe enregistré : le régisseur reclassera tes discussions à son prochain passage.'))openGroups()};
 if($('gDel'))$('gDel').onclick=async()=>{const b=$('gDel');if(Date.now()-(grpArm[id]||0)>5000){grpArm[id]=Date.now();b.firstChild.textContent='Appuie encore pour supprimer';return}const l=grpList().filter(y=>y.id!==id),af=Object.assign({},(GRP&&GRP.affectations)||{});for(const k in af)if(af[k]===id)delete af[k];if(await grpSave(l,{affectations:af},'Groupe supprimé : ses discussions passent dans « Divers » au prochain passage.'))openGroups()}}
let LSG=[];function libreSigns(){if(!world)return;LSG=[];if(LIBRE.size)ANIM.push(()=>{for(const s of LSG)s.quaternion.copy(cam.quaternion)});for(const k of LIBRE){const z=ZONES[k];if(!z)continue;const d=z.door?z.door.out:(z.ext&&z.ext.board);if(!d)continue;const sg=sign('Zone libre','#ffd23f','#2a2238',3.4);sg.position.set(d.x,3,d.z);world.add(sg);LSG.push(sg);const pole=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,2.6,6),mat(0x6b4a2b));pole.position.set(d.x,1.3,d.z);world.add(pole)}}
{const _bw=buildWorld;buildWorld=function(...ar){const r=_bw.apply(this,ar);try{libreSigns()}catch(e){}try{subDecor()}catch(e){}try{conseilBuild()}catch(e){}try{vbtn()}catch(e){}return r}}
const PNJL=['Notre zone n’est pas sous surveillance : on s’occupe entièrement du village !','Ici, zone libre : pas de nouvelles du travail, que des nouvelles du chantier.','On bâtit, on répare, on entretient. Le régisseur ne passe plus chez nous.','Si tu veux de nos nouvelles, rallume la surveillance de notre groupe.'];
{const _s3=select;select=function(id){const a=AG.find(x=>x.id===id);
  if(a&&a.pnj){panel.dataset.v='';sel=null;const g=grpList().find(x=>x.id===a.r);panel.innerHTML=`<button class="x" id="cls" aria-label="Fermer">×</button><h3>${esc(a.s)}</h3><p class="note">Ouvrier du village · zone libre « ${esc(RN[a.r]||a.r)} »</p><div class="dst">« ${esc(PNJL[(hash(a.id)+Math.floor(Date.now()/60000))%PNJL.length])} »</div><div class="opts"><button class="opt" id="pnjOn">Surveiller à nouveau « ${esc(RN[a.r]||a.r)} »</button></div>`;panel.classList.add('on');$('cls').onclick=close;
    $('pnjOn').onclick=async()=>{const l=grpList(),x=l.find(y=>y.id===a.r);if(!x)return;x.surveille=true;await grpSave(l,null,`« ${x.nom} » est de nouveau surveillé.`);close()};return}
  panel.dataset.v='';_s3(id);
  if(a&&!a.an&&panel.classList.contains('on')&&!panel.querySelector('.mv')){const L=grpList();panel.insertAdjacentHTML('beforeend',`<div class="mv">Groupe : <select id="mvSel">${L.map(g=>`<option value="${esc(g.id)}"${g.id===a.r?' selected':''}>${esc(g.nom||g.id)}</option>`).join('')}</select></div>`);
    $('mvSel').onchange=async e=>{const v=e.target.value,af=Object.assign({},(GRP&&GRP.affectations)||{});af[a.id]=v;await grpSave(grpList(),{affectations:af},`« ${a.s} » ira dans « ${RN[v]||v} » au prochain passage.`)}}}}


/* ---------- P0 : santé du régisseur, qualité graphique ---------- */
function santeHtml(){const r=REGI||{},maj=STATE&&STATE.maj?Date.parse(STATE.maj):0,age=maj?Math.round((Date.now()-maj)/6e4):null,J=r.jours||{},k=d=>new Date(Date.now()-d*864e5).toISOString().slice(0,10),today=+J[k(0)]||0,yest=+J[k(1)]||0,vals=Object.values(J).map(Number).filter(x=>x>0),moy=vals.length?vals.reduce((a,b)=>a+b,0)/vals.length:0;
  const ok=age!=null&&age<240,err=(STATE&&STATE.erreurs)||(r.dernier&&r.dernier.erreur)||'';const f=x=>x.toFixed(2).replace('.',',')+' $';
  return `<h4>Santé du régisseur</h4><div class="dst ${ok&&!err?'ok':''}" style="${ok&&!err?'':'background:#fde3d9'}">${age==null?'Pas encore de passage complet.':`Dernier passage complet il y a ${age<60?age+' min':Math.round(age/60)+' h'}.`}${err?' Erreur signalée : '+esc(String(err).slice(0,160)):''}${!ok&&age!=null?' Plus de 4 h sans passage complet : appuie sur Actualiser ; si rien ne bouge, ouvre sa discussion.':''}</div>
   <p class="note">Coût d’usage estimé : aujourd’hui ${f(today)} · hier ${f(yest)}${vals.length?` · moyenne ${f(moy)} par jour, soit environ ${f(moy*30)} par mois`:''}. Mesuré par le régisseur sur sa propre consommation.</p>`}
function santeAlert(){const maj=STATE&&STATE.maj?Date.parse(STATE.maj):0,h=new Date().getHours();if(!maj||h<7||h>22)return;const b=$('set');if(!b)return;const bad=Date.now()-maj>4*36e5;b.classList.toggle('warn',bad);if(bad&&!santeAlert.done){santeAlert.done=1;toast('Le régisseur n’a pas fait de passage complet depuis plus de 4 h : regarde Réglages → Santé du régisseur.')}}
setInterval(santeAlert,60000);setTimeout(santeAlert,8000);
window.__os={openConseil:(c)=>openConseil(c),openSettings:()=>openSettings(),openGroups:()=>openGroups(),openWorld:()=>openWorld(),openGalerie:()=>openGalerie(),vilGo:(id)=>vilGo(id),version:OS_VERSION};
function setQual(q){if(!['eco','std','beau'].includes(q)||q===QUAL)return;QUAL=q;R.setPixelRatio(Math.min(devicePixelRatio,q==='eco'?1:q==='std'?1.5:2));R.shadowMap.enabled=q!=='eco';sun.castShadow=q!=='eco';sun.shadow.mapSize.set(q==='beau'?4096:PHONE?1024:2048,q==='beau'?4096:PHONE?1024:2048);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}
  scene.traverse(m=>{if(m.material){(Array.isArray(m.material)?m.material:[m.material]).forEach(x=>x.needsUpdate=true)}});buildWorld();openSettings();toast('Qualité : '+({eco:'Économie',std:'Standard',beau:'Beau'})[q]+'.')}
let FPS={n:0,t0:performance.now(),v:0};(function fpsLoop(){FPS.n++;const n=performance.now();if(n-FPS.t0>2000){FPS.v=Math.round(FPS.n*1000/(n-FPS.t0));FPS.n=0;FPS.t0=n;fpsShow()}requestAnimationFrame(fpsLoop)})();
function fpsShow(){const e=$('fpsN');if(e&&FPS.v)e.textContent=`Fluidité mesurée : ${FPS.v} images par seconde${FPS.v<24?' · passe en Économie si ça saccade':''}.`}


/* ---------- sauvegarde et restauration ---------- */
const BK_DOCS=['config/salles','config/villages','config/affichage','config/annexes'],BK_COLS=['village','objectifs','trophees','fiches','oeuvres','conseils','notes','liens'],BK_OK=/^(config\/(salles|villages|affichage|annexes)|(village|objectifs|trophees|fiches|oeuvres|conseils|notes|liens)\/[\w.-]{1,80})$/;let bkArm=0,BKPEND=null;
async function bkExport(){if(!DB){toast('Base indisponible.');return}const n=$('bkNote');if(n)n.textContent='Préparation de la sauvegarde…';const docs={};
  try{for(const p of BK_DOCS){const s=await DB.doc(p).get();if(s.exists)docs[p]=s.data()}for(const c of BK_COLS){const q=await DB.collection(c).limit(400).get();q.docs.forEach(s=>{docs[c+'/'+s.id]=s.data()})}}catch(e){if(n)n.textContent='Sauvegarde impossible ('+(e&&e.code||'erreur')+').';return}
  const out={format:'openspace-sauvegarde',version:OS_VERSION,le:new Date().toISOString(),docs},txt=JSON.stringify(out),nb=Object.keys(docs).length,nom='openspace-sauvegarde-'+new Date().toISOString().slice(0,10)+'.json';
  try{const dl=window.claude&&claude.use?await claude.use('downloads'):null;if(dl&&dl.save){await dl.save({filename:nom,data:txt});if(n)n.textContent=`Sauvegarde prête : ${nom} (${nb} éléments : groupes, villages, Musée, trophées, fiches, objectifs…). Tes pouvoirs n’y sont pas : tu les recoches après une restauration.`;return}}catch(e){if(e&&/declin|refus|cancel|abort/i.test(String(e.code||e.message||''))){if(n)n.textContent='Sauvegarde annulée.';return}}
  let ok=false;try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:'application/json'}));a.download=nom;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000);ok=true}catch(e){}
  if(!ok){try{await navigator.clipboard.writeText(txt);ok=true;if(n)n.textContent=`Téléchargement impossible ici : la sauvegarde (${nb} éléments) est copiée, colle-la dans un fichier texte nommé ${nom}.`;return}catch(e){}}
  if(n)n.textContent=ok?`Sauvegarde prête : ${nom} (${nb} éléments : groupes, villages, Musée, trophées, fiches, objectifs…). Tes pouvoirs n’y sont pas : tu les recoches après une restauration.`:'Sauvegarde impossible sur cet appareil.'}
function bkBind(){const o=$('bkOut'),i=$('bkIn'),f=$('bkFile');if(!o)return;o.onclick=bkExport;i.onclick=()=>{if(BKPEND){bkRestore();return}f.click()};
  f.onchange=async()=>{const n=$('bkNote'),file=f.files&&f.files[0];f.value='';if(!file)return;if(file.size>20e6){n.textContent='Fichier trop gros.';return}
    try{const d=JSON.parse(await file.text());if(!d||d.format!=='openspace-sauvegarde'||typeof d.docs!=='object')throw 0;const paths=Object.keys(d.docs).filter(p=>BK_OK.test(p)&&d.docs[p]&&typeof d.docs[p]==='object');
      const cnt=k=>paths.filter(p=>p.startsWith(k+'/')).length;BKPEND={paths,docs:d.docs};bkArm=Date.now();
      n.textContent=`Sauvegarde du ${new Date(d.le).toLocaleDateString('fr-FR')} (version ${String(d.version||'?').slice(0,10)}) : ${cnt('config')} réglages, ${cnt('village')} villages, ${cnt('trophees')} trophées, ${cnt('fiches')} fiches, ${cnt('oeuvres')} œuvres, ${cnt('objectifs')} objectifs. Elle remplacera ces éléments s’ils existent. Appuie sur « Confirmer la restauration » dans les 20 secondes.`;i.firstChild.textContent='Confirmer la restauration'}
    catch(e){BKPEND=null;n.textContent='Ce fichier n’est pas une sauvegarde de l’Openspace.'}}}
async function bkRestore(){const n=$('bkNote'),P=BKPEND;BKPEND=null;if(!P||Date.now()-bkArm>20000){n.textContent='Confirmation expirée : choisis à nouveau le fichier.';return}if(!DB)return;let ok=0,ko=0;
  for(const p of P.paths){try{await DB.doc(p).set(JSON.parse(JSON.stringify(P.docs[p])));ok++}catch(e){ko++}if((ok+ko)%5===0)n.textContent=`Restauration… ${ok+ko} / ${P.paths.length}`;await new Promise(r=>setTimeout(r,120))}
  n.textContent=`Restauration terminée : ${ok} éléments rétablis${ko?`, ${ko} refusés`:''}. Recoche tes pouvoirs dans Réglages, puis appuie sur Actualiser.`;toast('Sauvegarde restaurée.');setTimeout(()=>{try{vilGo('tout')}catch(e){}},800)}
/* ---------- la Salle du Conseil ---------- */
let FICH=new Map(),CONS=[],MEET=null,CSALLE=null;
const CSUJ=[['tests','Tests'],['medias','Vidéos et photos'],['deploiement','Déploiement'],['prompts','Prompts et skills'],['outils','Connecteurs et outils'],['libre','Sujet libre']];
const FSEC=[['skills','Skills'],['outils','Outils et connecteurs'],['tests','Méthode de test'],['production','Production vidéo et photo'],['pieges','Pièges connus']];
const fLine=x=>typeof x==='string'?x:[x.nom,x.ou?'('+x.ou+')':'',x.desc?': '+x.desc:''].filter(Boolean).join(' ');
function conseilBuild(){CSALLE=null;if(CURV!=='tout'||MK==='musee'||!PLAZA||!world)return;const used=Object.values(ZONES).filter(z=>z.center).map(z=>Math.atan2(z.center.x,z.center.z));if(VIL.site)used.push(Math.atan2(VIL.site.p.x,VIL.site.p.z));
  let best=0,bd=-1;for(let i=0;i<36;i++){const a=i/36*Math.PI*2;const d=Math.min(...used.map(u=>Math.abs(Math.atan2(Math.sin(a-u),Math.cos(a-u)))));if(d>bd){bd=d;best=a}}
  const r=PLAZA.R+5.2,x=Math.sin(best)*r,z=Math.cos(best)*r,g=new THREE.Group();g.position.set(x,0,z);world.add(g);ob(world,'circ',x,z,.8);
  cyl(3.2,3.3,.2,0xe6dccb,0,.1,0,g,28);for(let i=0;i<8;i++){const a=i/8*Math.PI*2;cyl(.13,.15,2.6,0xf4efe6,Math.sin(a)*2.9,1.4,Math.cos(a)*2.9,g,10)}
  const dome=new THREE.Mesh(new THREE.SphereGeometry(3.2,24,10,0,Math.PI*2,0,Math.PI/2),new THREE.MeshToonMaterial({color:0x6c5b9b,gradientMap:grad,transparent:true,opacity:.92}));dome.position.y=2.7;dome.scale.y=.55;g.add(dome);
  cyl(1.25,1.25,.12,0x8a5a3b,0,.85,0,g,24);cyl(.18,.28,.8,0x6b4a2b,0,.45,0,g,10);const sg=sign('Salle du Conseil','#fffdf8','#2a2238',3);sg.position.set(0,4.6,0);g.add(sg);ANIM.push(()=>sg.quaternion.copy(cam.quaternion));
  const hb=new THREE.Mesh(new THREE.CylinderGeometry(3.2,3.2,4.5,16),new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));hb.position.y=2.2;hb.userData.pick='CONSEIL';g.add(hb);picks.push(hb);
  CSALLE={p:V(x,0,z),g};if(MEET&&MEET.until>Date.now())vilAssign()}
function meetReps(c){const out=[],used=new Set();(c.groupes||[]).slice(0,6).forEach(gp=>{const want=c.representants&&c.representants[gp];let a=want&&AG.find(x=>x.id===want);if(!a)a=AG.filter(x=>x.r===gp&&!x.an&&!x.pnj).sort((p,q)=>(p.st==='sleep'?0:1)-(q.st==='sleep'?0:1))[0];if(a&&!used.has(a.id)){used.add(a.id);out.push(a.id)}});return out}
function meetStart(c,fin){if(!c)return;const lines=[];if(c.compteRendu){(c.compteRendu.pratiques||[]).forEach(x=>lines.push(String(x)));(c.compteRendu.adoptions||[]).forEach(x=>lines.push(typeof x==='string'?x:`${RN[x.pour]||x.pour||''} adopte ${x.quoi||''}`))}
  MEET={c:c.id,until:Date.now()+5*6e4,reps:meetReps(c),lines:lines.length?lines:['Voici comment on teste chez nous.','On garde un devis avant chaque rendu payant.','Notre skill fait gagner du temps.','Bonne idée, on l’adopte !'],k:0};if(CURV==='tout'){vilAssign();MEET.reps.forEach(id=>{const o=A.get(id);if(o)o.rush=clock+45})}feed(fin?'Le Conseil se réunit pour la synthèse : compte rendu dans la Salle du Conseil.':'Le Conseil est convoqué : les représentants arrivent à la Salle du Conseil.')}
function meetWant(want){if(!MEET||MEET.until<Date.now()||!CSALLE){if(MEET&&MEET.until<Date.now())MEET=null;return}const n=MEET.reps.length||1,C0=CSALLE.p;MEET.reps.forEach((id,i)=>{const a=i/n*Math.PI*2,p=C0.clone().add(V(Math.sin(a)*1.95,0,Math.cos(a)*1.95));want.set(id,{kind:'meet',p,r:a+Math.PI,pose:'chat',role:{n:'Représentant au Conseil',acc:'book'}})})}
setInterval(()=>{if(!MEET||MEET.until<Date.now()||CURV!=='tout')return;const id=MEET.reps[MEET.k%MEET.reps.length],o=A.get(id);if(o){say(o,MEET.lines[MEET.k%MEET.lines.length].slice(0,70),5)}MEET.k++},6000);
function crText(c){const cr=c.compteRendu||{},L=[];L.push(`Compte rendu du Conseil du ${new Date(c.creeLe).toLocaleDateString('fr-FR')} · sujet : ${c.sujet||'libre'}`);
  if(cr.pratiques&&cr.pratiques.length)L.push('Bonnes pratiques communes :\n'+cr.pratiques.map(x=>'- '+x).join('\n'));
  if(cr.adoptions&&cr.adoptions.length)L.push('Qui devrait adopter quoi :\n'+cr.adoptions.map(x=>'- '+(typeof x==='string'?x:`${RN[x.pour]||x.pour||''} ← ${x.quoi||''}${x.de?' (de '+(RN[x.de]||x.de)+')':''}`)).join('\n'));
  if(cr.groupes)L.push('Par groupe :\n'+Object.entries(cr.groupes).map(([g,s])=>`- ${RN[g]||g} : ${s}`).join('\n'));
  if(cr.questions&&cr.questions.length)L.push('Questions et réponses :\n'+cr.questions.map(q=>`- ${q.q}\n  Réponse : ${q.reponse||'(pas encore de réponse)'}`).join('\n'));return L.join('\n\n')}
function openConseil(cid){panel.dataset.v='cons';sel=null;const c=cid?CONS.find(x=>x.id===cid):null;if(c)return crView(c);
  const last=CONS[0],G=grpList().filter(g=>g.id!=='DIV'&&g.surveille!==false),fr=G.filter(g=>{const f=FICH.get(g.id);return f&&Date.now()-Date.parse(f.majLe||0)<30*864e5}).length;
  panel.dataset.cid='';panel.innerHTML=`<button class="x" id="cls" aria-label="Fermer">×</button><h3>Salle du Conseil</h3><p class="note">Un représentant par groupe partage ses skills et ses méthodes. Le régisseur lit d’abord les fiches à jour (${fr} sur ${G.length}) et ne réveille un représentant que si sa fiche manque ou a plus de 30 jours.</p>
   ${last?`<div class="dst ${last.statut==='diffuse'?'ok':''}">Dernier Conseil : ${new Date(last.creeLe).toLocaleDateString('fr-FR',{day:'numeric',month:'long'})} · ${esc(last.sujet||'libre')} · ${({convoque:'convoqué',['en-cours']:'en cours',redige:'compte rendu prêt',diffuse:'diffusé'})[last.statut]||esc(last.statut||'')}</div><div class="opts"><button class="opt" data-cr="${esc(last.id)}">Lire le compte rendu</button></div>`:''}
   <h4>Convoquer le Conseil</h4><div class="opts" id="cSuj">${CSUJ.map(([k,l],i)=>`<button class="opt ${i===1?'on':''}" data-s="${k}">${l}</button>`).join('')}</div>
   <div class="gf"><label for="cTx">Précise le sujet (facultatif)</label><input type="text" id="cTx" maxlength="120" placeholder="ex. comment générer nos vidéos de démonstration"></div>
   <h4>Groupes invités (6 au plus)</h4><div class="opts" id="cGr">${G.map((g,i)=>`<button class="opt ${i<6?'on':''}" data-g="${esc(g.id)}"><span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${esc(g.couleur||'#8d99ae')};margin-right:6px"></span>${esc(g.nom)}<small>${FICH.get(g.id)?'fiche du '+new Date(FICH.get(g.id).majLe).toLocaleDateString('fr-FR'):'pas de fiche'}</small></button>`).join('')}</div>
   <div class="opts"><button class="opt" id="cGo">Convoquer</button></div>
   <h4>Fiches de méthodes</h4><div class="opts">${G.map(g=>`<button class="opt" data-f="${esc(g.id)}">${esc(g.nom)}<small>${FICH.get(g.id)?'mise à jour le '+new Date(FICH.get(g.id).majLe).toLocaleDateString('fr-FR'):'vide pour l’instant'}</small></button>`).join('')}</div>
   ${CONS.length>1?`<h4>Conseils précédents</h4><div class="opts">${CONS.slice(1,6).map(x=>`<button class="opt" data-cr="${esc(x.id)}">${new Date(x.creeLe).toLocaleDateString('fr-FR')}<small>${esc(x.sujet||'')}</small></button>`).join('')}</div>`:''}`;
  panel.classList.add('on');$('cls').onclick=()=>{panel.dataset.v='';close()};
  let suj='medias';panel.querySelectorAll('#cSuj [data-s]').forEach(b=>b.onclick=()=>{suj=b.dataset.s;panel.querySelectorAll('#cSuj [data-s]').forEach(x=>x.classList.toggle('on',x===b))});
  panel.querySelectorAll('#cGr [data-g]').forEach(b=>b.onclick=()=>{if(!b.classList.contains('on')&&panel.querySelectorAll('#cGr .on').length>=6){toast('6 groupes au plus.');return}b.classList.toggle('on')});
  panel.querySelectorAll('[data-cr]').forEach(b=>b.onclick=()=>openConseil(b.dataset.cr));panel.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>ficheView(b.dataset.f));
  $('cGo').onclick=async()=>{if(!(POUV&&POUV.conseil)){toast('Coche d’abord « Tenir les fiches et réunir le Conseil » dans Réglages → Pouvoirs du régisseur.');return}const groupes=[...panel.querySelectorAll('#cGr .on')].map(b=>b.dataset.g);if(!groupes.length){toast('Invite au moins un groupe.');return}
    const sujet=(CSUJ.find(x=>x[0]===suj)||['','libre'])[1]+($('cTx').value.trim()?' : '+$('cTx').value.trim().slice(0,120):''),id='conseil-'+Date.now(),now=new Date().toISOString();
    if(!DB){toast('Base indisponible.');return}try{await DB.doc('conseils/'+id).set({sujet,groupes,statut:'convoque',creeLe:now,par:'page'});await DB.doc('decisions/'+id).set({type:'conseil',conseil:id,titre:'Conseil',texte:sujet,groupes,statut:'en-attente',par:'page',creeLe:now});await fireReg();meetStart({id,groupes},false);toast('Conseil convoqué : le régisseur lit les fiches et réveille seulement les représentants nécessaires.')}catch(e){toast('Non envoyé ('+(e&&e.code||'erreur')+').')}}}
function crView(c){panel.dataset.cid=c.id;const cr=c.compteRendu||{},Q=cr.questions||[];const li=a=>a&&a.length?'<ul>'+a.map(x=>`<li>${esc(typeof x==='string'?x:`${RN[x.pour]||x.pour||''} ← ${x.quoi||''}${x.de?' (de '+(RN[x.de]||x.de)+')':''}`)}</li>`).join('')+'</ul>':'<p class="note">—</p>';
  panel.innerHTML=`<button class="x" id="cls" aria-label="Fermer">×</button><h3>Conseil du ${new Date(c.creeLe).toLocaleDateString('fr-FR',{day:'numeric',month:'long'})}</h3><p class="note">Sujet : ${esc(c.sujet||'libre')} · ${(c.groupes||[]).length} groupes${c.cout?' · coût ≈ '+esc(String(c.cout))+' $':''}</p>
   ${c.statut==='redige'||c.statut==='diffuse'?`<div class="crs"><b>Bonnes pratiques communes</b>${li(cr.pratiques)}</div><div class="crs"><b>Qui devrait adopter quoi</b>${li(cr.adoptions)}</div><div class="crs"><b>Par groupe</b>${cr.groupes?'<ul>'+Object.entries(cr.groupes).map(([g,s])=>`<li><b style="display:inline">${esc(RN[g]||g)}</b> : ${esc(s)}</li>`).join('')+'</ul>':'<p class="note">—</p>'}</div>
   <div class="crs"><b>Questions ouvertes${Q.length?' · réponds ici, tes réponses partiront avec le compte rendu':''}</b>${Q.length?Q.map((q,i)=>`<div class="crq"><div style="font-size:13px;font-weight:700">${esc(q.q)}${q.pour?` <span class="note">(${esc(RN[q.pour]||q.pour)})</span>`:''}</div><textarea data-q="${i}" maxlength="600" placeholder="Ta réponse">${esc(q.reponse||'')}</textarea></div>`).join(''):'<p class="note">Aucune.</p>'}</div>
   <div class="opts">${Q.length?'<button class="opt" id="cSave">Enregistrer mes réponses</button>':''}<button class="opt" id="cDiff">${c.statut==='diffuse'?'Diffuser à nouveau':'Diffuser aux participants'}<small>avec tes réponses</small></button><button class="opt" id="cCopy">Copier le texte</button></div>`
   :`<div class="dst">${c.statut==='convoque'?'Convoqué : le régisseur s’en occupe à son prochain passage.':'En cours : le régisseur attend les représentants qui n’avaient pas de fiche à jour (deux passages au plus).'}</div>`}
   <div class="opts"><button class="opt" id="cBack">Retour à la Salle</button></div>`;
  panel.classList.add('on');$('cls').onclick=()=>{panel.dataset.v='';close()};$('cBack').onclick=()=>openConseil();
  const saveQ=async()=>{const q2=Q.map((q,i)=>Object.assign({},q,{reponse:String((panel.querySelector(`[data-q="${i}"]`)||{}).value||q.reponse||'').trim().slice(0,600)}));const cr2=Object.assign({},cr,{questions:q2});if(!DB)return false;try{const {id:_i,...rest}=c;await DB.doc('conseils/'+c.id).set(JSON.parse(JSON.stringify(Object.assign({},rest,{compteRendu:cr2,reponduLe:new Date().toISOString()}))));c.compteRendu=cr2;return true}catch(e){toast('Non enregistré ('+(e&&e.code||'erreur')+').');return false}};
  if($('cSave'))$('cSave').onclick=async()=>{if(await saveQ())toast('Réponses enregistrées : elles partiront avec le compte rendu.')};
  if($('cDiff'))$('cDiff').onclick=async()=>{if(Q.length&&!(await saveQ()))return;const vides=(c.compteRendu.questions||[]).filter(q=>!q.reponse).length;try{await DB.doc('decisions/diffuser-'+c.id+'-'+Date.now()).set({type:'conseil-diffuser',conseil:c.id,titre:'Conseil',texte:'',statut:'en-attente',par:'page',creeLe:new Date().toISOString()});await fireReg();toast('Le régisseur va transmettre le compte rendu'+(Q.length?(vides?` (${vides} question${vides>1?'s':''} sans réponse)`:' avec tes réponses'):'')+' aux représentants.')}catch(e){toast('Non envoyé.')}};
  if($('cCopy'))$('cCopy').onclick=async()=>{try{await navigator.clipboard.writeText(crText(c));toast('Compte rendu copié.')}catch(e){toast('Copie impossible ici.')}}}
function ficheView(gid){const f=FICH.get(gid)||{},nom=RN[gid]||gid;panel.innerHTML=`<button class="x" id="cls" aria-label="Fermer">×</button><h3>Fiche · ${esc(nom)}</h3><p class="note">${f.majLe?'Mise à jour le '+new Date(f.majLe).toLocaleDateString('fr-FR')+(f.sources?' · sources : '+esc((f.sources||[]).join(', ')):''):'Vide pour l’instant : le régisseur la remplira à partir des notes, du dépôt du projet ou d’un court entretien.'}</p>
   ${FSEC.map(([k,l])=>`<div class="crs"><b>${l}</b>${(f[k]||[]).length?'<ul>'+(f[k]||[]).map(x=>`<li>${esc(fLine(x))}</li>`).join('')+'</ul>':'<p class="note">—</p>'}</div>`).join('')}
   <div class="gf"><label for="fAdd">Ajouter une ligne</label><input type="text" id="fAdd" maxlength="200" placeholder="ex. toujours tester sur téléphone avant de publier"></div><div class="opts" id="fSec">${FSEC.map(([k,l],i)=>`<button class="opt ${i===2?'on':''}" data-k="${k}">${l}</button>`).join('')}</div>
   <div class="opts"><button class="opt" id="fOk">Ajouter</button><button class="opt" id="fSend">Envoyer à…<small>une discussion de ton choix</small></button><button class="opt" id="cBack">Retour à la Salle</button></div><div id="fTo"></div>`;
  panel.classList.add('on');$('cls').onclick=()=>{panel.dataset.v='';close()};$('cBack').onclick=()=>openConseil();let sk='tests';
  panel.querySelectorAll('#fSec [data-k]').forEach(b=>b.onclick=()=>{sk=b.dataset.k;panel.querySelectorAll('#fSec [data-k]').forEach(x=>x.classList.toggle('on',x===b))});
  $('fOk').onclick=async()=>{const v=$('fAdd').value.trim().slice(0,200);if(!v||!DB)return;const nf=Object.assign({groupe:gid},f,{[sk]:[...(f[sk]||[]),v],majLe:new Date().toISOString(),sources:[...new Set([...(f.sources||[]),'toi'])]});delete nf.id;try{await DB.doc('fiches/'+gid).set(nf);FICH.set(gid,nf);ficheView(gid)}catch(e){toast('Non enregistré.')}};
  $('fSend').onclick=()=>{const L=(ALLAG||AG).filter(a=>!a.an&&!a.pnj).slice(0,60);$('fTo').innerHTML=`<div class="gf"><label for="fSel">Envoyer cette fiche à</label><select id="fSel" style="width:100%;padding:6px;border-radius:9px">${L.map(a=>`<option value="${esc(a.id)}">${esc((RN[a.r]||'')+' · '+a.s)}</option>`).join('')}</select></div><div class="opts"><button class="opt" id="fGo">Envoyer</button></div>`;
    $('fGo').onclick=async()=>{const id=$('fSel').value,a=(ALLAG||AG).find(x=>x.id===id);if(!a||!DB)return;const txt=(`Fiche de méthodes du groupe « ${nom} », partagée depuis la Salle du Conseil, pour information :\n`+FSEC.map(([k,l])=>(f[k]||[]).length?l+' :\n'+(f[k]||[]).map(x=>'- '+fLine(x)).join('\n'):'').filter(Boolean).join('\n')).slice(0,2000);
      try{await DB.doc('decisions/fiche-'+Date.now()).set({session:a.id,titre:a.t,type:'reponse',choix:'',texte:txt,statut:'en-attente',par:'page',creeLe:new Date().toISOString()});await fireReg();toast(`Fiche envoyée à « ${a.s} » par le régisseur.`)}catch(e){toast('Non envoyé.')}}}}
{const _s5=select;select=function(id){if(id==='CONSEIL'){openConseil();return}_s5(id)}}
/* ---------- lot B : plusieurs villages ---------- */
const THEMES={travail:['Travail','la Tour de l’horloge'],creation:['Créations','la Statue de l’artiste'],jeu:['Jeux','l’Arène'],science:['Sciences et tech','la Fusée'],musique:['Musique','le Kiosque-orgue'],nature:['Nature','l’Arbre-maison'],sport:['Sport','la Coupe géante'],commerce:['Commerce','la Grande Halle']};
const CARTES={central:['campus','Campus central','place, pavillons, promenade'],techno:['campus','Parc technologique','verre, tours, éoliennes'],fac:['campus','Vieille faculté','briques, cloîtres, horloge'],principale:['ile','Île principale','plage, cabanes, ponton'],archipel:['ile','Archipel et port','îlots, phare, bateaux'],volcan:['ile','Île volcanique','jungle, roche noire, volcan']};
let VDOC={},VILS=[],CURV='tout',SUB='',ALLAG=null,ARCHALL=null,VSUN=null,AFFMK=MK,AFFSV=SV,vilArm=0;
function curVil(){return VILS.find(v=>v.id===CURV)||null}
function vGroups(){if(CURV==='musee')return new Set();const v=curVil();return v?new Set(v.groupes||[]):null}
function vHasProj(p){const g=vGroups();return !g||g.has(p)}
function vHasSession(id){const g=vGroups();if(!g)return true;const a=(ALLAG||AG).find(x=>x.id===id)||(ARCHALL||ARCH).find(x=>x.id===id);return !!a&&g.has(a.r)}
function vsPath(){return CURV==='tout'?'village/etat':'village/v-'+CURV}
function seedOrder(keys,seed){const h=hash(seed),a=keys.slice();for(let i=a.length-1;i>0;i--){const j=(h*(i+7)+i*31)%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function vilFilter(){if(!ALLAG)ALLAG=AG.slice();if(!ARCHALL)ARCHALL=ARCH.slice();const g=vGroups();AG.length=0;AG.push(...(g?ALLAG.filter(a=>g.has(a.r)):ALLAG));ARCH.length=0;ARCH.push(...(g?ARCHALL.filter(a=>g.has(a.r)):ARCHALL));
  let k=Object.keys(RN).filter(k=>AG.some(a=>a.r===k));if(CURV!=='tout')k=seedOrder(k,CURV);KEYS=k}
function vCount(v,st){const g=v?new Set(v.groupes||[]):null;return(ALLAG||AG).filter(a=>a.st===st&&!a.an&&!a.pnj&&(!g||g.has(a.r))).length}
function vilName(id){if(id==='tout')return'Tout';if(id==='musee')return'Musée';const v=VILS.find(x=>x.id===id);return v?v.nom:id}
function vbtn(){const vw=$('views');if(!vw)return;let b=$('vbtn');if(!b){b=document.createElement('button');b.id='vbtn';b.className='b';b.onclick=openWorld;vw.prepend(b)}
  const cg=vGroups(),w=cg?(ALLAG||AG).filter(a=>a.st==='wait'&&!a.an&&!a.pnj&&!cg.has(a.r)).length:0;
  b.innerHTML=`${CURV==='tout'?'★':CURV==='musee'?'🏛':'🏘'} ${esc(vilName(CURV))} ▾${w?`<span class="vb" title="T'attendent ailleurs">${w}</span>`:''}`}
function setTheme(){const v=curVil(),th=v&&THEMES[v.theme];setTheme.m0=setTheme.m0||MONN.slice();for(let i=1;i<6;i++)MONN[i]=th?['','le socle','la structure','les couleurs des projets','le cœur du monument','la lumière'][i]:setTheme.m0[i]}
async function vilGo(id,anim){if(id===CURV&&world)return;const fd=$('wfade');if(anim&&fd){fd.classList.add('on');await new Promise(r=>setTimeout(r,450))}
  clearTimeout(vsT);if(vsDirty&&DB&&VSready){try{await DB.doc(vsPath()).set(JSON.parse(JSON.stringify(VS)))}catch(e){}}vsDirty=false;
  CURV=id==='musee'||VILS.some(v=>v.id===id)?id:'tout';const v=curVil();
  if(CURV==='musee'){MK='musee';SUB=''}else if(v){SUB=CARTES[v.carte]?v.carte:'central';MK=CARTES[SUB][0];if(SVS.includes(v.style))SV=v.style}else{MK=AFFMK;SV=AFFSV;SUB=(VDOC.tout||{}).carte||''}
  setTheme();vilFilter();if(VSUN){try{VSUN()}catch(e){}VSUN=null}VS=vsNew();VSready=false;if(DB&&CURV!=='musee')vsWatch();else VSready=true;
  $('wmap').hidden=true;try{stopTour()}catch(e){}panel.classList.remove('on');sel=null;buildWorld();counts();if(DB){troGems();monCheck()}
  feed(CURV==='musee'?`Bienvenue au Musée : ${OEU.length} œuvre${OEU.length>1?'s':''}. Touche un cadre pour l’ouvrir, ou Galerie pour la grille.`:CURV==='tout'?'Retour au village « Tout » : toutes tes discussions.':`Bienvenue au village « ${v.nom} » · ${THEMES[v.theme]?THEMES[v.theme][0]:''}.`);
  if(fd)setTimeout(()=>fd.classList.remove('on'),120)}
function openWorld(){const box=$('wmap').querySelector('.wb'),L=[{id:'tout',nom:'Tout',star:1},{id:'musee',nom:'Musée'}].concat(VILS),n=L.length,W=720,H=n>1?500:300,cx=W/2,cy=H/2-6;
  const pos=L.map((v,i)=>i===0?{x:cx,y:cy}:{x:cx+Math.cos((i-1)/(n-1)*Math.PI*2-Math.PI/2)*Math.min(260,120+n*22),y:cy+Math.sin((i-1)/(n-1)*Math.PI*2-Math.PI/2)*160});
  const ico=(v,x,y)=>{if(v.id==='musee')return`<ellipse cx="${x}" cy="${y+14}" rx="46" ry="15" fill="#cfe8c4"/><path d="M${x-30} ${y-6} L${x} ${y-24} L${x+30} ${y-6} Z" fill="#f4efe6" stroke="#2a2238" stroke-width="2"/>${[-20,-7,7,20].map(d=>`<rect x="${x+d-3}" y="${y-6}" width="6" height="18" fill="#fffdf8" stroke="#2a2238" stroke-width="1.5"/>`).join('')}<rect x="${x-32}" y="${y+12}" width="64" height="5" fill="#e6dccb" stroke="#2a2238" stroke-width="1.5"/>`;const isl=v.id==='tout'?MK==='ile':CARTES[v.carte]&&CARTES[v.carte][0]==='ile',col=v.id==='tout'?'#ffd23f':'#fffdf8';
    return isl?`<ellipse cx="${x}" cy="${y+16}" rx="46" ry="16" fill="#4cc9f0" opacity=".5"/><ellipse cx="${x}" cy="${y+10}" rx="38" ry="14" fill="#f2d49b"/><path d="M${x-6} ${y+8} q4 -26 8 -28 M${x+2} ${y-20} l-16 6 M${x+2} ${y-20} l14 8" stroke="#2f6b3a" stroke-width="5" fill="none" stroke-linecap="round"/>`
      :`<ellipse cx="${x}" cy="${y+14}" rx="44" ry="15" fill="#8fcf7a"/><rect x="${x-24}" y="${y-14}" width="22" height="24" rx="3" fill="${col}" stroke="#2a2238" stroke-width="2"/><rect x="${x+2}" y="${y-22}" width="22" height="32" rx="3" fill="${col}" stroke="#2a2238" stroke-width="2"/>`};
  const badge=(v,x,y)=>{if(v.id==='musee'){const nv=OEU.filter(o=>oNew(o)).length;return nv?`<circle cx="${x+40}" cy="${y-26}" r="13" fill="#9b5de5"/><text x="${x+40}" y="${y-21}" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">${nv}</text>`:''}const w=vCount(v.id==='tout'?null:v,'wait'),t=vCount(v.id==='tout'?null:v,'todo');return(w?`<circle cx="${x+40}" cy="${y-26}" r="13" fill="#ff7a3d"/><text x="${x+40}" y="${y-21}" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">${w}</text>`:'')+(t?`<circle cx="${x+40+(w?28:0)}" cy="${y-26}" r="13" fill="#ffd23f"/><text x="${x+40+(w?28:0)}" y="${y-21}" text-anchor="middle" font-size="14" font-weight="800" fill="#2a2238">${t}</text>`:'')};
  const lines=pos.slice(1).map(p=>`<path d="M${cx} ${cy} Q${(cx+p.x)/2} ${(cy+p.y)/2-40} ${p.x} ${p.y}" stroke="#fffdf8" stroke-width="4" stroke-dasharray="8 8" fill="none" opacity=".8"/>`).join('');
  const nodes=L.map((v,i)=>{const p=pos[i],cur=v.id===CURV;return`<g class="vn" data-v="${esc(v.id)}">${cur?`<circle cx="${p.x}" cy="${p.y}" r="58" fill="#fffdf8" opacity=".6"/>`:''}${ico(v,p.x,p.y)}<text x="${p.x}" y="${p.y+46}" text-anchor="middle" font-size="16" font-weight="800" fill="#2a2238">${v.id==='tout'?'★ ':''}${esc(v.nom)}</text>${v.id==='musee'?`<text x="${p.x}" y="${p.y+64}" text-anchor="middle" font-size="12" fill="#4a4158">${OEU.length} œuvre${OEU.length>1?'s':''}</text>`:''}${v.id!=='tout'&&v.id!=='musee'&&THEMES[v.theme]?`<text x="${p.x}" y="${p.y+64}" text-anchor="middle" font-size="12" fill="#4a4158">${esc(THEMES[v.theme][0])} · ${esc(CARTES[v.carte]?CARTES[v.carte][1]:'')}</text>`:''}${badge(v,p.x,p.y)}</g>`}).join('');
  box.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center"><h3>Carte du monde</h3><button class="x" id="wcls" aria-label="Fermer" style="position:static">×</button></div><p class="note">Touche un village pour t’y rendre. Pastille orange : ce qui t’attend ; jaune : à faire de ton côté. « Tout » rassemble toutes tes discussions.</p><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Tes villages">${lines}${nodes}</svg>
   <div class="wrow"><button class="chip" id="wNew">+ Nouveau village</button><button class="chip" id="wGal">🏛 Galerie du Musée</button>${CURV!=='tout'?`<button class="chip" id="wEdit">Modifier « ${esc(vilName(CURV))} »</button>`:`<button class="chip" id="wTout">Carte de « Tout »</button>`}</div>`;
  $('wmap').hidden=false;$('wcls').onclick=()=>$('wmap').hidden=true;$('wmap').onclick=e=>{if(e.target.id==='wmap')$('wmap').hidden=true};
  box.querySelectorAll('[data-v]').forEach(g=>g.onclick=()=>{const id=g.dataset.v;if(id===CURV){$('wmap').hidden=true;return}vilGo(id,true)});
  $('wNew').onclick=()=>vilForm(null);$('wGal').onclick=()=>openGalerie();if($('wEdit'))$('wEdit').onclick=()=>vilForm(CURV);if($('wTout'))$('wTout').onclick=toutForm}
async function vilSave(villages,extra,msg){if(!DB){toast('Base indisponible.');return false}const v=Object.assign({},VDOC,extra||{},{villages,majLe:new Date().toISOString()});try{await DB.doc('config/villages').set(JSON.parse(JSON.stringify(v)));VDOC=v;VILS=villages;if(msg)toast(msg);return true}catch(e){toast('Non enregistré ('+(e&&e.code||'erreur')+').');return false}}
function chips(list,cur,attr){return list.map(([k,l,s])=>`<button class="chip${k===cur?' on':''}" data-${attr}="${k}" title="${esc(s||'')}">${esc(l)}</button>`).join('')}
function vilForm(id){const v=id?VILS.find(x=>x.id===id):{nom:'',theme:'travail',carte:'techno',style:'toon',groupes:[]};if(!v)return;let th=v.theme,ca=v.carte,sy=v.style||'toon';const G=grpList().filter(g=>g.id!=='DIV'||AG.some(a=>a.r==='DIV')),sel=new Set(v.groupes||[]);
  const box=$('wmap').querySelector('.wb');const draw=()=>{box.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center"><h3>${id?'Modifier le village':'Nouveau village'}</h3><button class="x" id="wcls" aria-label="Fermer" style="position:static">×</button></div><div class="gf"><label for="vN">Nom</label><input type="text" id="vN" maxlength="30" value="${esc(v.nom)}" placeholder="ex. Travail, Perso, Créations"></div>
   <h4>Thème et monument</h4><div class="wrow">${chips(Object.entries(THEMES).map(([k,x])=>[k,x[0],x[1]]),th,'th')}</div><p class="note">Monument : ${esc(THEMES[th][1])}.</p>
   <h4>Carte</h4><div class="wrow">${chips(Object.entries(CARTES).map(([k,x])=>[k,x[1],x[2]]),ca,'ca')}</div>
   <h4>Style</h4><div class="wrow">${chips([['toon','Toon cosy'],['verre','Verre'],['plan','Plan d’architecte'],['cubes','Figurines en cubes'],['papier','Papier découpé']],sy,'sy')}</div>
   <h4>Groupes de ce village</h4><div class="wrow">${G.map(g=>`<button class="chip${sel.has(g.id)?' on':''}" data-gr="${esc(g.id)}"><span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${esc(g.couleur||'#8d99ae')};margin-right:6px"></span>${esc(g.nom||g.id)}</button>`).join('')}</div>
   <p class="note">Un groupe peut être dans plusieurs villages ; toutes tes discussions restent toujours visibles dans « Tout ». Chaque village a ses constructions, ses animaux et son monument.</p>
   <div class="wrow"><button class="chip on" id="vOk">${id?'Enregistrer':'Créer le village'}</button>${id?'<button class="chip" id="vDel">Supprimer ce village</button>':''}<button class="chip" id="vBack">Retour</button></div>`;
   $('wcls').onclick=()=>$('wmap').hidden=true;$('vBack').onclick=openWorld;
   box.querySelectorAll('[data-th]').forEach(b=>b.onclick=()=>{v.nom=$('vN').value;th=b.dataset.th;draw()});box.querySelectorAll('[data-ca]').forEach(b=>b.onclick=()=>{v.nom=$('vN').value;ca=b.dataset.ca;draw()});box.querySelectorAll('[data-sy]').forEach(b=>b.onclick=()=>{v.nom=$('vN').value;sy=b.dataset.sy;draw()});
   box.querySelectorAll('[data-gr]').forEach(b=>b.onclick=()=>{v.nom=$('vN').value;const k=b.dataset.gr;sel.has(k)?sel.delete(k):sel.add(k);draw()});
   $('vOk').onclick=async()=>{const nom=$('vN').value.trim().slice(0,30);if(!nom){toast('Donne un nom au village.');return}if(!sel.size){toast('Choisis au moins un groupe.');return}
     const L=VILS.map(x=>Object.assign({},x));let x=id?L.find(y=>y.id===id):null;if(!x){if(L.length>=8){toast('8 villages au plus.');return}x={id:'v'+Date.now().toString(36)};L.push(x)}Object.assign(x,{nom,theme:th,carte:ca,style:sy,groupes:[...sel]});
     if(await vilSave(L,null,id?'Village enregistré.':`Village « ${nom} » fondé.`)){if(id===CURV){CURV='';await vilGo(x.id,true)}else if(!id)await vilGo(x.id,true);else openWorld()}};
   if($('vDel'))$('vDel').onclick=async()=>{const b=$('vDel');if(Date.now()-vilArm>5000){vilArm=Date.now();b.textContent='Appuie encore pour supprimer';return}const L=VILS.filter(y=>y.id!==id);if(await vilSave(L,null,'Village supprimé. Tes discussions restent dans « Tout ».')){await vilGo('tout',true)}}};
  draw();$('wmap').hidden=false}
function toutForm(){const box=$('wmap').querySelector('.wb');let ca=(VDOC.tout||{}).carte||(MK==='ile'?'principale':'central');const draw=()=>{box.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center"><h3>La carte de « Tout »</h3><button class="x" id="wcls" aria-label="Fermer" style="position:static">×</button></div><p class="note">« Tout » rassemble toutes tes discussions et porte le monument le plus prestigieux. Choisis sa carte ; le style se règle dans Réglages.</p><div class="wrow">${chips(Object.entries(CARTES).map(([k,x])=>[k,x[1],x[2]]),ca,'ca')}</div><div class="wrow"><button class="chip on" id="vOk">Enregistrer</button><button class="chip" id="vBack">Retour</button></div>`;
  $('wcls').onclick=()=>$('wmap').hidden=true;$('vBack').onclick=openWorld;box.querySelectorAll('[data-ca]').forEach(b=>b.onclick=()=>{ca=b.dataset.ca;draw()});
  $('vOk').onclick=async()=>{const fam=CARTES[ca][0];if(await vilSave(VILS,{tout:{carte:ca}},'Carte de « Tout » enregistrée.')){if(DB){try{await DB.doc('config/affichage').set({monde:fam,style:SV,majLe:new Date().toISOString()})}catch(e){}}AFFMK=fam;if(CURV==='tout'){MK=fam;SUB=ca;$('wmap').hidden=true;buildWorld()}}}};draw()}
{const _sm=setMonde;setMonde=async function(k){if(CURV==='tout')return _sm(k);const L=VILS.map(x=>Object.assign({},x)),x=L.find(y=>y.id===CURV);if(!x||!ORDER.includes(k))return;x.carte=k==='ile'?'principale':'central';if(await vilSave(L)){CURV='';await vilGo(x.id)}}}
{const _ss=setStyle;setStyle=async function(k){if(CURV==='tout')return _ss(k);const L=VILS.map(x=>Object.assign({},x)),x=L.find(y=>y.id===CURV);if(!x||!SVS.includes(k))return;x.style=k;if(await vilSave(L)){SV=k;stopTour();buildWorld();openSettings()}}}
/* décor des sous-cartes (lot D) */
const DK={};
function dkTex(kind){if(DK[kind])return DK[kind];const c=document.createElement('canvas');c.width=128;c.height=256;const g=c.getContext('2d');
  if(kind==='win'){g.fillStyle='rgba(0,0,0,0)';g.clearRect(0,0,128,256);for(let y=10;y<250;y+=22)for(let x=8;x<120;x+=20){if(Math.random()<.72){g.fillStyle=Math.random()<.2?'#bfe9ff':'#ffe9a8';g.fillRect(x,y,12,13)}}}
  else if(kind==='brick'){g.fillStyle='#a0522d';g.fillRect(0,0,128,256);g.strokeStyle='rgba(60,25,10,.35)';g.lineWidth=2;for(let y=0;y<256;y+=12){g.beginPath();g.moveTo(0,y);g.lineTo(128,y);g.stroke();for(let x=((y/12)%2)*12;x<128;x+=24){g.beginPath();g.moveTo(x,y);g.lineTo(x,y+12);g.stroke()}}}
  else if(kind==='lava'){const gr=g.createLinearGradient(0,0,0,256);gr.addColorStop(0,'#ffd23f');gr.addColorStop(.5,'#ff6b1a');gr.addColorStop(1,'#b3200b');g.fillStyle=gr;g.fillRect(0,0,128,256);for(let i=0;i<40;i++){g.fillStyle='rgba(60,20,10,.45)';g.beginPath();g.ellipse(Math.random()*128,Math.random()*256,6+Math.random()*12,3+Math.random()*5,0,0,7);g.fill()}}
  const tx=new THREE.CanvasTexture(c);tx.wrapS=tx.wrapT=THREE.RepeatWrapping;DK[kind]=tx;return tx}
function subDecor(){if(!world||!SUB)return;const ECO=QUAL==='eco';const g=new THREE.Group();g.name='decor';world.add(g);const R0=BOUNDS*1.02,h=hash(CURV+SUB),rr=i=>((Math.imul(h,(i+3)|0)^Math.imul(i+11,2654435761))>>>0)%1000/1000;
  const tint=c=>world.traverse(m=>{if(m.isMesh&&m.geometry&&m.geometry.type==='PlaneGeometry'&&m.geometry.parameters.width>=300){m.material=m.material.clone();m.material.color.setHex(c)}});
  const ring=(n,f,off=0)=>{if(ECO&&n>6)n=Math.ceil(n*.6);for(let i=0;i<n;i++){const a=i/n*Math.PI*2+off+rr(i)*.25;f(Math.sin(a),Math.cos(a),a,i)}};
  const B=(w,hh,d,c,x,y,z,par=g)=>box(w,hh,d,c,x,y,z,par),Cy=(rt,rb,hh,c,x,y,z,par=g,s=12)=>cyl(rt,rb,hh,c,x,y,z,par,s);
  const nightMat=(c,base=.12)=>{const m=new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:base});ANIM.push(()=>{m.opacity=base+(1-base)*NIGHT});return m};
  const lampN=(x,y,z,c=0xffd27a,par=g,r=.18)=>{const s=new THREE.Mesh(new THREE.SphereGeometry(r,10,8),nightMat(c,.35));s.position.set(x,y,z);par.add(s);return s};
  const tree=(x,z,s,cols)=>{Cy(.12*s,.18*s,1.2*s,0x8a5a3b,x,.6*s,z);cols.forEach((c,k)=>sph((.75-k*.12)*s,c,x+(k-1)*.25*s,1.45*s+k*.3*s,z+(k%2)*.2*s,g))};
  const smoke=(x,y,z,n,col,spread,speed,size)=>{if(ECO)n=Math.max(2,Math.ceil(n/3));const P=[];for(let i=0;i<n;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(size,8,6),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.5,depthWrite:false}));g.add(m);P.push({m,o:i/n})}
    ANIM.push(tt=>{for(const p of P){const u=(tt*speed+p.o)%1;p.m.position.set(x+Math.sin(p.o*20+tt*.3)*spread*u,y+u*spread*3,z+Math.cos(p.o*17)*spread*u);p.m.scale.setScalar(.6+u*1.8);p.m.material.opacity=.55*(1-u)}})};
  /* ---- Campus central : fanions aux couleurs des groupes ---- */
  if(SUB==='central'){const cols=KEYS.map(k=>COL[k]??0x8d99ae).concat([0xffd23f]);ring(8,(s,c,a,i)=>{const R=PLAZA?PLAZA.R+1.2:12,x=s*R,z=c*R;Cy(.05,.06,4.2,0xf4efe6,x,2.1,z,g,8);const fl=new THREE.Mesh(new THREE.PlaneGeometry(1,.6),new THREE.MeshLambertMaterial({color:cols[i%cols.length],side:THREE.DoubleSide}));fl.position.set(x+.5,3.8,z);g.add(fl);ANIM.push(tt=>{fl.rotation.y=Math.sin(tt*2+i)*.35})},Math.PI/8)}
  /* ---- Île principale : mouettes et voilier ---- */
  else if(SUB==='principale'){gulls(5,R0*.7,9);sailboat(R0*1.12,.03)}
  /* ---- Parc technologique ---- */
  else if(SUB==='techno'){tint(0x9fd8a6);const glass=new THREE.MeshStandardMaterial({color:0x9fd3f0,metalness:.35,roughness:.15,transparent:true,opacity:.88}),win=dkTex('win');
    ring(9,(s,c,a,i)=>{const r=R0+4+rr(i)*8,x=s*r,z=c*r,hh=9+rr(i+1)*16,w=3+rr(i+2)*1.6;const tw=B(w,hh,w,glass,x,hh/2,z);tw.rotation.y=a;
      for(let f=0;f<4;f++){const q=a+f*Math.PI/2,pl=new THREE.Mesh(new THREE.PlaneGeometry(w*.92,hh*.9),new THREE.MeshBasicMaterial({map:win,transparent:true,opacity:.1,depthWrite:false}));pl.position.set(x+Math.sin(q)*(w/2+.02),hh/2,z+Math.cos(q)*(w/2+.02));pl.rotation.y=q;g.add(pl);ANIM.push(()=>{pl.material.opacity=.08+.9*NIGHT})}
      B(w+.3,.4,w+.3,0xf4efe6,x,hh+.2,z).rotation.y=a;if(i%3===0){Cy(.04,.04,2.4,0xd2c2a8,x,hh+1.4,z,g,6);const bl=lampN(x,hh+2.7,z,0xef476f,g,.16);ANIM.push(tt=>{bl.material.opacity=(Math.sin(tt*4+i)>0?1:.15)*(.3+.7*NIGHT)})}});
    ring(5,(s,c,a,i)=>{const r=R0+16,X=s*r,Z=c*r;Cy(.18,.3,10,0xf4efe6,X,5,Z,g,10);const hub=new THREE.Group();hub.position.set(X,10,Z);hub.rotation.y=a;g.add(hub);sph(.3,0xf4efe6,0,0,0,hub);const rot=new THREE.Group();hub.add(rot);for(let k=0;k<3;k++){const p=new THREE.Group();p.rotation.z=k/3*Math.PI*2;rot.add(p);box(.28,3.8,.08,0xf4efe6,0,1.9,.15,p)}ANIM.push((tt,dt)=>{rot.rotation.z+=(dt||.016)*(1.2+i*.1)})},.3);
    ring(4,(s,c,a,i)=>{const r=R0-1,x=s*r,z=c*r;const ar=new THREE.Group();ar.position.set(x,0,z);ar.rotation.y=a+Math.PI/2;g.add(ar);for(let k=0;k<4;k++){const p=B(1.6,.06,1,0x1d3557,-2.4+k*1.6,.95,0,ar);p.rotation.x=-.5;B(.06,.8,.06,0x8d99ae,-2.4+k*1.6,.45,.3,ar)}},.9);
    const MR=R0+8;{const tr=new THREE.Mesh(new THREE.TorusGeometry(MR,.12,6,120),mat(0xd2c2a8));tr.rotation.x=Math.PI/2;tr.position.y=4;g.add(tr);ring(18,(s,c)=>Cy(.14,.18,4,0xe6dccb,s*MR,2,c*MR,g,8));
      const train=new THREE.Group();g.add(train);for(let k=0;k<3;k++){const car=new THREE.Group();train.add(car);B(1.7,.7,.75,0xf4efe6,0,0,0,car);B(1.5,.28,.78,0x4cc9f0,0,.12,0,car);car.userData.k=k}
      ANIM.push(tt=>{train.children.forEach(car=>{const a=tt*.06-car.userData.k*.075;car.position.set(Math.sin(a)*MR,4.5,Math.cos(a)*MR);car.rotation.y=a+Math.PI/2})})}
    for(let d=0;d<3;d++){const dr=new THREE.Group();g.add(dr);B(.5,.14,.5,0x2a2238,0,0,0,dr);const rs=[];[[-.3,-.3],[.3,-.3],[-.3,.3],[.3,.3]].forEach(([x,z])=>{const r=new THREE.Mesh(new THREE.CylinderGeometry(.16,.16,.02,10),new THREE.MeshBasicMaterial({color:0xbfe9ff,transparent:true,opacity:.6}));r.position.set(x,.09,z);dr.add(r);rs.push(r)});const led=lampN(0,-.1,0,0x4cc9f0,dr,.06);
      ANIM.push(tt=>{const a=tt*.18+d*2.1,r=BOUNDS*.6+d*4;dr.position.set(Math.sin(a)*r,8+Math.sin(tt*1.3+d)*1.2,Math.cos(a)*r);dr.rotation.y=-a})}
    ring(6,(s,c,a,i)=>{const x=s*(R0+26),z=c*(R0+26);const dm=new THREE.Mesh(new THREE.SphereGeometry(4,20,10,0,Math.PI*2,0,Math.PI/2),new THREE.MeshStandardMaterial({color:0xf4efe6,metalness:.2,roughness:.4}));dm.position.set(x,0,z);g.add(dm);const st=new THREE.Mesh(new THREE.TorusGeometry(4.02,.08,6,40),nightMat(0x4cc9f0,.2));st.rotation.x=Math.PI/2;st.position.set(x,.6,z);g.add(st)},.55);
    if(PLAZA)ring(16,(s,c,a,i)=>{const R=PLAZA.R+.3;const bol=new THREE.Mesh(new THREE.CylinderGeometry(.08,.08,.5,8),nightMat(0x4cc9f0,.25));bol.position.set(s*R,.25,c*R);g.add(bol)});
    ring(10,(s,c,a,i)=>{const r=R0-5,x=s*r,z=c*r;const hd=B(2.4,.8,.7,0x2f6b3a,x,.4,z);hd.rotation.y=a+Math.PI/2},.12)}
  /* ---- Vieille faculté ---- */
  else if(SUB==='fac'){tint(0x7fb069);const brick=new THREE.MeshLambertMaterial({map:dkTex('brick')}),roofM=mat(0x5b3a29),stone=0xd2c2a8,AUT=[[0xe76f51,0xf4a261],[0xd62828,0xf77f00],[0xe9c46a,0xf4a261],[0x9c6644,0xe76f51]];
    const hall=(x,z,a,w,hh,dd)=>{const b=new THREE.Group();b.position.set(x,0,z);b.rotation.y=a;g.add(b);box(w,hh,dd,brick,0,hh/2,0,b);const sh=new THREE.Shape();sh.moveTo(-dd/2-.25,0);sh.lineTo(dd/2+.25,0);sh.lineTo(0,dd*.55);sh.lineTo(-dd/2-.25,0);const rf=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:w+.3,bevelEnabled:false}),roofM);rf.rotation.y=Math.PI/2;rf.position.set(-(w+.3)/2,hh,0);rf.castShadow=true;b.add(rf);
      for(let k=0;k<Math.floor(w/1.6);k++){const xx=-w/2+.9+k*1.6;box(.7,1.1,.06,0x2a2238,xx,hh*.62,dd/2+.02,b);const wl=new THREE.Mesh(new THREE.PlaneGeometry(.6,1),nightMat(0xffd27a,.0));wl.position.set(xx,hh*.62,dd/2+.06);b.add(wl);box(.8,.08,.12,stone,xx,hh*.62-.6,dd/2+.06,b)}
      box(1.2,1.9,.1,0x6b4a2b,0,.95,dd/2+.03,b);const iv=new THREE.Mesh(new THREE.PlaneGeometry(w*.35,hh*.8),new THREE.MeshLambertMaterial({color:0x2f6b3a,transparent:true,opacity:.85}));iv.position.set(-w*.28,hh*.45,dd/2+.05);b.add(iv);return b};
    ring(7,(s,c,a,i)=>{const r=R0+5+rr(i)*5;hall(s*r,c*r,a+Math.PI,6+rr(i)*3,4+rr(i+3)*2.5,4)},.25);
    {const ct=new THREE.Group(),r=R0+7;ct.position.set(0,0,-r);g.add(ct);box(3.4,15,3.4,brick,0,7.5,0,ct);box(3.8,.4,3.8,stone,0,15.2,0,ct);const tp=new THREE.Mesh(new THREE.ConeGeometry(2.7,5,4),roofM);tp.position.y=17.9;tp.rotation.y=Math.PI/4;ct.add(tp);
      const face=new THREE.Group();face.position.set(0,12,1.72);ct.add(face);const dial=new THREE.Mesh(new THREE.CircleGeometry(1.25,32),nightMat(0xfff3d6,.85));face.add(dial);const rim=new THREE.Mesh(new THREE.TorusGeometry(1.27,.08,6,32),mat(0x2a2238));face.add(rim);
      for(let k=0;k<12;k++){const q=k/12*Math.PI*2;const tk=box(.06,.22,.02,0x2a2238,Math.sin(q)*1.05,Math.cos(q)*1.05,.02,face);tk.rotation.z=-q}
      const hH=new THREE.Group(),hM=new THREE.Group();face.add(hH);face.add(hM);box(.1,.65,.03,0x2a2238,0,.3,.04,hH);box(.06,.95,.03,0x2a2238,0,.45,.05,hM);
      ANIM.push(()=>{const d=new Date(),m=d.getMinutes()+d.getSeconds()/60,hr=(d.getHours()%12)+m/60;hM.rotation.z=-m/60*Math.PI*2;hH.rotation.z=-hr/12*Math.PI*2});
      const bell=new THREE.Mesh(new THREE.CylinderGeometry(.35,.6,.8,14,1,true),new THREE.MeshToonMaterial({color:0xc9a227,gradientMap:grad,side:THREE.DoubleSide}));bell.position.y=16;ct.add(bell);ANIM.push(tt=>{bell.rotation.z=Math.sin(tt*1.5)*.15})}
    {const cl=new THREE.Group(),r=R0+9,a0=Math.PI*.62;cl.position.set(Math.sin(a0)*r,0,Math.cos(a0)*r);cl.rotation.y=a0;g.add(cl);const S=11;
      const lawn=new THREE.Mesh(new THREE.PlaneGeometry(S-2,S-2),mat(0x6a9f58));lawn.rotation.x=-Math.PI/2;lawn.position.y=.04;cl.add(lawn);
      for(let side=0;side<4;side++){const sg=new THREE.Group();sg.rotation.y=side*Math.PI/2;cl.add(sg);box(S,.3,1.6,stone,0,3.4,S/2,sg);box(S,.15,1.8,roofM,0,3.65,S/2,sg);
        for(let k=0;k<6;k++){const x=-S/2+1+k*1.8;cyl(.16,.18,3,0xe6dccb,x,1.5,S/2-.6,sg,10);if(k<5){const ar=new THREE.Mesh(new THREE.TorusGeometry(.75,.12,6,16,Math.PI),mat(0xe6dccb));ar.position.set(x+.9,3,S/2-.6);sg.add(ar)}}}
      cyl(1.2,1.3,.5,stone,0,.25,0,cl,18);const wt=new THREE.Mesh(new THREE.CylinderGeometry(1.05,1.05,.1,18),mat(0x7fc8e8));wt.position.y=.48;cl.add(wt);cyl(.15,.2,1.2,stone,0,.9,0,cl,10);smoke(cl.position.x,1.6,cl.position.z,8,0xbfe9ff,.35,.45,.08);
      [[-3,-3],[3,3],[-3,3],[3,-3]].forEach(([x,z],k)=>{const tx=cl.position.x+Math.cos(a0)*x+Math.sin(a0)*z,tz=cl.position.z-Math.sin(a0)*x+Math.cos(a0)*z;tree(tx,tz,.8,AUT[k%4])})}
    {const lb=new THREE.Group(),a0=-Math.PI*.6,r=R0+8;lb.position.set(Math.sin(a0)*r,0,Math.cos(a0)*r);lb.rotation.y=a0+Math.PI;g.add(lb);box(10,1,6,stone,0,.5,0,lb);box(9,5,5,0xe6dccb,0,3.5,-.2,lb);for(let k=0;k<6;k++)cyl(.3,.32,4.5,0xf4efe6,-3.75+k*1.5,3.25,2.6,lb,14);
      const pd=new THREE.Mesh(new THREE.CylinderGeometry(.01,3.3,10.4,3,1),mat(0xe6dccb));pd.rotation.z=Math.PI/2;pd.position.set(0,6.6,2.4);pd.scale.set(1,.55,1);lb.add(pd);const lab=sign('Bibliothèque','#f4efe6','#2a2238',4);lab.position.set(0,5.75,2.95);lb.add(lab)}
    ring(14,(s,c,a,i)=>{const r=R0-3+rr(i)*3;tree(s*r,c*r,.8+rr(i+5)*.5,AUT[i%4])},.07);
    if(PLAZA)ring(6,(s,c,a,i)=>{const R=PLAZA.R+1.6,x=s*R,z=c*R;cyl(.35,.4,.9,stone,x,.45,z,g,10);const bu=new THREE.Mesh(new THREE.SphereGeometry(.32,12,10),mat(0xb8b0a2));bu.position.set(x,1.25,z);g.add(bu);cyl(.12,.25,.5,0xb8b0a2,x,.95+.25,z,g,8)},Math.PI/6);
    ring(5,(s,c,a,i)=>{const r=R0-7,x=s*r,z=c*r;const rk=new THREE.Group();rk.position.set(x,0,z);rk.rotation.y=a;g.add(rk);box(2.2,.08,.08,0x2a2238,0,.5,0,rk);for(let k=0;k<3;k++){const bk=new THREE.Group();bk.position.set(-.7+k*.7,0,.3);rk.add(bk);[[-.28],[.28]].forEach(([z])=>{const wh=new THREE.Mesh(new THREE.TorusGeometry(.22,.03,6,16),mat(0x2a2238));wh.position.set(0,.25,z);wh.rotation.y=Math.PI/2;bk.add(wh)});box(.04,.04,.5,[0xe63946,0x3a86ff,0x43aa8b][k],0,.4,0,bk)}},.4)}
  /* ---- Archipel et port ---- */
  else if(SUB==='archipel'){const isl=i=>ISL?ISL.f(i):BOUNDS*.85;const islets=[];
    ring(7,(s,c,a,i)=>{const r=(ISL?ISL.f(a):BOUNDS*.85)+9+rr(i)*6,X=s*r,Z=c*r,R=2.6+rr(i)*1.6;Cy(R,R+.5,.8,0xf2d49b,X,.05,Z,g,22);const gr=new THREE.Mesh(new THREE.CylinderGeometry(R*.7,R*.75,.12,20),mat(0x8fcf7a));gr.position.set(X,.5,Z);g.add(gr);palm(g,X+.4,Z,.9);if(i%2)palm(g,X-1,Z+.7,.7);islets.push({X,Z,R,a})});
    islets.filter((o,i)=>i%2===0).slice(0,3).forEach((o,i)=>{const a=o.a,r0=(ISL?ISL.f(a):BOUNDS*.85)-.5,r1=Math.hypot(o.X,o.Z)-o.R+.3,L=r1-r0,bx=new THREE.Group();bx.position.set(Math.sin(a)*r0,0,Math.cos(a)*r0);bx.rotation.y=a;g.add(bx);
      const n=Math.max(3,Math.floor(L/.45));for(let k=0;k<n;k++){const z=(k+.5)*L/n,y=.55-Math.sin(k/(n-1)*Math.PI)*.35;box(1.3,.07,.32,0x8a5a3b,0,y,z,bx)}[-.62,.62].forEach(x=>{const rp=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,L,4),mat(0xc89660));rp.rotation.x=Math.PI/2;rp.position.set(x,1.05,L/2);bx.add(rp);cyl(.06,.06,1.2,0x6b4a2b,x,.6,0,bx,6);cyl(.06,.06,1.2,0x6b4a2b,x,.6,L,bx,6)})});
    {const a0=Math.PI*.78,r=(ISL?ISL.f(a0):BOUNDS*.85)+5,lh=new THREE.Group();lh.position.set(Math.sin(a0)*r,0,Math.cos(a0)*r);g.add(lh);Cy(2.4,2.8,1,0x6b6b6b,0,.5,0,lh,12);for(let k=0;k<7;k++)Cy(1-k*.08,1.08-k*.08,1.5,k%2?0xef476f:0xf4efe6,0,1.75+k*1.5,0,lh,16);
      Cy(.9,.9,.2,0x2a2238,0,12.4,0,lh,16);const lamp=new THREE.Mesh(new THREE.SphereGeometry(.55,14,10),nightMat(0xffd23f,.5));lamp.position.y=13;lh.add(lamp);const cap=new THREE.Mesh(new THREE.ConeGeometry(.9,1.2,16),mat(0x2a2238));cap.position.y=14.1;lh.add(cap);
      const beam=new THREE.Group();beam.position.y=13;lh.add(beam);const cone=new THREE.Mesh(new THREE.ConeGeometry(3,22,20,1,true),new THREE.MeshBasicMaterial({color:0xfff3b0,transparent:true,opacity:.0,depthWrite:false,side:THREE.DoubleSide}));cone.rotation.z=Math.PI/2;cone.position.x=11;beam.add(cone);
      const pl=new THREE.PointLight(0xffe08a,0,40);pl.position.y=13;lh.add(pl);ANIM.push((tt)=>{beam.rotation.y=tt*.6;cone.material.opacity=.05+.25*NIGHT;pl.intensity=1.4*NIGHT})}
    {const a0=Math.PI*.15,r=(ISL?ISL.f(a0):BOUNDS*.85),pr=new THREE.Group();pr.position.set(Math.sin(a0)*(r-1),0,Math.cos(a0)*(r-1));pr.rotation.y=a0;g.add(pr);box(2.2,.18,9,0x8a5a3b,0,.6,4.5,pr);for(let k=0;k<6;k++){cyl(.1,.1,1.4,0x6b4a2b,-1.05,.2,k*1.7+.5,pr,6);cyl(.1,.1,1.4,0x6b4a2b,1.05,.2,k*1.7+.5,pr,6)}
      [[-2.4,3],[2.4,6]].forEach(([x,z],k)=>{const bt=boat(0xe63946+k*0x003a00,true);bt.position.set(x,.05,z);pr.add(bt);ANIM.push(tt=>{bt.position.y=.05+Math.sin(tt*1.3+k)*.07;bt.rotation.z=Math.sin(tt*1.1+k)*.05})});
      const net=new THREE.Mesh(new THREE.PlaneGeometry(1.4,.9),new THREE.MeshLambertMaterial({color:0x6b4a2b,transparent:true,opacity:.7,side:THREE.DoubleSide}));net.position.set(.6,1.1,8.6);pr.add(net);box(.5,.5,.5,0xc89660,-.6,.95,8.2,pr);box(.5,.5,.5,0xc89660,-.6,1.45,8.2,pr);
      const lp=lampN(1,1.9,8.9,0xffd27a,pr,.14);cyl(.04,.04,1.4,0x2a2238,1,1.2,8.9,pr,6)}
    ring(6,(s,c,a,i)=>{const r=(ISL?ISL.f(a):BOUNDS*.85)+4+rr(i)*3,x=s*r,z=c*r,bu=new THREE.Group();bu.position.set(x,0,z);g.add(bu);cyl(.3,.4,.7,i%2?0xef476f:0xffd23f,0,.3,0,bu,10);const tl=lampN(0,.85,0,0xff7a3d,bu,.1);ANIM.push(tt=>{bu.position.y=Math.sin(tt*1.6+i)*.1;bu.rotation.z=Math.sin(tt*1.2+i)*.12;tl.material.opacity=(Math.sin(tt*3+i)>.3?1:.2)*(.3+.7*NIGHT)})},.5);
    gulls(7,BOUNDS*.8,10);sailboat(R0*1.25,.025);sailboat(R0*1.45,-.018)}
  /* ---- Île volcanique ---- */
  else if(SUB==='volcan'){tint(0x6f9a5a);const a0=-Math.PI*.75,VR=(ISL?ISL.f(a0):BOUNDS*.85)+14,vx=Math.sin(a0)*VR,vz=Math.cos(a0)*VR,vo=new THREE.Group();vo.position.set(vx,0,vz);g.add(vo);
    const cn=new THREE.Mesh(new THREE.CylinderGeometry(3.4,15,16,22,4,true),mat(0x3d3436));cn.position.y=8;vo.add(cn);const cn2=new THREE.Mesh(new THREE.CylinderGeometry(9,15.5,2.4,22),mat(0x2f2a2c));cn2.position.y=1.2;vo.add(cn2);
    const lv=new THREE.Mesh(new THREE.CircleGeometry(3.3,22),new THREE.MeshBasicMaterial({map:dkTex('lava')}));lv.rotation.x=-Math.PI/2;lv.position.y=15.4;vo.add(lv);const gl=new THREE.PointLight(0xff7a2d,1.2,40);gl.position.y=17;vo.add(gl);
    ANIM.push(tt=>{lv.material.map.offset.y=(tt*.05)%1;gl.intensity=1+.4*Math.sin(tt*2.3)+NIGHT})
    ;smoke(vx,16,vz,16,0x6b6b6b,1.6,.06,.9);smoke(vx+1,16,vz-1,10,0x9a9a9a,1.2,.08,.6);
    {const steps=7;for(let k=0;k<steps;k++){const u=k/steps,r=VR-14-u*(VR-14-(ISL?ISL.f(a0):BOUNDS*.85)+2);const seg=new THREE.Mesh(new THREE.PlaneGeometry(1.4-u*.4,(VR-(ISL?ISL.f(a0):BOUNDS*.85))/steps+.6),new THREE.MeshBasicMaterial({map:dkTex('lava'),transparent:true,opacity:.95}));seg.rotation.x=-Math.PI/2;seg.rotation.z=-a0+Math.sin(k)*.25;seg.position.set(Math.sin(a0)*r+Math.cos(a0)*Math.sin(k*1.3)*.8,.06+(1-u)*.9,Math.cos(a0)*r-Math.sin(a0)*Math.sin(k*1.3)*.8);g.add(seg);ANIM.push(tt=>{seg.material.map.offset.y=(tt*.08)%1})}}
    ring(12,(s,c,a,i)=>{const r=(ISL?ISL.f(a):BOUNDS*.85)-2+rr(i)*4,x=s*r,z=c*r;if(i%3===0){const rk=new THREE.Mesh(new THREE.DodecahedronGeometry(.8+rr(i)*1.1),new THREE.MeshToonMaterial({color:0x1d1a1c,gradientMap:grad}));rk.position.set(x,.5,z);rk.rotation.set(rr(i)*3,rr(i+1)*3,0);g.add(rk)}else if(i%3===1)palm(g,x,z,1+rr(i)*.5);else{for(let k=0;k<4;k++){const lf=new THREE.Mesh(new THREE.ConeGeometry(.35,1.6,5),mat(0x2f8f4e));lf.position.set(x+Math.sin(k*1.6)*.35,.7,z+Math.cos(k*1.6)*.35);lf.rotation.set(Math.cos(k*1.6)*.6,0,-Math.sin(k*1.6)*.6);g.add(lf)}}});
    ring(3,(s,c,a,i)=>{const r=(ISL?ISL.f(a):BOUNDS*.85)-5,x=s*r,z=c*r;const sp=new THREE.Mesh(new THREE.CylinderGeometry(1.4,1.5,.25,20),mat(0x6b6b6b));sp.position.set(x,.12,z);g.add(sp);const wa=new THREE.Mesh(new THREE.CircleGeometry(1.15,20),new THREE.MeshBasicMaterial({color:0x7fe3d6}));wa.rotation.x=-Math.PI/2;wa.position.set(x,.27,z);g.add(wa);smoke(x,.4,z,7,0xf4fbff,.45,.25,.16)},1.1);
    ring(3,(s,c,a,i)=>{const r=(ISL?ISL.f(a):BOUNDS*.85)-1.5,x=s*r,z=c*r,cl=new THREE.Group();cl.position.set(x,0,z);cl.rotation.y=a;g.add(cl);[[0,3,2.2,3.2],[-1.9,2,2.4,2.3],[1.9,2.4,2.3,2.6],[-.9,5.2,1.8,2],[1,5.6,2.1,1.9]].forEach(([xx,yy,zz,s2],k)=>{const rk=new THREE.Mesh(new THREE.DodecahedronGeometry(s2),new THREE.MeshToonMaterial({color:k%2?0x4a4246:0x3d3436,gradientMap:grad}));rk.position.set(xx,yy,zz);rk.rotation.set(k,k*2,0);cl.add(rk)});const w=new THREE.Mesh(new THREE.PlaneGeometry(1.6,6.4),new THREE.MeshBasicMaterial({color:0xbfefff,transparent:true,opacity:.75,side:THREE.DoubleSide}));w.position.set(0,3.4,.1);cl.add(w);
      const pool=new THREE.Mesh(new THREE.CircleGeometry(1.6,18),new THREE.MeshBasicMaterial({color:0x4cc9f0}));pool.rotation.x=-Math.PI/2;pool.position.set(0,.06,-.8);cl.add(pool);smoke(x-Math.sin(a)*.8,.3,z-Math.cos(a)*.8,6,0xffffff,.5,.35,.14);ANIM.push(tt=>{w.material.opacity=.6+.15*Math.sin(tt*9)})},2.2);
    if(PLAZA)ring(6,(s,c,a,i)=>{const R=PLAZA.R+1.4,x=s*R,z=c*R;cyl(.06,.08,1.8,0x6b4a2b,x,.9,z,g,6);const fl=new THREE.Mesh(new THREE.ConeGeometry(.16,.45,8),nightMat(0xff7a2d,.6));fl.position.set(x,1.95,z);g.add(fl);ANIM.push(tt=>{const f=1+Math.sin(tt*11+i*2)*.15+Math.sin(tt*7+i)*.1;fl.scale.set(f,f*1.2,f)})},.26)}
  function gulls(n,R,H){for(let k=0;k<n;k++){const b=new THREE.Group();g.add(b);[-1,1].forEach(sd=>{const w=box(.5,.04,.14,0xf4efe6,sd*.25,0,0,b);w.rotation.z=sd*.35;w.userData.sd=sd});ANIM.push(tt=>{const a=tt*(.15+k*.02)+k*.9,r=R*(.6+(k%3)*.2);b.position.set(Math.sin(a)*r,H+Math.sin(tt*.8+k)*1.5,Math.cos(a)*r);b.rotation.y=a+Math.PI/2;b.children.forEach(w=>w.rotation.z=w.userData.sd*(.35+Math.sin(tt*6+k)*.3))})}}
  function boat(col,moored){const bt=new THREE.Group();box(2.4,.5,.95,col,0,.25,0,bt);box(2,.1,.8,0xf4efe6,0,.52,0,bt);if(!moored||true){cyl(.05,.05,2.4,0xf4efe6,0,1.6,0,bt,6);const sl=new THREE.Mesh(new THREE.PlaneGeometry(1.1,1.7),new THREE.MeshLambertMaterial({color:0xfffdf8,side:THREE.DoubleSide}));sl.position.set(.5,1.6,0);bt.add(sl)}return bt}
  function sailboat(R,sp){const bt=boat(0x3a86ff,false);g.add(bt);ANIM.push(tt=>{const a=tt*sp;bt.position.set(Math.sin(a)*R,.05+Math.sin(tt*1.4)*.08,Math.cos(a)*R);bt.rotation.y=a+(sp>0?Math.PI/2:-Math.PI/2);bt.rotation.z=Math.sin(tt*1.1)*.06})}}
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
/* monuments à thème */
function monMeshV(k,gems,scaf){if(CURV==='tout'){const g=monMesh(k,gems,scaf);g.scale.setScalar(1.3);if(k>=5){const gold=new THREE.MeshToonMaterial({color:0xffc83d,gradientMap:grad,emissive:0x5a3c00});const rg=new THREE.Mesh(new THREE.TorusGeometry(1.9,.08,8,40),gold);rg.rotation.x=Math.PI/2;rg.position.y=.5;g.add(rg)}return g}
  const v=curVil(),th=v&&v.theme||'travail',g=new THREE.Group(),a=(m,x,y,z)=>{m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;g.add(m);return m},B=(w,h,d,c)=>new THREE.Mesh(new THREE.BoxGeometry(w,h,d),typeof c==='number'?mat(c):c),C=(rt,rb,h,c,s=12)=>new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,s),typeof c==='number'?mat(c):c),S=(r,c)=>new THREE.Mesh(new THREE.SphereGeometry(r,16,12),typeof c==='number'?mat(c):c),K=(r,h,c,s=12)=>new THREE.Mesh(new THREE.ConeGeometry(r,h,s),typeof c==='number'?mat(c):c);
  const gold=new THREE.MeshToonMaterial({color:0xffc83d,gradientMap:grad,emissive:0x5a3c00}),gc=i=>(gems.length?gems:[0xffd23f,0x3a86ff,0xff5d8f])[i%(gems.length||3)],glowL=(y)=>{const l=new THREE.PointLight(0xffd27a,1.1,7);l.position.set(0,y,0);g.add(l)};
  a(C(1.6,1.7,.35,0xd2c2a8,16),0,.18,0);
  if(th==='travail'){if(k>=2)a(B(1.3,3,1.3,0xb5543a),0,1.85,0);if(k>=3)for(let i=0;i<3;i++)a(B(1.36,.18,1.36,gc(i)),0,.9+i*.9,0);if(k>=4){a(B(1.5,1.2,1.5,0xf4efe6),0,3.95,0);[0,1,2,3].forEach(i=>{const q=i*Math.PI/2,f=a(C(.42,.42,.06,0xfffdf8,20),Math.sin(q)*.77,3.95,Math.cos(q)*.77);f.rotation.set(Math.PI/2,0,-q);f.rotation.order='YXZ';f.rotation.y=q;f.rotation.x=Math.PI/2})}if(k>=5){a(K(1.1,1.4,gold,4),0,5.25,0).rotation.y=Math.PI/4;glowL(5.5)}}
  else if(th==='creation'){if(k>=2)a(B(1.2,1.4,1.2,0xe6dccb),0,1.05,0);if(k>=3){const p=a(C(.9,.9,.08,0xf2d49b,24),.9,1.9,.4);p.rotation.z=.5;for(let i=0;i<5;i++)a(S(.13,gc(i)),.9+Math.cos(i*1.2)*.5,2.05+Math.sin(i*1.2)*.25,.4+Math.sin(i*1.2)*.3)}if(k>=4){a(K(.5,1.6,0x9b5de5),0,2.55,0);a(S(.36,0xf1c27d),0,3.6,0);a(C(.03,.03,1.2,0x8a5a3b,6),.55,2.8,.2).rotation.z=-.7}if(k>=5){a(C(.45,.45,.12,gold,20),0,3.95,0);glowL(4.4)}}
  else if(th==='jeu'){if(k>=2)for(let i=0;i<10;i++){const q=i/10*Math.PI*2;const w=a(B(.9,.8,.25,0xd2c2a8),Math.sin(q)*1.35,.75,Math.cos(q)*1.35);w.rotation.y=q}if(k>=3)for(let i=0;i<5;i++){const q=i/5*Math.PI*2;a(C(.03,.03,1.4,0x6b4a2b,6),Math.sin(q)*1.35,1.6,Math.cos(q)*1.35);a(B(.45,.3,.03,gc(i)),Math.sin(q)*1.35+.22,2.1,Math.cos(q)*1.35)}if(k>=4)for(let i=0;i<4;i++){const q=i/4*Math.PI*2;const ar=a(new THREE.Mesh(new THREE.TorusGeometry(.5,.1,8,16,Math.PI),mat(0xe6dccb)),Math.sin(q)*1.35,1.15,Math.cos(q)*1.35);ar.rotation.y=q}if(k>=5){a(C(.25,.12,.5,gold,14),0,.7,0);a(S(.22,gold),0,1.05,0);glowL(1.8)}}
  else if(th==='science'){if(k>=2){a(C(1.2,1.2,.2,0x8d99ae,20),0,.45,0);a(B(.18,3.6,.18,0xef476f),1,2.3,0)}if(k>=3)a(C(.45,.5,1.6,0xf4efe6,16),0,1.35,0);if(k>=4){a(C(.45,.45,1.2,0xf4efe6,16),0,2.75,0);a(C(.2,.2,.05,0x4cc9f0,16),0,2.8,.45).rotation.x=Math.PI/2;for(let i=0;i<3;i++){const q=i/3*Math.PI*2;const f=a(B(.06,.7,.5,gc(i)),Math.sin(q)*.5,.85,Math.cos(q)*.5);f.rotation.y=q}}if(k>=5){a(K(.45,.9,gold,16),0,3.8,0);glowL(4.2)}}
  else if(th==='musique'){if(k>=2){a(C(1.4,1.4,.25,0xe6dccb,20),0,.5,0);for(let i=0;i<6;i++){const q=i/6*Math.PI*2;a(C(.07,.07,2,0xf4efe6,8),Math.sin(q)*1.2,1.6,Math.cos(q)*1.2)}}if(k>=3)for(let i=0;i<7;i++)a(C(.11,.11,.6+i*.22,gc(i),10),-.75+i*.25,.62+(.6+i*.22)/2,-.3);if(k>=4)a(new THREE.Mesh(new THREE.SphereGeometry(1.45,20,10,0,Math.PI*2,0,Math.PI/2),mat(0x9b5de5)),0,2.6,0);if(k>=5){a(S(.2,gold),.1,4.2,0);a(C(.04,.04,.6,gold,6),.27,4.5,0);glowL(4.3)}}
  else if(th==='nature'){if(k>=2)a(C(.35,.55,3,0x8a5a3b,10),0,1.85,0);if(k>=3)[[0,3.6,0,1.1],[.7,3.2,.3,.8],[-.7,3.3,-.2,.8]].forEach(([x,y,z,r],i)=>a(S(r,i===0?0x5aa86a:0x4f9a5e),x,y,z));if(k>=4){a(B(.9,.7,.9,0xc89660),0,2.6,.6);a(K(.75,.5,0xb5543a,4),0,3.2,.6).rotation.y=Math.PI/4;for(let y=.6;y<2.4;y+=.35)a(B(.5,.05,.06,0x8a5a3b),.4,y,1.1)}if(k>=5){for(let i=0;i<5;i++)a(S(.14,gold),Math.cos(i*1.3)*.9,3.3+Math.sin(i)*.3,Math.sin(i*1.3)*.9);glowL(3.8)}}
  else if(th==='sport'){if(k>=2)[[0,.8,0,1.2],[-1.05,.55,0,.9],[1.05,.45,0,.9]].forEach(([x,y,z,w],i)=>a(B(w,y*2-.4,1,i?0xe6dccb:0xf4efe6),x,y-.05,z));if(k>=3)for(let i=0;i<3;i++)a(B(.9,.12,1.02,gc(i)),[0,-1.05,1.05][i],[1.2,.75,.55][i],0);if(k>=4)a(C(.55,.25,1,k>=5?gold:0xd2c2a8,16),0,1.95,0);if(k>=5){[-1,1].forEach(s=>{const hnd=a(new THREE.Mesh(new THREE.TorusGeometry(.25,.06,8,16),gold),s*.6,2.05,0);hnd.rotation.y=Math.PI/2});glowL(2.8)}}
  else{if(k>=2){a(B(3,.15,2.2,0xd2c2a8),0,.45,0);[-1.3,1.3].forEach(x=>[-.9,.9].forEach(z=>a(C(.08,.08,2,0xf4efe6,8),x,1.5,z)))}if(k>=3)for(let i=0;i<3;i++){a(B(.8,.5,.6,0xc89660),-1+i,.8,0);const aw=a(B(.9,.06,.7,gc(i)),-1+i,1.25,0);aw.rotation.x=.25}if(k>=4){const rf=a(K(2.2,1,0x5b3a29,4),0,3,0);rf.rotation.y=Math.PI/4;rf.scale.z=.75}if(k>=5){a(C(.03,.03,.8,gold,6),0,3.9,0);a(B(.5,.05,.2,gold),.15,4.2,0);glowL(4.2)}}
  if(scaf){[-1,1].forEach(x=>[-1,1].forEach(z=>a(B(.06,3.8,.06,0x8a5a3b),x*1.5,1.9,z*1.5)));[1.2,2.4,3.4].forEach(y=>a(B(3.1,.05,.25,0xc89660),0,y,1.5))}
  return g}
async function setMonde(k){if(k===MK)return;MK=k;stopTour();buildWorld();openSettings();if(DB){try{await DB.doc('config/affichage').set({monde:k,style:SV,majLe:new Date().toISOString()})}catch(e){toast('Réglage non enregistré ('+(e&&e.code||'erreur')+').')}}}
$('set').onclick=openSettings;
let nxq=-1;$('next').onclick=()=>{const q=[...queueList(),...KEYS.flatMap(k=>todoList(k))];if(!q.length){toast('Personne ne t\'attend.');return}nxq=(nxq+1)%q.length;select(q[nxq].id)};
$('home').onclick=()=>{ME.path=findPath(me.g.position,PLAZA.me);ME.final=PLAZA.me.clone();ME.home=true;follow=true};
/* toi : clavier, toucher, place */
const ME={path:[],final:null,ch:null};let follow=false,kbd=true;const keys=new Set();
const KM={ArrowUp:[0,1],KeyW:[0,1],ArrowDown:[0,-1],KeyS:[0,-1],ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0]};
function keyDir(){let f=0,r=0;for(const k of keys){const m=KM[k];if(m){r+=m[0];f+=m[1]}}if(!f&&!r)return null;const sy=Math.sin(C.yaw),cy=Math.cos(C.yaw),x=-sy*f+cy*r,z=-cy*f-sy*r,l=Math.hypot(x,z);return{x:x/l,z:z/l}}
function nearMe(){let b=null,bd=2.6;for(const o of A.values()){const d=o.ch.g.position.distanceTo(me.g.position);if(d<bd){bd=d;b=o}}return b}
addEventListener('pointerdown',e=>{kbd=stage.contains(e.target)},true);
addEventListener('keydown',e=>{if(e.key==='Escape'){close();$('list').classList.remove('on');return}const tg=e.target;if(!kbd||/INPUT|TEXTAREA|SELECT/.test(tg.tagName))return;
  if(KM[e.code]){keys.add(e.code);e.preventDefault();stopTour()}else if(e.code.startsWith('Shift'))keys.add(e.code);else if(e.code==='KeyE'){const n=nearMe();if(n){e.preventDefault();select(n.a.id)}}});
addEventListener('keyup',e=>keys.delete(e.code));addEventListener('blur',()=>keys.clear());
function meTick(dt,t){if(!me)return;const kd=keyDir();let P='stand';
  if(kd){ME.path=[];ME.home=false;const run=keys.has('ShiftLeft')||keys.has('ShiftRight'),sp=dt*(run?7:4),p=me.g.position;let nx=p.x+kd.x*sp,nz=p.z+kd.z*sp;
    for(const b of BODIES){if(b===me.g)continue;const dx=nx-b.position.x,dz=nz-b.position.z,d=Math.hypot(dx,dz);if(d<.6&&d>1e-4){nx+=dx/d*(.6-d);nz+=dz/d*(.6-d)}}
    if(!blocked(p.x,p.z)&&blocked(nx,nz)){if(!blocked(nx,p.z))nz=p.z;else if(!blocked(p.x,nz))nx=p.x;else{nx=p.x;nz=p.z}}
    p.x=nx;p.z=nz;me.g.rotation.y=Math.atan2(kd.x,kd.z);P=run?'jog':'walk';follow=true}
  else if(ME.path.length){stepChar(ME,dt,4.2);P='walk';if(!ME.path.length&&ME.home){me.g.rotation.y=PLAZA.meR;ME.home=false}}
  poseIt(me,P,t);if(P==='stand')me.arms[1].rotation.x=Math.sin(t*1.3)*.1;
  if(follow&&(kd||ME.path.length)){C.want.copy(me.g.position);if(C.wd>26)C.wd=18}
  const at=Math.hypot(me.g.position.x,me.g.position.z)<PLAZA.R-.3;if(at!==meAt){meAt=at;sync();feed(at?'Tu es sur la place : ceux qui ont une question viennent faire la file.':'Tu quittes la place : chacun retourne lever la main à son tableau.')}
  const home=me.g.position.distanceTo(PLAZA.me)<.9;if($('home').hidden!==home)$('home').hidden=home}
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
  setSrc(`Données réelles · régisseur passé ${isNaN(tm2)?'récemment':'le '+tm2.toLocaleDateString('fr-FR',{day:'numeric',month:'short'})+' à '+tm2.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})}${d.erreurs?' · '+d.erreurs:''}`,true);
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

/* vie : café, ping-pong, pêche, réunions */
let lastLife=0,PONG=null;
function freeFor(o){return(o.a.st==='work'||(o.a.st==='sleep'&&o.a.ctx<70))&&!o.path.length&&!(o.act&&o.act.until>clock)}
function life(){vilAssign();const all=[...A.values()];
  const L=ZONES.lounge;if(!L)return;const cand=all.filter(freeFor);
  if(cand.length&&rnd()<.3&&L.slots.coffee.length){const o=cand[Math.floor(rnd()*cand.length)],s=L.slots.coffee[Math.floor(rnd()*L.slots.coffee.length)];o.act={kind:'coffee',zone:L,spot:s,until:clock+11};feed(`« ${o.a.s} » ${STYLE==='ile'?'va boire un jus au stand':'part prendre un café'}.`)}
  if(L.slots.pong&&!PONG&&rnd()<.4){const pl=all.filter(o=>freeFor(o)&&o.a.st==='sleep').slice(0,2);if(pl.length===2){PONG={pl,until:clock+22};pl.forEach((o,i)=>o.act={kind:'pong',zone:L,spot:L.slots.pong[i],until:clock+22});feed(`Partie de ping-pong : « ${pl[0].a.s} » contre « ${pl[1].a.s} ».`)}}
  if(ZONES.dock&&rnd()<.3){const f=all.filter(o=>freeFor(o)&&o.a.st==='sleep');if(f.length){const o=f[0],used=all.filter(x=>x.act&&x.act.kind==='fish'&&x.act.until>clock).length;if(used<4){o.act={kind:'fish',zone:ZONES.dock,spot:ZONES.dock.slots.fish[used],until:clock+20};feed(`« ${o.a.s} » part pêcher au ponton.`)}}}
  KEYS.forEach(k=>{const w=all.filter(o=>o.a.r===k&&o.a.st==='work'&&freeFor(o));if(w.length>=2&&rnd()<.12){const z=ZONES[k];w.slice(0,5).forEach((o,i)=>o.act={kind:'meet',zone:z,spot:z.slots.meet[i],until:clock+12});feed(`Réunion debout chez ${RN[k]} (${Math.min(5,w.length)} agents).`)}});
  if(clock-lastRace>35&&rnd()<.18){const ks=KEYS.filter(k=>ZONES[k]&&todoList(k).length>=2);if(ks.length)startRace(ks[Math.floor(rnd()*ks.length)])}
  for(const o of all){if(o.act&&o.act.until<=clock)o.act=null}if(PONG&&PONG.until<=clock)PONG=null;sync()}

/* boucle */
const clk=new THREE.Clock(),v=V(0,0,0),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const C1=new THREE.Color(),C2=new THREE.Color();
const stars=(()=>{const g=new THREE.BufferGeometry(),n=500,p=new Float32Array(n*3);for(let i=0;i<n;i++){const a=rnd()*6.3,b=rnd()*1.3,r=280;p[i*3]=Math.cos(a)*Math.cos(b)*r;p[i*3+1]=Math.sin(b)*r*.6+20;p[i*3+2]=Math.sin(a)*Math.cos(b)*r}g.setAttribute('position',new THREE.BufferAttribute(p,3));const m=new THREE.PointsMaterial({color:0xffffff,size:1.4,transparent:true,opacity:0});const s=new THREE.Points(g,m);scene.add(s);return m})();
function nightTarget(){if(LIGHT==='jour')return 0;if(LIGHT==='nuit')return 1;const d=new Date(),h=d.getHours()+d.getMinutes()/60;return h<6.5||h>=21.5?1:h<8?(8-h)/1.5:h>20?(h-20)/1.5:0}
function moveAlong(g,path,dt,speed){const tg=path[0];v.copy(tg).sub(g.position);v.y=0;const L=v.length();if(L<.07){g.position.x=tg.x;g.position.z=tg.z;path.shift();return true}const sp=Math.min(L,dt*speed);v.normalize();g.position.addScaledVector(v,sp);g.rotation.y=Math.atan2(v.x,v.z);return false}
function poseIt(ch,P,ph,race){ch.pg.rotation.set(0,0,0);ch.pg.position.set(0,0,0);ch.legs[0].rotation.set(0,0,0);ch.legs[1].rotation.set(0,0,0);ch.tor.position.y=.46;ch.tor.rotation.set(0,0,0);ch.arms[0].rotation.set(0,0,0);ch.arms[1].rotation.set(0,0,0);ch.head.rotation.set(0,0,0);
  ch.cup.visible=ch.note.visible=ch.pad.visible=ch.rod.visible=ch.clip.visible=false;if(reduce&&P!=='sit'&&P!=='lie'&&P!=='fish')return;
  if(P==='walk'||P==='jog'){const f=P==='jog'?15:10,amp=P==='jog'?.8:.55,s=Math.sin(ph*f);ch.arms[0].rotation.x=s*amp;ch.arms[1].rotation.x=-s*amp;ch.legs[0].rotation.x=-s*amp*.8;ch.legs[1].rotation.x=s*amp*.8;ch.pg.position.y=Math.abs(Math.cos(ph*f))*(P==='jog'?.07:.03);if(P==='jog'){ch.tor.rotation.x=.15;ch.arms[0].rotation.z=-.2;ch.arms[1].rotation.z=.2;ch.note.visible=true}}
  else if(P==='type'){ch.arms[0].rotation.x=-1.1+Math.sin(ph*14)*.15;ch.arms[1].rotation.x=-1.1+Math.cos(ph*13)*.15;ch.head.rotation.x=.1}
  else if(P==='hand'){ch.arms[1].rotation.z=2.75+Math.sin(ph*5)*.2;ch.pg.position.y=Math.max(0,Math.sin(ph*4))*.05}
  else if(P==='present'){ch.arms[1].rotation.x=-2.1+Math.sin(ph*2)*.25;ch.arms[0].rotation.x=-.9;ch.note.visible=true;ch.head.rotation.y=Math.sin(ph*.7)*.4}
  else if(P==='chat'){ch.arms[0].rotation.x=-.6+Math.sin(ph*3)*.35;ch.arms[1].rotation.x=-.4+Math.cos(ph*2.5)*.4;ch.head.rotation.x=Math.sin(ph*4)*.08}
  else if(P==='paper'){ch.arms[0].rotation.x=-1.1;ch.note.visible=true}
  else if(P==='cup'){ch.arms[1].rotation.x=-1.6+Math.sin(ph*.9)*.35;ch.cup.visible=true}
  else if(P==='pong'){ch.arms[1].rotation.x=-.9;ch.arms[1].rotation.z=.4+Math.sin(ph*5)*.6;ch.pad.visible=true;ch.pg.position.y=Math.abs(Math.sin(ph*5))*.04}
  else if(P==='clip'){ch.arms[0].rotation.x=-1.1;ch.arms[1].rotation.x=-1+Math.sin(ph*12)*.12;ch.clip.visible=true;ch.head.rotation.x=.25}
  else if(P==='hammer'){ch.arms[1].rotation.x=-2.3+Math.abs(Math.sin(ph*6))*1.4;ch.arms[0].rotation.x=-.8;ch.head.rotation.x=.25;ch.tor.rotation.x=.08}
  else if(P==='carry'){ch.arms[0].rotation.x=ch.arms[1].rotation.x=-1.25;ch.pg.position.y=Math.abs(Math.sin(ph*3))*.02}
  else if(P==='paint'){ch.arms[1].rotation.x=-1.7+Math.sin(ph*3)*.45;ch.arms[1].rotation.z=Math.sin(ph*1.6)*.35;ch.head.rotation.x=-.1}
  if(P==='sit'){ch.legs[0].rotation.x=ch.legs[1].rotation.x=-1.45;ch.pg.position.z=-.08}
  if(P==='fish'){ch.pg.position.y=-.1;ch.pg.position.z=-.05;ch.arms[1].rotation.x=-1.2+Math.sin(ph*.8)*.06;ch.rod.visible=true;ch.legs[0].rotation.x=-.3;ch.legs[1].rotation.x=-.2}
  if(P==='lie'){ch.pg.rotation.x=-Math.PI/2;ch.pg.position.z=.75;ch.legs[0].rotation.x=0}
  if(P==='sprint'){const s=Math.sin(ph*20);ch.arms[0].rotation.x=s*1.1;ch.arms[1].rotation.x=-s*1.1;ch.legs[0].rotation.x=-s;ch.legs[1].rotation.x=s;ch.tor.rotation.x=.3;ch.pg.position.y=Math.abs(Math.cos(ph*20))*.1;ch.note.visible=true}
  if(P==='fall'||P==='down'||P==='up'){const k=P==='fall'?Math.min(1,race.t/.45):P==='down'?1:1-Math.min(1,race.t/.6),e=1-(1-k)**3;
    ch.pg.rotation.x=-1.45*e;ch.pg.position.y=(P==='fall'?Math.sin(k*Math.PI)*.3:0)+.16*e;ch.arms[0].rotation.z=-1.4*e;ch.arms[1].rotation.z=1.4*e;ch.legs[0].rotation.x=-.5*e;ch.legs[1].rotation.x=-.2*e;
    if(P==='down'){ch.head.rotation.y=Math.sin(ph*3)*.3;ch.legs[0].rotation.x=-.5+Math.sin(ph*4)*.15}}
  if(P==='laugh'){ch.arms[0].rotation.set(-.8,0,.55);ch.arms[1].rotation.set(-.8,0,-.55);ch.tor.rotation.z=Math.sin(ph*24)*.07;ch.head.rotation.x=-.35+Math.sin(ph*18)*.06;ch.pg.position.y=Math.abs(Math.sin(ph*12))*.05}}
function tick(){const dt=Math.min(clk.getDelta(),.05);clock+=dt;const t=clock;
  if(t-lastLife>3.2){lastLife=t;life()}if(tour&&clock>tour.at)nextShot();if(Math.floor(t)%20===0&&Math.floor(t-dt)%20!==0)drawScreen();
  BODIES=[...A.values()].map(o=>o.ch.g);if(REG)BODIES.push(REG.ch.g);if(me&&me.g.visible)BODIES.push(me.g);
  for(const o of A.values()){const g=o.ch.g,ph=t+o.ph;let P;
    if(o.talkUntil&&o.talkUntil<clock){o.tag.classList.remove('talk');o.talkUntil=0}
    if(o.race){const r=raceTick(o,dt);P=r==='race'?'sprint':r;}
    else if(o.path.length){const arrived=stepChar(o,dt,(o.rush>clock?2.2:1)*(o.mode==='wander'?3.4:2.7));P=o.mode==='wander'||o.rush>clock?'jog':'walk';
      if(arrived&&!o.path.length){if(o.mode==='wander'){if(o.chatAt){o.chatUntil=clock+4.5;g.rotation.y=o.chatAt.s.r}}else if(o.target){g.rotation.y=o.target.spot.r}}}
    else if(o.mode==='wander'){const e=ZONES[o.a.r].ext;
      if(o.chatAt&&o.chatUntil>clock)P='chat';
      else{if(o.chatAt)releaseChat(o);
        const stand=todoList(o.a.r)[0];const fi=e.busy.indexOf(null);
        if(stand&&fi>=0&&rnd()<.3&&clock-(o.lastChat||-99)>12){o.chatAt={i:fi,s:e.chat[fi]};e.busy[fi]=o.a.id;o.lastChat=clock;route(o,o.zone,e.chat[fi].p);feed(`« ${o.a.s} » s'arrête au tableau ${RN[o.a.r]} pour échanger avec « ${stand.s} ».`)}
        else{o.li=(o.li+1)%e.loop.length;route(o,o.zone,e.loop[o.li])}P='jog'}}
    else P=o.target?o.target.spot.pose:'stand';
    if(P==='present'){const ch=[...A.values()].find(x=>x.chatAt&&x.a.r===o.a.r&&x.chatUntil>clock);if(ch){v.copy(ch.ch.g.position).sub(g.position);o.ch.head.rotation.y=0}}
    poseIt(o.ch,P,ph,o.race);if(P==='lie'&&o.target)o.ch.pg.position.y=o.target.spot.h||.6;o.pose=P;starsOn(o.ch,P==='down'||(P==='up'&&o.race&&o.race.t<.3),t);
    const sc=o.a.st==='work'||o.a.st==='review';const z=ZONES[o.a.r];if(z&&z.item.sc){const i=AG.filter(x=>x.r===o.a.r).indexOf(o.a);const m=z.item.sc[i];if(m)m.material.color.setHex(sc&&!o.path.length&&o.zone===z?(Math.sin(ph*8)>.9?0x9ff0ff:0x7fe3ff):0x1c2030)}}
  // ping-pong
  const L=ZONES.lounge;if(L&&L.item.ball){const b=L.item.ball;if(PONG&&PONG.pl.every(o=>!o.path.length&&o.act&&o.act.kind==='pong')){b.visible=true;const k=(t*1.1)%2,u=k<1?k:2-k;b.position.set(-1.3+u*2.6,.85+Math.sin(u*Math.PI)*.45,Math.sin(t*1.7)*.25)}else b.visible=false}
  // régisseur
  if(REG){const g=REG.ch.g;let P='stand';if(REG.path.length){stepChar(REG,dt,REG.fast?5:2.4);P=REG.fast?'jog':'walk';if(!REG.path.length&&REG.face){v.copy(REG.face).sub(g.position);g.rotation.y=Math.atan2(v.x,v.z)}}else{regStep(dt);P=REG.visit?'hand':REG.wait>0?'clip':'walk'}poseIt(REG.ch,P,t);if(P==='jog')REG.ch.note.visible=false}
  meTick(dt,t);
  ANIM.forEach(f=>f(t,dt));
  FX=FX.filter(f=>{f.t+=dt;f.v.y-=6*dt;f.m.position.addScaledVector(f.v,dt);f.m.rotation.y+=dt*8;f.m.scale.setScalar(Math.max(.01,1-f.t/f.life));if(f.t>=f.life){scene.remove(f.m);return false}return true});
  // jour et nuit
  NIGHT+=(nightTarget()-NIGHT)*(1-Math.exp(-dt*1.8));C1.setHex(SKY[0]).lerp(C2.setHex(SKY[1]),NIGHT);scene.background=C1.clone();scene.fog=new THREE.Fog(C1.getHex(),BOUNDS*2.2,BOUNDS*4.5);
  hemi.intensity=(.55-.27*NIGHT)*LK[SV].h;GLOWS.forEach(m=>m.opacity=NIGHT*.85);hemi.color.setHex(0xfff3e0).lerp(C2.setHex(0x8fa3ff),NIGHT);sun.intensity=(.62-.42*NIGHT)*LK[SV].s;sun.color.setHex(0xfff0dc).lerp(C2.setHex(0x9fb4ff),NIGHT);
  LAMP.color.setHex(0xf3eee0).lerp(C2.setHex(0xffc94d),NIGHT);GLASS.color.setHex(0xbfe6ff).lerp(C2.setHex(0xffd98a),NIGHT);GLASS.opacity=.35+NIGHT*.3;stars.opacity=NIGHT;
  // caméra
  if(C.tw){const w=C.tw,u=Math.min(1,(performance.now()-w.t0)/w.dur),e=u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2,e2=Math.min(1,Math.max(0,(u-.15)/.85)),ey=e2<.5?4*e2*e2*e2:1-Math.pow(-2*e2+2,3)/2;if(w.track&&me)w.to.f.set(me.g.position.x,0,me.g.position.z);C.focus.lerpVectors(w.from.f,w.to.f,e);C.dist=w.from.d+(w.to.d-w.from.d)*e;C.yaw=w.from.y+(w.to.y-w.from.y)*ey;C.pitch=w.from.p+(w.to.p-w.from.p)*e;if(u>=1){C.want.copy(w.to.f);C.wd=w.to.d;C.wy=w.to.y;C.wp=w.to.p;C.tw=null}}
  else{const k=1-Math.exp(-dt*3.6),k2=1-Math.exp(-dt*4.8);C.focus.lerp(C.want,k);C.dist+=(C.wd-C.dist)*k;C.yaw+=(C.wy-C.yaw)*k2;C.pitch+=(C.wp-C.pitch)*k2}
  const cp=Math.cos(C.pitch);cam.position.set(C.focus.x+Math.sin(C.yaw)*C.dist*cp,C.focus.y+C.dist*Math.sin(C.pitch),C.focus.z+Math.cos(C.yaw)*C.dist*cp);cam.lookAt(C.focus.x,C.focus.y+.5,C.focus.z);
  R.render(scene,cam);
  const W=cv.clientWidth,H=cv.clientHeight,near=C.dist<20;
  const put=(tag,g,top,show)=>{v.copy(g.position);v.y+=top;v.project(cam);if(v.z>1||Math.abs(v.x)>1.2||Math.abs(v.y)>1.2){tag.style.display='none';return}tag.style.display='';tag.style.transform=`translate(${(v.x+1)/2*W}px,${(1-v.y)/2*H}px) translate(-50%,-100%)`;tag.classList.toggle('show',show)};
  for(const o of A.values())put(o.tag,o.ch.g,o.ch.top+(o.pose==='lie'?-.2+(o.target&&o.target.spot.h||0):.2),o.a.id===hov||(near&&o.ch.g.position.distanceTo(C.focus)<6));
  if(REG)put(REG.tag,REG.ch.g,REG.ch.top+.2,hov==='REG'||near);
  if(me&&meTag)put(meTag,me.g,me.top+.2,true);
  requestAnimationFrame(tick)}

/* ---------- commandes rapides : tournée, appui long, clavier, palette (étape 6) ---------- */
let TRN=null,FOL=null,GCH=0,VI=0,LPT=0;
const tourIds=()=>[...queueList(),...KEYS.flatMap(k=>todoList(k))].map(a=>a.id);
function startTournee(){const ids=tourIds();if(!ids.length){toast('Personne ne t\'attend : la tournée est vide.');return}TRN={ids,i:0};select(ids[0])}
function tourGo(d,later){if(!TRN)return;const fresh=tourIds(),cur=TRN.ids[TRN.i];TRN.ids=TRN.ids.filter(id=>fresh.includes(id)).concat(fresh.filter(id=>!TRN.ids.includes(id)));
  if(!TRN.ids.length){TRN=null;close();toast('Tournée finie : plus personne ne t\'attend.');return}
  let i=TRN.ids.indexOf(cur);if(later&&i>=0){TRN.ids.splice(i,1);TRN.ids.push(cur);d=0}if(i<0){i=Math.min(TRN.i,TRN.ids.length-1);d=0}
  TRN.i=((later?i:i+d)%TRN.ids.length+TRN.ids.length)%TRN.ids.length;select(TRN.ids[TRN.i])}
{const _v=view;view=function(i,sn){C.tw=null;_v(i,sn)}}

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
/* tournée cinématique pendant l'absence */
function cineShots(){const R=PLAZA?PLAZA.R:12,y0=C.yaw,sh=[{f:V(0,0,0),d:R*1.15,y:y0+.9,p:.32,dur:5200}];
  const pl=VIL.plots.find(p=>!p.done&&VS.prog[p.i]!=null)||VIL.plots.find(p=>p.done);if(pl){const a=Math.atan2(pl.p.x,pl.p.z);sh.push({f:pl.p.clone(),d:6.5,y:a+.4,p:.2,dur:4200},{f:pl.p.clone(),d:6,y:a+1.7,p:.3,dur:5200})}
  if(VIL.site){const a=Math.atan2(-VIL.site.p.x,-VIL.site.p.z);sh.push({f:VIL.site.p.clone(),d:7.5,y:a+.3,p:.25,dur:4600})}
  const k=KEYS.filter(k=>ZONES[k]);if(k.length){const z=ZONES[k[Math.floor(rnd()*k.length)]];sh.push({f:z.center.clone(),d:15,y:Math.atan2(z.center.x,z.center.z)+.5,p:.5,dur:5200})}
  sh.push({f:V(0,0,0),d:R*2.4,y:y0+Math.PI*1.2,p:.62,dur:6000});return sh}
setInterval(()=>{if(!IDLE||!world){CINE=null;return}if(!CINE&&Date.now()-idleAt>25000&&Date.now()-cineAt>240000&&!panel.classList.contains('on')){CINE=cineShots();cineAt=Date.now()}
  if(CINE&&!C.tw){const s=CINE.shift();if(!s){CINE=null;return}const dy=((s.y-C.yaw+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;C.tw={t0:performance.now(),dur:s.dur,from:{f:C.focus.clone(),d:C.dist,y:C.yaw,p:C.pitch},to:{f:s.f,d:s.d,y:C.yaw+dy,p:s.p}}}},200);

/* ---------- quartiers : 20 constructions débloquées par les gemmes ---------- */
let OUT=null;
const T20=['cafe','stand','gazette','fontaine','jeux','eolienne','solaire','reseau','chateau','atelier','scierie','port','serre','ferme','halles','camping','musique','cinema','observatoire','montgolfiere'];
const TNAME={banc:'un banc',parterre:'un parterre de fleurs',lampadaire:'un lampadaire',arbre:'un arbre',kiosque:'un kiosque',cafe:'la cafétéria',stand:'le stand du jour',gazette:'le kiosque de La Gazette',fontaine:'la fontaine à vœux',jeux:'l\'aire de jeux',eolienne:'les éoliennes',solaire:'le champ solaire',reseau:'le poste électrique',chateau:'le château d\'eau',atelier:'l\'atelier de réparation',scierie:'la scierie et sa grue',port:'le port',serre:'la serre',ferme:'la ferme',halles:'les halles du marché',camping:'le camping',musique:'le kiosque à musique',cinema:'le cinéma en plein air',observatoire:'l\'observatoire',montgolfiere:'la montgolfière'};
const TIER=t=>{const i=T20.indexOf(t);return i<0?0:1+Math.floor(i/5)};
[[1,{brique:3,planche:1}],[2,{brique:4,planche:2}],[3,{brique:5,planche:2,pierre:1}],[4,{brique:6,planche:3,pierre:1}]].forEach(([k,c])=>T20.slice((k-1)*5,k*5).forEach(t=>COST[t]=c));
const gemsOpen=()=>Math.min(4,VS.mat.gemme||0);
const plotOk=pl=>TIER(pl.type)<=gemsOpen()&&(pl.type!=='ferme'||zooList().length>=10);
const MENUS=[['DIMANCHE','Brunch'],['LUNDI','Crêpes'],['MARDI','Tacos'],['MERCREDI','Poke bowl'],['JEUDI','Pizza'],['VENDREDI','Burgers'],['SAMEDI','Glaces']];
function canTxt(lines,bg,fg,w=256,h=112){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle=bg;x.fillRect(0,0,w,h);x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';lines.forEach((l,i)=>{x.font=(i?'600 26px':'bold 32px')+' Nunito,sans-serif';x.fillText(l,w/2,h/2+(i-(lines.length-1)/2)*36)});const t=new THREE.CanvasTexture(c);return{c,t,m:new THREE.MeshBasicMaterial({map:t})}}
function plane(g,mtl,w,h,x,y,z,ry=0){const p=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mtl);p.position.set(x,y,z);p.rotation.y=ry;g.add(p);return p}
let GAZ=null;
function gazTxt(){if(!GAZ)return;const x=GAZ.c.getContext('2d'),w=GAZ.c.width,h=GAZ.c.height;x.fillStyle='#fffdf8';x.fillRect(0,0,w,h);x.fillStyle='#2a2238';x.textAlign='center';x.font='bold 30px Nunito,sans-serif';x.fillText('LA GAZETTE',w/2,28);
  x.font='600 22px Nunito,sans-serif';x.fillText(`${AG.filter(a=>a.st==='wait').length} questions · ${AG.filter(a=>a.st==='todo').length} à faire`,w/2,66);x.fillText(`${troValid().length} trophées · ${VS.built.length} constructions`,w/2,96);GAZ.t.needsUpdate=true}
setInterval(gazTxt,60000);
const DRAW={
 cafe(g,isl){if(isl){[[-1,-.7],[1,-.7],[-1,.7],[1,.7]].forEach(([a,b])=>cyl(.07,.07,1.8,0x8a5a3b,a,.9,b,g,6));const r=new THREE.Mesh(new THREE.ConeGeometry(1.7,1,8),mat(0xe9c46a));r.position.y=2.2;r.castShadow=true;g.add(r);box(2,.9,.5,0xb07a4a,0,.45,.6,g);plane(g,canTxt(['JUS FRAIS'],'#ffd23f','#2a2238',256,64).m,1.4,.35,0,.6,.86)}
   else{box(2.6,1.5,1.8,0xf4efe6,0,.75,-.2,g);box(2.8,.12,.9,0xff7a3d,0,1.45,.95,g).rotation.x=.3;plane(g,canTxt(['CAFÉTÉRIA'],'#2a2238','#ffd23f',256,64).m,1.6,.4,0,1.75,.72);[-.8,.8].forEach(x=>{cyl(.4,.4,.06,0xffffff,x,.72,1.7,g,14);cyl(.05,.05,.7,0x666677,x,.35,1.7,g,6)})}return 1.7},
 stand(g,isl){const d=MENUS[new Date().getDay()];box(1.8,1.1,.95,isl?0x3a86ff:0xff7a3d,0,.85,0,g);box(.6,.75,.9,0xffd23f,1.15,.68,0,g);[-.6,.6,1.15].forEach(x=>[-.48,.48].forEach(z=>{const w=cyl(.18,.18,.12,0x2a2238,x,.2,z,g,12);w.rotation.x=Math.PI/2}));box(1.8,.06,.5,0xffffff,0,1.45,.7,g).rotation.x=.25;plane(g,canTxt([d[0],d[1]],'#2a2238','#ffd23f').m,1.5,.62,0,1.8,.49);return 1.5},
 gazette(g){cyl(.75,.8,.15,0xd2c2a8,0,.08,0,g,12);cyl(.55,.55,1.5,0x43aa8b,0,.85,0,g,12);const r=new THREE.Mesh(new THREE.ConeGeometry(.8,.6,12),mat(0x2f6f5b));r.position.y=1.9;g.add(r);GAZ=canTxt(['LA GAZETTE'],'#fffdf8','#2a2238',256,112);plane(g,GAZ.m,1,.45,0,1.1,.56);gazTxt();return .9},
 fontaine(g,isl){cyl(1.1,1.2,.45,isl?0x9b948a:0xd2c2a8,0,.22,0,g,20);const w=cyl(.95,.95,.06,0x7fc8f8,0,.46,0,g,20);w.material=new THREE.MeshToonMaterial({color:isl?0x4fd1c5:0x7fc8f8,gradientMap:grad});if(isl)[[.3,.2,0xff7a8a],[-.35,-.1,0xffb347],[0,-.4,0xff5d8f]].forEach(([x,z,c])=>{const k=new THREE.Mesh(new THREE.ConeGeometry(.12,.45,5),mat(c));k.position.set(x,.6,z);g.add(k)});else cyl(.12,.16,.9,0xd2c2a8,0,.8,0,g,8);return 1.3},
 jeux(g){[-1,1].forEach(s=>{[-.3,.3].forEach(z=>{const l=box(.06,1.7,.06,0xff7a3d,s,.8,z,g);l.rotation.x=z>0?-.25:.25})});box(2.1,.07,.07,0xff7a3d,0,1.6,0,g);[-.45,.45].forEach(x=>{box(.02,1,.02,0x444,x-.12,1.1,0,g);box(.02,1,.02,0x444,x+.12,1.1,0,g);box(.32,.05,.2,0x3a86ff,x,.6,0,g)});const sl=box(.45,.05,1.6,0xffd23f,0,.6,1.2,g);sl.rotation.x=.55;box(.5,1.2,.5,0x43aa8b,0,.6,.45,g);return 1.6},
 eolienne(g){[[0,0,4.4],[1.6,-.9,3.8]].forEach(([x,z,h])=>{cyl(.07,.13,h,0xf4efe6,x,h/2,z,g);box(.25,.22,.5,0xf4efe6,x,h,z+.05,g);const r=new THREE.Group();r.position.set(x,h,z+.32);g.add(r);for(let i=0;i<3;i++){const b=box(.12,1.5,.03,0xffffff,0,0,0,r);b.geometry.translate(0,.75,0);b.rotation.z=i*2.094}sph(.1,0xff7a3d,0,0,0,r);ANIM.push(t=>{r.rotation.z=t*(1.2+x*.2)})});return 1.3},
 solaire(g){for(let i=0;i<3;i++)for(let j=0;j<2;j++){const p=box(.9,.05,.6,0x1d3557,(i-1)*1,.55,j*.9-.45,g);p.rotation.x=-.5;box(.06,.5,.06,0x8d99ae,(i-1)*1,.25,j*.9-.45,g)}return 1.6},
 reseau(g){box(1.2,1.2,.9,0x8d99ae,0,.6,0,g);box(1.25,.08,.95,0x55606e,0,1.24,0,g);plane(g,canTxt(['⚡ POSTE'],'#ffd23f','#2a2238',256,64).m,.8,.22,0,.8,.46);for(let i=0;i<3;i++)cyl(.06,.06,.5,0xbfc8d6,-.35+i*.35,1.5,0,g,6);return 1},
 chateau(g,isl){if(isl){cyl(.6,.85,2.6,0xf4efe6,0,1.3,0,g,10);const r=new THREE.Mesh(new THREE.ConeGeometry(.75,.7,10),mat(0xb5543a));r.position.y=2.95;g.add(r);const s=new THREE.Group();s.position.set(0,2.4,.75);g.add(s);for(let i=0;i<4;i++){const b=box(.18,1.3,.03,0xfff6e6,0,0,0,s);b.geometry.translate(0,.65,0);b.rotation.z=i*Math.PI/2}ANIM.push(t=>{s.rotation.z=t*.8})}
   else{[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]].forEach(([a,b])=>cyl(.06,.06,2.6,0x8d99ae,a,1.3,b,g,6));cyl(.95,.95,1.2,0xe6dccb,0,3.1,0,g,14);const r=new THREE.Mesh(new THREE.ConeGeometry(1,.5,14),mat(0x3a86ff));r.position.y=3.95;g.add(r)}return 1.1},
 atelier(g){box(2,1.3,1.5,0xb5543a,0,.65,0,g);box(2.2,.1,1.7,0x55606e,0,1.35,0,g);const gr=new THREE.Mesh(new THREE.TorusGeometry(.3,.09,6,10),mat(0xffd23f));gr.position.set(0,1.75,.2);g.add(gr);ANIM.push(t=>{gr.rotation.z=t*.6});box(.6,.5,.4,0x8d99ae,.7,.25,.95,g);return 1.3},
 scierie(g,isl){box(2.4,1.3,1.6,isl?0x8a5a3b:0xb5543a,0,.65,0,g);const r=new THREE.Mesh(new THREE.CylinderGeometry(0,1.45,.7,4),mat(0x6b4a2b));r.position.y=1.65;r.rotation.y=Math.PI/4;r.scale.set(1.2,1,.8);g.add(r);
   for(let i=0;i<5;i++){const l=cyl(.15,.15,1.4,0x9c6644,-.5+(i%3)*.32,.18+Math.floor(i/3)*.27,1.3,g,10);l.rotation.z=Math.PI/2}box(.18,4.4,.18,0xffc83d,1.6,2.2,-.4,g);const jib=new THREE.Group();jib.position.set(1.6,4.4,-.4);g.add(jib);box(3,.14,.14,0xffc83d,-.9,0,0,jib);box(.02,1.4,.02,0x333333,-2,-.7,0,jib);box(.3,.2,.3,0x8d99ae,-2,-1.4,0,jib);ANIM.push(t=>{jib.rotation.y=Math.sin(t*.2)*1.1});return 1.8},
 port(g,isl){if(isl){for(let i=0;i<6;i++)box(1.2,.1,.5,0xb07a4a,0,.2,-i*.5+.8,g);const b=new THREE.Group();b.position.set(1.4,0,-1.2);g.add(b);box(2,.45,.75,0xffffff,0,.22,0,b);box(1.8,.1,.65,0x3a86ff,0,.47,0,b);cyl(.04,.04,2,0x6b4a2b,-.2,1.4,0,b,6);const sl=new THREE.Mesh(new THREE.PlaneGeometry(1,1.4),new THREE.MeshToonMaterial({color:0xfff6e6,gradientMap:grad,side:THREE.DoubleSide}));sl.position.set(.3,1.4,0);sl.rotation.y=Math.PI/2;b.add(sl);ANIM.push(t=>{b.position.y=Math.sin(t*1.4)*.06;b.rotation.z=Math.sin(t*1.1)*.04})}
   else{box(3,.3,1,0xd2c2a8,0,.15,0,g);[-.25,.25].forEach(z=>box(3.4,.05,.06,0x8d99ae,0,.03,z+1,g));const w=box(1.2,.8,.7,0x43aa8b,.6,.55,1,g);box(1.2,.8,.7,0xe4572e,-.8,.55,1,g)}return 1.8},
 serre(g){const gl=box(2.2,1.3,1.5,GLASS,0,.65,0,g,0,false);const r=new THREE.Mesh(new THREE.CylinderGeometry(.75,.75,2.2,3,1),GLASS);r.rotation.z=Math.PI/2;r.position.y=1.5;g.add(r);for(let i=0;i<3;i++)for(let j=0;j<4;j++)sph(.12,[0x5aa86a,0xff7a3d,0xe53935][i],-.75+j*.5,.2,-.4+i*.4,g);return 1.4},
 ferme(g){box(1.8,1.3,1.4,0xc0392b,0,.65,0,g);const r=new THREE.Mesh(new THREE.CylinderGeometry(.9,.9,1.9,3),mat(0xf4efe6));r.rotation.z=Math.PI/2;r.rotation.y=Math.PI/2;r.scale.set(1,1,.55);r.position.y=1.55;g.add(r);box(.6,.8,.05,0xf4efe6,0,.45,.72,g);
   for(let i=0;i<12;i++){const a=i/12*Math.PI*2;box(.06,.45,.06,0x8a5a3b,Math.sin(a)*1.6,.22,Math.cos(a)*1.2+1.9,g)}for(let i=0;i<2;i++){const hb=cyl(.22,.22,.35,0xe9c46a,.8+i*.5,.22,1.2,g,12);hb.rotation.z=Math.PI/2}return 1.9},
 halles(g){[[-1.3,-.8],[1.3,-.8],[-1.3,.8],[1.3,.8]].forEach(([a,b])=>cyl(.07,.07,1.9,0x8a5a3b,a,.95,b,g,6));box(3,.12,2,0x8a5a3b,0,1.95,0,g);[0xff7a3d,0x3a86ff,0x43aa8b].forEach((c,i)=>{box(.8,.7,.5,0xd2c2a8,-.9+i*.9,.35,0,g);box(.85,.05,.6,c,-.9+i*.9,1.05,.1,g).rotation.x=.3});return 1.8},
 camping(g,isl){const tent=(x,z,c)=>{const t=new THREE.Mesh(new THREE.ConeGeometry(.7,1,4),mat(c));t.position.set(x,.5,z);t.rotation.y=Math.PI/4;t.castShadow=true;g.add(t)};
   if(isl){const pa=[-1.2,0],pb=[1.2,0];[pa,pb].forEach(([x,z])=>palm(g,x,z,.7));const c=new THREE.QuadraticBezierCurve3(V(-1.1,1.1,0),V(0,.55,0),V(1.1,1.1,0));g.add(new THREE.Mesh(new THREE.TubeGeometry(c,16,.08,6),mat(0xff5d8f)));tent(0,1.4,0xffd23f)}
   else{tent(-.8,0,0xff7a3d);tent(.8,-.2,0x3a86ff);const f=new THREE.Mesh(new THREE.ConeGeometry(.16,.4,6),new THREE.MeshBasicMaterial({color:0xffa53d}));f.position.set(0,.25,1);g.add(f);ANIM.push(t=>{f.scale.y=1+Math.sin(t*9)*.2});glow(g,0,.4,1,2)}return 1.6},
 musique(g){cyl(1.3,1.35,.3,0xd2c2a8,0,.15,0,g,8);for(let i=0;i<8;i++){const a=i/8*Math.PI*2;cyl(.05,.05,1.8,0xf4efe6,Math.sin(a)*1.15,1.2,Math.cos(a)*1.15,g,6)}const r=new THREE.Mesh(new THREE.ConeGeometry(1.5,.8,8),mat(0x9b5de5));r.position.y=2.5;g.add(r);return 1.4},
 cinema(g){box(.12,2.4,.12,0x3a3550,-1.5,1.2,0,g);box(.12,2.4,.12,0x3a3550,1.5,1.2,0,g);const sc=new THREE.Mesh(new THREE.PlaneGeometry(2.9,1.6),new THREE.MeshBasicMaterial({map:texURL('img/logo.png')}));sc.position.set(0,1.6,.07);g.add(sc);ANIM.push(()=>{const k=.45+NIGHT*.55;sc.material.color.setRGB(k,k,k)});for(let i=0;i<3;i++){const ch=box(.5,.08,.9,[0xff7a3d,0x3a86ff,0xffd23f][i],-1+i,.3,1.6,g);ch.rotation.x=-.3}return 1.7},
 observatoire(g){cyl(.9,1,1.4,0xe6dccb,0,.7,0,g,14);const d=new THREE.Mesh(new THREE.SphereGeometry(.95,16,10,0,Math.PI*2,0,Math.PI/2),mat(0xbfc8d6));d.position.y=1.4;g.add(d);const tel=cyl(.12,.16,1.3,0x2a2238,.3,2.1,.2,g,8);tel.rotation.x=-.7;return 1.1},
 montgolfiere(g){box(.5,.4,.5,0x8a5a3b,0,.2,0,g);const b=new THREE.Group();g.add(b);const s=new THREE.Mesh(new THREE.SphereGeometry(1,16,12),new THREE.MeshToonMaterial({color:0xff5d8f,gradientMap:grad}));s.scale.y=1.2;s.position.y=3.6;b.add(s);const s2=new THREE.Mesh(new THREE.SphereGeometry(1.01,16,12,0,Math.PI/3),mat(0xffd23f));s2.scale.y=1.2;s2.position.y=3.6;b.add(s2);[-1,1].forEach(x=>box(.02,2.1,.02,0x6b4a2b,x*.22,1.45,0,b));ANIM.push(t=>{b.position.y=.15+Math.sin(t*.7)*.15});return .6},
};

/* ---------- le réseau d'énergie : poteaux, lignes qui scintillent, néons la nuit ---------- */
let NET=null;const lineTex=(()=>{const c=document.createElement('canvas');c.width=8;c.height=64;const x=c.getContext('2d'),gr=x.createLinearGradient(0,0,0,64);gr.addColorStop(0,'rgba(150,230,255,0)');gr.addColorStop(.5,'rgba(150,230,255,1)');gr.addColorStop(1,'rgba(150,230,255,0)');x.fillStyle=gr;x.fillRect(0,0,8,64);return new THREE.CanvasTexture(c)})();
const netOn=()=>VS.built.some(b=>b.type==='eolienne'||b.type==='solaire')&&VS.built.some(b=>b.type==='reseau');
function zoneOrder(){const n=k=>troValid().filter(t=>t.projet===k).length;return[...KEYS.filter(k=>k!=='DIV'&&ZONES[k]).sort((a,b)=>n(b)-n(a)),...['lounge','dorm','arch'].filter(k=>ZONES[k]),...(ZONES.DIV?['DIV']:[])]}
function netDraw(){if(NET){world.remove(NET.g);NET=null}if(!OUT||!netOn())return;const g=new THREE.Group();world.add(g);NET={g,mats:[],neon:[]};
  const rP=OUT.ring,N=Math.max(14,Math.round(2*Math.PI*rP/4.6)),pos=k=>V(Math.sin(k/N*Math.PI*2)*rP,0,Math.cos(k/N*Math.PI*2)*rP),idx=a=>((Math.round(a/(Math.PI*2)*N)%N)+N)%N;
  const src=VIL.plots.find(p=>(p.type==='eolienne'||p.type==='solaire')&&p.done);const s=src?idx(Math.atan2(src.p.x,src.p.z)):0;const mark=new Set([s]),segs=[];
  const zs=zoneOrder().slice(0,Math.max(0,VS.net||0));
  for(const k of zs){const z=ZONES[k];const t=idx(Math.atan2(z.center.x,z.center.z));let d=((t-s)%N+N)%N,dir=1;if(d>N/2){d=N-d;dir=-1}for(let i=0;i<d;i++){const a=(s+i*dir+N)%N,b=(s+(i+1)*dir+N)%N;mark.add(b);segs.push([pos(a),pos(b)])}
    const back=z.center.clone().setY(0);const L=back.length();const bp=back.multiplyScalar((L+(z.item.d||6)/2+.5)/L);segs.push([pos(t),bp]);mark.add('z'+k);poleAt(g,bp);neonZone(z)}
  if(src)segs.push([src.p.clone().add(V(0,0,0)),pos(s)]);[...mark].filter(m=>typeof m==='number').forEach(k=>poleAt(g,pos(k)));
  for(const[a,b]of segs)cableAt(g,a,b);buildNav()}
function poleAt(g,p){ob(g,'circ',p.x,p.z,.1);cyl(.05,.07,2.6,0x6b4a2b,p.x,1.3,p.z,g,8);const cb=box(.8,.06,.06,0x6b4a2b,p.x,2.45,p.z,g);cb.rotation.y=Math.atan2(p.x,p.z)+Math.PI/2}
function cableAt(g,a,b){const per=V(-(b.z-a.z),0,b.x-a.x).normalize().multiplyScalar(.35);[per,per.clone().negate()].forEach(o=>{const p1=a.clone().add(o).setY(2.45),p2=b.clone().add(o).setY(2.45),m=p1.clone().lerp(p2,.5);m.y-=.35;
  const mt=new THREE.MeshBasicMaterial({color:0x2a2238,transparent:true,opacity:1});g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(p1,m,p2),12,.014,4),mt));NET.mats.push({mt,ph:rnd()*6,k:'c'})});
  const len=a.distanceTo(b),gp=new THREE.Mesh(new THREE.PlaneGeometry(1.1,len),new THREE.MeshBasicMaterial({map:lineTex,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending}));gp.rotation.x=-Math.PI/2;gp.rotation.z=-Math.atan2(b.x-a.x,b.z-a.z);gp.position.copy(a.clone().lerp(b,.5)).setY(.05);g.add(gp);NET.mats.push({mt:gp.material,ph:rnd()*6,k:'g'})}
function neonZone(z){const isl=STYLE==='ile',w=z.item.w,d=z.item.d,y=isl?1.02:1.7,cols=isl?[0xffc46b]:[0x7ff6ff,0xff5df0];
  [[0,-d/2,w,.05,.05],[0,d/2,w,.05,.05],[-w/2,0,.05,.05,d],[w/2,0,.05,.05,d]].forEach(([x,zz,a,b,c],i)=>{const m=new THREE.MeshBasicMaterial({color:0x333344});const s=box(a,b,c,m,x,y,zz,z.g,0,false);NET.neon.push({m,c:new THREE.Color(cols[i%cols.length]),s});NET.g.userData.own=(NET.g.userData.own||[]).concat(s)});
  if(isl)for(let i=0;i<7;i++){const m=new THREE.MeshBasicMaterial({color:0x333344});const b=sph(.06,m,-w/2+i*w/6,y-.08,d/2+.02,z.g);b.castShadow=false;NET.neon.push({m,c:new THREE.Color([0xffc46b,0xff7a3d,0x7ff6ff][i%3]),s:b});NET.g.userData.own.push(b)}}
{const _nd=netDraw;netDraw=function(){if(NET&&NET.g.userData.own)NET.g.userData.own.forEach(o=>o.parent&&o.parent.remove(o));_nd()}}
function netTick(t){if(!NET)return;const n=NIGHT;for(const q of NET.mats){if(q.k==='c'){const f=.5+.5*Math.sin(t*3.1+q.ph)*Math.sin(t*1.7+q.ph*2);q.mt.color.setRGB(.16+n*(.35+.3*f),.13+n*(.6+.3*f),.22+n*(.7+.3*f))}else q.mt.opacity=n*(.055+.03*Math.sin(t*2.3+q.ph))}
  const dark=new THREE.Color(0x333344);for(const q of NET.neon)q.m.color.copy(dark).lerp(q.c,Math.min(1,n*1.25)*(q.c.getHex()===0xffc46b?.85+.15*Math.sin(t*4+q.s.id):1))}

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


/* ---------- les 5 styles visuels ---------- */
function styleSky(){const isl=STYLE==='ile';if(SV==='plan')SKY=[0x1d3c6e,0x0b1730];else if(SV==='verre')SKY=[0xeef2f7,0x1b2233];else if(SV==='papier')SKY=[0xf3ead8,0x2a2440];else if(SV==='cubes')SKY=[isl?0x8fd8ff:0x9fd3ff,0x141a3a]}
let svScan=0;
setInterval(()=>{if(!world||(SV!=='cubes'&&SV!=='plan'))return;let n=0;const lm=SV==='plan'?new THREE.LineBasicMaterial({color:0xdfeaff,transparent:true,opacity:.6}):null;
  scene.traverse(m=>{if(n>350||!m.isMesh||m.userData.sv===SV)return;m.userData.sv=SV;const g=m.geometry,pr=g&&g.parameters;if(!pr)return;
    if(SV==='cubes'){if(g.type==='SphereGeometry'&&pr.radius<2.5&&(pr.thetaLength||Math.PI)>=Math.PI-.01&&(pr.phiLength||7)>=6.2){m.geometry=new THREE.BoxGeometry(pr.radius*1.75,pr.radius*1.75,pr.radius*1.75);n++}
      else if(g.type==='CylinderGeometry'&&Math.max(pr.radiusTop,pr.radiusBottom)<1.6&&!pr.openEnded){const r=Math.max(pr.radiusTop,pr.radiusBottom)*1.7;m.geometry=new THREE.BoxGeometry(r,pr.height,r);n++}}
    else{if(m.material&&m.material.map&&m.material.isMeshBasicMaterial)return;if(g.boundingSphere==null)g.computeBoundingSphere();if(g.boundingSphere.radius>12||g.attributes.position.count>900)return;m.add(new THREE.LineSegments(new THREE.EdgesGeometry(g,28),lm));n++}})},600);
async function setStyle(k){if(!SVS.includes(k)||k===SV)return;SV=k;stopTour();buildWorld();openSettings();if(DB){try{await DB.doc('config/affichage').set({monde:MK,style:k,majLe:new Date().toISOString()})}catch(e){toast('Réglage non enregistré ('+(e&&e.code||'erreur')+').')}}}

{const _sel=select;select=function(id){C.tw=null;if(TRN&&!TRN.ids.includes(id))TRN=null;if(TRN)TRN.i=TRN.ids.indexOf(id);_sel(id);
  if(TRN&&sel===id){panel.insertAdjacentHTML('afterbegin',`<div class="tourh"><span class="tb">Tournée · ${TRN.i+1} sur ${TRN.ids.length}</span><button id="tPrev" aria-label="Précédente">←</button><button id="tLater">Plus tard</button><button id="tNext">Suivante →</button></div>`);
    $('tPrev').onclick=()=>tourGo(-1);$('tLater').onclick=()=>tourGo(0,true);$('tNext').onclick=()=>tourGo(1)}}}
{const _close=close;close=function(){TRN=null;_close()}}
{const _send=sendDecision;sendDecision=async function(a,type,choix,texte,extra){const t=TRN;await _send(a,type,choix,texte,extra);if(t&&['reponse','action'].includes(type)){TRN=t;setTimeout(()=>tourGo(0),350)}}}
{let sx=0,sy=0;panel.addEventListener('pointerdown',e=>{sx=e.clientX;sy=e.clientY},true);panel.addEventListener('pointerup',e=>{if(!TRN||/TEXTAREA|INPUT/.test(e.target.tagName))return;const dx=e.clientX-sx,dy=e.clientY-sy;if(Math.abs(dx)>80&&Math.abs(dy)<50){dx>0?tourGo(1):tourGo(0,true)}},true)}
function cycle(list,dir){if(!list.length){toast('Personne ne t\'attend.');return}let i=list.findIndex(a=>a.id===sel);i=i<0?(dir>0?0:list.length-1):(i+dir+list.length)%list.length;select(list[i].id)}
function openClaude(id){if(id)window.open('https://claude.ai/code/'+encodeURIComponent(id),'_blank','noopener')}
function follow2(id){FOL=id;if(id){const a=AG.find(x=>x.id===id);toast('La caméra suit « '+(a?a.s:'')+' ». Touche le monde pour arrêter.')}}
setInterval(()=>{if(FOL&&A.has(FOL)){const o=A.get(FOL);C.want.copy(o.ch.g.position);C.wd=Math.min(C.wd,12)}else FOL=null},120);
cv.addEventListener('pointerdown',e=>{FOL=null;clearTimeout(LPT);hideRadial();if(ptr.size!==1)return;const x=e.clientX,y=e.clientY;
  LPT=setTimeout(()=>{if(moved||ptr.size!==1)return;setRay({clientX:x,clientY:y});const h=ray.intersectObjects(picks,false)[0];const id=h&&h.object.userData.pick;if(id&&A.has(id)){moved=true;openRadial(id,x,y)}},520)});
cv.addEventListener('pointermove',()=>{if(moved)clearTimeout(LPT)});cv.addEventListener('pointerup',()=>clearTimeout(LPT));cv.addEventListener('pointercancel',()=>clearTimeout(LPT));
function hideRadial(){const r=$('radial');if(r&&!r.hidden){r.hidden=true;r.innerHTML=''}}
function openRadial(id,x,y){const a=AG.find(q=>q.id===id);if(!a)return;const r=$('radial'),sr=stage.getBoundingClientRect();
  const W=sr.width,H=sr.height,cx=Math.min(W-90,Math.max(90,x-sr.left)),cy=Math.min(H-110,Math.max(110,y-sr.top));r.style.left=cx+'px';r.style.top=cy+'px';
  const nat=a.st==='wait'&&a.k==='native';
  const it=[['rep','Répondre','✎',0,-96,1],['fol','Suivre','◎',92,-30],['open','Ouvrir dans Claude','↗',58,82],...(nat?[]:[['rng','Ranger','▣',-58,82]]),...(nat||a.an?[]:[['rel','Relais','⇄',-92,-30]])];
  r.innerHTML='<div class="ring"></div>'+it.map(([k,l,ic,dx,dy,p])=>`<button data-k="${k}" class="${p?'p':''}" style="left:${dx}px;top:${dy}px"><i>${ic}</i><span>${l}</span></button>`).join('');r.hidden=false;
  if(navigator.vibrate)try{navigator.vibrate(15)}catch(e){}
  r.querySelectorAll('button').forEach(b=>b.onclick=ev=>{ev.stopPropagation();hideRadial();const k=b.dataset.k;
    if(k==='rep'){select(id);setTimeout(()=>{const t=$('rtx');if(t&&!t.closest('details'))t.focus()},50)}else if(k==='fol'){select(id);follow2(id)}else if(k==='open')openClaude(id);else if(k==='rng')confirmView(a,'ranger');else if(k==='rel')confirmView(a,'relais')})}
addEventListener('pointerdown',e=>{const r=$('radial');if(r&&!r.hidden&&!r.contains(e.target)&&e.target!==cv)hideRadial()},true);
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
/* travelling : la caméra vient se placer face à toi */
function meView(){if(!me)return;stopTour();FOL=null;if(panel.classList.contains('on'))close();const p=me.g.position,r0=me.g.rotation.y,D=6.8*Math.cos(.24);
  const cost=y=>{const cx=p.x+Math.sin(y)*D,cz=p.z+Math.cos(y)*D,vx=cx-p.x,vz=cz-p.z,l2=vx*vx+vz*vz;let n=0;for(const o of A.values()){const q=o.ch.g.position,t=Math.max(0,Math.min(1,((q.x-p.x)*vx+(q.z-p.z)*vz)/l2));if(t>.08&&Math.hypot(p.x+vx*t-q.x,p.z+vz*t-q.z)<.75)n++}for(let k=.12;k<=1;k+=.08)if(blocked(p.x+vx*k,p.z+vz*k))n+=.4;return n};
  let ry=r0,bn=1e9;for(const o of [0,.6,-.6,1.1,-1.1,1.7,-1.7,2.4,-2.4,Math.PI]){const n=cost(r0+o);if(n<bn-.01){bn=n;ry=r0+o}if(n===0)break}
  me.g.rotation.y=ry;const dy=((ry-C.yaw+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;
  C.tw={t0:performance.now(),dur:Math.min(2600,1400+C.dist*12),track:true,from:{f:C.focus.clone(),d:C.dist,y:C.yaw,p:C.pitch},to:{f:V(p.x,0,p.z),d:6.8,y:C.yaw+dy,p:.24}}}
{const _st=stopTour;stopTour=function(){C.tw=null;_st()}}
{const hdr=document.querySelector('.top');new ResizeObserver(()=>document.documentElement.style.setProperty('--hh',hdr.offsetHeight+'px')).observe(hdr)}
const go=()=>{buildWorld();$('load').remove();feed('Bienvenue dans ton openspace.');tick();live()};
Promise.race([document.fonts?document.fonts.ready:Promise.resolve(),new Promise(r=>setTimeout(r,1500))]).then(go);
}
}
