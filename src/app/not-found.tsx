import Link from 'next/link';
import { Button } from '@/components/ui/button';
export default function NotFound(){return <main id="main" className="grid min-h-dvh place-items-center p-6"><div className="max-w-md space-y-4 text-center"><p className="text-primary font-semibold">404</p><h1 className="text-3xl font-bold">Página não encontrada</h1><p className="text-muted-foreground">Confira o endereço ou retorne à área de acesso.</p><Button asChild><Link href="/">Voltar ao início</Link></Button></div></main>;}
