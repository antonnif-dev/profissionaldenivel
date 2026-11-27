# Segurança e relatórios — Patch 10

## Auditoria
A rota protegida `/app/seguranca` apresenta 15 práticas de proteção. Cada item possui três respostas: sim (0 pontos), parcial/incerto (1) e não (2). Somatório 0–30. Risco elevado se houver resposta negativa em item crítico ou somatório ≥ 12; moderado se somatório ≥ 4 ou item crítico parcial; baixo nos demais casos. Itens críticos: senhas, MFA, localização, backup, consentimento, divulgação não autorizada e maioridade. Pendências críticas aparecem primeiro e, dentro do grupo, negativas precedem parciais. A regra é educativa e não é certificação. Não solicite dados de terceiros. A tela salva uma avaliação completa por vez em `security_assessments`, com ID e timestamps definidos pelo repositório; anteriores são preservadas. O checklist representa as práticas declaradas e deve ser reavaliado por nova auditoria. Rascunhos não são persistidos.

## Exportação
Em `/app/relatorios`, selecione um dos oito tipos ou o consolidado (sete seções combináveis). Escolha datas e, se desejar, detalhes e pseudônimo. Confirme o aviso e gere o PDF. Nenhum endpoint profissional, arquivo remoto ou sincronização foi criado. As fontes são os registros locais validados do cofre; uma alteração na revisão durante a leitura/exportação cancela o processo. Não são incluídos e-mail, UID ou nome da conta automaticamente. Textos de detalhes podem conter informações sensíveis inseridas pelo próprio usuário. Não há garantia de anonimização. O PDF é baixado sem criptografia e não é persistido no IndexedDB. Caracteres fora do conjunto da fonte padrão podem ser substituídos.

### Recorte temporal
- Diagnóstico: última avaliação concluída dentro das datas selecionadas.
- Plano: planos coincidentes; tarefas programadas no recorte com status atual.
- Evolução: avaliações e conclusões no período, planos coincidentes, experimentos integralmente contidos e resumo financeiro.
- Financeiro: lançamentos pela data e metas coincidentes, com progresso até o fim do recorte.
- Indicadores: registros integralmente contidos, individualmente; sem rateio ou soma entre canais.
- Segurança e imagens: avaliações pela data local de criação; somente métricas de imagens de teste, sem arquivo original.
- Consolidado: seleção das seções acima.

## Verificação
Com as dependências instaladas, executar `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`, `npm run test:e2e`. Para a validação isolada, na raiz, executar `tsc --strict --target es2022 --module commonjs --moduleResolution node --lib es2022,dom --skipLibCheck --outDir /tmp/cp10 src/features/reports/model.ts src/features/security/model.ts` e `node scripts/checks/patch10-domain.cjs /tmp/cp10` (Windows: use uma pasta temporária local equivalente). Em homologação: testar auditorias novas e antigas, alteração de conta, cofre bloqueado, perda de sessão, 8 tipos de PDF com dados reais de teste, datas e caracteres, ausência de tráfego de dados profissionais, e interface móvel. Não foram executados testes com jsPDF real ou navegador neste ambiente.
