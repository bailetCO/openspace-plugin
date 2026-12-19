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
