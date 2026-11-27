import { requirePage } from '@/lib/authorization/session';
import { PrivacyPanel } from '@/features/settings/privacy';
export default async function Page(){await requirePage('client');return <PrivacyPanel/>;}
