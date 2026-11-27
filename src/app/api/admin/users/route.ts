import { adminFailure,create,list } from '@/features/admin/server';
export const runtime='nodejs';
export const dynamic='force-dynamic';
export async function GET(request:Request){try{return await list(request);}catch(e){return adminFailure(e);}}
export async function POST(request:Request){try{return await create(request);}catch(e){return adminFailure(e);}}
