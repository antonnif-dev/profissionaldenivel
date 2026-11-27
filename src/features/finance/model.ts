export const MAX_CENTS=10_000_000_000;
export const EXPENSE_CATEGORIES=['Equipamentos','Internet','Energia','Software','Marketing','Transporte','Manutenção','Serviços profissionais','Tributos','Outras despesas'];
export const REVENUE_CATEGORIES=['Receitas de serviços','Licenciamento','Receitas recorrentes','Outras receitas'];
export type Revenue={schema:1;description:string;date:string;category:string;channel:string;gross:number;rateBps:number;fixedFee:number;received:number;note:string};
export type Expense={schema:1;description:string;date:string;category:string;amount:number;kind:'fixed'|'variable';frequency:'none'|'weekly'|'monthly'|'annual';note:string};
export type Category={schema:1;name:string;kind:'revenue'|'expense'};
export const GOAL_LABELS={revenue:'Receita bruta',net:'Resultado líquido',reduce:'Redução de despesas',reserve:'Reserva financeira',investment:'Investimentos',hours:'Horas trabalhadas'} as const;
export type GoalKind=keyof typeof GOAL_LABELS;
export type Goal={schema:1;title:string;kind:GoalKind;start:string;end:string;target:number;baseline:number;history:{date:string;value:number}[]};
export type Period={from:string;to:string};
const text=(v:unknown,max:number,min=0):v is string=>typeof v==='string'&&v.length<=max&&v.trim().length>=min;
const obj=(v:unknown):v is Record<string,unknown>=>!!v&&typeof v==='object'&&!Array.isArray(v);
export const cents=(v:unknown):v is number=>typeof v==='number'&&Number.isSafeInteger(v)&&v>=0&&v<=MAX_CENTS;
export const rate=(v:unknown):v is number=>typeof v==='number'&&Number.isInteger(v)&&v>=0&&v<=10000;
export function validDay(v:unknown):v is string {if(typeof v!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(v)||v<'1900-01-01'||v>'2200-12-31')return false;const d=new Date(v+'T00:00:00Z');return Number.isFinite(d.getTime())&&d.toISOString().slice(0,10)===v;}
export function parseMoney(s:string):number|null {const clean=s.trim().replace(',','.');if(!/^\d+(\.\d{1,2})?$/.test(clean))return null;const [whole,dec='']=clean.split('.');const v=Number(whole)*100+Number(dec.padEnd(2,'0'));return cents(v)?v:null;}
export function decimal(v:number){return (v/100).toFixed(2).replace('.',',');}
export const brl=(v:number|null)=>v===null?'Não informado':new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'}).format(v/100);
export const pct=(v:number|null)=>v===null?'—':new Intl.NumberFormat('pt-BR',{maximumFractionDigits:2}).format(v)+'%';
export const dateLabel=(s:string)=>s.split('-').reverse().join('/');
export function today(now=new Date()){const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now);return ['year','month','day'].map(k=>parts.find(p=>p.type===k)!.value).join('-');}
export function shiftDay(day:string,n:number){const d=new Date(day+'T00:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10);}
export function monthPeriod(day=today()):Period{const from=day.slice(0,7)+'-01';const d=new Date(from+'T00:00:00Z');d.setUTCMonth(d.getUTCMonth()+1);d.setUTCDate(0);return {from,to:d.toISOString().slice(0,10)};}
export const validPeriod=(p:Period)=>validDay(p.from)&&validDay(p.to)&&p.from<=p.to;
export const days=(p:Period)=>validPeriod(p)?Math.round((Date.parse(p.to)-Date.parse(p.from))/86400000)+1:0;
export function previousPeriod(p:Period):Period{if(!validPeriod(p))return p;return {from:shiftDay(p.from,-days(p)),to:shiftDay(p.from,-1)};}
export const inPeriod=(d:string,p:Period)=>validPeriod(p)&&d>=p.from&&d<=p.to;
export function expectedFees(gross:number,rateBps:number,fixed:number){return Math.round(gross*rateBps/10000)+fixed;}
export function validRevenue(v:unknown):v is Revenue{return obj(v)&&v.schema===1&&text(v.description,160,1)&&validDay(v.date)&&text(v.category,80,1)&&text(v.channel,80,1)&&cents(v.gross)&&rate(v.rateBps)&&cents(v.fixedFee)&&expectedFees(v.gross,v.rateBps,v.fixedFee)<=v.gross&&cents(v.received)&&v.received<=v.gross&&text(v.note,2000);}
export function validExpense(v:unknown):v is Expense{return obj(v)&&v.schema===1&&text(v.description,160,1)&&validDay(v.date)&&text(v.category,80,1)&&cents(v.amount)&&v.amount>0&&(v.kind==='fixed'||v.kind==='variable')&&typeof v.frequency==='string'&&['none','weekly','monthly','annual'].includes(v.frequency)&&text(v.note,2000);}
export function validCategory(v:unknown):v is Category{return obj(v)&&v.schema===1&&text(v.name,80,1)&&(v.kind==='revenue'||v.kind==='expense');}
export function validGoal(v:unknown):v is Goal{return obj(v)&&v.schema===1&&text(v.title,160,1)&&typeof v.kind==='string'&&Object.hasOwn(GOAL_LABELS,v.kind)&&validDay(v.start)&&validDay(v.end)&&v.start<=v.end&&cents(v.target)&&v.target>0&&cents(v.baseline)&&(v.kind!=='reduce'||v.baseline>=v.target)&&Array.isArray(v.history)&&v.history.length<=1000&&v.history.every(h=>obj(h)&&validDay(h.date)&&h.date>=String(v.start)&&h.date<=String(v.end)&&cents(h.value))&&new Set(v.history.map(h=>h.date)).size===v.history.length;}
export function summarize(revenues:Revenue[],expenses:Expense[],period:Period,hours:number|null=null){const r=revenues.filter(x=>inPeriod(x.date,period)),e=expenses.filter(x=>inPeriod(x.date,period));const gross=r.reduce((a,x)=>a+x.gross,0),fees=r.reduce((a,x)=>a+expectedFees(x.gross,x.rateBps,x.fixedFee),0),received=r.reduce((a,x)=>a+x.received,0),spent=e.reduce((a,x)=>a+x.amount,0),net=received-spent;return {count:r.length+e.length,revenueCount:r.length,expenseCount:e.length,gross,fees,afterFees:gross-fees,received,adjustment:received-(gross-fees),spent,net,margin:gross>0?net/gross*100:null,daily:days(period)>0&&r.length?Math.round(received/days(period)):null,hourly:hours!==null&&Number.isFinite(hours)&&hours>0&&r.length+e.length?Math.round(net/hours):null};}
export function distribution(expenses:Expense[],p:Period){const map=new Map<string,number>();for(const e of expenses.filter(x=>inPeriod(x.date,p)))map.set(e.category,(map.get(e.category)??0)+e.amount);return [...map].map(([category,amount])=>({category,amount})).sort((a,b)=>b.amount-a.amount);}
export function monthly(revenues:Revenue[],expenses:Expense[],p:Period){const months=[...new Set([...revenues,...expenses].filter(r=>inPeriod(r.date,p)).map(r=>r.date.slice(0,7)))].sort();return months.map(m=>{const mp=monthPeriod(m+'-01');const s=summarize(revenues,expenses,{from:mp.from<p.from?p.from:mp.from,to:mp.to>p.to?p.to:mp.to});return {month:m,received:s.received,spent:s.spent,net:s.net};});}
export const manualGoal=(kind:GoalKind)=>['reserve','investment','hours'].includes(kind);
export function goalProgress(g:Goal,revenues:Revenue[],expenses:Expense[],asOf=today()) {const to=g.end<asOf?g.end:asOf;const s=summarize(revenues,expenses,{from:g.start,to});const history=g.history.filter(h=>h.date<=asOf).sort((a,b)=>a.date.localeCompare(b.date));let value:number|null=null;if(asOf>=g.start){if(manualGoal(g.kind))value=history.at(-1)?.value??null;else if(g.kind==='revenue'&&s.revenueCount)value=s.gross;else if(g.kind==='net'&&s.count)value=s.net;else if(g.kind==='reduce'&&asOf>=g.end&&s.expenseCount)value=g.baseline-s.spent;}return {value,percent:value===null?null:Math.max(0,Math.min(100,value/g.target*100)),met:value!==null&&value>=g.target,history};}
