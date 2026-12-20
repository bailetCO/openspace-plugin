const $=i=>document.getElementById(i);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/*DATA*/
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
const hhmm=t=>new Date(t).toLocaleTimeString(LOC(),{hour:'2-digit',minute:'2-digit'});
const since=t=>{const m=Math.max(1,Math.round((Date.now()-t)/60000));return m<60?m+' min':m<2880?Math.round(m/60)+' h':Math.round(m/1440)+' j'};
const hash=s=>{let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))|0;return Math.abs(h)};
const WORLDS={campus:{nom:'Campus',sous:'Bâtiments vitrés autour d\'une grande place'},ile:{nom:'Île',sous:'Village de bois, feu de camp et phare'}};
const ORDER=['campus','ile'];let MK=ORDER.includes(location.hash.slice(1))?location.hash.slice(1):'campus';

if(!window.THREE){$('load').textContent='La bibliothèque 3D n\'a pas pu se charger.'}
else{
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const cv=$('cv'),ov=$('ov'),stage=$('stage');
const OS_VERSION='1.4.0';const EDITION='gratuit';   // 'pro' ou 'gratuit' : fixé par la construction du pack
const PHONE=matchMedia('(pointer:coarse)').matches||innerWidth<700;let QUAL=PHONE?'eco':'std';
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
function sign(text,bg,fg,w){text=tr(text);const c=document.createElement('canvas');c.width=512;c.height=128;const g=c.getContext('2d');g.fillStyle=bg;rr(g,6,6,500,116,30);g.fill();g.lineWidth=8;g.strokeStyle='rgba(42,34,56,.85)';g.stroke();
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

