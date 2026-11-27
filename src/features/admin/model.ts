export type ClientAccount = {uid:string;name:string;email:string;createdAt:string|null;lastSignInAt:string|null;disabled:boolean;accessGranted:boolean;emailVerified:boolean;mfaConfigured:boolean};
export type Filter = 'all'|'active'|'suspended'|'pending'|'verified'|'mfa';
export type Sort = 'recent'|'name'|'last-access';
export const isActive=(u:ClientAccount)=>!u.disabled&&u.accessGranted;
export const isPending = (u: ClientAccount) =>
  !u.emailVerified || !u.lastSignInAt;
export function summarize(users:ClientAccount[]){return {total:users.length,active:users.filter(isActive).length,suspended:users.filter(u=>!isActive(u)).length,verified:users.filter(u=>u.emailVerified).length,mfa:users.filter(u=>u.mfaConfigured).length,pending:users.filter(isPending).length};}
function normalized(s:string){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();}
const stamp=(s:string|null)=>s?Date.parse(s)||0:0;
export function sortClients(users:ClientAccount[],sort:Sort){return [...users].sort((a,b)=>(sort==='name'?a.name.localeCompare(b.name,'pt-BR'):sort==='last-access'?stamp(b.lastSignInAt)-stamp(a.lastSignInAt):stamp(b.createdAt)-stamp(a.createdAt))||a.uid.localeCompare(b.uid));}
export function selectClients(users:ClientAccount[],q:string,filter:Filter,sort:Sort,page:number,size:number){const term=normalized(q.trim());const filtered=sortClients(users.filter(u=>(!term||normalized(`${u.name} ${u.email} ${u.uid}`).includes(term))&&(filter==='all'||(filter==='active'&&isActive(u))||(filter==='suspended'&&!isActive(u))||(filter==='pending'&&isPending(u))||(filter==='verified'&&u.emailVerified)||(filter==='mfa'&&u.mfaConfigured))),sort);const pages=Math.max(1,Math.ceil(filtered.length/size));const current=Math.min(Math.max(1,page),pages);return {items:filtered.slice((current-1)*size,current*size),total:filtered.length,page:current,pages};}
export function formatDate(s:string|null){if(!s||!Number.isFinite(Date.parse(s)))return 'Não registrado';return new Intl.DateTimeFormat('pt-BR',{dateStyle:'short',timeStyle:'short',timeZone:'America/Sao_Paulo'}).format(new Date(s));}
export type ClientList=ReturnType<typeof selectClients>&{summary:ReturnType<typeof summarize>;recent:ClientAccount[];lastAccess:ClientAccount[]};
