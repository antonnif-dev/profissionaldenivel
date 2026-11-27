'use client';
import {useEffect,useState} from 'react';
import {useVault} from '../vault/context';
import {useProfessional} from '../diagnostic/gate';
import {generatePlan} from './model';
import {Button} from '@/components/ui/button';
export function AutoPlan(){const vault=useVault();const {records,profile,signals}=useProfessional();const latest=records.filter(r=>r.data.status==='completed').sort((a,b)=>b.data.completedAt!.localeCompare(a.data.completedAt!))[0];const [error,setError]=useState(false),[attempt,setAttempt]=useState(0);useEffect(()=>{if(!latest)return;const source=latest;let live=true;const id=`plan-auto-${latest.id}`;async function run(){try{if(await vault.get('action_plans',id)){if(live)setError(false);return;}const plan=generatePlan(source.id,source.data.answers,profile,signals);try{await vault.put('action_plans',plan,id,null);}catch(e){if(!await vault.get('action_plans',id))throw e;}if(live)setError(false);}catch{if(live)setError(true);}}void run();return()=>{live=false;};},[vault,latest,profile,signals,attempt]);return error?<div role="alert" className="mb-3 rounded-xl border border-warning p-3 text-sm">Não foi possível gerar o plano automaticamente. <Button variant="outline" onClick={()=>setAttempt(v=>v+1)}>Tentar novamente</Button></div>:null;}
