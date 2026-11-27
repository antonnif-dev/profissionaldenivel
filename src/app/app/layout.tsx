import type { ReactNode } from 'react';
import { requirePage } from '@/lib/authorization/session';
import { SessionGate } from '@/features/auth/session-gate';
import { VaultProvider } from '@/features/vault/context';
import { ProfessionalGate } from '@/features/diagnostic/gate';
import { ClientShell } from '@/features/vault/shell';
export const runtime='nodejs';
export const dynamic='force-dynamic';
export default async function Layout({children}:{children:ReactNode}){const session=await requirePage('client');return <SessionGate uid={session.uid} role={session.role}><VaultProvider key={session.uid} uid={session.uid}><ClientShell><ProfessionalGate>{children}</ProfessionalGate></ClientShell></VaultProvider></SessionGate>;}
