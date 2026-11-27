import { decodeBackup, encodeBackup } from './backup';
import { VaultDatabase } from './db';
import { createMeta, decryptRecord, encryptRecord, MAX_RECORDS, validMeta, verifyMeta, type Entity, type Json, type LocalRecord, type VaultMeta } from './model';
export const IDLE_MS=15*60*1000;
export type VaultState='loading'|'new'|'locked'|'unlocked'|'error';
export type VaultSnapshot={state:VaultState;revision:number;generation:string|null;notice:string|null};
export class LocalVault {
  private db:VaultDatabase;
  private key:CryptoKey|null=null;
  private meta:VaultMeta|null=null;
  private epoch=0;
  private allowed=true;
  private disposed=false;
  private lastActivity=Date.now();
  private channel:BroadcastChannel|null=null;
  private listeners=new Set<()=>void>();
  private scan: {epoch:number;revision:number;promise:Promise<LocalRecord[]>}|null=null;
  private snapshot:VaultSnapshot={state:'loading',revision:0,generation:null,notice:null};
  constructor(private readonly uid:string){this.db=new VaultDatabase(uid);}
  getSnapshot=()=>this.snapshot;
  subscribe=(fn:()=>void)=>{this.listeners.add(fn);return()=>{this.listeners.delete(fn);};};
  private publish(state=this.snapshot.state,notice=this.snapshot.notice){this.scan=null;this.snapshot={state,revision:this.snapshot.revision+1,generation:this.meta?.generation??null,notice};this.listeners.forEach(fn=>fn());}
  async init(){
    // Authorization can pause while IndexedDB opens. Opening contains no plaintext
    // and must not be invalidated by a temporary session recheck.
    try{
      await this.db.open(); if(this.disposed){this.db.close();return;}
      const meta=await this.db.meta.get('vault');if(this.disposed)return;
      if(meta&&!validMeta(meta))throw new Error('Metadados incompatíveis.');
      if(!meta&&await this.db.records.count())throw new Error('Cofre sem metadados.');
      if(this.disposed)return;
      this.meta=meta??null;this.publish(meta?'locked':'new');
      if(typeof BroadcastChannel!=='undefined'){
        this.channel=new BroadcastChannel('cp-vault:'+encodeURIComponent(this.uid));
        this.channel.onmessage=e=>{if(e.data==='reset'){this.lock(false);void this.refresh();}else if(e.data==='lock')this.lock(false);else if(e.data==='change')this.publish();};
      }
    }catch{if(!this.disposed)this.publish('error');}
  }
  private async refresh(){const epoch=this.epoch;try{const m=await this.db.meta.get('vault');if(this.disposed||epoch!==this.epoch)return;if(m&&!validMeta(m))throw new Error();this.meta=m??null;this.publish(m?'locked':'new');}catch{if(!this.disposed&&epoch===this.epoch)this.publish('error');}}
  private check(epoch:number){if(this.disposed||!this.allowed||epoch!==this.epoch)throw new Error('Cofre bloqueado.');if(this.key&&Date.now()-this.lastActivity>=IDLE_MS){this.lock();throw new Error('Cofre bloqueado por inatividade.');}}
  private context(){const epoch=this.epoch;this.check(epoch);if(!this.key||!this.meta)throw new Error('Desbloqueie o cofre.');return {epoch,key:this.key,meta:this.meta};}
  private async sameGeneration(expected:VaultMeta|null){const m=await this.db.meta.get('vault');if((m?.generation??null)!==(expected?.generation??null))throw new Error('Cofre alterado em outra aba. Bloqueie e entre novamente.');}
  setAuthorized(allowed:boolean){if(this.allowed!==allowed){this.allowed=allowed;this.epoch++;this.scan=null;if(allowed)this.publish();}}
  activity(){if(this.key){if(Date.now()-this.lastActivity>=IDLE_MS)this.lock();else if(this.allowed)this.lastActivity=Date.now();}}
  tick(){if(this.key&&Date.now()-this.lastActivity>=IDLE_MS)this.lock();}
  lock(broadcast=true){if(this.disposed)return;if(this.snapshot.state==='loading'||this.snapshot.state==='error')return;this.epoch++;this.key=null;this.publish(this.meta?'locked':'new',null);if(broadcast)this.channel?.postMessage('lock');}
  dispose(){this.disposed=true;this.epoch++;this.key=null;this.meta=null;this.scan=null;this.channel?.close();this.channel=null;this.db.close();this.listeners.clear();}
  private unlocked(meta:VaultMeta,key:CryptoKey){this.meta=meta;this.key=key;this.lastActivity=Date.now();this.publish('unlocked',null);}
  async create(password:string){const epoch=this.epoch;this.check(epoch);if(this.meta||this.snapshot.state!=='new')throw new Error('Cofre já existente.');const {meta,key}=await createMeta(this.uid,password);this.check(epoch);await this.db.transaction('rw',this.db.meta,this.db.records,async()=>{this.check(epoch);await this.sameGeneration(null);if(await this.db.records.count())throw new Error('Existem registros anteriores.');this.check(epoch);await this.db.meta.add(meta);});this.check(epoch);this.unlocked(meta,key);this.channel?.postMessage('reset');}
  async unlock(password:string){const epoch=this.epoch;this.check(epoch);const meta=await this.db.meta.get('vault');if(!meta)throw new Error('Cofre inexistente.');const key=await verifyMeta(this.uid,meta,password);this.check(epoch);await this.sameGeneration(meta);this.check(epoch);this.unlocked(meta,key);}
  // Share only the current in-flight scan; never retain a decrypted cache.
  private async readAll():Promise<LocalRecord[]> {
    const {epoch,key,meta}=this.context();const revision=this.snapshot.revision;
    if(this.scan?.epoch===epoch&&this.scan.revision===revision)return this.scan.promise;
    const promise=(async()=>{
      const rows=await this.db.transaction('r',this.db.meta,this.db.records,async()=>{await this.sameGeneration(meta);return this.db.records.toArray();});this.check(epoch);
      const result:LocalRecord[]=[];
      for(const row of rows){this.check(epoch);result.push(await decryptRecord(this.uid,key,row));}
      this.check(epoch);await this.sameGeneration(meta);this.check(epoch);
      if(this.snapshot.revision!==revision)throw new Error('Dados alterados durante a leitura.');
      return result;
    })();
    this.scan={epoch,revision,promise};
    try{return await promise;}finally{if(this.scan?.promise===promise)this.scan=null;}
  }
  async list<T extends Json=Json>(entity:Entity):Promise<LocalRecord<T>[]> {
    const {epoch}=this.context();const rows=await this.readAll();this.check(epoch);
    return rows.filter(r=>r.entity===entity).sort((a,b)=>b.updatedAt.localeCompare(a.updatedAt)).map(r=>structuredClone(r) as LocalRecord<T>);
  }
  assertUnlocked(){this.context();}
  async get<T extends Json=Json>(entity:Entity,id:string):Promise<LocalRecord<T>|undefined>{const {epoch,key,meta}=this.context();const row=await this.db.transaction('r',this.db.meta,this.db.records,async()=>{await this.sameGeneration(meta);return this.db.records.get(id);});this.check(epoch);if(!row)return;const r=await decryptRecord(this.uid,key,row);this.check(epoch);if(r.entity!==entity)return;return r as LocalRecord<T>;}
  async put<T extends Json>(entity:Entity,data:T,id:string=crypto.randomUUID(),expectedUpdatedAt?:string|null):Promise<LocalRecord<T>>{
    const {epoch,key,meta}=this.context();const existing=await this.db.records.get(id);this.check(epoch);const previous=existing?await decryptRecord(this.uid,key,existing):null;if(previous&&previous.entity!==entity)throw new Error('Entidade incorreta.');if(expectedUpdatedAt!==undefined&&(previous?.updatedAt??null)!==expectedUpdatedAt)throw new Error('Registro alterado. Reabra antes de salvar.');const now=new Date(Math.max(Date.now(),previous?Date.parse(previous.updatedAt)+1:0)).toISOString();const record:LocalRecord<T>={id,entity,version:1,createdAt:previous?.createdAt??now,updatedAt:previous&&previous.createdAt>now?previous.createdAt:now,data};const row=await encryptRecord(this.uid,key,record);this.check(epoch);
    await this.db.transaction('rw',this.db.meta,this.db.records,async()=>{await this.sameGeneration(meta);const current=await this.db.records.get(id);if(current?.encrypted.ciphertext!==existing?.encrypted.ciphertext)throw new Error('Registro alterado. Recarregue e tente novamente.');if(!current&&await this.db.records.count()>=MAX_RECORDS)throw new Error('Limite de registros locais.');this.check(epoch);await this.db.records.put(row);});this.check(epoch);this.changed();return record;
  }
  async remove(entity:Entity,id:string,expectedUpdatedAt?:string){const {epoch,key,meta}=this.context();const row=await this.db.records.get(id);if(!row)return;const record=await decryptRecord(this.uid,key,row);if(record.entity!==entity)throw new Error('Entidade incorreta.');if(expectedUpdatedAt!==undefined&&record.updatedAt!==expectedUpdatedAt)throw new Error('Registro alterado. Reabra antes de excluir.');this.check(epoch);await this.db.transaction('rw',this.db.meta,this.db.records,async()=>{await this.sameGeneration(meta);const current=await this.db.records.get(id);if(current?.encrypted.ciphertext!==row.encrypted.ciphertext)throw new Error('Registro alterado.');this.check(epoch);await this.db.records.delete(id);});this.check(epoch);this.changed();}
  private changed(){this.publish();this.channel?.postMessage('change');}
  async exportBackup(){const {epoch,key,meta}=this.context();const rows=await this.db.transaction('r',this.db.meta,this.db.records,async()=>{await this.sameGeneration(meta);return this.db.records.toArray();});this.check(epoch);for(const row of rows){await decryptRecord(this.uid,key,row);this.check(epoch);}const text=await encodeBackup(this.uid,key,meta,rows);this.check(epoch);return text;}
  async restoreBackup(password:string,text:string){const epoch=this.epoch;this.check(epoch);const expected=await this.db.meta.get('vault')??null;const {meta,key,rows}=await decodeBackup(this.uid,password,text);this.check(epoch);await this.db.transaction('rw',this.db.meta,this.db.records,async()=>{await this.sameGeneration(expected);this.check(epoch);await this.db.records.clear();if(rows.length)await this.db.records.bulkAdd(rows);this.check(epoch);await this.db.meta.put(meta);});this.check(epoch);this.epoch++;this.unlocked(meta,key);this.publish('unlocked','Backup restaurado com sucesso. Os registros anteriores foram substituídos.');this.channel?.postMessage('reset');}
  async erase(){const epoch=this.epoch;this.check(epoch);const expected=await this.db.meta.get('vault')??null;await this.db.transaction('rw',this.db.meta,this.db.records,async()=>{await this.sameGeneration(expected);this.check(epoch);await this.db.records.clear();this.check(epoch);await this.db.meta.clear();});this.check(epoch);this.epoch++;this.key=null;this.meta=null;this.publish('new',null);this.channel?.postMessage('reset');}
}
