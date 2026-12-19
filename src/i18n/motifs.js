// motifs écrits à la main (fonctions), après ceux du dictionnaire
ENPAT.push([/^([★🏛🏘]) ([\s\S]+) ▾$/u,(m,a,b)=>a+' '+(EN.get(b)||b)+' ▾']);
ENPAT.push([/^([\s\S]*?) ← ([\s\S]*?) \(de ([\s\S]+)\)$/,'$1 ← $2 (from $3)']);
ENPAT.push([/^« ([\s\S]+?) » ([^«»]+?)\.$/,(m,a,b)=>{const d=EN.get(b);return d!=null?'“'+a+'” '+d+'.':m}]);
ENPAT.push([/^(\p{Extended_Pictographic}\uFE0F?) ([\s\S]+)$/u,(m,a,b)=>{const d=EN.get(b);return d!=null?a+' '+d:m}]);
ENPAT.push([/^([^·]{1,40}) · ([^·]{1,40})$/,(m,a,b)=>{const d=EN.get(b);return d!=null?(EN.get(a)||a)+' · '+d:m}]);
