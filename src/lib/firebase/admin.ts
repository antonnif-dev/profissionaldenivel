import 'server-only';
import { cert, getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
export function adminAuth(){
  const projectId=process.env.FIREBASE_ADMIN_PROJECT_ID;
  const clientEmail=process.env.FIREBASE_ADMIN_CLIENT_EMAIL;
  const privateKey=process.env.FIREBASE_ADMIN_PRIVATE_KEY?.replace(/\\n/g,'\n');
  if(!projectId||!clientEmail||!privateKey||projectId!==process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID) throw new Error('Firebase Admin não configurado ou projeto divergente');
  const name='creator-pro-admin';
  const app=getApps().find(a=>a.name===name)??initializeApp({credential:cert({projectId,clientEmail,privateKey}),projectId},name);
  return getAuth(app);
}
