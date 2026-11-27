import 'server-only';
export function canonicalOrigin():string|undefined {
 const raw=process.env.APP_URL;
 if(!raw)return undefined;
 try {const url=new URL(raw); if(url.username||url.password||url.search||url.hash||url.pathname!=='/')return undefined; if(url.protocol!=='https:'&&!(process.env.NODE_ENV!=='production'&&url.protocol==='http:'&&url.hostname==='localhost'))return undefined; return url.origin;}catch{return undefined;}
}
export const legalIdentity=()=>({name:process.env.PRODUCT_LEGAL_NAME||'',id:process.env.PRODUCT_LEGAL_ID||'',email:process.env.PRODUCT_SUPPORT_EMAIL||''});
