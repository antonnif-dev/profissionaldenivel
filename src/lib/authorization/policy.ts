export type Role='admin'|'client';
export type Principal={uid:string;role:Role;authTime:number};
export type SessionEvidence={uid:string;role?:unknown;accessGranted?:unknown;email_verified?:boolean;auth_time:number;firebase:{sign_in_provider?:string;sign_in_second_factor?:string}};
export type AccountEvidence={disabled:boolean;emailVerified:boolean;customClaims?:Record<string,unknown>;multiFactor?:{enrolledFactors?:readonly {factorId:string}[]}};
export const SESSION_SECONDS=12*60*60;
export const RECENT_SECONDS=5*60;
export function isRecent(authTime:number,now=Math.floor(Date.now()/1000)){return Number.isFinite(authTime)&&authTime<=now+30&&now-authTime<=RECENT_SECONDS;}
export function authorize(
  token: SessionEvidence,
  account: AccountEvidence
): Principal | null {
  if (
    !token.uid ||
    !Number.isSafeInteger(token.auth_time) ||
    token.auth_time <= 0 ||
    !token.firebase
  ) {
    return null;
  }

  const role = account.customClaims?.role;

  if (
    (role !== 'admin' && role !== 'client') ||
    token.role !== role ||
    token.accessGranted !== true ||
    account.customClaims?.accessGranted !== true ||
    account.disabled ||
    !account.emailVerified ||
    token.email_verified !== true ||
    token.firebase.sign_in_provider !== 'password'
  ) {
    return null;
  }

  return {
    uid: token.uid,
    role,
    authTime: token.auth_time
  };
}
export function validMutation(origin:string|null,expected:string|undefined,header:string|null,fetchSite:string|null){return Boolean(expected&&origin===expected&&header==='1'&&(!fetchSite||fetchSite==='same-origin'));}
export const passwordValid=(p:string)=>p.length>=12&&/[A-Z]/.test(p)&&/[a-z]/.test(p)&&/[0-9]/.test(p)&&/[!"#$%&'()*+,\-./:;<=>?@[\]\\^_`{|}~]/.test(p);
