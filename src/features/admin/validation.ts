import { z } from 'zod';
const name=z.string().trim().min(2).max(120);
const email=z.string().trim().max(254).email().transform(v=>v.toLowerCase());
export const createSchema=z.object({name,email,confirmEmail:email,paymentConfirmed:z.literal(true)}).strict().refine(v=>v.email===v.confirmEmail,{message:'Os e-mails devem ser iguais.',path:['confirmEmail']});
export const editSchema=z.object({name,email,confirmEmail:email,identityConfirmed:z.boolean()}).strict().refine(v=>v.email===v.confirmEmail,{message:'Os e-mails devem ser iguais.',path:['confirmEmail']});
export const confirmSchema=z.object({confirmed:z.literal(true)}).strict();
export const identitySchema=z.object({confirmed:z.literal(true),identityConfirmed:z.literal(true)}).strict();
export const uidSchema=z.string().min(1).max(128).refine(v=>!/[\s/\\?#]/.test(v));
export const listSchema=z.object({q:z.string().max(254).default(''),filter:z.enum(['all','active','suspended','pending','verified','mfa']).default('all'),sort:z.enum(['recent','name','last-access']).default('recent'),page:z.coerce.number().int().min(1).max(100000).default(1),size:z.coerce.number().int().min(1).max(50).default(15)});
