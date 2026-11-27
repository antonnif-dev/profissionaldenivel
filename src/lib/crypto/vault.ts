// Browser Web Crypto only. This module also runs in Node 22 unit tests.
export const CRYPTO_VERSION = 1 as const;
export const ITERATIONS = 600_000;
export const MAX_BACKUP_BYTES = 32 * 1024 * 1024;
const encoder = new TextEncoder();
const decoder = new TextDecoder('utf-8', { fatal: true });
export type Cipher = { iv: string; ciphertext: string };
export type Kdf = { version: 1; salt: string; iterations: number };
export function bytesToBase64(bytes: Uint8Array): string {
  let text = '';
  for (let i = 0; i < bytes.length; i += 8192) text += String.fromCharCode(...bytes.subarray(i, i + 8192));
  return btoa(text);
}
export function base64ToBytes(text: string): Uint8Array<ArrayBuffer> {
  if (text.length % 4 !== 0 || !/^[A-Za-z0-9+/]*={0,2}$/.test(text)) throw new Error('Codificação inválida.');
  const raw = atob(text); const bytes = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
  if (bytesToBase64(bytes) !== text) throw new Error('Codificação inválida.');
  return bytes;
}
export function randomBytes(length: number) { return crypto.getRandomValues(new Uint8Array(length)); }
export function newKdf(): Kdf { return { version: CRYPTO_VERSION, salt: bytesToBase64(randomBytes(32)), iterations: ITERATIONS }; }
export function validKdf(value: unknown): value is Kdf {
  if (!value || typeof value !== 'object') return false;
  const v = value as Partial<Kdf>;
  try { return v.version === 1 && v.iterations === ITERATIONS && typeof v.salt === 'string' && v.salt.length === 44 && base64ToBytes(v.salt).length === 32; } catch { return false; }
}
export function validCipher(value: unknown, max = MAX_BACKUP_BYTES): value is Cipher {
  if (!value || typeof value !== 'object') return false;
  const v = value as Partial<Cipher>;
  try { if(typeof v.iv !== 'string' || v.iv.length !== 16 || base64ToBytes(v.iv).length !== 12 || typeof v.ciphertext !== 'string' || v.ciphertext.length > Math.ceil(max / 3) * 4) return false; const length=base64ToBytes(v.ciphertext).length; return length>=16 && length<=max; } catch { return false; }
}
export const validVaultPassword = (password: string) => password.length >= 12 && password.length <= 1024;
export async function deriveKey(password: string, kdf: Kdf): Promise<CryptoKey> {
  if (!validKdf(kdf) || !validVaultPassword(password)) throw new Error('Senha ou parâmetros inválidos.');
  const bytes = encoder.encode(password);
  try {
    const material = await crypto.subtle.importKey('raw', bytes, 'PBKDF2', false, ['deriveKey']);
    return await crypto.subtle.deriveKey({name:'PBKDF2', hash:'SHA-256', salt:base64ToBytes(kdf.salt), iterations:kdf.iterations}, material, {name:'AES-GCM',length:256}, false, ['encrypt','decrypt']);
  } finally { bytes.fill(0); }
}
export function aad(uid: string, purpose: string, id = '') { return JSON.stringify(['creator-pro',CRYPTO_VERSION,uid,purpose,id]); }
export async function seal(key: CryptoKey, value: unknown, associated: string): Promise<Cipher> {
  const iv = randomBytes(12), bytes = encoder.encode(JSON.stringify(value));
  try {
    const result = await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:encoder.encode(associated),tagLength:128},key,bytes);
    return {iv:bytesToBase64(iv),ciphertext:bytesToBase64(new Uint8Array(result))};
  } finally { bytes.fill(0); }
}
export async function unseal(key: CryptoKey, cipher: Cipher, associated: string): Promise<unknown> {
  if (!validCipher(cipher)) throw new Error('Registro criptografado inválido.');
  const plain = new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:base64ToBytes(cipher.iv),additionalData:encoder.encode(associated),tagLength:128},key,base64ToBytes(cipher.ciphertext)));
  try { return JSON.parse(decoder.decode(plain)) as unknown; } finally { plain.fill(0); }
}
