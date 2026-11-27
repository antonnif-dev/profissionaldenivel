import { requirePage } from '@/lib/authorization/session';
import { BackupPanel } from '@/features/settings/backup';
export default async function Page(){await requirePage('client');return <BackupPanel/>;}
