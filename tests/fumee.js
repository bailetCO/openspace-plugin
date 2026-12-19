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
  for (const [w, h] of [[1280, 800], [390, 844]]) {
    const p = await b.newPage({ viewport: { width: w, height: h } }); p.on('pageerror', e => erreurs.push(`${w}px : ${e.message}`));
    if (process.env.THREE_LOCAL) await p.route('**/three.min.js', r => r.fulfill({ path: process.env.THREE_LOCAL }));
    await p.goto(url); await p.waitForTimeout(5000);
    const etapes = [['Suivi', () => document.getElementById('qL') ? document.getElementById('qL').click() : document.getElementById('lst').click()], ['Réglages', () => __os.openSettings()], ['Mes groupes', () => __os.openGroups()], ['Salle du Conseil', () => __os.openConseil()], ['Carte du monde', () => __os.openWorld()], ['Galerie', () => __os.openGalerie()], ['Musée', () => __os.vilGo('musee')], ['Retour à Tout', () => __os.vilGo('tout')]];
    for (const [nom, f] of etapes) { try { await p.evaluate(f); } catch (e) { erreurs.push(`${w}px · ${nom} : ${e.message}`); } await p.waitForTimeout(2500); }
    await p.close();
  }
  await b.close(); srv.close();
  if (erreurs.length) { console.log('Échec :\n' + erreurs.join('\n')); process.exit(1); }
  console.log('Tous les écrans s’ouvrent sans erreur.');
})();
