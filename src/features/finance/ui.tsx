'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import type {ReactNode} from 'react';
import {Card} from '@/components/ui/card';
import {Input} from '@/components/ui/input';
import {Wallet,ArrowDownLeft,ArrowUpRight,Calculator,Target} from 'lucide-react';
import type {Period} from './model';
const tabs=[['','Visão geral',Wallet],['/receitas','Receitas',ArrowDownLeft],['/despesas','Despesas',ArrowUpRight],['/calculadoras','Calculadoras',Calculator],['/metas','Metas',Target]] as const;
export function FinanceNav(){const path=usePathname();return <nav aria-label="Finanças" className="flex flex-wrap gap-2">{tabs.map(([url,label,Icon])=>{const href='/app/financas'+url;return <Link key={href} href={href} aria-current={path===href?'page':undefined} className={`flex min-h-11 items-center gap-2 rounded-xl border px-3 py-2 text-sm ${path===href?'border-primary bg-primary/10 text-primary font-semibold':'border-border bg-card text-muted-foreground hover:text-foreground'}`}><Icon size={16}/>{label}</Link>;})}</nav>;}
export function Heading({title,description}:{title:string;description:string}){return <div className="space-y-2"><p className="text-sm font-semibold text-primary">Gestão financeira</p><h1 className="text-3xl font-bold tracking-tight">{title}</h1><p className="text-muted-foreground">{description}</p><FinanceNav/></div>;}
export function Field({label,children}:{label:string;children:ReactNode}){return <label className="block min-w-0 space-y-1.5 text-sm font-medium"><span>{label}</span>{children}</label>;}
export const selectClass='min-h-12 w-full rounded-xl border border-border bg-background px-3 py-2 text-base';
export function PeriodFields({period,onChange}:{period:Period;onChange:(v:Period)=>void}){return <div className="grid gap-3 sm:grid-cols-2"><Field label="De"><Input type="date" value={period.from} onChange={e=>onChange({...period,from:e.target.value})}/></Field><Field label="Até"><Input type="date" value={period.to} onChange={e=>onChange({...period,to:e.target.value})}/></Field></div>;}
export function ReadState({error}:{error:boolean}){return <Card role={error?'alert':'status'}>{error?'Não foi possível ler os registros financeiros. Verifique o cofre ou um backup válido.':'Carregando registros do cofre…'}</Card>;}
export function Metric({label,value,detail}:{label:string;value:string;detail?:string}){return <Card className="min-w-0 space-y-2"><p className="text-sm text-muted-foreground">{label}</p><p className="break-words text-2xl font-bold tabular-nums">{value}</p>{detail&&<p className="text-xs text-muted-foreground">{detail}</p>}</Card>;}
