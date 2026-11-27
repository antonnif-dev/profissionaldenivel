import {requirePage} from '@/lib/authorization/session';import {LearningPanel} from '@/features/learning/panels';
export default async function Page(){await requirePage('client');return <LearningPanel/>;}
