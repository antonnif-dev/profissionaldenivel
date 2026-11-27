import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';
export function Input({className,...props}:ComponentProps<'input'>){return <input className={cn('min-h-12 w-full rounded-xl border border-border bg-background px-3 py-2 text-base placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50',className)} {...props}/>;}
