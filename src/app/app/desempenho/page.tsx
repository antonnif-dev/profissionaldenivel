import { requirePage } from '@/lib/authorization/session';
import { PerformancePanel } from '@/features/performance/panel';
export default async function Page(){await requirePage('client');return <PerformancePanel/>;}
