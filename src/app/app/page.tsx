import { requirePage } from '@/lib/authorization/session';
import { ProfessionalDashboard } from '@/features/diagnostic/dashboard';
export default async function Page(){await requirePage('client');return <ProfessionalDashboard/>;}
