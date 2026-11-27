# Histórico
## 0.1.0 — Patch 01
- Fundação Next.js, identidade, componentes UI, tema, layout de acesso, páginas legais iniciais, metadados e cabeçalhos.
- Scripts de testes e configuração de ambiente.

## 0.2.0 — Patch 02
- Login, recuperação, links de ação, verificação de e-mail e TOTP via Firebase SDK.
- Cookies oficiais, autorização por papel, verificação periódica, CSP com nonce e CSRF.
- Script inicial de administrador, configuração TOTP e documentação de homologação.
- Área privada de validação; painel de gestão e cofre ainda não implementados.

## 0.3.0 — Patch 03
- Dashboard, listagem responsiva, cadastro, detalhes e configurações administrativas.
- Endpoints Firebase de consulta, criação, edição, suspensão, reativação, revogação, recuperação e exclusão com validação server-side.
- Autenticação recente obrigatória para mutações; confirmação adicional para alteração de e-mail, recuperação e exclusão.
- Correção de fluxo de reverificação de e-mail após alteração administrativa com TOTP previamente inscrito.
- Testes de modelos, validação e guardas de endpoints; guia administrativo.

## 0.4.0 — Patch 04
- IndexedDB/Dexie por UID, schema inicial versionado e camada de repositórios cifrados para 20 entidades lógicas.
- Web Crypto AES-GCM 256 / PBKDF2 SHA-256, cofre com senha independente, bloqueio, proteção de sessão, sincronização de estado entre abas sem dados profissionais.
- Backups autenticados, restauração transacional, exclusão confirmada e persistência do navegador; lembrete semanal na área inicial.
- Layout cliente adaptável com navegação das rotas disponíveis, configurações e privacidade.
- Testes de criptografia, backup, repositório e rotas; integração com Firebase e browser pendente.

## 0.5.0 — Patch 05 (05-1 e 05-2)
- Onboarding obrigatório com confirmação de maioridade, edição local de perfil e dashboard inicial com dados reais.
- Catálogo versionado de 50 perguntas; pontuação, classificação, radar, rascunhos, prioridades e histórico.
- 87 regras determinísticas de recomendações; filtros, critérios e referências para ferramentas e aprendizado.
- Navegação responsiva atualizada, controle otimista de concorrência em gravações, testes de domínio e documentação.

## 0.6.0 — Patch 06 (06-1 a 06-4)
- Plano de 30 dias automático por diagnóstico concluído, geração manual adicional, 107 definições de tarefas, orçamento de tempo, notas, reagendamento, conclusão e revisão semanal.
- Biblioteca de 12 módulos com 48 microaulas, 144 questões, exercícios, checklists, progresso, busca, favoritos e anotações locais.
- Central de evolução com filtro de período, comparação de diagnósticos, gráfico selecionável por pilar, histórico de tarefas, planos e aprendizado.
- Navegação e dashboard ampliados, links de aprendizado nas recomendações, testes de domínio e documentação.

## 0.7.0 — Patch 07 (07-1 e 07-2)
- Cinco rotas financeiras protegidas; lançamentos de receitas e despesas, categorias personalizadas, busca, filtros e edição/exclusão.
- Cálculos em centavos, dashboard, comparação temporal, distribuição e histórico mensal; dez calculadoras em tempo real.
- Seis tipos de metas, progresso e revisões; resumo financeiro e metas no dashboard, histórico na evolução, atalhos nas recomendações e planos.
- Exportação de relatório financeiro em PDF com confirmação de privacidade e detalhe opcional, exclusivamente cliente, jsPDF 4.2.1.
- Testes de domínio e documentação; `LocalVault.remove` recebe controle otimista opcional.

## 0.8.0 — Patch 08
- Indicadores manuais, comparação de períodos, gráficos e alertas determinísticos.
- Diário de experimentos com histórico e comparação; calendário mensal, semanal e lista, recorrências e integração canônica ao plano.
- Atalhos, dashboard, histórico e reaproveitamento confirmado das horas em Finanças.

## 0.9.0 — Patch 09 (09-1 e 09-2)
- Estúdio audiovisual com análise local, relatórios técnicos no cofre, simuladores SVG e atalhos.
- Testes de domínio e documentação; sem dependências novas.

## 0.10.0 — Patch 10 (10-1 + 10-2)
- Auditoria local com 15 práticas, classificação documentada, histórico e checklist de prioridades.
- Central de oito relatórios PDF com recorte temporal, seções selecionáveis e consentimento.
- Dashboard consolidado: radar, resumo de segurança, data de backup e atalhos.

## 0.11.0 — Patch 11
- Otimização de leitura local concorrente, verificações de sessão e exportações, correções de inicialização, revalidação BFCache, origem HTTPS e cache.
- Navegação agrupada, foco, contraste e adaptação mobile, recuperação de erros.
- Runner de verificações isoladas e ampliação de testes unitários e E2E (homologação pendente).

## 0.12.0 — Patch 12
- Configuração Vercel para instalação reproduzível com npm ci e preflight antes do build.
- Validação local de variáveis, PEM, origem, identificação comercial e lockfile; testes isolados do preflight.
- Diagnóstico somente leitura da configuração Identity Platform.
- Guias de deploy, usuário, configuração Firebase e checklist de produção atualizados.
- Sem novos serviços, endpoints profissionais ou alterações no schema local.
- NPM indisponível no ambiente de entrega; homologação comercial não concluída.
