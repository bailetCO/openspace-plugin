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

