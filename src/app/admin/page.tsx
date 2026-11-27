import { requirePage } from '@/lib/authorization/session';
import { Overview } from '@/features/admin/overview';
export const metadata={title:'Administração'};
export default async function Page(){await requirePage('admin');return <Overview/>;}
