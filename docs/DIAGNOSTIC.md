# Diagnóstico e recomendações (patch 05)

Após autenticação e desbloqueio, o onboarding exige confirmação de maioridade e coleta somente informações de organização profissional. O perfil é editável em `/app/perfil`; configurações de privacidade e backup ficam acessíveis mesmo antes do onboarding. O perfil canônico é um registro `onboarding_responses` com ID `onboarding-profile-v1`; não duplicamos informações em `professional_profiles`.

## Avaliações
- `/app/diagnostico`: 10 etapas com 5 questões; escala 0–4. Respostas não preenchidas são distintas de zero. Salvar rascunho ou trocar de etapa salva alterações; ao sair sem salvar, há confirmação no botão de saída. Navegar por outros menus ou bloquear o cofre pode descartar alterações ainda não salvas.
- Cada avaliação possui UUID, versão do catálogo, status e respostas no mesmo registro criptografado `diagnostic_assessments`, para conclusão atômica sem registros órfãos em `diagnostic_answers`. Uma avaliação concluída não pode ser reaberta para edição na interface. O repositório agora aceita `expectedUpdatedAt` opcional para detectar edição concorrente; o carimbo de atualização é monotônico por registro.
- Cada pilar: soma / 20 × 100. Geral: média dos dez pilares arredondada. As três menores pontuações têm prioridade; em empate, risco crítico declarado (respostas 0–1 em itens marcados) precede a ordem original dos pilares. Pontos fortes: ≥80; deficientes: <60. Nenhuma nota é calculada em rascunhos. A classificação é autoavaliação, não certificação.
- `/app/diagnostico/historico`: avaliações concluídas com data e pontuações preservadas. A versão 1 do catálogo deve permanecer imutável; novos catálogos exigirão compatibilidade e migração explícita. O dashboard mostra diferença em pontos somente com dois ou mais diagnósticos.

## Motor local
87 regras: 50 individuais, 30 combinadas e 7 contextuais. Regras individuais ativam respostas ≤2, combinadas exigem ambas ≤2. Riscos críticos individuais com resposta 2 passam para prioridade alta. Contexto considera disponibilidade, conhecimento, preferência de privacidade, backup e registros financeiros locais. A ausência de dados financeiros não implica ausência de receitas/despesas reais. Ordenação: criticidade, posição entre os três pilares prioritários e ID. Não há aleatoriedade, IA, requests com informações profissionais ou integração externa.

Os catálogos possuem IDs, condições, prioridade, orientação, tarefa, duração, critério de conclusão e referências de ferramentas e módulos. Neste patch, atalhos reais só para rotas implementadas. As demais referências são exibidas como texto identificado; o patch 06 e seguintes devem habilitar os links conforme disponibilizarem as rotas. A biblioteca, o plano e as ferramentas ainda não são parte deste patch.

## Testes manuais de homologação
1. Autenticar cliente e abrir cofre vazio: tentar acessar diagnóstico e perfil diretamente; onboarding deve aparecer. Confirmar maioridade e salvar; deve encaminhar ao diagnóstico.
2. Responder parte das perguntas, salvar e recarregar; retomar sem perder respostas. Responder todas, conferir radar e pontuações; realizar nova avaliação e verificar histórico com duas entradas distintas.
3. Alterar perfil, gerar backup, revisar recomendações; bloquear cofre e confirmar que informações desaparecem. Reabrir e verificar dados. Testar duas contas e duas abas; confirmar rejeição de salvamento de rascunho alterado por outra aba.
4. Verificar painel em 360px, 768px e 1440px, teclado, leitor de tela e contraste. Verificar DevTools Network: nenhum dado profissional enviado ao servidor. Validar recuperação do cofre, suspensão e logout.

Esses testes de navegador não foram executados neste ambiente. Não publicar até homologação e os demais patches.
