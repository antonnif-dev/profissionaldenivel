// Read-only check. No credentials or project configuration printed.
import { validateEnvironment } from './preflight.mjs';
import { cert } from 'firebase-admin/app';
export function checkConfig(c, host) {
  const checks = [
    ['Identity Platform', c.subtype==='IDENTITY_PLATFORM'],
    ['E-mail e senha exclusivos entre provedores nativos', c.signIn?.email?.enabled===true && c.signIn?.email?.passwordRequired===true && c.signIn?.anonymous?.enabled!==true && c.signIn?.phoneNumber?.enabled!==true],
    ['Cadastro público desabilitado', c.client?.permissions?.disabledUserSignup===true],
    ['Exclusão pelo cliente desabilitada', c.client?.permissions?.disabledUserDeletion===true],
    ['Proteção contra enumeração', c.emailPrivacyConfig?.enableImprovedEmailPrivacy===true],
    ['Domínio autorizado', Array.isArray(c.authorizedDomains)&&c.authorizedDomains.includes(host)],
    ['TOTP exclusivo', c.mfa?.state==='ENABLED' && Array.isArray(c.mfa?.providerConfigs) && c.mfa.providerConfigs.some(p=>p.state==='ENABLED'&&p.totpProviderConfig!=null) && c.mfa.providerConfigs.every(p=>p.state!=='ENABLED'||p.totpProviderConfig!=null) && !(c.mfa.enabledProviders??[]).includes('PHONE_SMS')],
  ];
  const policy=c.passwordPolicyConfig, s=policy?.constraints;
  checks.push(['Política de senha obrigatória',policy?.enforcementState==='ENFORCE'&&policy?.forceUpgradeOnSignin===true&&s?.minLength>=12&&s?.requireLowercase===true&&s?.requireUppercase===true&&s?.requireNumeric===true&&s?.requireNonAlphanumeric===true]);
  return checks;
}
try {
  const env=process.env;
  const problems=validateEnvironment(env,{production:false});
  if(problems.length) { for(const e of problems) console.error('FALHA: '+e); process.exitCode=1; }
  else {
    const credential=cert({projectId:env.FIREBASE_ADMIN_PROJECT_ID,clientEmail:env.FIREBASE_ADMIN_CLIENT_EMAIL,privateKey:env.FIREBASE_ADMIN_PRIVATE_KEY.replace(/\\n/g,'\n')});
    const {access_token}=await credential.getAccessToken();
    const url=`https://identitytoolkit.googleapis.com/admin/v2/projects/${encodeURIComponent(env.FIREBASE_ADMIN_PROJECT_ID)}/config`;
    const response=await fetch(url,{headers:{Authorization:`Bearer ${access_token}`},signal:AbortSignal.timeout(20000),redirect:'error'});
    if(!response.ok) throw Error();
    const c=await response.json();
    const checks=checkConfig(c,new URL(env.APP_URL).hostname);
    for(const [label,ok] of checks) console.log(`${ok?'OK':'FALHA'}: ${label}`);
    if(checks.some(([,ok])=>!ok)) process.exitCode=1;
    console.log('Confira também provedores federados no console, links de ação e fluxos reais. Nenhuma configuração foi alterada.');
  }
} catch { console.error('Não foi possível ler a configuração Firebase. Confira credenciais, IAM, API e conectividade.'); process.exitCode=1; }
