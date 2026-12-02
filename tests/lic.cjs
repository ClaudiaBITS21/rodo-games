// Licencia: el aviso de código abierto y el enlace a games.rodo.es están al pie de los juegos y de los rompecabezas.
const { chromium } = require(process.env.PLAYWRIGHT||'/opt/node22/lib/node_modules/playwright'); const fs=require('fs');
let fails=0; const ok=(c,m)=>{ console.log((c?'ok  ':'FAIL')+' '+m); if(!c) fails++; };
(async()=>{
  const lic=fs.readFileSync('../LICENSE','utf8'), nt=fs.readFileSync('../NOTICE.md','utf8');
  ok(/GNU AFFERO GENERAL PUBLIC LICENSE\s+Version 3/.test(lic),'LICENSE es la AGPL-3.0');
  ok(nt.includes('https://games.rodo.es')&&nt.includes('7(b)'),'NOTICE.md pide el crédito con enlace a games.rodo.es');
  const br=await chromium.launch(); const P=await (await br.newContext()).newPage();
  P.on('pageerror',e=>console.log('pageerror',e.message));
  for(const u of ['/','/rompecabezas.html']){
    await P.goto('http://localhost:5055'+u); await P.waitForTimeout(2500);
    ok(await P.isVisible('#osNote'),u+': se ve el aviso: '+(await P.textContent('#osNote')).trim());
    ok((await P.textContent('#osTxt')).includes('código abierto (AGPL-3.0)'),u+': dice que es código abierto');
    ok(await P.locator('#osNote a[href="https://games.rodo.es"]').isVisible(),u+': enlace a games.rodo.es');
    ok(await P.locator('#osNote a[href="https://github.com/ClaudiaBITS21/rodo-games"]').isVisible(),u+': enlace al código');
    await P.click('.lang button[data-lang="en"]'); await P.waitForTimeout(600);
    ok((await P.textContent('#osTxt')).includes('open source (AGPL-3.0)'),u+': en inglés');
    await P.click('.lang button[data-lang="es"]'); await P.waitForTimeout(300);
  }
  await br.close(); console.log(fails?`${fails} fallas`:'TODO OK'); process.exit(fails?1:0);
})();
