'use client';
import { getApps, initializeApp } from 'firebase/app';
import { initializeAuth, inMemoryPersistence, type Auth } from 'firebase/auth';
let auth: Auth | undefined;
export function browserAuth(): Auth {
  if (typeof window === 'undefined') throw new Error('Ambiente inválido');
  if (auth) return auth;
  const config = {apiKey:process.env.NEXT_PUBLIC_FIREBASE_API_KEY,authDomain:process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,projectId:process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,appId:process.env.NEXT_PUBLIC_FIREBASE_APP_ID};
  if (Object.values(config).some(v=>!v)) throw new Error('Firebase não configurado');
  const name='creator-pro-auth';
  const app=getApps().find(a=>a.name===name)??initializeApp(config,name);
  auth=initializeAuth(app,{persistence:inMemoryPersistence});
  auth.languageCode='pt-BR';
  return auth;
}
export const firebaseConfigured=Boolean(process.env.NEXT_PUBLIC_FIREBASE_API_KEY&&process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN&&process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID&&process.env.NEXT_PUBLIC_FIREBASE_APP_ID);
