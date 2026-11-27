import { requirePage } from '@/lib/authorization/session';
import { CalculatorPanel } from '@/features/finance/calculator-panel';
export default async function Page(){await requirePage('client');return <CalculatorPanel/>;}
