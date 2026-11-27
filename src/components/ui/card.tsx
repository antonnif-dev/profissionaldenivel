import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';
export function Card({className,...props}:ComponentProps<'section'>){return <section className={cn('rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-sm',className)} {...props}/>;}
export function CardTitle({className,...props}:ComponentProps<'h2'>){return <h2 className={cn('text-lg font-semibold tracking-tight',className)} {...props}/>;}
