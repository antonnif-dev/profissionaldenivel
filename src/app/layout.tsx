import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import '@fontsource-variable/inter';
import './globals.css';
import { product } from '@/config/product';
import { canonicalOrigin } from '@/config/server';
const origin=canonicalOrigin();
export const dynamic="force-dynamic";
export const metadata:Metadata={...(origin?{metadataBase:new URL(origin)}:{}),title:{default:product.name,template:`%s | ${product.name}`},description:product.description,applicationName:product.name,robots:{index:false,follow:false},openGraph:{title:product.name,description:product.description,locale:'pt_BR',type:'website',siteName:product.name}};
export const viewport:Viewport={width:'device-width',initialScale:1,themeColor:'#0f1117'};
export default function RootLayout({children}:{children:ReactNode}){return <html lang="pt-BR" data-theme="dark" suppressHydrationWarning><body><a className="skip" href="#main">Pular para o conteúdo</a>{children}</body></html>;}
