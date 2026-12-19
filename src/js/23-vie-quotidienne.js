/* vie : café, ping-pong, pêche, réunions */
let lastLife=0,PONG=null;
function freeFor(o){return(o.a.st==='work'||(o.a.st==='sleep'&&o.a.ctx<70))&&!o.path.length&&!(o.act&&o.act.until>clock)}
function life(){vilAssign();const all=[...A.values()];
  const L=ZONES.lounge;if(!L)return;const cand=all.filter(freeFor);
  if(cand.length&&rnd()<.3&&L.slots.coffee.length){const o=cand[Math.floor(rnd()*cand.length)],s=L.slots.coffee[Math.floor(rnd()*L.slots.coffee.length)];o.act={kind:'coffee',zone:L,spot:s,until:clock+11};feed(`« ${o.a.s} » ${STYLE==='ile'?'va boire un jus au stand':'part prendre un café'}.`)}
  if(L.slots.pong&&!PONG&&rnd()<.4){const pl=all.filter(o=>freeFor(o)&&o.a.st==='sleep').slice(0,2);if(pl.length===2){PONG={pl,until:clock+22};pl.forEach((o,i)=>o.act={kind:'pong',zone:L,spot:L.slots.pong[i],until:clock+22});feed(`Partie de ping-pong : « ${pl[0].a.s} » contre « ${pl[1].a.s} ».`)}}
  if(ZONES.dock&&rnd()<.3){const f=all.filter(o=>freeFor(o)&&o.a.st==='sleep');if(f.length){const o=f[0],used=all.filter(x=>x.act&&x.act.kind==='fish'&&x.act.until>clock).length;if(used<4){o.act={kind:'fish',zone:ZONES.dock,spot:ZONES.dock.slots.fish[used],until:clock+20};feed(`« ${o.a.s} » part pêcher au ponton.`)}}}
  KEYS.forEach(k=>{const w=all.filter(o=>o.a.r===k&&o.a.st==='work'&&freeFor(o));if(w.length>=2&&rnd()<.12){const z=ZONES[k];w.slice(0,5).forEach((o,i)=>o.act={kind:'meet',zone:z,spot:z.slots.meet[i],until:clock+12});feed(`Réunion debout chez ${RN[k]} (${Math.min(5,w.length)} agents).`)}});
  if(clock-lastRace>35&&rnd()<.18){const ks=KEYS.filter(k=>ZONES[k]&&todoList(k).length>=2);if(ks.length)startRace(ks[Math.floor(rnd()*ks.length)])}
  for(const o of all){if(o.act&&o.act.until<=clock)o.act=null}if(PONG&&PONG.until<=clock)PONG=null;sync()}

