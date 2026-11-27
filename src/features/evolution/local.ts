'use client';
import {useEffect,useState} from 'react';
import {useVault,useVaultSnapshot} from '../vault/context';
import type {Json,LocalRecord,Entity} from '../../lib/database/model';
import {validPlan,type Plan} from './model';
export function useLocalRecords<T extends Json>(entity:Entity,validate:(value:unknown)=>value is T){const vault=useVault(),{revision}=useVaultSnapshot();const [data,setData]=useState<LocalRecord<T>[]|null>(null),[error,setError]=useState(false);useEffect(()=>{let live=true;void vault.list<T>(entity).then(rows=>{if(!rows.every(r=>validate(r.data)))throw new Error('Dados incompatíveis');if(live){setData(rows);setError(false);}}).catch(()=>{if(live){setData(null);setError(true);}});return()=>{live=false;};},[vault,revision,entity,validate]);return {data,error};}
export const usePlans=()=>useLocalRecords<Plan>('action_plans',validPlan);
