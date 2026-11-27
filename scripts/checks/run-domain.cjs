// Runs dependency-independent business and crypto tests. No Firebase/network.
const {spawnSync}=require('node:child_process');
const fs=require('node:fs');const os=require('node:os');const path=require('node:path');
const root=path.resolve(__dirname,'../..');const out=fs.mkdtempSync(path.join(os.tmpdir(),'cp-domain-'));
function run(cmd,args){const r=spawnSync(cmd,args,{cwd:root,stdio:'inherit'});if(r.error)throw r.error;if(r.status!==0)throw new Error(`Falha na verificação (${r.status})`);}
try {
 const entries=['lib/crypto/vault','lib/database/model','lib/database/backup','lib/authorization/policy','features/evolution/model','features/learning/model','features/finance/calculators','features/performance/model','features/calendar/model','features/studio/model','features/studio/metadata','features/studio/analyze','features/security/model','features/reports/model'];
 const args=['--strict','--target','ES2022','--lib','ES2022,DOM','--module','commonjs','--skipLibCheck','--rootDir','src','--outDir',out,...entries.map(f=>`src/${f}.ts`)];
 let compiler;try{compiler=require.resolve('typescript/bin/tsc');}catch{}
 if(compiler)run(process.execPath,[compiler,...args]);else run(process.platform==='win32'?'tsc.cmd':'tsc',args);
 fs.writeFileSync(path.join(out,'package.json'),'{"type":"commonjs"}');
 const checks=path.join(root,'scripts/checks');
 for(const [file,dir] of [['patch06-domain.cjs',out],['patch08-domain.cjs',path.join(out,'features')],['patch09-domain.cjs',path.join(out,'features/studio')],['patch10-domain.cjs',out],['patch11-domain.cjs',out]]){console.log('\n'+file);run(process.execPath,[path.join(checks,file),dir]);}
 fs.copyFileSync(path.join(checks,'vault-crypto.cjs'),path.join(out,'lib/vault-crypto.cjs'));run(process.execPath,[path.join(out,'lib/vault-crypto.cjs')]);
 console.log('Suite isolada concluída. Não substitui npm test, build ou homologação.');
} finally {fs.rmSync(out,{recursive:true,force:true});}
