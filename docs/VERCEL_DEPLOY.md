# Publicação na Vercel — patch 12

**Status:** código organizado para homologação, não produção certificada. O build e os testes completos ainda não foram executados no ambiente que gerou os patches. Não liberar clientes pagantes até cumprir `PRODUCTION_CHECKLIST.md`.

## 1. Preparar o repositório

- Aplique os ZIPs 01–12 em ordem na raiz (ou extraia o ZIP acumulado em uma nova pasta). Preserve `.env.local` e os backups do cofre. Use Node.js 22.x e npm. Não use exportação estática, Edge para o Admin SDK ou outro servidor.
- Execute `npm install` e revise as versões resolvidas; faça commit de `package-lock.json`. Não foi possível gerar um lockfile verificado nesta entrega. Se uma versão não existir ou estiver vulnerável, resolva e teste a combinação Next/React/React DOM e ESLint; não ignore erros com `--force` nem desabilite checagens.
- Configure `.env.local` a partir do exemplo; execute `node scripts/preflight.mjs --development`, `npm run check:domain`, `npm run check:release`, `npm run verify`, `npm audit --omit=dev`, `npx playwright install chromium` e `npm run test:e2e`. Em caso de falha, corrija e repita. O comando verify inclui geração de tipos Next, TypeScript, lint, Vitest e build. Testes privados exigem sessão real conforme QUALITY_REVIEW.md.
- Crie repositório privado, confirme que os arquivos de segredos, logs e sessão de testes não estão rastreados. `git status --short` e `git ls-files` ajudam a conferir antes de publicar. Se uma chave já foi versionada, revogue-a; apagar o arquivo não basta.

## 2. Configurar hospedagem

1. No painel Vercel, importe o repositório, selecione framework Next.js, Root Directory na pasta que contém package.json e versão Node 22.x. O `vercel.json` usa `npm ci` e `npm run preflight && npm run build`. Não configure Output Directory manualmente.
2. Use projeto e domínio estável de homologação separado do comercial (por exemplo, um subdomínio próprio), preferencialmente com Deployment Protection. Use também Firebase separado. A origem APP_URL é estrita: URLs aleatórias de Preview, aliases e domínios alternativos não podem ser usados indistintamente para login e CSRF. Se usar Preview, configure uma origem estável compatível, ou teste localmente; nunca compartilhe credenciais de produção com previews. Navegue somente pela origem configurada.
3. Em Settings > Environment Variables, configure os valores abaixo para o ambiente correto. Não use aspas externas no painel Vercel para o PEM; informe o conteúdo original multilinha ou com `\n` literais. Não copie JSON inteiro na variável da chave. Use Sensitive para segredos quando disponível.

| Variável | Valor |
|---|---|
| NEXT_PUBLIC_FIREBASE_API_KEY | API key da configuração Web |
| NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN | authDomain sem https:// |
| NEXT_PUBLIC_FIREBASE_PROJECT_ID | projectId da configuração Web |
| NEXT_PUBLIC_FIREBASE_APP_ID | appId da configuração Web |
| FIREBASE_ADMIN_PROJECT_ID | mesmo projectId |
| FIREBASE_ADMIN_CLIENT_EMAIL | client_email da conta de serviço |
| FIREBASE_ADMIN_PRIVATE_KEY | private_key PEM, segredo |
| APP_URL | origem HTTPS definitiva sem caminho ou query |
| PRODUCT_LEGAL_NAME | nome/razão social real do responsável |
| PRODUCT_LEGAL_ID | identificação comercial real revisada |
| PRODUCT_SUPPORT_EMAIL | contato real para suporte e privacidade |

4. Configure o domínio em Settings > Domains, siga os registros DNS fornecidos pelo painel e aguarde HTTPS ativo. Configure o mesmo domínio em Firebase Authorized domains e os links de ação de verificação e redefinição. Alterações de ambiente público exigem novo deploy. O cofre é vinculado à origem do navegador: trocar de domínio exige backup e restauração na mesma conta/UID.
5. Configure Firebase conforme FIREBASE_SETUP.md. Execute `npm run firebase:check` com credenciais do ambiente correspondente em `.env.local`; esse diagnóstico é somente leitura, não altera configurações e não imprime segredos. A conta de serviço deve ter permissões de leitura da configuração do Identity Platform. Confira provedores federados, templates e links manualmente.
6. Após instalar e validar tudo em homologação, execute o deploy. O preflight confere variáveis, PEM, origem HTTPS, identidade comercial, Node e consistência do lockfile. Não certifica o conteúdo das credenciais, a segurança da aplicação ou aprovação de testes de navegador. O responsável deve cumprir o checklist antes de liberar acesso comercial.

## 3. Pós-deploy e SEO

- Confira `/`, `/login`, `/privacidade`, `/termos`, `/robots.txt`, `/sitemap.xml`, `/app`, `/admin` e `/api/auth/status`. Anônimo deve ser redirecionado/negado nas áreas privadas; não basta ocultar menus. Verifique headers e ausência de cache privado. Teste sessão com MFA real em HTTPS, inclusive revogação.
- Apenas termos e privacidade podem constar no sitemap e ser indexados. Verifique canonical e domínio correto, metadata, idioma pt-BR, noindex/nofollow nas rotas de login, app, admin e endpoints. Não há landing page nem blog, de acordo com o escopo. Não indexe o painel para tentar ganhar tráfego. Search Console pode receber o sitemap após a liberação comercial.
- Não habilite Web Analytics, Speed Insights, gravação de sessão, scripts de terceiros, coleta de dados profissionais, Firebase Storage, Firestore ou Realtime Database. Não registre URLs completas de ações de senha/verificação, cookies ou tokens em serviços de logs; revise também observabilidade da infraestrutura, acesso e retenção.
- Para rollback use o deployment anterior compatível com o banco local; não faça downgrade de schema sem avaliar migrações e backups. Não apague o IndexedDB para resolver erro. Revogue chaves comprometidas e reimplante quando necessário.

## Custos e limites
O plano Hobby da Vercel é restrito a uso pessoal não comercial; para vender o produto, use plano comercial compatível (Pro/Enterprise). Revise também políticas de uso aceitável aplicáveis ao produto. Firebase Authentication com Identity Platform pode gerar cobrança por volume e configuração; configure alertas de orçamento, lembrando que alertas não constituem teto de despesas. Não há garantia de custo zero. Rate limiting em memória não é proteção distribuída; avalie as proteções de infraestrutura disponíveis no seu plano.

Referências oficiais (consultadas em 27/11/2026):
- https://vercel.com/docs/plans/hobby
- https://vercel.com/docs/functions/runtimes/node-js/node-js-versions
- https://vercel.com/docs/environment-variables
- https://vercel.com/docs/builds
- https://firebase.google.com/docs/auth/web/totp-mfa
- https://nextjs.org/support-policy
