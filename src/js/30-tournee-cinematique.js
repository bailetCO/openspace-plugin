/* tournée cinématique pendant l'absence */
function cineShots(){const R=PLAZA?PLAZA.R:12,y0=C.yaw,sh=[{f:V(0,0,0),d:R*1.15,y:y0+.9,p:.32,dur:5200}];
  const pl=VIL.plots.find(p=>!p.done&&VS.prog[p.i]!=null)||VIL.plots.find(p=>p.done);if(pl){const a=Math.atan2(pl.p.x,pl.p.z);sh.push({f:pl.p.clone(),d:6.5,y:a+.4,p:.2,dur:4200},{f:pl.p.clone(),d:6,y:a+1.7,p:.3,dur:5200})}
  if(VIL.site){const a=Math.atan2(-VIL.site.p.x,-VIL.site.p.z);sh.push({f:VIL.site.p.clone(),d:7.5,y:a+.3,p:.25,dur:4600})}
  const k=KEYS.filter(k=>ZONES[k]);if(k.length){const z=ZONES[k[Math.floor(rnd()*k.length)]];sh.push({f:z.center.clone(),d:15,y:Math.atan2(z.center.x,z.center.z)+.5,p:.5,dur:5200})}
  sh.push({f:V(0,0,0),d:R*2.4,y:y0+Math.PI*1.2,p:.62,dur:6000});return sh}
setInterval(()=>{if(!IDLE||!world){CINE=null;return}if(!CINE&&Date.now()-idleAt>25000&&Date.now()-cineAt>240000&&!panel.classList.contains('on')){CINE=cineShots();cineAt=Date.now()}
  if(CINE&&!C.tw){const s=CINE.shift();if(!s){CINE=null;return}const dy=((s.y-C.yaw+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;C.tw={t0:performance.now(),dur:s.dur,from:{f:C.focus.clone(),d:C.dist,y:C.yaw,p:C.pitch},to:{f:s.f,d:s.d,y:C.yaw+dy,p:s.p}}}},200);

