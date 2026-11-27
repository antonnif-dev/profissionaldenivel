export const product = {
 name:'Creator Pro', shortName:'CP', description:'Organização, aprendizado, segurança e gestão profissional em um único espaço.',
 priceCents:5000, locale:'pt-BR', timezone:'America/Sao_Paulo', sessionHours:12, vaultIdleMinutes:15,
} as const;
export const formatCurrency=(cents:number)=>new Intl.NumberFormat(product.locale,{style:'currency',currency:'BRL'}).format(cents/100);
