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


