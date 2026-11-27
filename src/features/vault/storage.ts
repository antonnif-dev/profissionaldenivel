export async function requestPersistence():Promise<boolean>{return typeof navigator.storage?.persist==='function'?navigator.storage.persist():false;}
export async function persistenceStatus():Promise<boolean|null>{return typeof navigator.storage?.persisted==='function'?navigator.storage.persisted():null;}
export async function storageEstimate(){return typeof navigator.storage?.estimate==='function'?navigator.storage.estimate():null;}
export function downloadBackup(text:string){const url=URL.createObjectURL(new Blob([text],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download=`creator-pro-backup-${new Date().toISOString().slice(0,10)}.cpvault`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
