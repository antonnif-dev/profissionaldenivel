import type { Metadata } from 'next';
import { LoginForm } from '@/features/auth/flow';
export const metadata:Metadata={title:'Entrar'};
export default function Login(){return <LoginForm/>;}
