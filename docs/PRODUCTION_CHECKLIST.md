# Checklist de liberação comercial — versão 0.12.0

Marque somente após execução, com data, ambiente, versão/commit, responsável e evidência (sem senhas, tokens, e-mails de clientes, imagens privadas ou conteúdo do cofre). Todos os itens abaixo estão pendentes, exceto a verificação isolada de domínio e preflight executada nesta entrega.

## Build, configuração e segurança
- [ ] Node 22, npm install, lockfile revisado e npm ci em clone limpo.
- [x] `npm run check:domain` (763 verificações isoladas), `npm run check:release` (27 verificações iniciais de preflight).
- [ ] `npm run verify`, auditoria npm sem vulnerabilidades impeditivas, revisão das dependências; nenhum erro de TypeScript/lint/build.
- [ ] Vercel Pro/Enterprise e políticas aplicáveis conferidas; orçamento Firebase e hospedagem; ambiente de homologação separado.
- [ ] `npm run firebase:check`, preflight com configuração real de produção, ausência de segredo no repositório/client bundle, revisão de logs e permissões IAM.
- [ ] HTTPS, CSP, cookies HttpOnly/Secure/SameSite, CSRF, cache e noindex; nenhum acesso privado anônimo nem acesso de cliente ao admin, testar todas as rotas/endpoints, incluindo navegação interna.
- [ ] Confirmar no console: somente e-mail/senha, TOTP, criação/exclusão pública bloqueadas, política de senha forte, domínio e URLs de ação corretos.
- [ ] Conta de teste não consegue criar conta diretamente pelo SDK; teste de senha fraca, e-mail não verificado, MFA ausente e código inválido; sessão só após MFA efetivo.
- [ ] Sessões: revogação/suspensão, reativação, expiração, cinco minutos, retorno à aba, histórico, logout e ausência de rede.
- [ ] Administração: cadastro após confirmação, primeiro acesso real, duplicata, alteração de e-mail, autenticação recente, reset de senha/MFA com verificação externa, exclusão, falhas parciais; nunca exibir senha inicial nem permitir alterar papel de admin pelo painel.

## Cofre e funcionalidades
- [ ] Criar/desbloquear/bloquear cofre, senha errada, inatividade de 15 minutos, logout, isolamento por UID, concorrência de abas, quota, migração e perda de conexão.
- [ ] Exportar/importar backup, adulteração, UID e senha incorretos, restauração após perda de dados na mesma conta, confirmação de exclusão. Verificar ausência de texto claro no IndexedDB.
- [ ] Onboarding e restrição 18+, 50 perguntas, diagnóstico incompleto, histórico, prioridades, 80+ recomendações, 30 dias, 100+ tarefas, reagendamento e integração calendário sem duplicação.
- [ ] 12 módulos/48 aulas, exercícios e avaliações, progresso, favoritos e anotações; revisão pedagógica independente e referências quando necessárias.
- [ ] CRUD financeiro, dez calculadoras, seis metas, centavos, taxas, valores ausentes e zero, relatórios e evolução.
- [ ] Indicadores, períodos e denominadores, experimentos, calendário mensal/semanal/lista, duplicação e recorrência.
- [ ] Imagens de teste neutras JPEG/PNG/WebP, limites, EXIF, descarte do original, relatórios numéricos e simuladores; auditoria de segurança e checklists.
- [ ] Oito PDFs reais gerados, conferência de período/conteúdo, avisos e privacidade, caracteres, dashboard sem dados fictícios e atualizações após alteração.
- [ ] Testes de rede com todos os módulos: dados profissionais, arquivos, senha do cofre e relatórios não saem do navegador; sem analytics ou telemetria. Testar com marcadores sintéticos e examinar requests e logs, sem armazenar segredos em evidências.

## Experiência, legal e publicação
- [ ] Playwright sem falhas nem testes obrigatórios ignorados; login real/TOTP em Firebase de homologação; dispositivos e navegadores reais Chrome, Firefox e Safari, 320–1920px, foco, teclado, contraste, zoom e leitor de tela; revisão WCAG 2.2 AA.
- [ ] SEO público: sitemap/robots/canonical/metadata; páginas privadas fora da indexação e realmente protegidas.
- [ ] Identidade comercial e contato reais; termos/privacidade revisados por responsável competente; não declarar LGPD automaticamente atendida. Revisar práticas de logs, retenção, suporte, incidentes e exclusão.
- [ ] Backup/rollback ensaiado, processo de suporte definido, aprovação explícita do responsável e smoke test após deploy.

A entrega de todos os patches não comprova nenhum item não executado. Se houver bloqueio, não liberar a venda até corrigir e repetir a validação.
