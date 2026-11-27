# Desenvolvimento profissional

## Plano de evolução
Acesse com uma conta cliente, desbloqueie o cofre e conclua o diagnóstico. O `AutoPlan` roda somente dentro do `ProfessionalGate`, com perfil validado e sessão ativa. O plano usa o ID `plan-auto-<assessmentId>` para não duplicar gravações quando duas abas tentarem gerar o mesmo plano. Se a escrita falhar, o diagnóstico permanece e a interface oferece nova tentativa. Planos manuais são registros adicionais.

As recomendações ativas determinam prioridade. O catálogo reaproveita 87 recomendações e acrescenta 20 ações de revisão. As tarefas possuem título, objetivo, problema, instrução, duração, pilar, ferramenta, módulo e critério. A geração separa dias 1–7, 8–14, 15–21 e 22–30. Organiza no máximo uma tarefa por dia inicialmente, usa o teto de minutos semanais do perfil e aplica 2/7 desse teto aos últimos dois dias. Capacidade zero gera plano sem tarefas. Não existe obrigação de preencher todos os dias. Alterar a capacidade no perfil não muda automaticamente planos existentes; gere outro se desejar.

Em `/app/plano-de-acao`, filtre tarefas, escreva e salve anotações, conclua/reabra tarefas, reagende dentro dos 30 dias e escreva a revisão semanal. Reagendamento conserva o teto da semana; tarefas concluídas precisam ser reabertas antes de mudar data. A pontuação de maturidade não é alterada pelo plano. Faça novo diagnóstico para comparar a autoavaliação.

### Persistência e integração futura
A entidade `action_plans` contém um agregado com schema 1, ID de diagnóstico, data local inicial, minutos semanais, tarefas (snapshots do catálogo), data de conclusão, nota e revisões. Não há gravação duplicada em `action_tasks`. O futuro calendário deve referenciar `planId + task.id`, ler esse mesmo agregado e aplicar atualizações pelo repositório com `expectedUpdatedAt`, sem criar cópia independente de tarefa. Uma ação concorrente rejeitada não substitui o registro original. Backup do patch 04 contempla o agregado sem mudança de schema IndexedDB.

## Biblioteca
`/app/aprendizado` lista módulos e aulas com busca local, filtro de favoritos e módulos recomendados. A rota `/app/aprendizado/[modulo]?aula=<id>` abre aula específica. São 12 módulos, 4 microaulas cada, 3 questões por aula. Cada aula tem objetivos, texto, exemplo neutro, exercício, checklist, resumo e avaliação. Para concluir é necessário conferir todos os itens e acertar as 3 questões; o feedback indica a alternativa correta e um conceito da aula. Notas e rascunhos são salvos explicitamente. Não inserir dados pessoais, credenciais ou materiais de terceiros nas anotações.

`learning_progress`, `learning_notes` e `favorites` usam IDs estáveis `lesson-progress-<id>`, `lesson-note-<id>` e `lesson-fav-<id>`. O catálogo é código estático, e somente progresso e registros do usuário são gravados no cofre. Não há API de conteúdo profissional, telemetria ou envio de respostas. O catálogo segue a versão inicial; não reutilize IDs de aulas ao alterar conteúdo substancialmente. Textos introdutórios precisam de revisão pedagógica antes da comercialização.

## Evolução
`/app/evolucao` permite selecionar datas e pilar, ler os valores do gráfico em texto e comparar duas avaliações. Planos, tarefas concluídas e aulas são exibidos separadamente. Filtros usam o fuso America/Sao_Paulo. Finanças, metas e experimentos serão integrados quando os módulos existirem. Não são exibidos dados de demonstração.

## Validação de homologação
Após aplicar o ZIP e instalar as dependências, execute `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`, `npm run test:e2e`. Teste cliente com Firebase real: novo diagnóstico, um único plano automático após recarregar, geração manual sem apagar histórico, disponibilidade zero, alteração de nota, reagendamento permitido e rejeitado, conclusão de tarefas sem alteração de maturidade, busca/favorito/anotações de aula, checklist e quiz, comparação por pilar, backup/restauração, sessão revogada, bloqueio e reabertura do cofre e duas contas no mesmo navegador. Teste desktop e mobile, navegação por teclado, ausência de rolagem horizontal e rede sem dados profissionais. Nenhum desses testes integrados foi executado neste ambiente.
