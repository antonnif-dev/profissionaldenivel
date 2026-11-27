import {requirePage} from '@/lib/authorization/session';import {EvolutionPanel} from '@/features/evolution/history';
export default async function Page(){await requirePage('client');return <EvolutionPanel/>;}
