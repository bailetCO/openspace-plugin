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

