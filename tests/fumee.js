// Test de fumée : la page se charge et chaque grand écran s'ouvre sans erreur.
// Lancer : npm i playwright && npx playwright install chromium && node tests/fumee.js
// Hors ligne : THREE_LOCAL=/chemin/vers/three.min.js node tests/fumee.js
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const RACINE = path.resolve(__dirname, '..', 'page');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.jpg': 'image/jpeg', '.md': 'text/markdown' };
const srv = http.createServer((q, r) => { const f = path.join(RACINE, decodeURIComponent(q.url.split('?')[0].split('#')[0]) === '/' ? 'index.html' : decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(RACINE) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
(async () => {
  await new Promise(ok => srv.listen(0, '127.0.0.1', ok)); const url = `http://127.0.0.1:${srv.address().port}/index.html`;
  const b = await chromium.launch(), erreurs = [];
  const base = fs.readFileSync(path.join(__dirname, 'base-simulee.js'), 'utf8');
  for (const [w, h, avecBase, langue] of [[1280, 800, false], [390, 844, false], [1280, 800, true], [1280, 800, true, 'en-US']]) {
    const p = await b.newPage({ viewport: { width: w, height: h }, locale: langue || 'fr-FR' }); p.on('pageerror', e => erreurs.push(`${w}px${avecBase ? ' (base simulée)' : ''} : ${e.message}`));
    if (avecBase) await p.addInitScript(base + `;setTimeout(async()=>{const M=window.__MOCK;await M.doc('config/salles').set({salles:[{id:'BTQ',nom:'Boutique',couleur:'#e4572e'},{id:'POD',nom:'Podcast',couleur:'#9b5de5',surveille:false}],majLe:'2026-01-01'});await M.doc('config/villages').set({villages:[{id:'v1',nom:'Travail',theme:'travail',carte:'techno',style:'toon',groupes:['BTQ']}]});await M.doc('etat/courant').set({maj:new Date().toISOString(),routine:'r',salles:[{id:'BTQ',nom:'Boutique',couleur:'#e4572e'},{id:'POD',nom:'Podcast',couleur:'#9b5de5'}],sessions:[{id:'s1',titre:'Boutique · Panier',court:'Panier',salle:'BTQ',statut:'wait',question:'On publie ?',majLe:new Date().toISOString()},{id:'s2',titre:'Podcast · Épisode',court:'Épisode',salle:'POD',statut:'work',majLe:new Date().toISOString()}]});await M.doc('oeuvres/o1').set({titre:'Teaser',type:'video',lien:'https://claude.ai/artifact/x',groupe:'POD',majLe:new Date().toISOString()})},50);`);
    if (process.env.THREE_LOCAL) await p.route('**/three.min.js', r => r.fulfill({ path: process.env.THREE_LOCAL }));
    await p.goto(url); await p.waitForTimeout(5000);
    const etapes = [['Suivi', () => document.getElementById('qL') ? document.getElementById('qL').click() : document.getElementById('lst').click()], ['Réglages', () => __os.openSettings()], ['Mes groupes', () => __os.openGroups()], ['Salle du Conseil', () => __os.openConseil()], ['Village Travail', () => __os.vilGo('v1')], ['Retour à Tout', () => __os.vilGo('tout')], ['Carte du monde', () => __os.openWorld()], ['Galerie', () => __os.openGalerie()], ['Publications', () => __os.openPub()], ['Musée', () => __os.vilGo('musee')], ['Retour à Tout', () => __os.vilGo('tout')]];
    for (const [nom, f] of etapes) { try { await p.evaluate(f); } catch (e) { erreurs.push(`${w}px · ${nom} : ${e.message}`); } await p.waitForTimeout(2500); }
    if (langue) { await p.evaluate(() => __os.openSettings()); await p.waitForTimeout(800); const t = await p.evaluate(() => document.getElementById('panel').innerText); if (!/Steward powers/.test(t) || /Pouvoirs du régisseur/.test(t)) erreurs.push('anglais : Réglages pas traduits'); }
    await p.close();
  }
  await b.close(); srv.close();
  if (erreurs.length) { console.log('Échec :\n' + erreurs.join('\n')); process.exit(1); }
  console.log('Tous les écrans s’ouvrent sans erreur.');
})();
