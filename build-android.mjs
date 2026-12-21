import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {randomBytes} from 'node:crypto';
import {mkdirSync,existsSync,readdirSync,writeFileSync,readFileSync,copyFileSync,mkdtempSync} from 'node:fs';
import {join,resolve} from 'node:path';
import './build-web.mjs';

process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const sdk=process.env.ANDROID_HOME || process.env.ANDROID_SDK_ROOT || resolve('../sdk');
const jdk=process.env.JAVA_HOME || resolve('../jdk');
const tools=join(sdk,'build-tools','35.0.0');
const android=join(sdk,'platforms','android-35','android.jar');
const j=name=>join(jdk,'bin',name+(process.platform==='win32'?'.exe':''));
const t=name=>join(tools,name+(process.platform==='win32'?'.exe':''));
const jar=name=>join(tools,'lib',name+'.jar');
const root='app/src/main';
const output=mkdtempSync('build/compile-');
const out=name=>join(output,name);
const keys=resolve(process.env.EMBER_KEYS||'./private');
const run=(ex,...args)=>execFileSync(ex,args,{stdio:'inherit',windowsHide:true});
const source=dir=>readdirSync(dir,{recursive:true}).filter(p=>p.endsWith('.java')).map(p=>join(dir,p));
const final='build/Ember.apk';
for (const p of ['classes','gen','dex'])mkdirSync(out(p));
run(t('aapt2'),'compile','--dir',root+'/res','-o',out('resources.zip'));
run(t('aapt2'),'link','-I',android,'--manifest',root+'/AndroidManifest.xml','--java',out('gen'),
    '-A',root+'/assets','-o',out('resources.apk'),out('resources.zip'));
run(j('javac'),'-encoding','UTF-8','--release','8','-classpath',android,'-d',out('classes'),...source(root+'/java'),...source(out('gen')));
run(j('jar'),'cf',out('classes.jar'),'-C',out('classes'),'.');
run(j('java'),'-cp',jar('d8'),'com.android.tools.r8.D8','--release','--min-api','26',
    '--lib',android,'--output',out('dex'),out('classes.jar'));
run(j('jar'),'uf',out('resources.apk'),'-C',out('dex'),'classes.dex');
run(t('zipalign'),'-f','-P','16','4',out('resources.apk'),out('aligned.apk'));
mkdirSync(keys,{recursive:true});
const keystore=join(keys,'ember.p12');
const password=join(keys,'password.txt');
if(!existsSync(keystore)){
    if(!existsSync(password))writeFileSync(password,randomBytes(32).toString('hex')+'\n',{mode:0o600,flag:'wx'});
    run(j('keytool'),'-genkeypair','-keystore',keystore,'-alias','ember','-keyalg','RSA','-keysize','3072',
        '-validity','12000','-storetype','PKCS12','-storepass:file',password,'-dname','CN=Ember');
}
run(j('java'),'-jar',jar('apksigner'),'sign','--ks',keystore,'--ks-key-alias','ember',
    '--ks-pass','file:'+password,'--v4-signing-enabled','false','--out',final,out('aligned.apk'));
run(j('java'),'-jar',jar('apksigner'),'verify','--verbose','--print-certs',final);
run(t('zipalign'),'-c','-P','16','4',final);
console.log('Signed and verified '+final);
