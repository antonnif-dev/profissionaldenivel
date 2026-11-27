import { cert,initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
const {FIREBASE_ADMIN_PROJECT_ID:projectId,FIREBASE_ADMIN_CLIENT_EMAIL:clientEmail,FIREBASE_ADMIN_PRIVATE_KEY:key,NEXT_PUBLIC_FIREBASE_PROJECT_ID:publicProject}=process.env;
if(!projectId||!clientEmail||!key||publicProject!==projectId)throw new Error('Configuração administrativa ausente ou projeto divergente.');
export const auth=getAuth(initializeApp({credential:cert({projectId,clientEmail,privateKey:key.replace(/\\n/g,'\n')}),projectId}));
