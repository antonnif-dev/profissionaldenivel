import { requirePage } from '@/lib/authorization/session';
import { LightingPanel } from '@/features/studio/lighting';
export default async function Page(){await requirePage('client');return <LightingPanel/>;}
