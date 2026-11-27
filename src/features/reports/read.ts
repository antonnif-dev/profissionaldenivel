import type {LocalVault} from '../../lib/database/repository';
import type {Entity,Json} from '../../lib/database/model';
import {validAssessment} from '../diagnostic/model';
import {validPlan} from '../evolution/model';
import {validRevenue,validExpense,validGoal} from '../finance/model';
import {validPerformance,validExperiment} from '../performance/model';
import {validProgress} from '../learning/model';
import {validAudit} from '../security/model';
import {validReport} from '../studio/model';
import type {Source,Section} from './model';
export async function readReport(vault:LocalVault,sections:Section[]):Promise<Source>{const has=(...s:Section[])=>s.some(x=>sections.includes(x));async function read<T extends Json>(needed:boolean,entity:Entity,validate:(v:unknown)=>v is T){if(!needed)return [];const rows=await vault.list<T>(entity);if(!rows.every(r=>validate(r.data)))throw new Error('Registros incompatíveis.');return rows;}const [assessments,plans,revenues,expenses,goals,performance,experiments,learning,audits,images]=await Promise.all([
 read(has('diagnostic','history'),'diagnostic_assessments',validAssessment),read(has('plan','history'),'action_plans',validPlan),read(has('finance','history'),'financial_revenues',validRevenue),read(has('finance','history'),'financial_expenses',validExpense),read(has('finance'),'financial_goals',validGoal),read(has('performance'),'performance_records',validPerformance),read(has('history'),'performance_experiments',validExperiment),read(has('history'),'learning_progress',validProgress),read(has('security'),'security_assessments',validAudit),read(has('image'),'image_analysis_reports',validReport)
 ]);return {assessments,plans,revenues,expenses,goals,performance,experiments,learning,audits,images};}
