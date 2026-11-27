import Link from 'next/link';
import { AuthFrame } from '@/components/auth-frame';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
export default function Page(){return <AuthFrame><h1 className="mb-3 text-3xl font-bold">Primeiro acesso</h1><p className="mb-6 text-muted-foreground">Seu acesso é criado pelo administrador após a confirmação do pagamento externo.</p><Card className="space-y-5"><ol className="list-decimal space-y-3 pl-5 text-sm"><li>Abra o link de definição de senha enviado pelo responsável.</li><li>Defina uma senha forte e faça login.</li><li>Confirme seu e-mail.</li><li>Configure o aplicativo autenticador e entre novamente.</li></ol><Button asChild className="w-full"><Link href="/login">Ir para o login</Link></Button><Button asChild variant="outline" className="w-full"><Link href="/recuperar-senha">Solicitar novo link de senha</Link></Button></Card></AuthFrame>;}
