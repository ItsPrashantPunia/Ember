const fs=require('fs'), path=require('path');
const sharp=require('sharp'); // optional, pre-rendered resources are committed
process.chdir(__dirname);
const source=fs.readFileSync('web/flame.js','utf8');
const flame=Function(source+'\nreturn flame;')();
const out='app/src/main/res/drawable-nodpi';
fs.mkdirSync(out,{recursive:true});
(async()=>{
  for(let i=0;i<=6;i++) {
    const svg=flame(i===6,'icon',i===6?0:i).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="206" height="214" ');
    await sharp(Buffer.from(svg)).png().toFile(path.join(out,'fire_'+i+'.png'));
  }
  // Draw the same aurora mark for adaptive launchers and the repository.
  fs.mkdirSync('screenshots',{recursive:true});
  const icon=flame(false,'aurora',5).replace('<svg ','<svg x="125" y="91" width="774" height="818" ');
  const sparks='<path fill="#fff3c2" d="M267 237 Q273 284 319 290 Q274 296 267 341 Q261 296 215 290 Q261 284 267 237Z"/><path fill="#d2edff" d="M770 235 Q774 268 808 272 Q774 276 770 308 Q766 276 732 272 Q766 268 770 235Z"/>';
  const front=icon+sparks;
  const svg=(content,size=1024)=>Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="'+size+'" height="'+size+'" viewBox="0 0 1024 1024">'+content+'</svg>');
  const back='<defs><radialGradient id="glow" cx=".5" cy=".54" r=".65"><stop stop-color="#8758d5"/><stop offset=".56" stop-color="#322253"/><stop offset="1" stop-color="#100e24"/></radialGradient></defs><rect width="1024" height="1024" rx="224" fill="url(#glow)"/>';
  await sharp(svg(back+front,512)).png().toFile('screenshots/ember.png');
  await sharp(svg('<g transform="translate(111 111) scale(.783)">'+front+'</g>',432)).png().toFile(out+'/ember.png');
})();
