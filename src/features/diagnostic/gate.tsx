'use client';
import { createContext,useContext,type ReactNode } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useProfessionalData } from './local';
import { ProfileForm } from './profile';
import { AutoPlan } from '../evolution/auto';
import { usePathname } from 'next/navigation';
const ProfessionalContext=createContext<ReturnType<typeof useProfessionalData>['data']>(null);
export function useProfessional(){const data=useContext(ProfessionalContext);if(!data||!data.profile)throw new Error('Perfil não disponível.');return {...data,profile:data.profile};}
export function ProfessionalGate({children}:{children:ReactNode}){const {data,error}=useProfessionalData();const path=usePathname();if(path.startsWith('/app/configuracoes'))return <>{children}</>;if(error)return <Card className="space-y-3"><h1 className="text-xl font-semibold">Não foi possível ler os dados locais</h1><p className="text-sm text-muted-foreground">Nenhum registro foi substituído. Recarregue a página ou verifique seu backup em Configurações.</p><Button onClick={()=>location.reload()}>Recarregar</Button></Card>;if(!data)return <Card role="status">Carregando seu perfil local…</Card>;if(!data.profile)return <ProfileForm/>;return <ProfessionalContext.Provider value={data}><AutoPlan/>{children}</ProfessionalContext.Provider>;}
