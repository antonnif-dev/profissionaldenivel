import { describe,it,expect } from 'vitest';
import { product,formatCurrency } from '@/config/product';
describe('configuração comercial',()=>{it('mantém preço único em centavos',()=>{expect(product.priceCents).toBe(5000);expect(formatCurrency(5000)).toMatch(/50,00/);});it('mantém limites de segurança',()=>{expect(product.sessionHours).toBe(12);expect(product.vaultIdleMinutes).toBe(15);});});
