/* ---------- langue de l'interface : français ou anglais ---------- */
// Le contenu des discussions (titres, résumés, questions) n'est jamais traduit : seulement l'interface.
let LANG=(navigator.language||'fr').toLowerCase().startsWith('fr')?'fr':'en';
{const q=(location.hash+'&'+location.search).match(/[#&?]lang=(fr|en)\b/);if(q)LANG=q[1]}
const EN=new Map(),ENPAT=[];   // remplis par 02-dictionnaire-en.js
const TR_SKIP=new Set(['SCRIPT','STYLE','CANVAS','TEXTAREA','INPUT','SELECT','CODE','PRE']);
function LOC(){return LANG==='fr'?'fr-FR':'en-GB'}
function trRep(k,re,f,m){if(typeof f==='function')return f(...m);return f.replace(/\$(\$|\d)/g,(x,i)=>{if(i==='$')return'$';const g=m[+i]||'';const d=EN.get(trKey(g));return d!=null?d:g})}
function trKey(s){return s.replace(/\s+/g,' ').trim()}
function tr(s){if(LANG==='fr'||s==null)return s;const str=String(s),k=trKey(str);if(!k)return str;const d=EN.get(k);if(d!=null)return str.replace(k,d).replace(/\s+/g,(m,i,all)=>m);for(const [re,f] of ENPAT){const m=k.match(re);if(m)return trRep(k,re,f,m)}return str}
function trText(node){const fr=node.__fr!=null?node.__fr:node.nodeValue;if(node.__fr==null){if(!/[A-Za-zÀ-ÿ]/.test(fr))return;node.__fr=fr}const v=LANG==='fr'?node.__fr:trExact(node.__fr);if(node.nodeValue!==v){node.__trSet=1;node.nodeValue=v}}
function trExact(fr){const k=trKey(fr);if(!k)return fr;const lead=fr.match(/^\s*/)[0],tail=fr.match(/\s*$/)[0];const d=EN.get(k);if(d!=null)return lead+d+tail;for(const [re,f] of ENPAT){const m=k.match(re);if(m)return lead+trRep(k,re,f,m)+tail}const h=k.match(/^(\d{1,2}:\d\d) · ([\s\S]+)$/);if(h){const r=trExact(h[2]);if(r!==h[2])return lead+h[1]+' · '+r+tail}return fr}
const TR_ATTR=['placeholder','aria-label','title'];
function trEl(el){for(const a of TR_ATTR){if(!el.hasAttribute||!el.hasAttribute(a))continue;const key='__fr_'+a;if(el[key]==null)el[key]=el.getAttribute(a);const v=LANG==='fr'?el[key]:trExact(el[key]);if(el.getAttribute(a)!==v)el.setAttribute(a,v)}}
function trTree(root){if(!root)return;if(root.nodeType===3){if(!(root.parentNode&&TR_SKIP.has(root.parentNode.nodeName)))trText(root);return}if(root.nodeType!==1||TR_SKIP.has(root.nodeName)&&root.nodeName!=='INPUT'&&root.nodeName!=='TEXTAREA'){if(root.nodeType===1)trEl(root);return}
  trEl(root);const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT);let n;while((n=w.nextNode())){if(n.nodeType===3){if(!(n.parentNode&&TR_SKIP.has(n.parentNode.nodeName)))trText(n)}else trEl(n)}}
const TR_OBS=new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData'){const n=m.target;if(n.__trSet){n.__trSet=0;continue}n.__fr=null;trText(n)}else if(m.type==='attributes'){const el=m.target,a=m.attributeName,key='__fr_'+a;const cur=el.getAttribute(a);if(LANG!=='fr'&&cur!==trExact(el[key]||''))el[key]=cur;trEl(el)}else m.addedNodes.forEach(trTree)}});
function trStart(){document.documentElement.lang=LANG;TR_OBS.disconnect();trTree(document.body);TR_OBS.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:TR_ATTR});document.title=LANG==='fr'?(document.title.__fr||document.title):document.title}
setTimeout(trStart,0);
async function setLangue(l){if(!['fr','en'].includes(l)||l===LANG)return;LANG=l;trStart();try{if(world)buildWorld()}catch(e){}try{counts()}catch(e){}try{if(panel.classList.contains('on'))openSettings()}catch(e){}if(DB){try{await DB.doc('config/langue').set({langue:l,majLe:new Date().toISOString()})}catch(e){}}}
