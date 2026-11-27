import { adminFailure,detail,edit,remove } from '@/features/admin/server';
export const runtime='nodejs';
export const dynamic='force-dynamic';
type Context={params:Promise<{uid:string}>};
export async function GET(request:Request,{params}:Context){try{return await detail(request,(await params).uid);}catch(e){return adminFailure(e);}}
export async function PATCH(request:Request,{params}:Context){try{return await edit(request,(await params).uid);}catch(e){return adminFailure(e);}}
export async function DELETE(request:Request,{params}:Context){try{return await remove(request,(await params).uid);}catch(e){return adminFailure(e);}}
