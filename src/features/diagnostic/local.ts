'use client';
import { useEffect,useState } from 'react';
import { useVault,useVaultSnapshot } from '../vault/context';
import type { LocalRecord } from '../../lib/database/model';
import { validAssessment,validProfile,type Assessment,type Profile } from './model';
import type { LocalSignals } from '../recommendations/engine';
export const PROFILE_ID='onboarding-profile-v1';
export function useProfessionalData(){const vault=useVault();const {revision}=useVaultSnapshot();const [state,setState]=useState<{profile:Profile|null;records:LocalRecord<Assessment>[];signals:LocalSignals}|null>(null);const [error,setError]=useState(false);useEffect(()=>{let active=true;async function read(){try{const [profile,records,backup,expenses,revenues]=await Promise.all([vault.get('onboarding_responses',PROFILE_ID),vault.list('diagnostic_assessments'),vault.get<{generatedAt:string}>('backup_metadata','last-backup'),vault.list('financial_expenses'),vault.list('financial_revenues')]);if(profile&&!validProfile(profile.data)||records.some(r=>!validAssessment(r.data)))throw new Error('Dados incompatíveis.');if(active){setState({profile:profile?profile.data as Profile:null,records:records as LocalRecord<Assessment>[],signals:{lastBackup:backup?.data.generatedAt??null,expenseCount:expenses.length,revenueCount:revenues.length,now:Date.now()}});setError(false);}}catch{if(active){setState(null);setError(true);}}}void read();return()=>{active=false;};},[vault,revision]);return {data:state,error};}
