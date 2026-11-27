import { createPrivateKey } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
export function validateEnvironment(env, { production = true } = {}) {
  const errors = [];
  const keys = ['NEXT_PUBLIC_FIREBASE_API_KEY','NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN','NEXT_PUBLIC_FIREBASE_PROJECT_ID','NEXT_PUBLIC_FIREBASE_APP_ID','FIREBASE_ADMIN_PROJECT_ID','FIREBASE_ADMIN_CLIENT_EMAIL','FIREBASE_ADMIN_PRIVATE_KEY','APP_URL'];
  if (production) keys.push('PRODUCT_LEGAL_NAME','PRODUCT_LEGAL_ID','PRODUCT_SUPPORT_EMAIL');
  for (const key of keys) if (!env[key]?.trim()) errors.push(`${key}: obrigatório`);
  if (env.FIREBASE_ADMIN_PROJECT_ID !== env.NEXT_PUBLIC_FIREBASE_PROJECT_ID) errors.push('Projetos Firebase cliente e servidor divergentes');
  if (env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN && !/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN)) errors.push('NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN: use apenas o domínio');
  for (const key of ['FIREBASE_ADMIN_CLIENT_EMAIL','PRODUCT_SUPPORT_EMAIL']) if (env[key] && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(env[key])) errors.push(`${key}: e-mail inválido`);
  if (env.FIREBASE_ADMIN_PRIVATE_KEY) {
    try { const k=createPrivateKey(env.FIREBASE_ADMIN_PRIVATE_KEY.replace(/\\n/g,'\n')); if(k.asymmetricKeyType!=='rsa') throw Error(); }
    catch { errors.push('FIREBASE_ADMIN_PRIVATE_KEY: PEM RSA inválido'); }
  }
  try {
    const u = new URL(env.APP_URL);
    if (u.username||u.password||u.pathname!=='/'||u.search||u.hash||!(u.protocol==='https:'||(!production&&u.protocol==='http:'&&u.hostname==='localhost'))) throw Error();
    if(production && ['localhost','127.0.0.1','[::1]'].includes(u.hostname)) throw Error();
  } catch { errors.push('APP_URL: origem válida, sem caminho, HTTPS fora do desenvolvimento'); }
  if (env.FIREBASE_AUTH_EMULATOR_HOST || env.NEXT_PUBLIC_FIREBASE_AUTH_EMULATOR_HOST) errors.push('Emulador de autenticação não permitido nesta verificação');
  return errors;
}
export function validateLockfile(pkg, lock) {
  const problems=[];
  if (![2,3].includes(lock?.lockfileVersion) || !lock?.packages?.['']) return ['Lockfile ausente ou incompatível'];
  for (const group of ['dependencies','devDependencies']) {
    const a=pkg[group]??{}, b=lock.packages[''][group]??{};
    if (Object.keys(a).length!==Object.keys(b).length||Object.entries(a).some(([k,v])=>b[k]!==v)) problems.push(`Lockfile desatualizado: ${group}`);
  }
  if(lock.packages[''].version!==pkg.version) problems.push('Lockfile desatualizado: versão do projeto');
  return problems;
}
if (process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
  const production=!process.argv.includes('--development');
  if(existsSync('.env.local')) process.loadEnvFile('.env.local');
  const errors=validateEnvironment(process.env,{production});
  if(process.versions.node.split('.')[0]!=='22') errors.push('Use Node.js 22.x');
  if(production) {
    try { errors.push(...validateLockfile(JSON.parse(readFileSync('package.json','utf8')),JSON.parse(readFileSync('package-lock.json','utf8')))); }
    catch { errors.push('package-lock.json ausente ou inválido; execute npm install e versione o arquivo'); }
  }
  if(errors.length) { for(const e of errors) console.error('FALHA: '+e); process.exitCode=1; }
  else console.log('Configuração local válida. Isso não comprova homologação, conectividade ou segurança integral.');
}
