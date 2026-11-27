import { redirect } from 'next/navigation';
import { readSession } from '@/lib/authorization/session';
export const dynamic='force-dynamic';
export default async function Home(){const session=await readSession().catch(()=>null);redirect(session?(session.role==='admin'?'/admin':'/app'):'/login');}
