import { NextRequest,NextResponse } from 'next/server';
import { cookieName,validateCookie,SessionError } from '@/lib/authorization/session';
export async function proxy(request:NextRequest){
  const path=request.nextUrl.pathname;
  if(/^\/(app|admin)(\/|$)/.test(path)){
    try{const p=await validateCookie(request.cookies.get(cookieName)?.value);const required=path.startsWith('/admin')?'admin':'client';if(p.role!==required)return NextResponse.redirect(new URL(p.role==='admin'?'/admin':'/app',request.url));}
    catch(error){return NextResponse.redirect(new URL(error instanceof SessionError&&error.status===503?'/login?reconectar=1':'/login',request.url));}
  }
  const nonce=Buffer.from(crypto.randomUUID()).toString('base64');
  const dev=process.env.NODE_ENV!=='production';
  const csp=["default-src 'self'",`script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${dev?" 'unsafe-eval'":''}`,"style-src 'self' 'unsafe-inline'","img-src 'self' data: blob:","font-src 'self'","connect-src 'self' https://identitytoolkit.googleapis.com https://securetoken.googleapis.com https://www.googleapis.com"+(dev?' ws: wss:':''),"object-src 'none'","base-uri 'none'","form-action 'self'","frame-ancestors 'none'"].join('; ');
  const headers=new Headers(request.headers);headers.set('Content-Security-Policy',csp);headers.set('x-nonce',nonce);
  const response=NextResponse.next({request:{headers}});response.headers.set('Content-Security-Policy',csp);return response;
}
export const config={matcher:['/((?!api/|_next/|favicon.ico|icon.svg|robots.txt|sitemap.xml).*)']};
