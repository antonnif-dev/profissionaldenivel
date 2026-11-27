import { test,expect } from '@playwright/test';
for(const route of ['/app/configuracoes','/app/configuracoes/backup','/app/configuracoes/privacidade']){
 test(`visitante não pode abrir ${route}`,async({page})=>{await page.goto(route);await expect(page).toHaveURL(/\/login/);});
}
