import {requirePage} from '@/lib/authorization/session';import {PlanPanel} from '@/features/evolution/plan-panel';
export default async function Page(){await requirePage('client');return <PlanPanel/>;}
