import {TASKS,type TaskDefinition,type Phase} from '../../content/tasks/catalog';
import {score,type Answers,type Profile} from '../diagnostic/model';
import {recommend,type LocalSignals} from '../recommendations/engine';
export type PlannedTask={id:string;definition:TaskDefinition;day:number;completedAt:string|null;note:string};
export type Plan={schema:1;assessmentId:string;startDate:string;weeklyMinutes:number;tasks:PlannedTask[];reviews:Record<string,string>};
export const PHASES=[{id:1,title:'Organização e fundamentos',start:1,end:7},{id:2,title:'Desenvolvimento técnico',start:8,end:14},{id:3,title:'Gestão e aplicação prática',start:15,end:21},{id:4,title:'Avaliação e consolidação',start:22,end:30}] as const;
export function localDay(now=new Date()){const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now);return ['year','month','day'].map(k=>parts.find(p=>p.type===k)!.value).join('-');}
export function dayDate(start:string,day:number){const date=new Date(start+'T12:00:00Z');date.setUTCDate(date.getUTCDate()+day-1);return date.toISOString().slice(0,10);}
export function dayIndex(start:string,date:string){return Math.round((Date.parse(date+'T12:00:00Z')-Date.parse(start+'T12:00:00Z'))/86400000)+1;}
export const weekOf=(day:number)=>Math.floor((day-1)/7)+1;
export const budget=(minutes:number,week:number)=>week===5?Math.floor(minutes*2/7):minutes;
export function generatePlan(assessmentId:string,answers:Answers,profile:Profile,signals:LocalSignals,startDate=localDay()):Plan{
 const result=score(answers), recommendations=recommend(answers,profile,signals), active=new Set(recommendations.map(r=>r.id)), order=new Map(recommendations.map((r,i)=>[r.id,i]));
 const weeklyMinutes=profile.weeklyHours*60, tasks:PlannedTask[]=[], used=new Set<string>();
 const priorities=result.priorities.map(p=>p.id);const rank=(t:TaskDefinition)=>priorities.includes(t.pillar)?priorities.indexOf(t.pillar):3;
 for(const phase of PHASES){const candidates=TASKS.filter(t=>t.phase===phase.id&&(active.has(t.id)||t.id.startsWith('review-'))).sort((a,b)=>(order.get(a.id)??999)-(order.get(b.id)??999)||rank(a)-rank(b)||a.id.localeCompare(b.id));
 // One activity per day; leave room for regular work, even with high availability.
 for(let day=phase.start;day<=phase.end;day++){const week=weekOf(day), remaining=budget(weeklyMinutes,week)-tasks.filter(t=>weekOf(t.day)===week).reduce((n,t)=>n+t.definition.minutes,0);const next=candidates.find(t=>!used.has(t.id)&&t.minutes<=remaining);if(!next)continue;used.add(next.id);tasks.push({id:next.id,definition:{...next},day,completedAt:null,note:''});}
 }
 return {schema:1,assessmentId,startDate,weeklyMinutes,tasks,reviews:{}};
}
const text=(x:unknown,max=3000):x is string=>typeof x==='string'&&x.length<=max;
const date=(x:unknown):x is string=>typeof x==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x)&&Number.isFinite(Date.parse(x))&&new Date(x).toISOString().slice(0,10)===x;
export function validPlan(x:unknown):x is Plan{if(!x||typeof x!=='object')return false;const p=x as Plan;if(p.schema!==1||!text(p.assessmentId,128)||!date(p.startDate)||!Number.isInteger(p.weeklyMinutes)||p.weeklyMinutes<0||p.weeklyMinutes>10080||!Array.isArray(p.tasks)||p.tasks.length>100||!p.reviews||typeof p.reviews!=='object'||Array.isArray(p.reviews)||!Object.entries(p.reviews).every(([k,v])=>/^[1-5]$/.test(k)&&text(v)))return false;
 const ids=new Set<string>();for(const t of p.tasks){if(!t||!t.definition||!text(t.id,128)||ids.has(t.id)||t.id!==t.definition.id||!Number.isInteger(t.day)||t.day<1||t.day>30||!text(t.note)||!(t.completedAt===null||typeof t.completedAt==='string'&&Number.isFinite(Date.parse(t.completedAt))))return false;const d=t.definition;if(!Number.isInteger(d.minutes)||d.minutes<1||d.minutes>180||![1,2,3,4].includes(d.phase)||!TASKS.some(q=>q.id===d.id&&q.pillar===d.pillar)||![d.title,d.objective,d.explanation,d.instructions,d.criterion,d.tool,d.module].every(v=>text(v)))return false;ids.add(t.id);}return [1,2,3,4,5].every(w=>p.tasks.filter(t=>weekOf(t.day)===w).reduce((n,t)=>n+t.definition.minutes,0)<=budget(p.weeklyMinutes,w));}
export function moveTask(plan:Plan,id:string,day:number):Plan{if(!Number.isInteger(day)||day<1||day>30)throw new Error('Escolha uma data dentro dos 30 dias.');const task=plan.tasks.find(t=>t.id===id);if(!task||task.completedAt)throw new Error('Somente tarefas pendentes podem ser reagendadas.');const next={...plan,tasks:plan.tasks.map(t=>t.id===id?{...t,day}:t)};if(!validPlan(next))throw new Error('O tempo previsto ultrapassa a disponibilidade da semana.');return next;}
export function progress(tasks:PlannedTask[]){const done=tasks.filter(t=>t.completedAt!==null).length;return {done,total:tasks.length,percent:tasks.length?Math.round(done/tasks.length*100):0};}
export function phaseName(phase:Phase){return PHASES.find(p=>p.id===phase)!.title;}
