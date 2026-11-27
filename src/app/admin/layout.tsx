import type { ReactNode } from 'react';
import { requirePage } from '@/lib/authorization/session';
import { SessionGate } from '@/features/auth/session-gate';
import { AdminShell } from '@/features/admin/shell';
export const runtime='nodejs';
export const dynamic='force-dynamic';
export default async function Layout({children}:{children:ReactNode}){const session=await requirePage('admin');return <SessionGate uid={session.uid} role={session.role}><AdminShell>{children}</AdminShell></SessionGate>;}
