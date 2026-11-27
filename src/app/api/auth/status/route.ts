import { json,readSession,sessionFailure } from '@/lib/authorization/session';
export const runtime='nodejs';
export const dynamic='force-dynamic';
export async function GET(){try{const p=await readSession();return json({uid:p.uid,role:p.role});}catch(error){return sessionFailure(error);}}
