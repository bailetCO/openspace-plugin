/* ---------- moteur de vie ---------- */
let A=new Map(),me=null,meAt=true,sel=null,hov=null,picks=[],REG=null,clock=0,NIGHT=0,LIGHT='heure réelle';
const todoList=r=>AG.filter(x=>x.r===r&&x.st==='todo').sort((a,b)=>a.tAt-b.tAt);
const queueList=()=>AG.filter(x=>x.st==='wait').sort((a,b)=>a.qAt-b.qAt);
function rangeList(){return[...DECS.values()].filter(x=>x.type==='ranger'&&(x.statut==='en-attente'||x.statut==='en-cours'))}
function desired(o){const a=o.a;
  {const vj=VIL.jobs.get(a.id);if(vj&&a.st!=='wait'&&(vj.kind==='meet'||(a.st!=='todo'&&a.st!=='work')))return{zone:ZONES.plaza,spot:{p:vj.p,r:vj.r,pose:vj.pose},num:0}}
  {const dc=DECS.get(a.id);if(dc&&dc.type==='ranger'&&(dc.statut==='en-attente'||dc.statut==='en-cours')&&ZONES.arch){const z=ZONES.arch,ry=z.ry||0,base=z.door?z.door.out:z.center.clone().multiplyScalar(.8),k=Math.max(0,rangeList().findIndex(x=>x.session===a.id));
    const off=V(((k%3)-1)*.95,0,Math.floor(k/3)*.95).applyAxisAngle(V(0,1,0),ry);return{zone:z,spot:{p:base.clone().add(off),r:ry+Math.PI,pose:'paper'},num:0}}}
  if(o.act&&o.act.until>clock&&(a.st==='work'||(a.st==='sleep'&&a.ctx<70)))return{zone:o.act.zone,spot:o.act.spot,act:o.act.kind};
  if(a.st==='wait'){if(meAt){const i=queueList().indexOf(a);return{zone:ZONES.plaza,spot:PLAZA.queue(i),num:i+1}}
    const z=ZONES[a.r],l=queueList().filter(x=>x.r===a.r);return{zone:z,spot:z.slots.board[l.indexOf(a)%z.slots.board.length]}}
  if(a.st==='todo'){const l=todoList(a.r),i=l.indexOf(a),z=ZONES[a.r];if(i===0)return{zone:ZONES[a.r+'_out'],spot:z.ext.stand,num:1};return{zone:ZONES[a.r+'_out'],wander:true,num:i+1}}
  if(a.st==='sleep'&&a.an&&ZONES[a.r]&&ZONES[a.r].ext&&ZONES[a.r].ext.pads.length){const pd=ZONES[a.r].ext.pads,l=AG.filter(x=>x.st==='sleep'&&x.an&&x.r===a.r);return{zone:ZONES[a.r+'_out'],spot:{...pd[l.indexOf(a)%pd.length],pose:'stand'}}}
  if(a.st==='sleep'){const old=a.ctx>=70,z=ZONES[old?'dorm':'lounge'],k=old?'lie':'sit';const l=AG.filter(x=>x.st==='sleep'&&(x.ctx>=70)===old);return{zone:z,spot:z.slots[k][l.indexOf(a)%z.slots[k].length]}}
  const z=ZONES[a.r],l=AG.filter(x=>x.r===a.r),s=z.slots.desk[l.indexOf(a)%z.slots.desk.length];return{zone:z,spot:{...s,pose:a.st==='review'?'paper':'type'}}}
