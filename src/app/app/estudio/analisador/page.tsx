import { requirePage } from '@/lib/authorization/session';
import { AnalyzerPanel } from '@/features/studio/analyzer-panel';
export default async function Page(){await requirePage('client');return <AnalyzerPanel/>;}
