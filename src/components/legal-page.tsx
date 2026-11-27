import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Brand } from '@/components/brand';
import { ThemeToggle } from '@/components/theme';
import { legalIdentity } from '@/config/server';
export function LegalPage({title,children}:{title:string;children:ReactNode}){const legal=legalIdentity();return <div className="mx-auto max-w-4xl px-5 py-7 sm:px-10"><header className="flex items-center justify-between"><Brand/><ThemeToggle/></header><main id="main" className="mt-10 rounded-2xl border border-border bg-card p-5 sm:p-10"><Link href="/login" className="inline-flex gap-2 items-center text-sm text-muted-foreground hover:underline"><ArrowLeft size={16}/> Voltar ao acesso</Link><h1 className="mt-6 text-3xl font-bold tracking-tight">{title}</h1><div className="mt-7 space-y-5 text-sm leading-7 [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-foreground [&_p]:text-muted-foreground">{children}<h2>Responsável e contato</h2>{legal.name&&legal.id&&legal.email?<p>{legal.name} • {legal.id} • <a className="underline" href={`mailto:${legal.email}`}>{legal.email}</a></p>:<p>Identificação comercial e canal de suporte pendentes de configuração antes da publicação.</p>}</div></main></div>;}
