import 'server-only';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { NextResponse } from 'next/server';
import { adminAuth } from '@/lib/firebase/admin';
import { canonicalOrigin } from '@/config/server';
import { authorize, isRecent, SESSION_SECONDS, validMutation, type Role, type Principal } from './policy';
export const cookieName=process.env.NODE_ENV==='production'?'__Host-cp-session':'cp-session';
export const cookieOptions={httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'strict' as const,path:'/'};
export class SessionError extends Error {constructor(public status:401|403|503){super('Sessão indisponível');}}
function classify(error:unknown):never{
  if(error instanceof SessionError)throw error;
  const code=typeof error==='object'&&error&&'code'in error?String(error.code):'';
  if(['auth/id-token-expired','auth/id-token-revoked','auth/session-cookie-expired','auth/session-cookie-revoked','auth/invalid-id-token','auth/invalid-session-cookie','auth/argument-error','auth/user-disabled','auth/user-not-found'].includes(code))throw new SessionError(401);
  throw new SessionError(503);
}
export async function issueSession(idToken:string){
  try{
    const auth=adminAuth();const token=await auth.verifyIdToken(idToken,true);
    const principal=authorize(token,await auth.getUser(token.uid));
    if(!principal||!isRecent(token.auth_time))throw new SessionError(403);
    const cookie=await auth.createSessionCookie(idToken,{expiresIn:SESSION_SECONDS*1000});
    return {principal,cookie};
  }catch(error){classify(error);}
}
export async function validateCookie(value:string|undefined):Promise<Principal>{
  if(!value)throw new SessionError(401);
  try{const auth=adminAuth();const token=await auth.verifySessionCookie(value,true);const principal=authorize(token,await auth.getUser(token.uid));if(!principal)throw new SessionError(403);return principal;}catch(error){classify(error);}
}
export async function readSession(){return validateCookie((await cookies()).get(cookieName)?.value);}
export async function requirePage(role:Role){
  let principal:Principal;
  try{principal=await readSession();}catch(error){redirect(error instanceof SessionError&&error.status===503?'/login?reconectar=1':'/login');}
  if(principal.role!==role)redirect(principal.role==='admin'?'/admin':'/app');
  return principal;
}
export async function requireAdmin(recent=false){const p=await readSession();if(p.role!=='admin'||(recent&&!isRecent(p.authTime)))throw new SessionError(403);return p;}
export function assertMutation(request:Request){if(!validMutation(request.headers.get('origin'),canonicalOrigin(),request.headers.get('x-cp-csrf'),request.headers.get('sec-fetch-site')))throw new SessionError(403);}
export function json(data:unknown,status=200){return NextResponse.json(data,{status,headers:{'Cache-Control':'private, no-store','X-Robots-Tag':'noindex, nofollow'}});}
export function sessionFailure(error:unknown){const status=error instanceof SessionError?error.status:503;return json({error:status===503?'Não foi possível validar a sessão. Tente novamente.':'Acesso não autorizado. Entre novamente.'},status);}
