# Creator Pro — instalação incremental

Projeto Next.js App Router / React / TypeScript / Tailwind 4, em pt-BR. Node 22 e NPM. Não publique comercialmente antes do último patch e da homologação.

## Instalação
1. Extraia o patch 01 em uma pasta vazia. Os próximos ZIPs devem ser extraídos na mesma pasta, permitindo a substituição de arquivos. Não apague arquivos anteriores.
2. `npm install`
3. Copie `.env.example` para `.env.local` (Windows PowerShell: `Copy-Item .env.example .env.local`). Preencha apenas quando tiver as credenciais correspondentes.
4. `npm run dev` e acesse `http://localhost:3000`.
5. Para validar: `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`; `npx playwright install chromium` e `npm run test:e2e`.

O lockfile deve ser gerado pela primeira instalação e versionado. Não substitua `.env.local` em patches posteriores. Consulte `IMPLEMENTATION_STATUS.md` para o estágio real. Não há cadastro público, checkout ou dados profissionais remotos.

## SEO
Páginas legais são as únicas URLs indexáveis; login e área privada recebem noindex. APP_URL define canonical e sitemap; não use domínio fictício. O robots.txt não é autorização. Não há blog ou landing page nesta versão.

## Patch 02 — autenticação
Após sobrepor o ZIP à fundação, execute `npm install`, copie `.env.example` para `.env.local` se ainda não existir, preencha credenciais conforme [configuração Firebase](docs/FIREBASE_SETUP.md) e execute `npm run dev`. Não sobrescreva `.env.local` existente. O login depende do Firebase real e o painel administrativo começa no patch 03. Não publique comercialmente nesta etapa.

## Patch 03 — Administração
Sobreponha o ZIP, preserve `.env.local`, execute `npm install` e `npm run dev`. Entre como administrador e acesse `/admin`. O guia `docs/ADMIN_GUIDE.md` detalha cadastro, links, gerenciamento de contas, recuperação e limites. O cliente ainda recebe a tela privada de validação do patch 02; o cofre e módulos profissionais são as próximas etapas. Não publique comercialmente.

## Patch 04 — Cofre e armazenamento local
Sobreponha o ZIP, mantenha `.env.local`, execute `npm install` e `npm run dev`. Entre com uma conta cliente verificada e MFA, acesse `/app` e crie a senha independente do cofre. As rotas `/app/configuracoes`, `/app/configuracoes/backup` e `/app/configuracoes/privacidade` permitem controlar backup, persistência, bloqueio e exclusão. Não há dados profissionais fictícios. A navegação contém somente módulos já disponíveis. O onboarding e diagnóstico serão adicionados no patch 05-1. Consulte `docs/LOCAL_DATABASE.md`. Não publique comercialmente nesta etapa.

## Patch 05 — Diagnóstico e recomendações (05-1 + 05-2)
Sobreponha `creator-pro-patch-05.zip` aos patches 01–04, preserve `.env.local`, execute `npm install` (inclui Recharts) e `npm run dev`. Entre como cliente, desbloqueie o cofre e preencha o onboarding. Use `/app/diagnostico`, `/app/diagnostico/historico` e `/app/perfil`. Consulte `docs/DIAGNOSTIC.md`. A biblioteca, plano de evolução e outras ferramentas serão implementados nas próximas etapas. Não publique comercialmente nesta etapa.

## Patch 06 — Desenvolvimento profissional (06-1 a 06-4)
Sobreponha `creator-pro-patch-06.zip` aos patches 01–05, mantenha `.env.local` e os dados do navegador. Execute `npm install` e `npm run dev`. Após concluir o diagnóstico, será gerado um plano local de 30 dias. Acesse `/app/plano-de-acao`, `/app/aprendizado` e `/app/evolucao`. Consulte `docs/DEVELOPMENT.md`. Nenhuma nova dependência externa ou endpoint profissional foi acrescentado. Não publique comercialmente nesta etapa.

## Patch 07 — Gestão financeira (07-1 e 07-2)
Sobreponha `creator-pro-patch-07.zip` aos patches 01–06, preserve `.env.local` e os dados do navegador. Execute `npm install` (nova dependência jsPDF) e `npm run dev`. Entre como cliente, desbloqueie o cofre e acesse `/app/financas`. Consulte [docs/FINANCE.md](docs/FINANCE.md). Nenhum endpoint recebe dados profissionais. Não publique comercialmente antes da conclusão e homologação.

## Patch 08 — Desempenho e organização
Sobreponha o ZIP aos anteriores. As rotas `/app/desempenho`, `/app/desempenho/experimentos` e `/app/calendario` usam o cofre existente. Leia [o guia de desempenho e calendário](docs/PERFORMANCE_CALENDAR.md). Não há novas dependências, nem mudanças no Firebase.

### Patch 09 — Estúdio audiovisual

Analisador local de imagens de teste não íntimas, simuladores de iluminação e enquadramento e histórico de relatórios técnicos. Consulte [docs/STUDIO.md](docs/STUDIO.md). Não há upload de arquivos. Build e testes de navegador ainda pendentes.

## Patch 10 — Segurança e relatórios
Após entrar como cliente e desbloquear o cofre, acesse Segurança ou Relatórios pelo menu. Veja `docs/SECURITY_REPORTS.md`. O PDF é gerado localmente e não é criptografado. As verificações isoladas não substituem build e homologação.

### Patch 11 — qualidade e homologação

Aplique sobre os patches 01–10. Execute `npm install`, `npm run check:domain`, `npm run verify`, `npx playwright install chromium` e `npm run test:e2e`. Os testes privados opcionais exigem sessão Firebase real de homologação; veja `docs/QUALITY_REVIEW.md`. Não publique comercialmente enquanto houver falhas ou verificações pendentes. O patch 12 trata da preparação de produção, não da certificação automática.

## Patch 12 — entrega final de código e preparação de produção
Aplique sobre 01–11, preserve `.env.local`, execute `npm install` para criar/atualizar o lockfile e `npm run dev`. Para produção: [guia Vercel](docs/VERCEL_DEPLOY.md), [Firebase](docs/FIREBASE_SETUP.md), [checklist](docs/PRODUCTION_CHECKLIST.md) e [guia do cliente](docs/USER_GUIDE.md). O `vercel.json` exige npm ci e preflight antes do build; não omita a revisão do lockfile. Use `npm run check:release` para as verificações isoladas do preflight e `npm run firebase:check` para diagnóstico remoto de configuração. A entrega de código não significa homologação. Build e integração reais seguem pendentes; veja IMPLEMENTATION_STATUS.md. Não publique comercialmente antes de aprovar todos os critérios.
