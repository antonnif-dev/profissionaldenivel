import { requirePage } from '@/lib/authorization/session';
import { FinanceDashboard } from '@/features/finance/dashboard';
export default async function Page(){await requirePage('client');return <FinanceDashboard/>;}
