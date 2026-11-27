import { adminFailure,operate } from '@/features/admin/server';
export const runtime='nodejs';
export const dynamic='force-dynamic';
export async function POST(request:Request,{params}:{params:Promise<{uid:string}>}){try{return await operate(request,(await params).uid,'revoke-sessions');}catch(e){return adminFailure(e);}}
