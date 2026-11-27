import { requirePage } from '@/lib/authorization/session';
import { ProfilePanel } from '@/features/diagnostic/profile-panel';
export default async function Page(){await requirePage('client');return <ProfilePanel/>;}
