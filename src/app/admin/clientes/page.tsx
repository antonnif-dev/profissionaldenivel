import { requirePage } from '@/lib/authorization/session';
import { ClientDirectory } from '@/features/admin/list';
export const metadata={title:'Clientes'};
export default async function Page(){await requirePage('admin');return <ClientDirectory/>;}
