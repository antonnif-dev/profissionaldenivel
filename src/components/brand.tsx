import { Layers3 } from 'lucide-react';
import { product } from '@/config/product';
export function Brand(){return <div className="flex items-center gap-3"><span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground"><Layers3 size={22} aria-hidden/></span><span className="text-xl font-bold tracking-tight">{product.name}</span></div>;}
