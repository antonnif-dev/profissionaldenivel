import Dexie, { type Table } from 'dexie';
import { dbName, type StoredRecord, type VaultMeta } from './model';
export class VaultDatabase extends Dexie {
  meta!:Table<VaultMeta,'vault'>;
  records!:Table<StoredRecord,string>;
  constructor(uid:string){
    super(dbName(uid),{autoOpen:false});
    // Version 1: only ciphertext and minimal technical indexes. Future versions must
    // append version(n).stores(...).upgrade(...) without deleting existing records.
    this.version(1).stores({meta:'id',records:'id'});
  }
}
