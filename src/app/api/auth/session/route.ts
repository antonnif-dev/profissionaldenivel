import { z } from 'zod';
import { assertMutation, cookieName, cookieOptions, issueSession, json, sessionFailure } from '@/lib/authorization/session';
import { SESSION_SECONDS } from '@/lib/authorization/policy';
export const runtime='nodejs';
const schema=z.object({idToken:z.string().min(1).max(16384)}).strict();
export async function POST(request:Request){
  try{assertMutation(request);if(!request.headers.get('content-type')?.startsWith('application/json'))return json({error:'Formato inválido.'},415);
    const text=await request.text();if(text.length>18000)return json({error:'Solicitação inválida.'},413);
    let body:unknown;try{body=JSON.parse(text);}catch{return json({error:'Solicitação inválida.'},400);}
    const parsed=schema.safeParse(body);if(!parsed.success)return json({error:'Solicitação inválida.'},400);
    const {principal,cookie}=await issueSession(parsed.data.idToken);const response=json({role:principal.role});response.cookies.set(cookieName,cookie,{...cookieOptions,maxAge:SESSION_SECONDS});return response;
  }catch(error){return sessionFailure(error);}
}
export async function DELETE(request:Request){try{assertMutation(request);const response=json({ok:true});response.cookies.set(cookieName,'',{...cookieOptions,maxAge:0});return response;}catch(error){return sessionFailure(error);}}
