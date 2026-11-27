import { randomBytes } from 'node:crypto';
import { auth } from './firebase-admin.mjs';
const email=process.argv[2]?.trim();const displayName=process.argv[3]?.trim();
if(!email||!displayName||!/^\S+@\S+\.\S+$/.test(email)){console.error('Uso: npm run admin:init -- email nome');process.exit(1);}
let uid;
try{
  let pageToken;do{const page=await auth.listUsers(1000,pageToken);if(page.users.some(u=>u.customClaims?.role==='admin'))throw new Error('admin-exists');pageToken=page.pageToken;}while(pageToken);
  const user=await auth.createUser({email,displayName,password:randomBytes(32).toString('hex')+'Aa1!',disabled:true,emailVerified:false});uid=user.uid;
  await auth.setCustomUserClaims(uid,{role:'admin',accessGranted:true});await auth.updateUser(uid,{disabled:false});
  console.log('Administrador criado. Use Recuperar senha no site para receber o link oficial. Verifique o e-mail e configure o TOTP.');
}catch{if(uid){try{await auth.updateUser(uid,{disabled:true});await auth.setCustomUserClaims(uid,{role:'admin',accessGranted:false});await auth.revokeRefreshTokens(uid);}catch{/* intervenção manual necessária */}}console.error('Criação não concluída. Confira se existe administrador ou conta parcial desabilitada no Firebase. Nenhuma credencial foi exibida.');process.exitCode=1;}
