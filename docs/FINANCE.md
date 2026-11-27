# Gestão financeira — Patch 07

## Acesso e privacidade
Acesse `/app/financas` após autenticação de cliente, desbloqueio do cofre e onboarding. As cinco rotas usam `requirePage('client')` e herdam o guard de sessão e o cofre. Não existem endpoints financeiros. Os registros usam `financial_revenues`, `financial_expenses`, `financial_categories`, `financial_goals` do repositório cifrado existente. Nenhuma migration destrutiva é necessária: schemas de conteúdo v1 sobre as entidades já reservadas. Backups existentes continuam válidos. Não há integração com pagamentos, plataformas, analytics ou contas bancárias.

## Uso
1. Registre receitas: data, descrição, categoria, canal, valor bruto, taxas, valor efetivamente recebido e observação. Use o botão para calcular o recebido estimado ou informe o valor efetivo. Valores com até duas casas decimais, sem separadores de milhar.
2. Registre despesas: data, categoria, valor, tipo, frequência e observação. A frequência é informativa; registre cada desembolso realizado. Não existe previsão ou repetição automática de despesas.
3. Crie categorias personalizadas em receitas/despesas. Use filtros de data, categoria e busca; edite ou exclua mediante confirmação. A exclusão não altera backups anteriores.
4. Na visão geral, selecione um período e compare com o período imediatamente anterior de igual duração. Use o filtro anual para visualizar meses. Meses sem registros não são desenhados como zeros. Horas trabalhadas são informadas manualmente para o intervalo e não são persistidas por essa tela. O registro de desempenho será integrado no patch 08.
5. Use as dez calculadoras com seus valores reais ou cenários explícitos. Não há valores iniciais fictícios. Os resultados são simulações, não previsões.
6. Defina metas de receita bruta, resultado gerencial, redução de despesas, reserva, investimento ou horas. Receita/resultado são recalculados pelos lançamentos. Redução exige referência de período equivalente, e só é apurada ao final do prazo quando há registros de despesas. A falta de registros não comprova gasto zero. Reserva, investimento e horas recebem revisões acumuladas manuais (uma por data, com confirmação antes de substituição). O histórico automático é reconstruído a partir dos lançamentos atuais, portanto edições alteram os resultados históricos.
7. Exporte PDF financeiro por período, com resumo obrigatório e lançamentos detalhados opcionais. A geração usa jsPDF, carregado localmente pelo bundle Next, não um CDN. O arquivo não é criptografado; evite inserir dados pessoais nas descrições. Não inclui e-mail/identidade automaticamente. O relatório usa fonte PDF padrão, com suporte limitado a caracteres fora do alfabeto latino; a central completa de relatórios e a revisão tipográfica estão previstas para patch 10.

## Regras de cálculo
- Dinheiro em centavos inteiros, limite individual R$ 100.000.000,00; taxas em pontos-base (0 a 10.000). Arredondamento da taxa percentual de cada lançamento ao centavo mais próximo. O total de taxas informadas não pode superar o bruto. O recebido não pode superar o bruto. Diferenças entre líquido estimado e recebido são ajustes, não despesas duplicadas.
- Resultado líquido gerencial = recebido − despesas. Margem = resultado / bruto × 100; média diária = recebido / dias corridos do período (incluindo datas de início/fim); resultado por hora = resultado / horas informadas. Denominadores inválidos retornam ausência de indicador. Variações percentuais só são exibidas para bases anteriores positivas. Resultados não são demonstrações contábeis ou fiscais.
- Datas ISO civis, exibidas em pt-BR; hoje em America/Sao_Paulo. Períodos inclusivos. O mês atual é o mês civil completo; registre apenas valores realizados, não previsões.
- O formulário aceita valores não negativos; despesa e meta exigem valor positivo. Metas de horas guardam centésimos de hora no mesmo campo inteiro. Histórico manual limitado a 1.000 revisões por meta. Nenhuma garantia de resultado.
- Formulários validam o schema na leitura e na escrita e usam `updatedAt` para detectar edições concorrentes. `LocalVault.remove` agora aceita `expectedUpdatedAt` opcional; chamadas existentes permanecem compatíveis.

## Validação e homologação
- TypeScript strict isolado (5.8.3 instalado no ambiente) de `model.ts` e `calculators.ts`: concluído.
- 134 asserções Node de domínio: concluídas. 127 arquivos TS/TSX do projeto acumulado verificados sintaticamente.
- `tests/unit/finance.test.ts` incluído; Vitest não executado. O ambiente não resolve registry.npmjs.org (EAI_AGAIN), impedindo instalação de dependências, typecheck integral, lint, build, execução real do PDF e navegador.
- Em homologação: criar/editar/excluir lançamentos, conferir total de exemplo conhecido, categorias, gráficos e filtros, exportar PDF em desktop e mobile, bloquear cofre e conferir ausência de estado descriptografado, restaurar backup, testar outra conta e inspecionar rede para ausência de dados financeiros. Validar Firebase real e todas as etapas anteriores.
- Referência de dependência: https://github.com/parallax/jsPDF/releases e https://www.npmjs.com/package/jspdf (versão 4.2.1 consultada). Não foi possível instalar para comprovar compatibilidade integral.
