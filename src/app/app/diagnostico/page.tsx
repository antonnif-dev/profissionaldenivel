import { requirePage } from '@/lib/authorization/session';
import { DiagnosticPanel } from '@/features/diagnostic/assessment';
export default async function Page(){await requirePage('client');return <DiagnosticPanel/>;}
