import Link from 'next/link';
import { requirePage } from '@/lib/authorization/session';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { HardDrive,ShieldCheck } from 'lucide-react';
export default async function Page(){await requirePage('client');return <div className="space-y-5"><h1 className="text-3xl font-bold">Configurações</h1><p className="text-muted-foreground">Controle os recursos de armazenamento e privacidade da sua conta.</p><div className="grid gap-4 md:grid-cols-2"><Card className="space-y-3"><HardDrive className="text-primary"/><h2 className="text-xl font-semibold">Backup</h2><p className="text-muted-foreground text-sm">Exporte e restaure seus registros.</p><Button asChild variant="outline"><Link href="/app/configuracoes/backup">Abrir backup</Link></Button></Card><Card className="space-y-3"><ShieldCheck className="text-primary"/><h2 className="text-xl font-semibold">Privacidade</h2><p className="text-muted-foreground text-sm">Bloqueie o cofre ou exclua dados locais.</p><Button asChild variant="outline"><Link href="/app/configuracoes/privacidade">Abrir privacidade</Link></Button></Card></div></div>;}
