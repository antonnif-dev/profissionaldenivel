import { requirePage } from '@/lib/authorization/session';
import { CalendarPanel } from '@/features/calendar/panel';
export default async function Page(){await requirePage('client');return <CalendarPanel/>;}
