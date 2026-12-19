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

