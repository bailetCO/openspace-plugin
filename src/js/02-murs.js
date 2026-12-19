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

