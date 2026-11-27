export const PILLARS = [
 {id:'visual',title:'Identidade visual',short:'Visual',module:'2',tool:'/app/estudio/enquadramento'},
 {id:'audiovisual',title:'Qualidade audiovisual',short:'Audiovisual',module:'3',tool:'/app/estudio/analisador'},
 {id:'identity',title:'Identidade e posicionamento profissional',short:'Identidade',module:'1',tool:'/app/perfil'},
 {id:'communication',title:'Comunicação profissional',short:'Comunicação',module:'6',tool:'/app/aprendizado/6'},
 {id:'presence',title:'Organização da presença digital',short:'Presença',module:'2',tool:'/app/perfil'},
 {id:'planning',title:'Planejamento e produtividade',short:'Rotina',module:'7',tool:'/app/calendario'},
 {id:'boundaries',title:'Relacionamento profissional e estabelecimento de limites',short:'Limites',module:'10',tool:'/app/seguranca'},
 {id:'finance',title:'Gestão financeira',short:'Finanças',module:'8',tool:'/app/financas'},
 {id:'performance',title:'Análise de desempenho',short:'Indicadores',module:'9',tool:'/app/desempenho'},
 {id:'security',title:'Segurança e privacidade',short:'Segurança',module:'11',tool:'/app/seguranca'},
] as const;
export type PillarId=typeof PILLARS[number]['id'];
// IDs are permanent within catalog version 1. Never reorder or repurpose an ID.
const rows: Record<PillarId,readonly (readonly [string,string,string,string,number])[]> = {
 visual:[
 ['Você mantém uma paleta de cores de referência?','Definir paleta de referência','Escolha três cores legíveis e registre seus códigos em uma nota privada.','Três cores documentadas com contraste verificado.',20],
 ['Você utiliza tipografia consistente em documentos e materiais de trabalho?','Padronizar tipografia','Escolha uma fonte para títulos e outra para textos; teste a leitura em tela pequena.','Duas funções tipográficas documentadas.',15],
 ['Você possui um guia simples de identidade visual?','Criar guia visual','Registre cores, fontes, espaçamentos e usos que devem ser evitados.','Guia de uma página salvo localmente.',30],
 ['Você verifica a legibilidade dos materiais em diferentes tamanhos de tela?','Revisar legibilidade','Abra um material de teste não íntimo em tela pequena e grande; confira contraste e tamanho de texto.','Dois tamanhos de tela conferidos e ajustes anotados.',20],
 ['Você organiza arquivos de identidade por versão?','Organizar arquivos visuais','Separe versões aprovadas, fontes e referências em pastas com datas.','Pasta de identidade com versão e data.',20]],
 audiovisual:[
 ['Você verifica resolução e proporção em arquivos de teste não íntimos?','Conferir dimensões','Inspecione as dimensões de uma imagem neutra e anote a proporção.','Dimensões e proporção anotadas.',15],
 ['Você testa a iluminação com objetos neutros antes de usar equipamentos?','Testar iluminação neutra','Use um objeto comum e compare a iluminação sob duas condições, sem imagens íntimas.','Duas observações sobre luz e sombras registradas.',20],
 ['Você testa o áudio e identifica ruídos do ambiente?','Testar áudio','Grave uma frase neutra, escute com fones e identifique a origem de um ruído.','Teste de áudio e fonte de ruído documentados.',20],
 ['Você confere foco e estabilidade em imagens de teste?','Verificar foco e estabilidade','Fotografe um objeto imóvel, amplie o resultado e compare com o equipamento apoiado.','Duas imagens de teste comparadas sem armazená-las no sistema.',15],
 ['Você mantém uma rotina de inspeção dos equipamentos?','Inspecionar equipamentos','Confira cabos, bateria, suportes e espaço de armazenamento antes de utilizar o equipamento.','Checklist de inspeção preenchido.',15]],
 identity:[
 ['Você registrou seus objetivos profissionais por escrito?','Registrar objetivos','Descreva dois objetivos de organização ou aprendizagem com critérios verificáveis.','Dois objetivos escritos.',15],
 ['Você separa objetivos pessoais de objetivos profissionais?','Separar objetivos','Crie duas listas privadas e mantenha dados pessoais fora da lista profissional.','Listas separadas.',15],
 ['Você possui critérios para aceitar ou recusar compromissos profissionais?','Definir critérios de decisão','Registre limites de tempo, segurança e orçamento antes de assumir compromissos.','Três critérios objetivos documentados.',20],
 ['Você revisa periodicamente seus objetivos?','Agendar revisão de objetivos','Escolha uma data para verificar quais objetivos ainda são relevantes.','Data de revisão registrada.',10],
 ['Você mantém um resumo privado de recursos e competências disponíveis?','Mapear recursos','Liste habilidades, equipamentos e tempo disponível sem incluir informações de terceiros.','Inventário pessoal atualizado.',20]],
 communication:[
 ['Você utiliza linguagem clara em comunicações administrativas?','Revisar clareza','Releia uma mensagem administrativa neutra e substitua ambiguidades por instruções objetivas.','Mensagem de teste revisada.',15],
 ['Você mantém modelos para mensagens de suporte e organização?','Preparar modelos administrativos','Crie modelos neutros de confirmação de recebimento e aviso de indisponibilidade.','Dois modelos administrativos privados.',20],
 ['Você revisa informações antes de enviá-las?','Conferir informações','Use um checklist de destinatário, anexos e dados pessoais antes de enviar uma mensagem.','Checklist com três verificações.',10],
 ['Você estabelece horários para responder mensagens profissionais?','Definir horário de resposta','Defina uma janela de atendimento que preserve períodos de descanso.','Janela de disponibilidade registrada.',10],
 ['Você evita promessas ou afirmações que não pode verificar?','Verificar afirmações','Revise textos administrativos e identifique afirmações sem evidência ou prazos incertos.','Uma revisão concluída.',15]],
 presence:[
 ['Você mantém uma lista privada dos canais digitais que utiliza?','Inventariar canais','Liste os canais de trabalho sem senhas, tokens ou dados de terceiros.','Lista atualizada.',15],
 ['Você verifica se os dados de contato profissionais estão atualizados?','Revisar contatos','Confira os contatos profissionais e retire informações pessoais desnecessárias.','Contatos revisados.',15],
 ['Você mantém uma estrutura organizada de arquivos de trabalho?','Estruturar arquivos','Crie pastas de administração, estudos e testes técnicos com nomenclatura previsível.','Três pastas organizadas.',20],
 ['Você revisa acessos e permissões de suas contas?','Revisar acessos','Verifique permissões de aplicativos conectados e remova as que não utiliza.','Permissões conferidas.',20],
 ['Você registra datas de revisão de informações profissionais?','Registrar revisões','Crie um registro de data, item conferido e próxima revisão.','Uma revisão registrada com próxima data.',15]],
 planning:[
 ['Você estima o tempo semanal disponível antes de planejar?','Definir disponibilidade','Desconte compromissos e descanso do tempo disponível na semana.','Orçamento semanal de tempo anotado.',15],
 ['Você divide atividades maiores em tarefas pequenas?','Dividir tarefas','Separe uma atividade administrativa em três etapas com duração estimada.','Três etapas registradas.',15],
 ['Você reserva tempo para organização e aprendizado?','Reservar tempo de estudo','Separe um período realista para estudos ou manutenção da organização.','Período de estudo definido.',10],
 ['Você acompanha tarefas concluídas e pendentes?','Organizar pendências','Liste tarefas atuais com status e prazo, sem duplicar atividades.','Lista de pendências revisada.',15],
 ['Você faz uma revisão semanal com espaço para descanso?','Revisar a semana','Compare tempo previsto e realizado; ajuste uma tarefa e preserve pausas.','Revisão semanal escrita.',20]],
 boundaries:[
 ['Você possui limites claros sobre horários e disponibilidade?','Registrar disponibilidade','Defina horários em que notificações ficam desligadas.','Horários e pausas documentados.',10],
 ['Você sabe interromper interações que desrespeitam seus limites?','Planejar interrupção segura','Registre como encerrar contatos abusivos e utilizar os mecanismos de bloqueio da plataforma.','Procedimento pessoal anotado.',15],
 ['Você evita armazenar informações identificáveis de terceiros sem necessidade?','Minimizar dados de terceiros','Revise suas notas de trabalho e remova dados pessoais que não precisam ser mantidos.','Revisão de minimização concluída.',20],
 ['Você registra procedimentos para respeitar consentimento e maioridade?','Revisar consentimento e maioridade','Estabeleça que ausência de confirmação ou retirada de consentimento impede qualquer continuidade; busque orientação especializada se necessário.','Regra de interrupção registrada.',20],
 ['Você sabe onde buscar ajuda em caso de ameaças ou assédio?','Organizar contatos de apoio','Identifique canais oficiais de denúncia e pessoas de confiança, sem registrar dados de vítimas.','Canais de apoio identificados.',15]],
 finance:[
 ['Você registra receitas com data e valor recebido?','Organizar receitas','Separe comprovantes próprios e registre data, valor e moeda em controle privado.','Um período de receitas conciliado.',25],
 ['Você registra despesas e suas categorias?','Organizar despesas','Liste despesas próprias do período e classifique por categoria.','Despesas do período categorizadas.',25],
 ['Você diferencia valores brutos, taxas e recebimentos líquidos?','Separar taxas','Confira um comprovante e reconcilie valor bruto, taxas e valor recebido.','Um recebimento conciliado.',20],
 ['Você separa orçamento pessoal e profissional?','Separar orçamentos','Crie controles distintos para despesas pessoais e de trabalho.','Dois controles separados.',25],
 ['Você acompanha reservas e compromissos financeiros?','Registrar reserva','Liste despesas essenciais e compare com a reserva disponível, sem prever ganhos.','Valor de reserva e despesas essenciais registrados.',20]],
 performance:[
 ['Você registra horas trabalhadas por período?','Registrar horas','Anote início e fim de atividades administrativas e some as durações.','Uma semana de horas registradas.',15],
 ['Você define indicadores com unidade e período consistentes?','Definir indicadores','Documente o significado, unidade e janela temporal de cada indicador gerencial.','Três definições de indicadores registradas.',20],
 ['Você diferencia zero de informação indisponível?','Revisar dados ausentes','Marque informações não coletadas como indisponíveis em vez de preencher zero.','Um controle revisado.',15],
 ['Você compara períodos de mesma duração?','Comparar períodos equivalentes','Escolha dois intervalos equivalentes e compare horas ou despesas, anotando diferenças de contexto.','Dois períodos comparados.',20],
 ['Você evita interpretar uma correlação como causa comprovada?','Revisar interpretação','Ao observar uma mudança, registre hipóteses alternativas antes de concluir.','Duas hipóteses alternativas registradas.',15]],
 security:[
 ['Você utiliza senhas únicas e fortes nas contas profissionais?','Revisar senhas','Identifique contas com senhas reutilizadas e troque-as por senhas únicas usando um gerenciador confiável.','Contas prioritárias com senhas únicas.',25],
 ['Você utiliza autenticação multifator nas contas compatíveis?','Revisar MFA','Confira se o segundo fator está ativo e guarde códigos de recuperação em local seguro.','Contas compatíveis conferidas.',20],
 ['Você faz backups criptografados e verifica a recuperação?','Criar backup criptografado','Exporte um backup do cofre e guarde arquivo e senha separadamente; teste a recuperação em ambiente seguro.','Backup gerado e procedimento de recuperação anotado.',20],
 ['Você verifica metadados e informações de localização em arquivos de teste?','Conferir metadados','Analise um arquivo neutro e verifique se contém dados de localização antes de qualquer compartilhamento.','Um arquivo de teste conferido.',15],
 ['Você mantém dispositivos atualizados e sabe agir em caso de vazamento?','Preparar resposta a incidentes','Confira atualizações e anote canais oficiais para contenção, denúncia e suporte.','Atualizações verificadas e roteiro de resposta registrado.',25]],
};
export const QUESTIONS=PILLARS.flatMap(p=>rows[p.id].map(([text,title,action,criterion,minutes],i)=>({id:`${p.id}-${i+1}`,pillar:p.id,text,title,action,criterion,minutes,critical:p.id==='security'&&[0,1,2,4].includes(i)||p.id==='boundaries'&&i===3})));
export const CATALOG_VERSION=1 as const;
export const SCALE=['Inexistente','Inicial','Parcialmente implementado','Implementado','Implementado de maneira consistente'] as const;
