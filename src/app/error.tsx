"use client";
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
export default function ErrorPage({reset}:{error:Error & {digest?:string};reset:()=>void}){return <main id="main" className="mx-auto max-w-xl p-6"><Card className="space-y-4"><AlertTriangle aria-hidden="true" className="text-warning"/><h1 className="text-xl font-semibold">Não foi possível carregar esta área</h1><p className="text-muted-foreground">Tente novamente. Se o problema persistir, recarregue a página. Não apague os dados do navegador sem um backup.</p><div className="flex flex-wrap gap-2"><Button onClick={reset}><RefreshCw size={16} aria-hidden="true"/>Tentar novamente</Button><Button variant="outline" onClick={()=>location.reload()}>Recarregar página</Button></div></Card></main>}
