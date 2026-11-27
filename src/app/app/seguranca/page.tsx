import {requirePage} from '@/lib/authorization/session';
import {SecurityPanel} from '@/features/security/panel';
export default async function Page(){await requirePage('client');return <SecurityPanel/>;}
