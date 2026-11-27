import {test,expect} from '@playwright/test';
import {randomUUID} from 'node:crypto';
// Only run with a genuine disposable client session; never bypass Firebase authorization.
const state=process.env.CP_E2E_CLIENT_STATE;
test.describe('privacidade local com sessão real de homologação',()=>{
 test.skip(!state,'Defina CP_E2E_CLIENT_STATE com storageState de uma conta cliente de homologação.');
 test.use({storageState:state});
 test('cria cofre, perfil e analisa imagem neutra sem transmitir dados profissionais',async({page})=>{
  const marker='CP-LOCAL-'+randomUUID();const secret='Cofre-Teste-'+randomUUID();const violations:string[]=[];
  const image=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAADAAAAAgCAIAAADbtmxLAAAAO0lEQVR4nO3OoQHAIBAAsdLJf3Q85iSIZIKsmfle8t8OnISKUBEqQkWoCBWhIlSEilARKkJFqAgVobIBhNMBwCmPX2AAAAAASUVORK5CYII=','base64');
  // All mutation requests must be auth-only, no file upload, no professional API.
  page.on('request',r=>{const u=r.url(),body=r.postDataBuffer();if(!/^https?:/.test(u))return;const target=new URL(u);if(body&&(body.includes(Buffer.from(marker))||body.includes(Buffer.from(secret))||body.includes(image)))violations.push('Conteúdo local detectado em requisição');if(!['GET','HEAD','OPTIONS'].includes(r.method())&&!target.pathname.startsWith('/api/auth/'))violations.push('Mutação de rede não prevista');});
  await page.goto('/app');await expect(page.getByRole('heading',{name:'Criar seu cofre'})).toBeVisible({timeout:20000});
  await page.getByLabel('Senha do cofre',{exact:true}).fill(secret);await page.getByLabel('Confirme a senha').fill(secret);await page.getByText('Entendo que perder esta senha',{exact:false}).click();await page.getByRole('button',{name:'Criar cofre',exact:true}).click();
  await expect(page.getByRole('heading',{name:'Vamos conhecer sua rotina'})).toBeVisible({timeout:20000});
  await page.locator('[name=adult]').check();await page.locator('[name=alias]').fill(marker);await page.locator('[name=experience]').selectOption({index:1});await page.locator('[name=weeklyHours]').fill('2');await page.locator('[name=audiovisual]').selectOption({index:1});await page.locator('[name=financial]').selectOption({index:1});await page.locator('[name=difficulties]').fill(marker);await page.locator('[name=goals]').fill('Organizar arquivos de teste');await page.getByRole('button',{name:'Salvar e iniciar diagnóstico'}).click();await expect(page).toHaveURL(/\/app\/diagnostico/);
  // Client-side navigation preserves the vault in memory.
  if(await page.getByRole('navigation',{name:'Navegação mobile'}).isVisible()){await page.getByRole('navigation',{name:'Navegação mobile'}).getByRole('link',{name:'Ferramentas'}).click();}else{await page.getByRole('navigation',{name:'Área profissional'}).getByRole('link',{name:'Estúdio audiovisual'}).click();}
  await page.locator('a[href="/app/estudio/analisador"]').first().click();await page.getByText('Confirmo que selecionarei somente imagens de teste não íntimas',{exact:false}).click();await page.getByLabel('Imagem de teste').setInputFiles({name:marker+'.png',mimeType:'image/png',buffer:image});
  await expect(page.getByRole('heading',{name:'Informações do arquivo'})).toBeVisible({timeout:15000});
  expect(violations).toEqual([]);
  const locked=page.getByRole('button',{name:/^Bloquear( cofre)?$/}).filter({visible:true});await locked.first().click();await expect(page.getByRole('heading',{name:'Desbloquear cofre'})).toBeVisible();
 });
});
