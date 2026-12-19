/* placement */
function place(item,x,z,ry,id){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;world.add(g);item.draw(g);g.updateMatrixWorld(true);
  const tw=p=>({p:V(p.x,0,p.z).applyMatrix4(g.matrixWorld),r:(p.r||0)+ry,pose:p.pose,h:p.h});
  const S={},sl=item.slots();for(const k in sl)S[k]=sl[k].map(tw);
  const door=item.open?null:{in:tw({x:0,z:item.d/2-.9}).p,out:tw({x:0,z:item.d/2+1.4}).p};
  const zn={id,kind:item.kind,proj:item.proj,g,item,slots:S,door,center:tw({x:0,z:0}).p,ry};
  if(item.ext){const e=item.ext();const st=tw(e.stand);zn.ext={pads:(e.pads||[]).map(tw),stand:st,chat:e.chat.map(c=>{const q=tw(c);q.r=Math.atan2(st.p.x-q.p.x,st.p.z-q.p.z);q.pose='chat';return q}),loop:e.loop.map(q=>tw(q).p),board:tw(e.board).p,busy:[null,null]};
    ZONES[id+'_out']={id:id+'_out',door:null,center:st.p,owner:id}}
  ZONES[id]=zn;return zn}

