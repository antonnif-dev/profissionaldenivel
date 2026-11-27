import { requirePage } from '@/lib/authorization/session';
import { FramingPanel } from '@/features/studio/framing';
export default async function Page(){await requirePage('client');return <FramingPanel/>;}
