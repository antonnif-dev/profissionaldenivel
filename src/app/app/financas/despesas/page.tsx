import { requirePage } from '@/lib/authorization/session';
import { RecordsPanel } from '@/features/finance/records';
export default async function Page(){await requirePage('client');return <RecordsPanel kind="expense"/>;}
