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

