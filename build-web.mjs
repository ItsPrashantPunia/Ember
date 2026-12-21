import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const read = name => readFileSync('web/'+name,'utf8');
for (const preview of [true,false]) {
  const parts = {
    font:readFileSync('web/Manrope.ttf').toString('base64'),
    license:read('Manrope-OFL.txt').replace(/--/g,'—'),
    panel:preview?'<aside id="demo" aria-label="Preview controls"></aside>':'',
    style:read('style.css')+read('sheets.css')+read('milestones.css')+(preview?read('demo.css'):''),
    rules:read('rules.js'), flame:read('flame.js'), icons:read('icons.js'),
    demo:preview?read('demo.js'):'const sample=false;', app:read('app.js')
  };
  const result = read('index.html').replace(/\{\{(\w+)\}\}/g,(_,key)=>parts[key]);
  const path = preview?'build/preview.html':'app/src/main/assets/index.html';
  mkdirSync(path.slice(0,path.lastIndexOf('/')),{recursive:true});
  writeFileSync(path,result);
}
