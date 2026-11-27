import { requirePage } from '@/lib/authorization/session';
import { StudioHome } from '@/features/studio/common';
export default async function Page(){await requirePage('client');return <StudioHome/>;}
