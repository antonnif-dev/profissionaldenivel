import { requirePage } from '@/lib/authorization/session';
import { ClientDetail } from '@/features/admin/forms';
export const metadata={title:'Detalhes do cliente'};
export default async function Page({params}:{params:Promise<{uid:string}>}){await requirePage('admin');return <ClientDetail uid={(await params).uid}/>;}
