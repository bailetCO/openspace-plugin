/* ---------- commandes rapides : tournée, appui long, clavier, palette (étape 6) ---------- */
let TRN=null,FOL=null,GCH=0,VI=0,LPT=0;
const tourIds=()=>[...queueList(),...KEYS.flatMap(k=>todoList(k))].map(a=>a.id);
function startTournee(){const ids=tourIds();if(!ids.length){toast('Personne ne t\'attend : la tournée est vide.');return}TRN={ids,i:0};select(ids[0])}
function tourGo(d,later){if(!TRN)return;const fresh=tourIds(),cur=TRN.ids[TRN.i];TRN.ids=TRN.ids.filter(id=>fresh.includes(id)).concat(fresh.filter(id=>!TRN.ids.includes(id)));
  if(!TRN.ids.length){TRN=null;close();toast('Tournée finie : plus personne ne t\'attend.');return}
  let i=TRN.ids.indexOf(cur);if(later&&i>=0){TRN.ids.splice(i,1);TRN.ids.push(cur);d=0}if(i<0){i=Math.min(TRN.i,TRN.ids.length-1);d=0}
  TRN.i=((later?i:i+d)%TRN.ids.length+TRN.ids.length)%TRN.ids.length;select(TRN.ids[TRN.i])}
{const _v=view;view=function(i,sn){C.tw=null;_v(i,sn)}}

