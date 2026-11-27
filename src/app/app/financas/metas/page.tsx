import { requirePage } from '@/lib/authorization/session';
import { GoalsPanel } from '@/features/finance/goals';
export default async function Page(){await requirePage('client');return <GoalsPanel/>;}
