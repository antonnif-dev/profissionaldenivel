import {requirePage} from '@/lib/authorization/session';
import {ReportsPanel} from '@/features/reports/panel';
export default async function Page(){await requirePage('client');return <ReportsPanel/>;}
