import { aad, deriveKey, newKdf, seal, unseal, validCipher, validKdf, type Cipher, type Kdf } from '../crypto/vault';
export const DATA_VERSION = 1 as const;
export const ENTITIES = ['professional_profiles','onboarding_responses','diagnostic_assessments','diagnostic_answers','action_plans','action_tasks','learning_progress','learning_notes','favorites','financial_revenues','financial_expenses','financial_goals','financial_categories','performance_records','performance_experiments','calendar_events','security_assessments','image_analysis_reports','user_preferences','backup_metadata'] as const;
export type Entity = typeof ENTITIES[number];
export type Json = null | boolean | number | string | Json[] | { [key:string]: Json };
export type LocalRecord<T extends Json = Json> = { id:string; entity:Entity; version:1; createdAt:string; updatedAt:string; data:T };
export type VaultMeta = { id:'vault'; schema:1; generation:string; kdf:Kdf; verifier:Cipher };
export type StoredRecord = { id:string; encrypted:Cipher };
export const MAX_RECORD_BYTES = 1024 * 1024;
export const MAX_RECORDS = 20_000;
export const dbName = (uid:string) => { if(!uid || uid.length>128) throw new Error('Conta inválida.'); return 'creator-pro-vault-v1:'+encodeURIComponent(uid); };
export function isId(x:unknown): x is string { return typeof x==='string' && /^[a-zA-Z0-9_-]{1,128}$/.test(x); }
function isDate(x:unknown):x is string { return typeof x==='string' && Number.isFinite(Date.parse(x)) && new Date(x).toISOString()===x; }
export function isJson(x:unknown, depth=0): x is Json {
  if(depth>40) return false;
  if(x===null || typeof x==='string' || typeof x==='boolean') return true;
  if(typeof x==='number') return Number.isFinite(x);
  if(Array.isArray(x)) return x.every(v=>isJson(v,depth+1));
  if(typeof x!=='object' || (Object.getPrototypeOf(x)!==Object.prototype && Object.getPrototypeOf(x)!==null)) return false;
  return Object.entries(x).every(([k,v])=>!['__proto__','constructor','prototype'].includes(k)&&isJson(v,depth+1));
}
export function validRecord(x:unknown):x is LocalRecord {
  if(!x || typeof x!=='object') return false;
  const r=x as Partial<LocalRecord>;
  return isId(r.id) && ENTITIES.includes(r.entity as Entity) && r.version===1 && isDate(r.createdAt) && isDate(r.updatedAt) && r.updatedAt>=r.createdAt && isJson(r.data);
}
export function validMeta(x:unknown):x is VaultMeta {
  if(!x||typeof x!=='object')return false;
  const m=x as Partial<VaultMeta>;
  return m.id==='vault' && m.schema===DATA_VERSION && isId(m.generation) && validKdf(m.kdf) && validCipher(m.verifier,1024);
}
export function validStored(x:unknown):x is StoredRecord {
  if(!x||typeof x!=='object')return false;
  const r=x as Partial<StoredRecord>;return isId(r.id)&&validCipher(r.encrypted,MAX_RECORD_BYTES+16);
}
export async function createMeta(uid:string,password:string) {
  const kdf=newKdf(), key=await deriveKey(password,kdf), generation=crypto.randomUUID();
  const verifier=await seal(key,{check:'creator-pro-vault-v1'},aad(uid,'verifier',generation));
  const meta:VaultMeta={id:'vault',schema:DATA_VERSION,generation,kdf,verifier}; return {meta,key};
}
export async function verifyMeta(uid:string,meta:VaultMeta,password:string) {
  if(!validMeta(meta))throw new Error('Versão ou metadados inválidos.');
  const key=await deriveKey(password,meta.kdf);
  const check=await unseal(key,meta.verifier,aad(uid,'verifier',meta.generation));
  if(JSON.stringify(check)!=='{"check":"creator-pro-vault-v1"}')throw new Error('Cofre inválido.');return key;
}
export async function encryptRecord(uid:string,key:CryptoKey,record:LocalRecord):Promise<StoredRecord> {
  if(!validRecord(record)||new TextEncoder().encode(JSON.stringify(record)).length>MAX_RECORD_BYTES)throw new Error('Registro inválido ou muito grande.');
  return {id:record.id,encrypted:await seal(key,record,aad(uid,'record',record.id))};
}
export async function decryptRecord(uid:string,key:CryptoKey,row:StoredRecord):Promise<LocalRecord> {
  if(!validStored(row))throw new Error('Registro inválido.');
  const value=await unseal(key,row.encrypted,aad(uid,'record',row.id));
  if(!validRecord(value)||value.id!==row.id)throw new Error('Registro incompatível.');return value;
}
