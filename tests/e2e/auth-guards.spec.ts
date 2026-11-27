import { test,expect } from '@playwright/test';
for(const route of ['/app','/admin','/app/diagnostico','/admin/clientes'])test(`bloqueia visitante ${route}`,async({page})=>{await page.goto(route);await expect(page).toHaveURL(/\/login/);});
test('status sem sessão',async({request})=>{const r=await request.get('/api/auth/status');expect(r.status()).toBe(401);expect(r.headers()['cache-control']).toContain('no-store');});
test('bloqueia mutação sem origem',async({request})=>{const r=await request.post('/api/auth/session',{data:{idToken:'invalid'}});expect(r.status()).toBe(403);});
test('bloqueia logout sem origem',async({request})=>{const r=await request.delete('/api/auth/session');expect(r.status()).toBe(403);});
