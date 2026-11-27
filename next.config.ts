import type { NextConfig } from 'next';
const security = [
 {key:'X-Content-Type-Options',value:'nosniff'},
 {key:'X-Frame-Options',value:'DENY'},
 {key:'Referrer-Policy',value:'no-referrer'},
 {key:'Permissions-Policy',value:'camera=(), microphone=(), geolocation=(), payment=()'},
 ...(process.env.NODE_ENV==='production'?[{key:'Strict-Transport-Security',value:'max-age=31536000'}]:[]),
];
const privateHeaders=[{key:'X-Robots-Tag',value:'noindex, nofollow'},{key:'Cache-Control',value:'private, no-store, max-age=0'}];
const config: NextConfig={poweredByHeader:false,reactStrictMode:true,async headers(){return [
 {source:'/:path*',headers:security},
 ...['/','/app/:path*','/admin/:path*','/api/:path*','/auth/:path*','/login','/primeiro-acesso','/recuperar-senha'].map(source=>({source,headers:privateHeaders})),
];}};
export default config;
