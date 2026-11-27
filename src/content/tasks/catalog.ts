import {RULES} from '../recommendations/catalog';
import {PILLARS,type PillarId} from '../diagnostics/catalog';
export type Phase=1|2|3|4;
export type TaskDefinition={id:string;title:string;objective:string;explanation:string;instructions:string;minutes:number;pillar:PillarId;tool:string;module:string;criterion:string;phase:Phase};
const phaseFor=(p:PillarId):Phase=>['visual','audiovisual'].includes(p)?2:['finance','performance','communication'].includes(p)?3:1;
const consolidation:readonly [PillarId,string,string,string,string,number,Phase][]=[
 ['planning','Definir capacidade da semana','Evitar sobrecarga','Liste compromissos existentes e reserve blocos realistas para estudo e administração.','Disponibilidade confirmada no perfil.',10,1],
 ['security','Conferir recuperação de conta','Reduzir risco de perda de acesso','Confira canais de recuperação e mantenha códigos em lugar separado do dispositivo. Não anote os códigos aqui.','Método de recuperação conferido.',15,1],
 ['identity','Revisar limites de trabalho','Preservar autonomia','Anote duas condições em que deve recusar uma tarefa e quando pedir ajuda.','Duas condições documentadas.',10,1],
 ['visual','Testar contraste de um documento','Melhorar leitura','Compare texto claro e escuro em dois fundos neutros; confira leitura em tela pequena.','Dois pares de cores revisados.',15,2],
 ['audiovisual','Comparar estabilidade de uma câmera','Entender vibração','Use uma caixa como objeto de teste, compare duas imagens com e sem apoio e registre a diferença.','Comparação anotada.',15,2],
 ['audiovisual','Conferir espaço de gravação','Evitar interrupções','Confira armazenamento disponível, bateria e ventilação antes de um teste audiovisual neutro.','Três itens conferidos.',10,2],
 ['communication','Revisar um aviso administrativo','Reduzir ambiguidades','Escreva um aviso de ausência com período, prazo de retorno e sem dados pessoais.','Aviso revisado.',10,3],
 ['finance','Conferir documentos de despesas','Evitar dupla contagem','Separe comprovantes de um período, identifique duplicatas e confira valores efetivamente pagos.','Duplicatas verificadas.',20,3],
 ['performance','Verificar unidade dos registros','Garantir comparabilidade','Confira se horas, reais e datas de dois registros próprios usam a mesma unidade.','Unidades documentadas.',10,3],
 ['planning','Revisar estimativas de tempo','Ajustar próximos compromissos','Compare duração prevista e realizada de duas atividades; anote uma correção.','Duas estimativas revisadas.',10,4],
 ['visual','Revisar versão do guia','Preservar consistência','Confira se a referência de cores e fontes tem data e se versões antigas estão separadas.','Guia conferido.',10,4],
 ['audiovisual','Repetir teste neutro','Comparar condições técnicas','Repita um teste de objeto neutro nas mesmas condições e compare os resultados sem inferir qualidade artística.','Condições e comparação anotadas.',20,4],
 ['identity','Rever prioridades pessoais','Manter metas realistas','Compare objetivos iniciais com recursos disponíveis e retire um compromisso inviável.','Lista de objetivos revisada.',15,4],
 ['communication','Revisar clareza de instruções','Evitar retrabalho','Leia um procedimento administrativo como se fosse novo; corrija uma ambiguidade.','Procedimento revisado.',10,4],
 ['presence','Revisar inventário de contas','Reduzir exposição','Confira se contas ainda necessárias estão no inventário, sem guardar credenciais.','Inventário atualizado.',15,4],
 ['boundaries','Revisar protocolo de proteção','Preservar segurança','Confira bloqueio, denúncia e canais de apoio; não armazene dados de terceiros.','Protocolo revisado.',15,4],
 ['finance','Revisar saldo do período','Entender situação financeira','Compare recebimentos confirmados e pagamentos do período; marque itens ainda não confirmados.','Saldo gerencial conferido.',20,4],
 ['performance','Revisar qualidade dos registros','Evitar conclusões falsas','Identifique campos ausentes e diferenças de período em registros próprios.','Limitações anotadas.',15,4],
 ['security','Conferir cópia de backup','Preservar recuperação','Gere backup criptografado e confirme que a cópia está acessível sem apagar o cofre.','Arquivo guardado.',10,4],
 ['planning','Repetir autoavaliação','Medir mudanças declaradas','Faça um novo diagnóstico quando o período acabar; compare respostas sem atribuir causalidade automática.','Novo diagnóstico concluído.',25,4],
];
export const TASKS:TaskDefinition[]=[...RULES.map(r=>({id:r.id,title:r.task,objective:r.title,explanation:r.problem,instructions:r.guidance,minutes:r.minutes,pillar:r.pillar,tool:r.tool,module:r.module,criterion:r.criterion,phase:phaseFor(r.pillar)})),...consolidation.map(([pillar,title,objective,instructions,criterion,minutes,phase],i)=>{const p=PILLARS.find(p=>p.id===pillar)!;return {id:`review-${i+1}`,title,objective,explanation:objective+'. Esta atividade verifica uma prática sem alterar a pontuação automaticamente.',instructions,criterion,minutes,phase,pillar,tool:i===19?'/app/diagnostico':p.tool,module:p.module};})];
