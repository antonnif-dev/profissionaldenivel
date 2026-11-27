import { requirePage } from '@/lib/authorization/session';
import { ExperimentsPanel } from '@/features/performance/experiments';
export default async function Page(){await requirePage('client');return <ExperimentsPanel/>;}
