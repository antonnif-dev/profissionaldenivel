import { requirePage } from '@/lib/authorization/session';
import { HistoryPanel } from '@/features/diagnostic/assessment';
export default async function Page(){await requirePage('client');return <HistoryPanel/>;}
