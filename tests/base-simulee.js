// Base en mémoire qui imite claude.use('db') pour les tests.
(function(){const S=new Map(),L=new Set();const snap=(p)=>({id:p.split('/').pop(),exists:S.has(p),data:()=>S.has(p)?JSON.parse(JSON.stringify(S.get(p))):undefined,metadata:{fromCache:false}});
 const fire=()=>setTimeout(()=>L.forEach(f=>f()),0);
 const coll=(c,lim)=>({orderBy(){return coll(c,lim)},limit(n){return coll(c,n)},where(){return coll(c,lim)},
   get:async()=>({docs:[...S.keys()].filter(p=>p.startsWith(c+'/')&&p.split('/').length===c.split('/').length+1).slice(0,lim||1e9).map(snap)}),
   onSnapshot(f){const run=()=>this.get().then(f);L.add(run);run();return()=>L.delete(run)},
   add:async d=>{const id='a'+Math.random().toString(36).slice(2,9);S.set(c+'/'+id,d);fire();return{id}}});
 const doc=p=>({get:async()=>snap(p),set:async d=>{S.set(p,JSON.parse(JSON.stringify(d)));fire()},update:async d=>{S.set(p,Object.assign({},S.get(p)||{},d));fire()},delete:async()=>{S.delete(p);fire()},
   onSnapshot(f){const run=()=>f(snap(p));L.add(run);run();return()=>L.delete(run)}});
 window.__MOCK={S,doc,collection:coll};window.claude={use:async n=>n==='db'?{doc,collection:coll}:null};})();
