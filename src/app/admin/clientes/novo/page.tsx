import { requirePage } from '@/lib/authorization/session';
import { CreateClient } from '@/features/admin/forms';
export const metadata={title:'Novo cliente'};
export default async function Page(){await requirePage('admin');return <CreateClient/>;}