function route(o,tz,dest){o.path=findPath(o.ch.g.position,dest);o.final=dest.clone();o.zone=tz;o.lastL=undefined}
function releaseChat(o){if(o.chatAt){const e=ZONES[o.a.r].ext;e.busy[o.chatAt.i]=null;o.chatAt=null;o.chatUntil=0}}
function sync(){for(const o of A.values()){if(o.race){o.num=todoList(o.a.r).indexOf(o.a)+1;continue}const d=desired(o);if(!d)continue;o.num=d.num||0;
    const key=d.wander?'w|'+d.zone.id:d.zone.id+'|'+d.spot.p.x.toFixed(2)+'|'+d.spot.p.z.toFixed(2)+'|'+(d.spot.h||0);
    if(o.key===key)continue;o.key=key;releaseChat(o);
    if(d.wander){const lp=ZONES[o.a.r].ext.loop;let bi=0,bd=1e9;lp.forEach((p,i)=>{const dd=p.distanceTo(o.ch.g.position);if(dd<bd){bd=dd;bi=i}});o.mode='wander';o.li=bi;route(o,d.zone,lp[bi]);o.target=null}
    else{o.mode=null;o.target=d;route(o,d.zone,d.spot.p)}}
  KEYS.forEach(k=>{const z=ZONES[k];if(!z||!z.item.todoBoard)return;const tb=z.item.todoBoard,n=todoList(k).length;if(tb.userData.n===n)return;tb.userData.n=n;while(tb.children.length)tb.remove(tb.children[0]);for(let i=0;i<Math.min(n,10);i++)box(.32,.32,.02,[0xffd23f,0xffe680,0xffc93d][i%3],-.8+(i%5)*.4,1.78-Math.floor(i/5)*.42,.09,tb,0,false)});
  for(const o of A.values()){const st=o.a.st;o.tag.className='tag s-'+st+(o.a.id===sel?' sel':'')+(isRec(o.a)&&!o.a.an?' rec':'')+(o.a.an?' an':'')+(o.a.pnj?' pnj':'');o.bd.textContent=(st==='wait'||st==='todo')&&o.num?String(o.num):SYM[st]}
  drawScreen()}
function spawn(a){const ch=mkChar(COL[a.r]??0x8d99ae,a.ctx,{crown:descLive(a.id)>0&&!HAT.has(a.id),hat:HAT.has(a.id),seed:hash(a.id),bot:a.an});scene.add(ch.g);
  const tag=document.createElement('div');tag.className='tag';tag.innerHTML=`<div class="bub"></div><div class="bd"></div><img class="rc" src="img/recrue.png" alt="" aria-hidden="true"><div class="nm">${esc(a.s)}</div>`;ov.appendChild(tag);
  const hit=new THREE.Mesh(new THREE.BoxGeometry(1,1.9,1),new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));hit.position.y=.95;hit.userData.pick=a.id;ch.g.add(hit);picks.push(hit);
  const o={a,ch,tag,bd:tag.children[1],bub:tag.firstChild,path:[],pose:'stand',ph:rnd()*9,zone:null,key:null};A.set(a.id,o);
  const d=desired(o);if(d){const p=d.wander?ZONES[a.r].ext.loop[hash(a.id)%4]:d.spot.p;ch.g.position.copy(p);ch.g.rotation.y=d.wander?0:d.spot.r;o.zone=d.zone;o.pose=d.wander?'jog':d.spot.pose;
    if(d.wander){o.mode='wander';o.li=hash(a.id)%4}else o.target=d;o.key=d.wander?'w|'+d.zone.id:d.zone.id+'|'+d.spot.p.x.toFixed(2)+'|'+d.spot.p.z.toFixed(2)+'|'+(d.spot.h||0)}return o}
function drawScreen(){if(!SCREEN)return;const g=SCREEN.c.getContext('2d'),W=512,H=256;g.fillStyle='#14182b';g.fillRect(0,0,W,H);g.fillStyle='#ff7a3d';g.font='800 44px Nunito, sans-serif';
  const q=queueList().length,t=AG.filter(a=>a.st==='todo').length,w=AG.filter(a=>a.st==='work').length;g.fillText(q+' en file',28,70);g.fillStyle='#ffd23f';g.fillText(t+' à faire',28,140);g.fillStyle='#7fe3ff';g.fillText(w+' au travail',28,210);
  g.fillStyle='rgba(255,255,255,.5)';g.font='600 28px Nunito, sans-serif';g.fillText(hhmm(Date.now()),W-110,46);SCREEN.t.needsUpdate=true}

