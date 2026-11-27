import { aad, deriveKey, MAX_BACKUP_BYTES, seal, unseal, validCipher, validKdf, type Cipher, type Kdf } from '../crypto/vault';
import { decryptRecord, MAX_RECORDS, validMeta, validStored, type StoredRecord, type VaultMeta } from './model';
export type Backup = { format:'creator-pro-vault';version:1;kdf:Kdf;payload:Cipher };
export async function encodeBackup(uid:string,key:CryptoKey,meta:VaultMeta,rows:StoredRecord[]):Promise<string> {
  if(rows.length>MAX_RECORDS)throw new Error('Quantidade de registros acima do limite do backup.');
  const payload=await seal(key,{meta,rows},aad(uid,'backup'));
  const result=JSON.stringify({format:'creator-pro-vault',version:1,kdf:meta.kdf,payload} satisfies Backup);
  if(new TextEncoder().encode(result).length>MAX_BACKUP_BYTES)throw new Error('Backup excede o limite de 32 MB.');return result;
}
export async function decodeBackup(uid:string,password:string,text:string) {
  if(new TextEncoder().encode(text).length>MAX_BACKUP_BYTES)throw new Error('Backup excede 32 MB.');
  const b=JSON.parse(text) as Partial<Backup> | null;
  if(!b||b.format!=='creator-pro-vault'||b.version!==1||!validKdf(b.kdf)||!validCipher(b.payload))throw new Error('Formato de backup incompatível.');
  const key=await deriveKey(password,b.kdf);
  const raw=await unseal(key,b.payload,aad(uid,'backup'));
  if(!raw||typeof raw!=='object')throw new Error('Backup inválido.');
  const {meta,rows}=raw as {meta:unknown;rows:unknown};
  if(!validMeta(meta)||meta.kdf.salt!==b.kdf.salt||meta.kdf.iterations!==b.kdf.iterations||!Array.isArray(rows)||rows.length>MAX_RECORDS||!rows.every(validStored)||new Set(rows.map(r=>r.id)).size!==rows.length)throw new Error('Estrutura de backup inválida.');
  const verifier=await unseal(key,meta.verifier,aad(uid,'verifier',meta.generation));
  if(JSON.stringify(verifier)!=='{"check":"creator-pro-vault-v1"}')throw new Error('Verificador inválido.');
  for(const row of rows)await decryptRecord(uid,key,row);
  // A nova geração invalida conexões de outras abas, inclusive após restaurar um backup antigo.
  const generation=crypto.randomUUID();
  const nextMeta:VaultMeta={...meta,generation,verifier:await seal(key,{check:'creator-pro-vault-v1'},aad(uid,'verifier',generation))};
  return {meta:nextMeta,rows:rows as StoredRecord[],key};
}
