'use client';
import { createContext,Fragment,useContext,useEffect,useLayoutEffect,useState,useSyncExternalStore,type ReactNode } from 'react';
import { LocalVault,type VaultSnapshot } from '@/lib/database/repository';
import { SessionAvailable } from '@/features/auth/session-gate';
import { VaultAccess } from './access';
import { Card } from '@/components/ui/card';
const VaultContext=createContext<LocalVault|null>(null);
export function useVault(){const vault=useContext(VaultContext);if(!vault)throw new Error('Cofre indisponível.');return vault;}
export function useVaultSnapshot():VaultSnapshot{const vault=useVault();return useSyncExternalStore(vault.subscribe,vault.getSnapshot,vault.getSnapshot);}
function Gate({children}:{children:ReactNode}){const {state,generation,notice}=useVaultSnapshot();return state==='unlocked'?<Fragment key={generation}>{notice&&<p role="status" className="mb-4 rounded-xl border border-success/40 bg-card p-4 text-sm">{notice}</p>}{children}</Fragment>:<VaultAccess state={state}/>;}
function ActiveVault({vault,children}:{vault:LocalVault;children:ReactNode}){const authorized=useContext(SessionAvailable);useLayoutEffect(()=>{vault.setAuthorized(authorized);},[vault,authorized]);return <VaultContext.Provider value={vault}><Gate>{children}</Gate></VaultContext.Provider>;}
export function VaultProvider({uid,children}:{uid:string;children:ReactNode}){
 const [instance,setInstance]=useState<{uid:string;vault:LocalVault}|null>(null);
 useEffect(()=>{const vault=new LocalVault(uid);setInstance({uid,vault});void vault.init();const activity=()=>vault.activity();const tick=()=>vault.tick();const hide=()=>vault.lock(false);const timer=window.setInterval(tick,1000);const events=['pointerdown','keydown','touchstart','wheel'] as const;for(const e of events)window.addEventListener(e,activity,{passive:true});document.addEventListener('visibilitychange',tick);window.addEventListener('pagehide',hide);return()=>{clearInterval(timer);for(const e of events)window.removeEventListener(e,activity);document.removeEventListener('visibilitychange',tick);window.removeEventListener('pagehide',hide);vault.dispose();};},[uid]);
 if(!instance||instance.uid!==uid)return <Card role="status">Preparando armazenamento local…</Card>;
 return <ActiveVault vault={instance.vault}>{children}</ActiveVault>;
}
