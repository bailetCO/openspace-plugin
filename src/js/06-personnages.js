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


