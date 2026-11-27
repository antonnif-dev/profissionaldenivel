export type Quiz={prompt:string;options:string[];correct:number;explanation:string};
export type Lesson={id:string;title:string;objectives:string[];content:string;example:string;exercise:string;checklist:string[];summary:string;quiz:Quiz[]};
export type LearningModule={id:string;title:string;lessons:Lesson[]};
export const MODULES:LearningModule[]=[
  {
    "id": "1",
    "title": "Fundamentos da profissionalização",
    "lessons": [
      {
        "id": "1-1",
        "title": "Práticas profissionais sustentáveis",
        "objectives": [
          "Distinguir atividade, resultado e prática",
          "documentar processos"
        ],
        "content": "Uma prática é uma ação que pode ser repetida e observada. Um resultado é o que se mede depois, enquanto um objetivo indica a direção pretendida. A profissionalização começa com procedimentos simples, escritos e realistas: definir o que fazer, com quais recursos, quando revisar e o que não fazer. Não confunda atividade intensa com qualidade. Um processo precisa também prever interrupções, descanso e segurança.",
        "example": "Uma pessoa registra a conferência de cabos antes de um teste com uma caixa e revisa o procedimento semanalmente.",
        "exercise": "Escolha uma rotina administrativa e escreva seu início, três etapas e critério de conclusão.",
        "checklist": [
          "Rotina definida",
          "Critério observável",
          "Momento de revisão"
        ],
        "summary": "Ao concluir, você deve conseguir distinguir atividade, resultado e prática e documentar processos. Use o exercício para verificar a aplicação.",
        "quiz": [
          {
            "prompt": "Qual é um critério observável?",
            "options": [
              "Mais esforço",
              "Sensação de sucesso",
              "Checklist preenchido"
            ],
            "correct": 2,
            "explanation": "Checklist preenchido. Uma prática é uma ação que pode ser repetida e observada."
          },
          {
            "prompt": "O que indica a direção?",
            "options": [
              "Objetivo",
              "Resultado medido",
              "Arquivo antigo"
            ],
            "correct": 0,
            "explanation": "Objetivo. Um resultado é o que se mede depois, enquanto um objetivo indica a direção pretendida."
          },
          {
            "prompt": "Quando revisar?",
            "options": [
              "Nunca",
              "Em data definida",
              "Somente após falha"
            ],
            "correct": 1,
            "explanation": "Em data definida. A profissionalização começa com procedimentos simples, escritos e realistas: definir o que fazer, com quais recursos, quando revisar e o que não fazer."
          }
        ]
      },
      {
        "id": "1-2",
        "title": "Objetivos verificáveis",
        "objectives": [
          "Transformar intenção em objetivo",
          "escolher medida controlável"
        ],
        "content": "Objetivos amplos são difíceis de avaliar. Especifique uma ação sob seu controle, um prazo e uma evidência, evitando depender de respostas externas. Divida um objetivo grande em etapas menores. Use o prazo como ponto de revisão, não como promessa. Se o contexto mudar, ajuste o compromisso e documente o motivo.",
        "example": "Em vez de “organizar tudo”, uma pessoa decide revisar a pasta de comprovantes até sexta e marcar arquivos sem data.",
        "exercise": "Reescreva dois objetivos pessoais com evidência e prazo.",
        "checklist": [
          "Ação controlável",
          "Prazo",
          "Evidência"
        ],
        "summary": "Ao concluir, você deve conseguir transformar intenção em objetivo e escolher medida controlável. Use o exercício para verificar a aplicação.",
        "quiz": [
          {
            "prompt": "Qual objetivo é verificável?",
            "options": [
              "Revisar cinco comprovantes até sexta",
              "Ser perfeito",
              "Nunca falhar"
            ],
            "correct": 0,
            "explanation": "Revisar cinco comprovantes até sexta. Divida um objetivo grande em etapas menores."
          },
          {
            "prompt": "O que fazer se o contexto mudar?",
            "options": [
              "Ocultar o atraso",
              "Revisar o compromisso",
              "Inventar resultado"
            ],
            "correct": 1,
            "explanation": "Revisar o compromisso. Se o contexto mudar, ajuste o compromisso e documente o motivo."
          },
          {
            "prompt": "Qual dado comprova a ação?",
            "options": [
              "Expectativa",
              "Intenção",
              "Evidência registrada"
            ],
            "correct": 2,
            "explanation": "Evidência registrada. Especifique uma ação sob seu controle, um prazo e uma evidência, evitando depender de respostas externas."
          }
        ]
      },
      {
        "id": "1-3",
        "title": "Inventário de recursos",
        "objectives": [
          "Listar recursos",
          "reconhecer restrições"
        ],
        "content": "Antes de adquirir equipamento, identifique o que já possui, seu estado e sua utilidade. Separe necessidades essenciais de melhorias opcionais. Inclua tempo, conhecimento, espaço e energia na análise; um equipamento sem condições de uso pode virar custo ocioso. Registre defeitos e decida se manutenção, empréstimo autorizado ou adiamento resolvem o problema.",
        "example": "Uma câmera funcional tem cabo danificado; o inventário aponta a troca do cabo, não da câmera.",
        "exercise": "Liste cinco recursos e classifique cada um como disponível, limitado ou indisponível.",
        "checklist": [
          "Estado registrado",
          "Necessidade real",
          "Próxima revisão"
        ],
        "summary": "Ao concluir, você deve conseguir listar recursos e reconhecer restrições. Use o exercício para verificar a aplicação.",
        "quiz": [
          {
            "prompt": "O que avaliar primeiro?",
            "options": [
              "Produto mais caro",
              "Recursos disponíveis",
              "Marca popular"
            ],
            "correct": 1,
            "explanation": "Recursos disponíveis. Antes de adquirir equipamento, identifique o que já possui, seu estado e sua utilidade."
          },
          {
            "prompt": "Qual recurso também importa?",
            "options": [
              "Somente dinheiro",
              "Somente câmera",
              "Tempo"
            ],
            "correct": 2,
            "explanation": "Tempo. Inclua tempo, conhecimento, espaço e energia na análise; um equipamento sem condições de uso pode virar custo ocioso."
          },
          {
            "prompt": "O que fazer com defeito identificado?",
            "options": [
              "Avaliar manutenção segura",
              "Ignorar",
              "Comprar tudo novamente"
            ],
            "correct": 0,
            "explanation": "Avaliar manutenção segura. Registre defeitos e decida se manutenção, empréstimo autorizado ou adiamento resolvem o problema."
          }
        ]
      },
      {
        "id": "1-4",
        "title": "Limites e responsabilidade",
        "objectives": [
          "Definir limites",
          "distinguir avaliação de garantia"
        ],
        "content": "Organizar o trabalho não exige abrir mão de autonomia. Defina limites de horário, de exposição de dados e de orçamento, e revise-os quando houver desconforto. Uma autoavaliação descreve práticas declaradas, não certifica competência, segurança ou renda. Decisões importantes exigem informação e, quando necessário, orientação de profissional qualificado.",
        "example": "Uma pessoa interrompe uma tarefa quando percebe que exigiria divulgar endereço pessoal.",
        "exercise": "Escreva três limites não negociáveis e uma ação de interrupção para cada.",
        "checklist": [
          "Limites escritos",
          "Ação de interrupção",
          "Canal de apoio"
        ],
        "summary": "Ao concluir, você deve conseguir definir limites e distinguir avaliação de garantia. Use o exercício para verificar a aplicação.",
        "quiz": [
          {
            "prompt": "O que a autoavaliação mede?",
            "options": [
              "Valor pessoal",
              "Garantia de renda",
              "Práticas declaradas"
            ],
            "correct": 2,
            "explanation": "Práticas declaradas. Uma autoavaliação descreve práticas declaradas, não certifica competência, segurança ou renda."
          },
          {
            "prompt": "Se um limite for violado?",
            "options": [
              "Interromper e buscar apoio",
              "Ignorar",
              "Aceitar por pressão"
            ],
            "correct": 0,
            "explanation": "Interromper e buscar apoio. Organizar o trabalho não exige abrir mão de autonomia."
          },
          {
            "prompt": "Quem define limites pessoais?",
            "options": [
              "Um indicador",
              "A própria pessoa",
              "Uma ferramenta"
            ],
            "correct": 1,
            "explanation": "A própria pessoa. Defina limites de horário, de exposição de dados e de orçamento, e revise-os quando houver desconforto."
          }
        ]
      }
    ]
  },
  {
    "id": "2",
    "title": "Identidade visual e consistência",
    "lessons": [
      {
        "id": "2-1",
        "title": "Paleta e contraste",
        "objectives": [
          "Selecionar cores",
          "avaliar legibilidade"
        ],
        "content": "Uma paleta pequena simplifica decisões de design. Atribua função a cada cor: fundo, texto e destaque. Compare a leitura de texto sobre cada fundo, não apenas a aparência isolada da cor. Em interface, cor não deve ser a única indicação de erro ou sucesso; inclua texto ou símbolo. Revise também o modo claro e escuro.",
        "example": "Um documento usa fundo escuro, texto claro e destaque violeta, com aviso identificado por texto.",
        "exercise": "Monte três pares de cores e compare a leitura de frases curtas em tela pequena.",
        "checklist": [
          "Funções definidas",
          "Contraste conferido",
          "Aviso não depende de cor"
        ],
        "summary": "Ao concluir, você deve conseguir selecionar cores e avaliar legibilidade. Use o exercício para verificar a aplicação.",
        "quiz": [
          {
            "prompt": "O que deve orientar a escolha de texto?",
            "options": [
              "Legibilidade sobre o fundo",
              "Preferência pela cor isolada",
              "Quantidade de cores"
            ],
            "correct": 0,
            "explanation": "Legibilidade sobre o fundo. Atribua função a cada cor: fundo, texto e destaque."
          },
          {
            "prompt": "Como indicar erro?",
            "options": [
              "Somente cor",
              "Texto e cor",
              "Ocultar informação"
            ],
            "correct": 1,
            "explanation": "Texto e cor. Em interface, cor não deve ser a única indicação de erro ou sucesso; inclua texto ou símbolo."
          },
          {
            "prompt": "Quantas funções básicas foram propostas?",
            "options": [
              "Só fundo",
              "Só destaque",
              "Fundo, texto e destaque"
            ],
            "correct": 2,
            "explanation": "Fundo, texto e destaque. Atribua função a cada cor: fundo, texto e destaque."
          }
        ]
      },
      {
        "id": "2-2",
        "title": "Tipografia e hierarquia",
        "objectives": [
          "Diferenciar títulos e corpo",
          "manter leitura"
        ],
        "content": "Uma hierarquia visual organiza a leitura antes de qualquer decoração. Use tamanho, peso e espaçamento coerentes para indicar títulos, subtítulos e texto. Evite longos parágrafos em caixa alta e fontes muito finas. Teste o documento em tela pequena e com zoom, observando se a leitura continua confortável. Registre as escolhas em um guia.",
        "example": "Um formulário usa título maior, subtítulo e campos com rótulos visíveis.",
        "exercise": "Crie um documento neutro com três níveis de texto e compare em duas telas.",
        "checklist": [
          "Títulos claros",
          "Rótulos legíveis",
          "Zoom testado"
        ],
        "summary": "Ao concluir, você deve conseguir diferenciar títulos e corpo e manter leitura. Use o exercício para verificar a aplicação.",
        "quiz": [
          {
            "prompt": "Qual recurso indica hierarquia?",
            "options": [
              "Texto aleatório",
              "Tamanho e peso coerentes",
              "Caixa alta em tudo"
            ],
            "correct": 1,
            "explanation": "Tamanho e peso coerentes. Use tamanho, peso e espaçamento coerentes para indicar títulos, subtítulos e texto."
          },
          {
            "prompt": "Onde testar?",
            "options": [
              "Somente impressão",
              "Apenas monitor grande",
              "Tela pequena e com zoom"
            ],
            "correct": 2,
            "explanation": "Tela pequena e com zoom. Teste o documento em tela pequena e com zoom, observando se a leitura continua confortável."
          },
          {
            "prompt": "O que registrar?",
            "options": [
              "Regras de tipografia",
              "Dados de terceiros",
              "Senhas"
            ],
            "correct": 0,
            "explanation": "Regras de tipografia. Uma hierarquia visual organiza a leitura antes de qualquer decoração."
          }
        ]
      },
      {
        "id": "2-3",
        "title": "Guia de referência visual",
        "objectives": [
          "Construir referência reutilizável",
          "controlar versões"
        ],
        "content": "Um guia visual descreve decisões já tomadas para evitar refazer o mesmo trabalho. Registre códigos de cor, funções tipográficas, margens e exemplos neutros de uso correto e incorreto. Inclua versão e data. Uma alteração deve atualizar a referência e preservar uma cópia anterior quando útil. A consistência não exige que todos os materiais sejam idênticos.",
        "example": "Um guia de uma página mostra exemplos de título, aviso e espaçamento.",
        "exercise": "Crie sua referência de uma página usando um documento neutro e nomeie a versão.",
        "checklist": [
          "Cores e fontes",
          "Exemplo neutro",
          "Versão e data"
        ],
        "summary": "Ao concluir, você deve conseguir construir referência reutilizável e controlar versões. Use o exercício para verificar a aplicação.",
        "quiz": [
          {
            "prompt": "Qual informação evita dúvida sobre atualização?",
            "options": [
              "Senha pessoal",
              "Nome aleatório",
              "Versão e data"
            ],
            "correct": 2,
            "explanation": "Versão e data. Inclua versão e data."
          },
          {
            "prompt": "Consistência significa identidade absoluta?",
            "options": [
              "Não, regras comuns",
              "Sim, tudo igual",
              "Apenas uma cor"
            ],
            "correct": 0,
            "explanation": "Não, regras comuns. A consistência não exige que todos os materiais sejam idênticos."
          },
          {
            "prompt": "O que entra no guia?",
            "options": [
              "Credenciais",
              "Exemplos e regras",
              "Dados íntimos"
            ],
            "correct": 1,
            "explanation": "Exemplos e regras. Um guia visual descreve decisões já tomadas para evitar refazer o mesmo trabalho."
          }
        ]
      },
      {
        "id": "2-4",
        "title": "Arquivos e revisão visual",
        "objectives": [
          "Organizar arquivos",
          "verificar uso da referência"
        ],
        "content": "Separe arquivos de referência, rascunhos e versões aprovadas. Use nomes previsíveis com assunto, data e versão, sem inserir dados pessoais desnecessários. Revise a referência com uma lista curta: contraste, alinhamento, fontes, espaço em branco e informações expostas. Uma cópia local organizada não substitui backup.",
        "example": "Um arquivo chamado guia-visual-2026-11-v02 permite identificar a revisão sem abrir o documento.",
        "exercise": "Renomeie três arquivos neutros e crie uma lista de revisão visual.",
        "checklist": [
          "Nomes previsíveis",
          "Versões separadas",
          "Backup considerado"
        ],
        "summary": "Ao concluir, você deve conseguir organizar arquivos e verificar uso da referência. Use o exercício para verificar a aplicação.",
        "quiz": [
          {
            "prompt": "Como identificar versão?",
            "options": [
              "Nome com versão e data",
              "Nome final-final",
              "Nome de pessoa"
            ],
            "correct": 0,
            "explanation": "Nome com versão e data. Use nomes previsíveis com assunto, data e versão, sem inserir dados pessoais desnecessários."
          },
          {
            "prompt": "Organização substitui backup?",
            "options": [
              "Sim",
              "Não",
              "Apenas em celular"
            ],
            "correct": 1,
            "explanation": "Não. Uma cópia local organizada não substitui backup."
          },
          {
            "prompt": "O que revisar?",
            "options": [
              "Somente extensão",
              "Credenciais de contas",
              "Contraste e alinhamento"
            ],
            "correct": 2,
            "explanation": "Contraste e alinhamento. Revise a referência com uma lista curta: contraste, alinhamento, fontes, espaço em branco e informações expostas."
          }
        ]
      }
    ]
  },
  {
    "id": "3",
    "title": "Fotografia e composição",
    "lessons": [
      {
        "id": "3-1",
        "title": "Resolução e proporção",
        "objectives": [
          "Calcular proporção",
          "separar resolução de tamanho de arquivo"
        ],
        "content": "Dimensões em pixels descrevem largura e altura; proporção descreve a relação entre elas. Um arquivo com muitos pixels pode ocupar pouco espaço devido à compressão. Aumentar artificialmente dimensões não recupera detalhes perdidos. Para comparar arquivos neutros, mantenha o assunto e as condições constantes e examine resolução, compressão e nitidez separadamente.",
        "example": "Uma imagem de 1200 por 800 pixels tem proporção 3:2, independentemente do tamanho em bytes.",
        "exercise": "Inspecione dois arquivos de objetos neutros e anote dimensões, proporção e tamanho.",
        "checklist": [
          "Largura e altura",
          "Proporção",
          "Tamanho em bytes"
        ],
        "summary": "Ao concluir, você deve conseguir calcular proporção e separar resolução de tamanho de arquivo. Use o exercício para verificar a aplicação.",
        "quiz": [
          {
            "prompt": "1200 por 800 corresponde a qual proporção?",
            "options": [
              "1:1",
              "3:2",
              "9:16"
            ],
            "correct": 1,
            "explanation": "3:2. Dimensões em pixels descrevem largura e altura; proporção descreve a relação entre elas."
          },
          {
            "prompt": "Mais pixels recuperam detalhe perdido?",
            "options": [
              "Somente em PNG",
              "Sempre",
              "Não necessariamente"
            ],
            "correct": 2,
            "explanation": "Não necessariamente. Dimensões em pixels descrevem largura e altura; proporção descreve a relação entre elas."
          },
          {
            "prompt": "Tamanho do arquivo depende de quê?",
            "options": [
              "Também da compressão",
              "Apenas da largura",
              "Apenas do nome"
            ],
            "correct": 0,
            "explanation": "Também da compressão. Um arquivo com muitos pixels pode ocupar pouco espaço devido à compressão."
          }
        ]
      },
      {
        "id": "3-2",
        "title": "Composição e área negativa",
        "objectives": [
          "Reconhecer referências geométricas",
          "preservar margens"
        ],
        "content": "A regra dos terços divide o quadro em nove partes e serve como referência, não obrigação. Centralização pode ser adequada para objetos simétricos; área negativa cria espaço para leitura e separação de elementos. Margens evitam cortes acidentais. Experimente as referências com objetos inanimados e compare a organização do quadro.",
        "example": "Uma caneca em fundo neutro pode ficar centralizada ou alinhada a um terço para estudar espaço vazio.",
        "exercise": "Faça dois esboços de uma caneca com margens diferentes e descreva a diferença.",
        "checklist": [
          "Grade de referência",
          "Margens",
          "Comparação"
        ],
        "summary": "Ao concluir, você deve conseguir reconhecer referências geométricas e preservar margens. Use o exercício para verificar a aplicação.",
        "quiz": [
          {
            "prompt": "O que é regra dos terços?",
            "options": [
              "Medida de resolução",
              "Obrigação universal",
              "Referência de composição"
            ],
            "correct": 2,
            "explanation": "Referência de composição. A regra dos terços divide o quadro em nove partes e serve como referência, não obrigação."
          },
          {
            "prompt": "Área negativa é quê?",
            "options": [
              "Espaço sem elementos principais",
              "Erro automático",
              "Metadado"
            ],
            "correct": 0,
            "explanation": "Espaço sem elementos principais. Centralização pode ser adequada para objetos simétricos; área negativa cria espaço para leitura e separação de elementos."
          },
          {
            "prompt": "Margens ajudam a quê?",
            "options": [
              "Aumentar pixels",
              "Evitar cortes",
              "Reduzir bateria"
            ],
            "correct": 1,
            "explanation": "Evitar cortes. Margens evitam cortes acidentais."
          }
        ]
      },
      {
        "id": "3-3",
        "title": "Foco e estabilidade",
        "objectives": [
          "Identificar indícios de desfoque",
          "testar apoio"
        ],
        "content": "Foco inadequado, movimento e compressão podem produzir perda de detalhes. Inspecione uma região com bordas contrastantes e compare imagens sob condições similares. Apoiar a câmera ajuda a reduzir movimento, mas não corrige foco incorreto. Uma métrica de desfoque é aproximada e pode variar conforme textura e iluminação.",
        "example": "Uma caixa com letras permite comparar legibilidade entre dois testes com câmera apoiada e sem apoio.",
        "exercise": "Registre duas observações de bordas em fotos de objeto neutro, sem guardar as imagens no aplicativo.",
        "checklist": [
          "Objeto neutro",
          "Condições comparáveis",
          "Limitação anotada"
        ],
        "summary": "Ao concluir, você deve conseguir identificar indícios de desfoque e testar apoio. Use o exercício para verificar a aplicação.",
        "quiz": [
          {
            "prompt": "O apoio corrige todo desfoque?",
            "options": [
              "Não",
              "Sim",
              "Só em baixa luz"
            ],
            "correct": 0,
            "explanation": "Não. Apoiar a câmera ajuda a reduzir movimento, mas não corrige foco incorreto."
          },
          {
            "prompt": "O que comparar?",
            "options": [
              "Arquivos sem relação",
              "Bordas nas mesmas condições",
              "Somente nome"
            ],
            "correct": 1,
            "explanation": "Bordas nas mesmas condições. Inspecione uma região com bordas contrastantes e compare imagens sob condições similares."
          },
          {
            "prompt": "Uma métrica de desfoque garante qualidade?",
            "options": [
              "Sempre em JPEG",
              "Sim",
              "Não"
            ],
            "correct": 2,
            "explanation": "Não. Uma métrica de desfoque é aproximada e pode variar conforme textura e iluminação."
          }
        ]
      },
      {
        "id": "3-4",
        "title": "Formato, compressão e inspeção",
        "objectives": [
          "Reconhecer diferenças de formato",
          "inspecionar metadados"
        ],
        "content": "JPEG utiliza compressão com perdas, enquanto PNG normalmente preserva pixels sem perdas. WebP pode empregar compressão com ou sem perdas. O formato adequado depende do objetivo, compatibilidade e tamanho necessário. Metadados podem conter informações além dos pixels; confira arquivos de teste antes de compartilhar e não suponha que uma conversão elimina tudo.",
        "example": "Uma ilustração geométrica salva em PNG e JPEG mostra diferenças nas bordas e no tamanho.",
        "exercise": "Compare exportações de uma imagem neutra, mantendo dimensões iguais.",
        "checklist": [
          "Formato identificado",
          "Tamanho comparado",
          "Metadados conferidos"
        ],
        "summary": "Ao concluir, você deve conseguir reconhecer diferenças de formato e inspecionar metadados. Use o exercício para verificar a aplicação.",
        "quiz": [
          {
            "prompt": "JPEG normalmente usa quê?",
            "options": [
              "Criptografia",
              "Compressão com perdas",
              "Somente áudio"
            ],
            "correct": 1,
            "explanation": "Compressão com perdas. JPEG utiliza compressão com perdas, enquanto PNG normalmente preserva pixels sem perdas."
          },
          {
            "prompt": "WebP admite quais modos?",
            "options": [
              "Apenas sem compressão",
              "Apenas texto",
              "Com ou sem perdas"
            ],
            "correct": 2,
            "explanation": "Com ou sem perdas. WebP pode empregar compressão com ou sem perdas."
          },
          {
            "prompt": "Conversão garante remoção de metadados?",
            "options": [
              "Não",
              "Sim",
              "Apenas se o nome mudar"
            ],
            "correct": 0,
            "explanation": "Não. Metadados podem conter informações além dos pixels; confira arquivos de teste antes de compartilhar e não suponha que uma conversão elimina tudo."
          }
        ]
      }
    ]
  },
  {
    "id": "4",
    "title": "Iluminação e utilização de equipamentos",
    "lessons": [
      {
        "id": "4-1",
        "title": "Luz e sombra",
        "objectives": [
          "Reconhecer direção de luz",
          "observar sombra"
        ],
        "content": "A posição relativa de uma fonte e um objeto determina direção das sombras. Uma fonte ampla em relação ao objeto costuma gerar transições suaves; uma fonte pequena tende a gerar bordas mais definidas. Reflexos de superfícies próximas também influenciam a luz. Use objetos inanimados para comparar duas situações sem alterar outras condições.",
        "example": "Uma caixa sob uma luminária lateral apresenta sombra em direção oposta à fonte.",
        "exercise": "Desenhe a posição de uma fonte e a sombra esperada; confira com um objeto comum.",
        "checklist": [
          "Posição registrada",
          "Sombra observada",
          "Outras condições constantes"
        ],
        "summary": "Ao concluir, você deve conseguir reconhecer direção de luz e observar sombra. Use o exercício para verificar a aplicação.",
        "quiz": [
          {
            "prompt": "Sombra aponta em geral para onde?",
            "options": [
              "Sempre para cima",
              "A própria fonte",
              "O lado oposto à fonte"
            ],
            "correct": 2,
            "explanation": "O lado oposto à fonte. A posição relativa de uma fonte e um objeto determina direção das sombras."
          },
          {
            "prompt": "Fonte relativamente ampla tende a quê?",
            "options": [
              "Transições suaves",
              "Arquivo menor",
              "Mais metadados"
            ],
            "correct": 0,
            "explanation": "Transições suaves. Uma fonte ampla em relação ao objeto costuma gerar transições suaves; uma fonte pequena tende a gerar bordas mais definidas."
          },
          {
            "prompt": "O que manter constante?",
            "options": [
              "Nada",
              "Objeto e demais condições",
              "Apenas nome"
            ],
            "correct": 1,
            "explanation": "Objeto e demais condições. A posição relativa de uma fonte e um objeto determina direção das sombras."
          }
        ]
      },
      {
        "id": "4-2",
        "title": "Distância e intensidade",
        "objectives": [
          "Entender intensidade relativa",
          "reconhecer aproximações"
        ],
        "content": "Ao afastar uma fonte pequena, a iluminação recebida tende a diminuir; a relação inversa com o quadrado da distância é uma aproximação para fontes pontuais em condições ideais. Refletores, paredes e fontes extensas alteram o comportamento. Evite confundir intensidade física com brilho percebido na tela, que também depende da câmera e da exposição.",
        "example": "Uma lâmpada distante ilumina menos uma caixa quando todas as outras condições se mantêm.",
        "exercise": "Compare duas distâncias seguras de uma luminária comum e anote a mudança observada.",
        "checklist": [
          "Distâncias anotadas",
          "Condições semelhantes",
          "Aproximação reconhecida"
        ],
        "summary": "Ao concluir, você deve conseguir entender intensidade relativa e reconhecer aproximações. Use o exercício para verificar a aplicação.",
        "quiz": [
          {
            "prompt": "A lei inversa do quadrado vale exatamente para tudo?",
            "options": [
              "Não, é uma aproximação",
              "Sim",
              "Somente para arquivos"
            ],
            "correct": 0,
            "explanation": "Não, é uma aproximação. Ao afastar uma fonte pequena, a iluminação recebida tende a diminuir; a relação inversa com o quadrado da distância é uma aproximação para fontes pontuais em condições ideais."
          },
          {
            "prompt": "Ao afastar uma fonte pequena, a luz tende a quê?",
            "options": [
              "Dobrar sempre",
              "Diminuir",
              "Não mudar"
            ],
            "correct": 1,
            "explanation": "Diminuir. Ao afastar uma fonte pequena, a iluminação recebida tende a diminuir; a relação inversa com o quadrado da distância é uma aproximação para fontes pontuais em condições ideais."
          },
          {
            "prompt": "Brilho da tela depende também de quê?",
            "options": [
              "Senha",
              "Nome do arquivo",
              "Exposição da câmera"
            ],
            "correct": 2,
            "explanation": "Exposição da câmera. Evite confundir intensidade física com brilho percebido na tela, que também depende da câmera e da exposição."
          }
        ]
      },
      {
        "id": "4-3",
        "title": "Temperatura de cor",
        "objectives": [
          "Diferenciar aparência cromática",
          "reconhecer balanço de branco"
        ],
        "content": "A temperatura de cor, expressa em kelvin, descreve a aparência cromática aproximada de fontes de luz. Valores menores tendem a parecer mais quentes e valores maiores mais frios. O balanço de branco ajusta como a câmera interpreta essas condições. Misturar fontes diferentes pode produzir áreas com cores distintas; compare superfícies neutras.",
        "example": "Uma folha branca sob duas lâmpadas pode parecer amarelada em uma região e azulada em outra.",
        "exercise": "Observe uma folha sob duas fontes comuns e descreva as diferenças sem modificar equipamentos elétricos.",
        "checklist": [
          "Fonte identificada",
          "Superfície neutra",
          "Diferença anotada"
        ],
        "summary": "Ao concluir, você deve conseguir diferenciar aparência cromática e reconhecer balanço de branco. Use o exercício para verificar a aplicação.",
        "quiz": [
          {
            "prompt": "Qual unidade é usada?",
            "options": [
              "Pixels",
              "Kelvin",
              "Reais"
            ],
            "correct": 1,
            "explanation": "Kelvin. A temperatura de cor, expressa em kelvin, descreve a aparência cromática aproximada de fontes de luz."
          },
          {
            "prompt": "Menor temperatura de cor tende a parecer quê?",
            "options": [
              "Sempre verde",
              "Mais fria",
              "Mais quente"
            ],
            "correct": 2,
            "explanation": "Mais quente. A temperatura de cor, expressa em kelvin, descreve a aparência cromática aproximada de fontes de luz."
          },
          {
            "prompt": "Balanço de branco afeta quê?",
            "options": [
              "Interpretação de cor",
              "Duração do arquivo",
              "Senha"
            ],
            "correct": 0,
            "explanation": "Interpretação de cor. O balanço de branco ajusta como a câmera interpreta essas condições."
          }
        ]
      },
      {
        "id": "4-4",
        "title": "Inspeção de equipamentos",
        "objectives": [
          "Criar rotina de manutenção",
          "reconhecer riscos"
        ],
        "content": "Antes de usar equipamento, confira cabos, conexões, estabilidade, bateria e espaço de armazenamento. Não use dispositivos com sinais de dano, superaquecimento ou fios expostos. Siga as instruções do fabricante e procure manutenção qualificada quando necessário. Organize cabos sem bloquear passagens e desligue equipamentos conforme orientação.",
        "example": "Um suporte instável é retirado de uso antes de um teste com uma caixa.",
        "exercise": "Crie uma lista de cinco verificações para os equipamentos que possui.",
        "checklist": [
          "Cabos conferidos",
          "Apoio estável",
          "Danos encaminhados"
        ],
        "summary": "Ao concluir, você deve conseguir criar rotina de manutenção e reconhecer riscos. Use o exercício para verificar a aplicação.",
        "quiz": [
          {
            "prompt": "O que fazer com fio exposto?",
            "options": [
              "Ignorar",
              "Cobrir e continuar",
              "Retirar de uso e buscar manutenção"
            ],
            "correct": 2,
            "explanation": "Retirar de uso e buscar manutenção. Siga as instruções do fabricante e procure manutenção qualificada quando necessário."
          },
          {
            "prompt": "O que verificar antes?",
            "options": [
              "Estabilidade e cabos",
              "Apenas marca",
              "Apenas cor"
            ],
            "correct": 0,
            "explanation": "Estabilidade e cabos. Antes de usar equipamento, confira cabos, conexões, estabilidade, bateria e espaço de armazenamento."
          },
          {
            "prompt": "Quem orienta uso específico?",
            "options": [
              "Palpite",
              "Fabricante e manutenção qualificada",
              "Um gráfico"
            ],
            "correct": 1,
            "explanation": "Fabricante e manutenção qualificada. Siga as instruções do fabricante e procure manutenção qualificada quando necessário."
          }
        ]
      }
    ]
  },
  {
    "id": "5",
    "title": "Qualidade de áudio e vídeo",
    "lessons": [
      {
        "id": "5-1",
        "title": "Ruído e ambiente",
        "objectives": [
          "Distinguir ruído de sinal",
          "testar escuta"
        ],
        "content": "Ruído é um som que interfere na informação desejada. Antes de gravar, escute o ambiente e identifique fontes como ventilação, trânsito e vibração. Uma gravação de teste curta com fala neutra permite comparar níveis e inteligibilidade. Evite remover ruído de forma agressiva sem avaliar o efeito sobre o sinal.",
        "example": "Uma frase de teste revela vibração de uma mesa próxima ao microfone.",
        "exercise": "Grave uma frase neutra, escute com fones e anote duas fontes de ruído.",
        "checklist": [
          "Teste curto",
          "Escuta realizada",
          "Fontes identificadas"
        ],
        "summary": "Ao concluir, você deve conseguir distinguir ruído de sinal e testar escuta. Use o exercício para verificar a aplicação.",
        "quiz": [
          {
            "prompt": "O que é ruído neste contexto?",
            "options": [
              "Som que interfere no sinal",
              "Todo som",
              "Somente música"
            ],
            "correct": 0,
            "explanation": "Som que interfere no sinal. Ruído é um som que interfere na informação desejada."
          },
          {
            "prompt": "Qual teste é útil?",
            "options": [
              "Arquivo desconhecido",
              "Frase neutra curta",
              "Apenas olhar o microfone"
            ],
            "correct": 1,
            "explanation": "Frase neutra curta. Uma gravação de teste curta com fala neutra permite comparar níveis e inteligibilidade."
          },
          {
            "prompt": "Redução agressiva pode afetar quê?",
            "options": [
              "Senha",
              "Resolução da tela",
              "Sinal desejado"
            ],
            "correct": 2,
            "explanation": "Sinal desejado. Evite remover ruído de forma agressiva sem avaliar o efeito sobre o sinal."
          }
        ]
      },
      {
        "id": "5-2",
        "title": "Nível e saturação",
        "objectives": [
          "Entender margem de áudio",
          "identificar clipping"
        ],
        "content": "Quando um sinal digital ultrapassa o limite representável, pode ocorrer clipping: picos são cortados e surge distorção. Diminuir o volume depois não recupera necessariamente os picos perdidos. Use teste de nível e deixe margem para variações de volume. Escute o resultado, pois medidores não identificam todos os problemas.",
        "example": "Uma fala neutra muito próxima do microfone fica distorcida quando o nível atinge o limite.",
        "exercise": "Compare duas gravações neutras com níveis de entrada distintos e anote se há distorção.",
        "checklist": [
          "Nível conferido",
          "Margem mantida",
          "Escuta feita"
        ],
        "summary": "Ao concluir, você deve conseguir entender margem de áudio e identificar clipping. Use o exercício para verificar a aplicação.",
        "quiz": [
          {
            "prompt": "O que é clipping?",
            "options": [
              "Ruído de tela",
              "Corte de picos",
              "Aumento de resolução"
            ],
            "correct": 1,
            "explanation": "Corte de picos. Quando um sinal digital ultrapassa o limite representável, pode ocorrer clipping: picos são cortados e surge distorção."
          },
          {
            "prompt": "Baixar volume depois recupera os picos?",
            "options": [
              "Só no celular",
              "Sempre",
              "Não necessariamente"
            ],
            "correct": 2,
            "explanation": "Não necessariamente. Diminuir o volume depois não recupera necessariamente os picos perdidos."
          },
          {
            "prompt": "Por que deixar margem?",
            "options": [
              "Para variações de nível",
              "Para aumentar pixels",
              "Para reduzir metadados"
            ],
            "correct": 0,
            "explanation": "Para variações de nível. Use teste de nível e deixe margem para variações de volume."
          }
        ]
      },
      {
        "id": "5-3",
        "title": "Movimento e taxa de quadros",
        "objectives": [
          "Distinguir taxa de quadros e resolução",
          "avaliar reprodução"
        ],
        "content": "A taxa de quadros indica quantas imagens são registradas por segundo. Resolução indica dimensões de cada quadro. Fluidez percebida depende também de reprodução, movimento e configurações da câmera. Uma taxa maior pode demandar mais espaço ou processamento, sem garantir melhor resultado. Use movimento de objeto neutro para estudar diferenças.",
        "example": "Um brinquedo giratório permite observar movimento em arquivos de teste com taxas diferentes.",
        "exercise": "Leia as propriedades de dois vídeos neutros e compare taxa, resolução e duração.",
        "checklist": [
          "Taxa identificada",
          "Resolução anotada",
          "Reprodução observada"
        ],
        "summary": "Ao concluir, você deve conseguir distinguir taxa de quadros e resolução e avaliar reprodução. Use o exercício para verificar a aplicação.",
        "quiz": [
          {
            "prompt": "Taxa de quadros mede quê?",
            "options": [
              "Bytes por nome",
              "Pixels por centímetro",
              "Quadros por segundo"
            ],
            "correct": 2,
            "explanation": "Quadros por segundo. A taxa de quadros indica quantas imagens são registradas por segundo."
          },
          {
            "prompt": "Taxa maior garante qualidade?",
            "options": [
              "Não",
              "Sim",
              "Sempre em 4K"
            ],
            "correct": 0,
            "explanation": "Não. Uma taxa maior pode demandar mais espaço ou processamento, sem garantir melhor resultado."
          },
          {
            "prompt": "O que a resolução descreve?",
            "options": [
              "Duração total",
              "Dimensões de cada quadro",
              "Cor do aparelho"
            ],
            "correct": 1,
            "explanation": "Dimensões de cada quadro. Resolução indica dimensões de cada quadro."
          }
        ]
      },
      {
        "id": "5-4",
        "title": "Revisão técnica antes de arquivar",
        "objectives": [
          "Montar controle de qualidade",
          "registrar falhas"
        ],
        "content": "Uma revisão técnica deve observar imagem, áudio, duração, reprodução e espaço ocupado. Teste uma cópia em outro reprodutor quando houver dúvida de compatibilidade. Identifique problema específico em vez de declarar que tudo está ruim. Registre a condição do teste, a correção tentada e o resultado, sem armazenar material sensível no aplicativo.",
        "example": "Um vídeo de objeto neutro abre em um reprodutor, mas não em outro; a incompatibilidade é anotada.",
        "exercise": "Faça uma revisão de arquivo neutro com cinco itens e registre uma limitação.",
        "checklist": [
          "Imagem conferida",
          "Áudio conferido",
          "Compatibilidade verificada"
        ],
        "summary": "Ao concluir, você deve conseguir montar controle de qualidade e registrar falhas. Use o exercício para verificar a aplicação.",
        "quiz": [
          {
            "prompt": "Qual registro é útil?",
            "options": [
              "Problema específico e condições",
              "Julgamento genérico",
              "Senha do aparelho"
            ],
            "correct": 0,
            "explanation": "Problema específico e condições. Identifique problema específico em vez de declarar que tudo está ruim."
          },
          {
            "prompt": "Se houver dúvida de compatibilidade?",
            "options": [
              "Apagar tudo",
              "Testar outro reprodutor",
              "Alterar extensão apenas"
            ],
            "correct": 1,
            "explanation": "Testar outro reprodutor. Teste uma cópia em outro reprodutor quando houver dúvida de compatibilidade."
          },
          {
            "prompt": "O que não armazenar aqui?",
            "options": [
              "Resultado técnico",
              "Checklist",
              "Material sensível"
            ],
            "correct": 2,
            "explanation": "Material sensível. Registre a condição do teste, a correção tentada e o resultado, sem armazenar material sensível no aplicativo."
          }
        ]
      }
    ]
  },
  {
    "id": "6",
    "title": "Comunicação e descrições profissionais",
    "lessons": [
      {
        "id": "6-1",
        "title": "Clareza em mensagens administrativas",
        "objectives": [
          "Escrever instruções claras",
          "verificar destinatário"
        ],
        "content": "Uma mensagem administrativa clara informa assunto, ação necessária e prazo quando aplicável. Escreva frases curtas e evite ambiguidades. Antes do envio, confira destinatário, anexos e dados que não precisam ser compartilhados. Se uma informação não estiver confirmada, indique que precisa de verificação em vez de apresentá-la como fato.",
        "example": "Um aviso de manutenção informa a data prevista e indica quando haverá atualização.",
        "exercise": "Redija um aviso de manutenção neutro e revise destinatário, prazo e ação.",
        "checklist": [
          "Assunto claro",
          "Prazo realista",
          "Dados minimizados"
        ],
        "summary": "Ao concluir, você deve conseguir escrever instruções claras e verificar destinatário. Use o exercício para verificar a aplicação.",
        "quiz": [
          {
            "prompt": "O que deve ficar claro?",
            "options": [
              "Dados pessoais",
              "Ação e prazo",
              "Enfeites"
            ],
            "correct": 1,
            "explanation": "Ação e prazo. Uma mensagem administrativa clara informa assunto, ação necessária e prazo quando aplicável."
          },
          {
            "prompt": "Informação não confirmada deve ser quê?",
            "options": [
              "Ocultada como fato",
              "Inventada",
              "Identificada como pendente"
            ],
            "correct": 2,
            "explanation": "Identificada como pendente. Se uma informação não estiver confirmada, indique que precisa de verificação em vez de apresentá-la como fato."
          },
          {
            "prompt": "O que conferir antes de enviar?",
            "options": [
              "Destinatário e anexos",
              "Só cor",
              "Só tamanho"
            ],
            "correct": 0,
            "explanation": "Destinatário e anexos. Antes do envio, confira destinatário, anexos e dados que não precisam ser compartilhados."
          }
        ]
      },
      {
        "id": "6-2",
        "title": "Modelos e consistência",
        "objectives": [
          "Criar modelos administrativos",
          "adaptar contexto"
        ],
        "content": "Modelos ajudam em tarefas repetitivas, mas não devem ser enviados sem revisão. Separe campos variáveis de texto fixo e confira se todos foram preenchidos. Prefira linguagem respeitosa e direta, sem prometer o que não pode cumprir. Guarde modelos sem credenciais ou informações de terceiros.",
        "example": "Um modelo de confirmação de reunião contém campos de data e horário a conferir.",
        "exercise": "Crie um modelo de confirmação de compromisso e marque campos variáveis.",
        "checklist": [
          "Campos definidos",
          "Revisão prevista",
          "Sem dados sensíveis"
        ],
        "summary": "Ao concluir, você deve conseguir criar modelos administrativos e adaptar contexto. Use o exercício para verificar a aplicação.",
        "quiz": [
          {
            "prompt": "Quando revisar um modelo?",
            "options": [
              "Somente na criação",
              "Nunca",
              "Antes de cada uso"
            ],
            "correct": 2,
            "explanation": "Antes de cada uso. Modelos ajudam em tarefas repetitivas, mas não devem ser enviados sem revisão."
          },
          {
            "prompt": "O que deve variar?",
            "options": [
              "Campos de contexto",
              "Senha",
              "Tudo aleatoriamente"
            ],
            "correct": 0,
            "explanation": "Campos de contexto. Separe campos variáveis de texto fixo e confira se todos foram preenchidos."
          },
          {
            "prompt": "O que evitar?",
            "options": [
              "Clareza",
              "Promessas sem confirmação",
              "Prazo realista"
            ],
            "correct": 1,
            "explanation": "Promessas sem confirmação. Modelos ajudam em tarefas repetitivas, mas não devem ser enviados sem revisão."
          }
        ]
      },
      {
        "id": "6-3",
        "title": "Disponibilidade e comunicação de limites",
        "objectives": [
          "Estabelecer horário",
          "comunicar interrupções"
        ],
        "content": "Defina um período realista para atender compromissos administrativos e um período de descanso. Um aviso de indisponibilidade pode informar quando haverá nova revisão, sem revelar localização ou motivos pessoais. Se uma solicitação ultrapassar limites, interrompa e use canais de proteção adequados. A comunicação de limites não exige justificativa íntima.",
        "example": "Um aviso informa que mensagens administrativas serão revisadas no próximo dia útil definido pela pessoa.",
        "exercise": "Escreva um aviso privado de indisponibilidade sem dados de localização.",
        "checklist": [
          "Horário definido",
          "Retorno realista",
          "Dados pessoais omitidos"
        ],
        "summary": "Ao concluir, você deve conseguir estabelecer horário e comunicar interrupções. Use o exercício para verificar a aplicação.",
        "quiz": [
          {
            "prompt": "O aviso precisa revelar localização?",
            "options": [
              "Não",
              "Sim",
              "Somente à noite"
            ],
            "correct": 0,
            "explanation": "Não. Um aviso de indisponibilidade pode informar quando haverá nova revisão, sem revelar localização ou motivos pessoais."
          },
          {
            "prompt": "O que fazer quando limite é ultrapassado?",
            "options": [
              "Aceitar pressão",
              "Interromper e proteger-se",
              "Divulgar mais dados"
            ],
            "correct": 1,
            "explanation": "Interromper e proteger-se. Defina um período realista para atender compromissos administrativos e um período de descanso."
          },
          {
            "prompt": "Como definir retorno?",
            "options": [
              "Sem considerar disponibilidade",
              "Promessa imediata",
              "Prazo realista"
            ],
            "correct": 2,
            "explanation": "Prazo realista. Defina um período realista para atender compromissos administrativos e um período de descanso."
          }
        ]
      },
      {
        "id": "6-4",
        "title": "Revisão e correção de informação",
        "objectives": [
          "Distinguir fato e suposição",
          "corrigir erro"
        ],
        "content": "Antes de utilizar uma informação, verifique origem, data e contexto. Um procedimento pode mudar; uma referência antiga não garante validade atual. Ao identificar erro em comunicação administrativa, registre a correção de forma objetiva e preserve apenas o histórico necessário. Não use dados de terceiros para demonstrar erros.",
        "example": "Uma instrução de software antiga é substituída após conferir a documentação oficial.",
        "exercise": "Escolha uma instrução administrativa neutra e verifique fonte e data.",
        "checklist": [
          "Fonte conferida",
          "Data anotada",
          "Correção clara"
        ],
        "summary": "Ao concluir, você deve conseguir distinguir fato e suposição e corrigir erro. Use o exercício para verificar a aplicação.",
        "quiz": [
          {
            "prompt": "O que conferir?",
            "options": [
              "Somente título",
              "Origem e data",
              "Popularidade"
            ],
            "correct": 1,
            "explanation": "Origem e data. Antes de utilizar uma informação, verifique origem, data e contexto."
          },
          {
            "prompt": "Se houver erro confirmado?",
            "options": [
              "Inventar fonte",
              "Negar sempre",
              "Corrigir objetivamente"
            ],
            "correct": 2,
            "explanation": "Corrigir objetivamente. Ao identificar erro em comunicação administrativa, registre a correção de forma objetiva e preserve apenas o histórico necessário."
          },
          {
            "prompt": "Referência antiga garante validade atual?",
            "options": [
              "Não",
              "Sim",
              "Só em PDF"
            ],
            "correct": 0,
            "explanation": "Não. Um procedimento pode mudar; uma referência antiga não garante validade atual."
          }
        ]
      }
    ]
  },
  {
    "id": "7",
    "title": "Organização da rotina",
    "lessons": [
      {
        "id": "7-1",
        "title": "Capacidade semanal",
        "objectives": [
          "Estimar tempo",
          "reservar margem"
        ],
        "content": "Some compromissos fixos antes de planejar atividades novas. Considere pausas, deslocamentos e imprevistos. A disponibilidade registrada no perfil representa um teto, não uma obrigação de preenchimento. Priorize poucas tarefas executáveis e reveja a capacidade quando a rotina mudar.",
        "example": "Com duas horas disponíveis, uma pessoa reserva 60 minutos para organização e deixa o restante livre.",
        "exercise": "Liste compromissos e calcule o tempo restante para uma semana.",
        "checklist": [
          "Compromissos listados",
          "Margem reservada",
          "Disponibilidade realista"
        ],
        "summary": "Ao concluir, você deve conseguir estimar tempo e reservar margem. Use o exercício para verificar a aplicação.",
        "quiz": [
          {
            "prompt": "Disponibilidade é quê?",
            "options": [
              "Renda prevista",
              "Obrigação de ocupar tudo",
              "Teto de tempo"
            ],
            "correct": 2,
            "explanation": "Teto de tempo. A disponibilidade registrada no perfil representa um teto, não uma obrigação de preenchimento."
          },
          {
            "prompt": "O que incluir?",
            "options": [
              "Pausas e imprevistos",
              "Apenas tarefas",
              "Somente estudos"
            ],
            "correct": 0,
            "explanation": "Pausas e imprevistos. Considere pausas, deslocamentos e imprevistos."
          },
          {
            "prompt": "Se a rotina mudar?",
            "options": [
              "Aumentar cobrança",
              "Rever capacidade",
              "Ignorar"
            ],
            "correct": 1,
            "explanation": "Rever capacidade. Priorize poucas tarefas executáveis e reveja a capacidade quando a rotina mudar."
          }
        ]
      },
      {
        "id": "7-2",
        "title": "Divisão de tarefas",
        "objectives": [
          "Definir etapas",
          "estimar duração"
        ],
        "content": "Uma atividade grande pode esconder dependências. Divida-a em etapas com começo e fim claros, estime duração e identifique o que precisa acontecer antes. Acompanhe o status de cada etapa e ajuste estimativas com base no tempo efetivamente gasto. Não confunda marcar tarefa com alcançar um resultado externo.",
        "example": "Organizar documentos vira separar, conferir e arquivar comprovantes.",
        "exercise": "Divida uma pendência administrativa em três etapas com duração e critério.",
        "checklist": [
          "Etapas definidas",
          "Duração estimada",
          "Dependência anotada"
        ],
        "summary": "Ao concluir, você deve conseguir definir etapas e estimar duração. Use o exercício para verificar a aplicação.",
        "quiz": [
          {
            "prompt": "O que uma etapa precisa ter?",
            "options": [
              "Critério de conclusão",
              "Resultado garantido",
              "Prazo impossível"
            ],
            "correct": 0,
            "explanation": "Critério de conclusão. Divida-a em etapas com começo e fim claros, estime duração e identifique o que precisa acontecer antes."
          },
          {
            "prompt": "Como melhorar estimativa?",
            "options": [
              "Inventar duração",
              "Comparar tempo real",
              "Ignorar atrasos"
            ],
            "correct": 1,
            "explanation": "Comparar tempo real. Acompanhe o status de cada etapa e ajuste estimativas com base no tempo efetivamente gasto."
          },
          {
            "prompt": "Concluir tarefa garante resultado externo?",
            "options": [
              "Sempre",
              "Sim",
              "Não"
            ],
            "correct": 2,
            "explanation": "Não. Não confunda marcar tarefa com alcançar um resultado externo."
          }
        ]
      },
      {
        "id": "7-3",
        "title": "Agenda e recorrência",
        "objectives": [
          "Distinguir evento e tarefa",
          "planejar repetição"
        ],
        "content": "Um evento reserva tempo; uma tarefa representa uma ação com critério de conclusão. Atividades recorrentes precisam de frequência e ponto de revisão para evitar compromissos obsoletos. Não duplique uma mesma tarefa em listas diferentes sem sincronizar seu status. Revise conflitos antes de alterar horários.",
        "example": "Uma revisão de documentos mensal possui data e checklist, sem duplicar o compromisso.",
        "exercise": "Monte uma semana com duas tarefas e um compromisso recorrente.",
        "checklist": [
          "Datas definidas",
          "Sem duplicação",
          "Revisão prevista"
        ],
        "summary": "Ao concluir, você deve conseguir distinguir evento e tarefa e planejar repetição. Use o exercício para verificar a aplicação.",
        "quiz": [
          {
            "prompt": "Evento reserva quê?",
            "options": [
              "Receita",
              "Tempo",
              "Senha"
            ],
            "correct": 1,
            "explanation": "Tempo. Um evento reserva tempo; uma tarefa representa uma ação com critério de conclusão."
          },
          {
            "prompt": "Recorrência precisa de quê?",
            "options": [
              "Apenas título",
              "Duplicatas ilimitadas",
              "Frequência e revisão"
            ],
            "correct": 2,
            "explanation": "Frequência e revisão. Atividades recorrentes precisam de frequência e ponto de revisão para evitar compromissos obsoletos."
          },
          {
            "prompt": "Se datas conflitarem?",
            "options": [
              "Replanejar",
              "Ignorar",
              "Apagar histórico"
            ],
            "correct": 0,
            "explanation": "Replanejar. Um evento reserva tempo; uma tarefa representa uma ação com critério de conclusão."
          }
        ]
      },
      {
        "id": "7-4",
        "title": "Revisão semanal e descanso",
        "objectives": [
          "Revisar compromissos",
          "reconhecer sobrecarga"
        ],
        "content": "Uma revisão curta compara o planejado com o realizado, identifica bloqueios e escolhe próximos passos. Pendências não precisam ser automaticamente acumuladas: reavalie relevância e capacidade. Reserve períodos de descanso e procure apoio quando demandas ultrapassarem limites pessoais. O objetivo é um processo sustentável.",
        "example": "Uma pessoa adia uma revisão não urgente para preservar um compromisso de descanso.",
        "exercise": "Anote o que funcionou, o que bloqueou a semana e uma mudança para a próxima.",
        "checklist": [
          "Bloqueios anotados",
          "Descanso preservado",
          "Próxima ação definida"
        ],
        "summary": "Ao concluir, você deve conseguir revisar compromissos e reconhecer sobrecarga. Use o exercício para verificar a aplicação.",
        "quiz": [
          {
            "prompt": "Pendências devem acumular automaticamente?",
            "options": [
              "Sempre",
              "Sim",
              "Não"
            ],
            "correct": 2,
            "explanation": "Não. Pendências não precisam ser automaticamente acumuladas: reavalie relevância e capacidade."
          },
          {
            "prompt": "O que revisar?",
            "options": [
              "Planejado e realizado",
              "Apenas quantidade",
              "Apenas falhas"
            ],
            "correct": 0,
            "explanation": "Planejado e realizado. Uma revisão curta compara o planejado com o realizado, identifica bloqueios e escolhe próximos passos."
          },
          {
            "prompt": "Descanso é quê?",
            "options": [
              "Tempo desperdiçado",
              "Parte da capacidade",
              "Obrigação de trabalhar"
            ],
            "correct": 1,
            "explanation": "Parte da capacidade. Pendências não precisam ser automaticamente acumuladas: reavalie relevância e capacidade."
          }
        ]
      }
    ]
  },
  {
    "id": "8",
    "title": "Gestão financeira",
    "lessons": [
      {
        "id": "8-1",
        "title": "Recebimentos e taxas",
        "objectives": [
          "Diferenciar bruto e recebido",
          "registrar comprovantes"
        ],
        "content": "Valor bruto é o montante antes de deduções. Taxas percentuais e fixas podem reduzir o recebido; confira o comprovante em vez de assumir uma taxa constante. Registre datas e valores em centavos e trate divergências como pendências. Resultado gerencial não substitui apuração contábil ou fiscal.",
        "example": "Um recebimento bruto de R$ 100 com R$ 12 de taxas deixa R$ 88 antes de outras despesas.",
        "exercise": "Use um exemplo fictício em papel e calcule bruto menos taxas; não cadastre como receita real.",
        "checklist": [
          "Bruto identificado",
          "Taxas separadas",
          "Recebido conferido"
        ],
        "summary": "Ao concluir, você deve conseguir diferenciar bruto e recebido e registrar comprovantes. Use o exercício para verificar a aplicação.",
        "quiz": [
          {
            "prompt": "Bruto de R$ 100 menos R$ 12 resulta em quê?",
            "options": [
              "R$ 88",
              "R$ 112",
              "R$ 12"
            ],
            "correct": 0,
            "explanation": "R$ 88. Valor bruto é o montante antes de deduções."
          },
          {
            "prompt": "Taxa deve vir de onde?",
            "options": [
              "Palpite",
              "Comprovante aplicável",
              "Valor fixo universal"
            ],
            "correct": 1,
            "explanation": "Comprovante aplicável. Taxas percentuais e fixas podem reduzir o recebido; confira o comprovante em vez de assumir uma taxa constante."
          },
          {
            "prompt": "Resultado gerencial substitui contabilidade?",
            "options": [
              "Só em dezembro",
              "Sim",
              "Não"
            ],
            "correct": 2,
            "explanation": "Não. Resultado gerencial não substitui apuração contábil ou fiscal."
          }
        ]
      },
      {
        "id": "8-2",
        "title": "Despesas e classificação",
        "objectives": [
          "Separar fixas e variáveis",
          "evitar duplicatas"
        ],
        "content": "Despesas fixas têm compromisso relativamente previsível; variáveis mudam conforme uso e contexto. Classifique pela natureza do gasto e registre valor efetivamente pago, data e categoria. Separe gastos pessoais dos profissionais para evitar distorções e não conte duas vezes um pagamento parcelado ou comprovante duplicado.",
        "example": "Uma licença mensal e uma manutenção pontual pertencem a tipos diferentes de despesa.",
        "exercise": "Revise um conjunto de despesas próprias e sinalize registros sem confirmação.",
        "checklist": [
          "Tipo identificado",
          "Categoria",
          "Duplicatas conferidas"
        ],
        "summary": "Ao concluir, você deve conseguir separar fixas e variáveis e evitar duplicatas. Use o exercício para verificar a aplicação.",
        "quiz": [
          {
            "prompt": "Qual é exemplo de despesa variável?",
            "options": [
              "Compromisso mensal fixo",
              "Manutenção pontual",
              "Saldo bancário"
            ],
            "correct": 1,
            "explanation": "Manutenção pontual. Despesas fixas têm compromisso relativamente previsível; variáveis mudam conforme uso e contexto."
          },
          {
            "prompt": "O que evitar?",
            "options": [
              "Categoria",
              "Data",
              "Dupla contagem"
            ],
            "correct": 2,
            "explanation": "Dupla contagem. Separe gastos pessoais dos profissionais para evitar distorções e não conte duas vezes um pagamento parcelado ou comprovante duplicado."
          },
          {
            "prompt": "Qual valor registrar?",
            "options": [
              "Efetivamente pago",
              "Estimativa como fato",
              "Valor aleatório"
            ],
            "correct": 0,
            "explanation": "Efetivamente pago. Classifique pela natureza do gasto e registre valor efetivamente pago, data e categoria."
          }
        ]
      },
      {
        "id": "8-3",
        "title": "Resultado e margem",
        "objectives": [
          "Calcular resultado gerencial",
          "interpretar margem"
        ],
        "content": "Resultado líquido gerencial é o recebido após taxas menos despesas do período. A margem pode ser definida como resultado dividido pela receita bruta, multiplicado por 100, desde que o denominador seja positivo. Indique qual definição está usando. Se a receita for zero, não apresente margem como se fosse calculável.",
        "example": "Receita bruta de R$ 100, recebido de R$ 90 e despesa de R$ 40 produzem resultado de R$ 50 e margem sobre bruto de 50%.",
        "exercise": "Calcule resultado e margem com um exemplo em papel, incluindo um caso sem receita.",
        "checklist": [
          "Recebido separado",
          "Denominador definido",
          "Zero tratado"
        ],
        "summary": "Ao concluir, você deve conseguir calcular resultado gerencial e interpretar margem. Use o exercício para verificar a aplicação.",
        "quiz": [
          {
            "prompt": "Resultado do exemplo?",
            "options": [
              "R$ 40",
              "R$ 90",
              "R$ 50"
            ],
            "correct": 2,
            "explanation": "R$ 50. Resultado líquido gerencial é o recebido após taxas menos despesas do período."
          },
          {
            "prompt": "Margem sobre bruto usa qual denominador?",
            "options": [
              "Receita bruta",
              "Horas",
              "Despesas"
            ],
            "correct": 0,
            "explanation": "Receita bruta. A margem pode ser definida como resultado dividido pela receita bruta, multiplicado por 100, desde que o denominador seja positivo."
          },
          {
            "prompt": "Receita zero permite dividir por ela?",
            "options": [
              "Sim",
              "Não",
              "Só se despesa for zero"
            ],
            "correct": 1,
            "explanation": "Não. Se a receita for zero, não apresente margem como se fosse calculável."
          }
        ]
      },
      {
        "id": "8-4",
        "title": "Orçamento e reserva",
        "objectives": [
          "Diferenciar meta e saldo",
          "planejar gastos essenciais"
        ],
        "content": "Um orçamento atribui limites planejados a categorias; não representa dinheiro já recebido. Registre compromissos essenciais e compare com recursos disponíveis. Uma reserva pode ser estimada como despesas essenciais mensais multiplicadas por meses de cobertura escolhidos. Não assuma que todo mês será igual; revise conforme sua realidade e consulte orientação qualificada se necessário.",
        "example": "Despesas essenciais de R$ 500 por mês e três meses de cobertura correspondem a uma referência de R$ 1.500.",
        "exercise": "Liste despesas essenciais e calcule uma referência de reserva, sem assumir renda futura.",
        "checklist": [
          "Essenciais listados",
          "Cobertura definida",
          "Revisão prevista"
        ],
        "summary": "Ao concluir, você deve conseguir diferenciar meta e saldo e planejar gastos essenciais. Use o exercício para verificar a aplicação.",
        "quiz": [
          {
            "prompt": "Orçamento representa dinheiro recebido?",
            "options": [
              "Não",
              "Sim",
              "Sempre"
            ],
            "correct": 0,
            "explanation": "Não. Um orçamento atribui limites planejados a categorias; não representa dinheiro já recebido."
          },
          {
            "prompt": "Como estimar reserva?",
            "options": [
              "Receita futura certa",
              "Essenciais mensais vezes meses",
              "Taxa fixa universal"
            ],
            "correct": 1,
            "explanation": "Essenciais mensais vezes meses. Uma reserva pode ser estimada como despesas essenciais mensais multiplicadas por meses de cobertura escolhidos."
          },
          {
            "prompt": "Quando revisar?",
            "options": [
              "Só após zerar saldo",
              "Nunca",
              "Quando contexto mudar"
            ],
            "correct": 2,
            "explanation": "Quando contexto mudar. Um orçamento atribui limites planejados a categorias; não representa dinheiro já recebido."
          }
        ]
      }
    ]
  },
  {
    "id": "9",
    "title": "Indicadores e análise de resultados",
    "lessons": [
      {
        "id": "9-1",
        "title": "Registro e unidade",
        "objectives": [
          "Documentar fonte e período",
          "separar zero e ausente"
        ],
        "content": "Um indicador precisa de unidade, fonte e intervalo de observação. Zero significa valor medido igual a zero; ausente significa que não há informação suficiente. Misturar os dois produz conclusões erradas. Mantenha a mesma definição ao comparar períodos e registre mudanças de método.",
        "example": "Horas não anotadas ficam em branco, enquanto uma semana com zero horas confirmadas recebe zero.",
        "exercise": "Crie um dicionário com três indicadores administrativos e suas unidades.",
        "checklist": [
          "Unidade",
          "Fonte",
          "Regra de ausência"
        ],
        "summary": "Ao concluir, você deve conseguir documentar fonte e período e separar zero e ausente. Use o exercício para verificar a aplicação.",
        "quiz": [
          {
            "prompt": "Dado ausente é igual a zero?",
            "options": [
              "Sim",
              "Não",
              "Sempre"
            ],
            "correct": 1,
            "explanation": "Não. Zero significa valor medido igual a zero; ausente significa que não há informação suficiente."
          },
          {
            "prompt": "O que documentar?",
            "options": [
              "Senha",
              "Apenas cor",
              "Fonte e período"
            ],
            "correct": 2,
            "explanation": "Fonte e período. Um indicador precisa de unidade, fonte e intervalo de observação."
          },
          {
            "prompt": "Se método mudar?",
            "options": [
              "Registrar mudança",
              "Ignorar",
              "Apagar tudo"
            ],
            "correct": 0,
            "explanation": "Registrar mudança. Mantenha a mesma definição ao comparar períodos e registre mudanças de método."
          }
        ]
      },
      {
        "id": "9-2",
        "title": "Comparação entre períodos",
        "objectives": [
          "Usar intervalos comparáveis",
          "calcular variação"
        ],
        "content": "Compare períodos de duração e contexto semelhantes. Variação percentual é a diferença dividida pelo valor inicial, multiplicada por 100. Se o valor inicial for zero, informe a diferença absoluta e deixe a variação percentual indisponível. Uma mudança isolada não estabelece tendência.",
        "example": "Despesas de R$ 80 para R$ 100 aumentaram R$ 20, ou 25% sobre o valor inicial.",
        "exercise": "Calcule variação de dois valores fictícios, incluindo base zero.",
        "checklist": [
          "Períodos comparáveis",
          "Base definida",
          "Diferença absoluta"
        ],
        "summary": "Ao concluir, você deve conseguir usar intervalos comparáveis e calcular variação. Use o exercício para verificar a aplicação.",
        "quiz": [
          {
            "prompt": "Aumento de 80 para 100 é quanto em percentual?",
            "options": [
              "80%",
              "20%",
              "25%"
            ],
            "correct": 2,
            "explanation": "25%. Variação percentual é a diferença dividida pelo valor inicial, multiplicada por 100."
          },
          {
            "prompt": "Se base for zero?",
            "options": [
              "Não calcular percentual",
              "Mostrar 100% sempre",
              "Mostrar infinito como meta"
            ],
            "correct": 0,
            "explanation": "Não calcular percentual. Se o valor inicial for zero, informe a diferença absoluta e deixe a variação percentual indisponível."
          },
          {
            "prompt": "Mudança isolada prova tendência?",
            "options": [
              "Sim",
              "Não",
              "Só em gráfico"
            ],
            "correct": 1,
            "explanation": "Não. Uma mudança isolada não estabelece tendência."
          }
        ]
      },
      {
        "id": "9-3",
        "title": "Eficiência do trabalho",
        "objectives": [
          "Calcular valor por hora",
          "evitar interpretação precipitada"
        ],
        "content": "Resultado por hora divide o resultado gerencial pelas horas efetivamente registradas no mesmo intervalo. Se horas estiverem ausentes ou zeradas, não calcule. Uma mudança pode decorrer de custos, contexto, qualidade de registro ou carga de trabalho. Use o indicador para investigar organização e sustentabilidade, não para medir valor pessoal.",
        "example": "Resultado de R$ 200 em 10 horas registradas corresponde a R$ 20 por hora.",
        "exercise": "Compare dois exemplos em papel e anote diferenças de contexto.",
        "checklist": [
          "Horas do período",
          "Resultado gerencial",
          "Limitação anotada"
        ],
        "summary": "Ao concluir, você deve conseguir calcular valor por hora e evitar interpretação precipitada. Use o exercício para verificar a aplicação.",
        "quiz": [
          {
            "prompt": "R$ 200 em 10 horas dá quanto?",
            "options": [
              "R$ 20/h",
              "R$ 200/h",
              "R$ 10/h"
            ],
            "correct": 0,
            "explanation": "R$ 20/h. Resultado por hora divide o resultado gerencial pelas horas efetivamente registradas no mesmo intervalo."
          },
          {
            "prompt": "Se horas não forem registradas?",
            "options": [
              "Assumir uma hora",
              "Indicador indisponível",
              "Assumir zero"
            ],
            "correct": 1,
            "explanation": "Indicador indisponível. Resultado por hora divide o resultado gerencial pelas horas efetivamente registradas no mesmo intervalo."
          },
          {
            "prompt": "Indicador mede valor pessoal?",
            "options": [
              "Sempre",
              "Sim",
              "Não"
            ],
            "correct": 2,
            "explanation": "Não. Use o indicador para investigar organização e sustentabilidade, não para medir valor pessoal."
          }
        ]
      },
      {
        "id": "9-4",
        "title": "Experimentos e causalidade",
        "objectives": [
          "Formular hipótese",
          "registrar comparação"
        ],
        "content": "Uma hipótese descreve uma relação esperada que pode ser investigada. Defina mudança, indicador, período e condição de comparação antes de iniciar. Evite alterar várias condições de uma vez quando possível. Uma diferença antes e depois não prova causalidade; registre fatores externos e limitações.",
        "example": "Uma pessoa muda a organização de pastas e compara tempo para localizar documentos neutros.",
        "exercise": "Planeje um experimento de organização com métrica e período definidos.",
        "checklist": [
          "Hipótese",
          "Indicador",
          "Limitações"
        ],
        "summary": "Ao concluir, você deve conseguir formular hipótese e registrar comparação. Use o exercício para verificar a aplicação.",
        "quiz": [
          {
            "prompt": "Comparação antes e depois prova causa?",
            "options": [
              "Sim",
              "Não",
              "Sempre"
            ],
            "correct": 1,
            "explanation": "Não. Uma diferença antes e depois não prova causalidade; registre fatores externos e limitações."
          },
          {
            "prompt": "O que definir antes?",
            "options": [
              "Renda garantida",
              "Conclusão certa",
              "Indicador e período"
            ],
            "correct": 2,
            "explanation": "Indicador e período. Defina mudança, indicador, período e condição de comparação antes de iniciar."
          },
          {
            "prompt": "O que registrar junto do resultado?",
            "options": [
              "Fatores externos",
              "Dados de terceiros",
              "Somente elogios"
            ],
            "correct": 0,
            "explanation": "Fatores externos. Uma diferença antes e depois não prova causalidade; registre fatores externos e limitações."
          }
        ]
      }
    ]
  },
  {
    "id": "10",
    "title": "Relacionamento profissional e limites",
    "lessons": [
      {
        "id": "10-1",
        "title": "Limites pessoais e autonomia",
        "objectives": [
          "Reconhecer limites",
          "estabelecer ação de interrupção"
        ],
        "content": "Limites são condições que protegem autonomia, descanso e privacidade. Defina de antemão o que não aceita e o que fazer quando houver pressão. Não é necessário compartilhar motivos íntimos para recusar uma situação. Em caso de ameaça ou risco, priorize segurança e procure apoio adequado.",
        "example": "Uma pessoa bloqueia um contato que insiste em obter informações pessoais.",
        "exercise": "Escreva um protocolo de interrupção com ações de bloqueio e apoio.",
        "checklist": [
          "Limites definidos",
          "Interrupção prevista",
          "Apoio identificado"
        ],
        "summary": "Ao concluir, você deve conseguir reconhecer limites e estabelecer ação de interrupção. Use o exercício para verificar a aplicação.",
        "quiz": [
          {
            "prompt": "Quem define limites pessoais?",
            "options": [
              "Um contato externo",
              "Um indicador",
              "A própria pessoa"
            ],
            "correct": 2,
            "explanation": "A própria pessoa. Limites são condições que protegem autonomia, descanso e privacidade."
          },
          {
            "prompt": "Pressão exige aceitar?",
            "options": [
              "Não",
              "Sim",
              "Sempre"
            ],
            "correct": 0,
            "explanation": "Não. Defina de antemão o que não aceita e o que fazer quando houver pressão."
          },
          {
            "prompt": "O que priorizar em ameaça?",
            "options": [
              "Responder imediatamente",
              "Segurança e apoio",
              "Divulgar endereço"
            ],
            "correct": 1,
            "explanation": "Segurança e apoio. Em caso de ameaça ou risco, priorize segurança e procure apoio adequado."
          }
        ]
      },
      {
        "id": "10-2",
        "title": "Consentimento e maioridade",
        "objectives": [
          "Reconhecer consentimento livre",
          "interromper diante de dúvida"
        ],
        "content": "Consentimento deve ser livre, informado, específico e reversível. Não trate silêncio, pressão ou autorização anterior como consentimento atual. Em atividades restritas a adultos, qualquer incerteza sobre maioridade ou consentimento deve levar à interrupção. Não armazene documentos de terceiros neste aplicativo. Questões jurídicas específicas exigem orientação qualificada.",
        "example": "Uma pessoa interrompe uma atividade ao perceber que uma autorização não está clara.",
        "exercise": "Registre uma regra pessoal de interrupção diante de dúvida sobre idade ou consentimento.",
        "checklist": [
          "Consentimento claro",
          "Dúvida implica interrupção",
          "Dados minimizados"
        ],
        "summary": "Ao concluir, você deve conseguir reconhecer consentimento livre e interromper diante de dúvida. Use o exercício para verificar a aplicação.",
        "quiz": [
          {
            "prompt": "Silêncio equivale a consentimento?",
            "options": [
              "Não",
              "Sim",
              "Sempre"
            ],
            "correct": 0,
            "explanation": "Não. Não trate silêncio, pressão ou autorização anterior como consentimento atual."
          },
          {
            "prompt": "Consentimento pode ser retirado?",
            "options": [
              "Não",
              "Sim",
              "Somente por escrito"
            ],
            "correct": 1,
            "explanation": "Sim. Consentimento deve ser livre, informado, específico e reversível."
          },
          {
            "prompt": "Se houver dúvida sobre maioridade?",
            "options": [
              "Continuar",
              "Supor",
              "Interromper"
            ],
            "correct": 2,
            "explanation": "Interromper. Em atividades restritas a adultos, qualquer incerteza sobre maioridade ou consentimento deve levar à interrupção."
          }
        ]
      },
      {
        "id": "10-3",
        "title": "Resposta a assédio e fraude",
        "objectives": [
          "Reconhecer pressão",
          "usar canais de apoio"
        ],
        "content": "Assédio, chantagem e fraude podem envolver urgência artificial, ameaças ou pedidos de informação pessoal. Evite responder sob pressão, não envie códigos de segurança e preserve apenas informações necessárias por meios seguros, sem copiar material íntimo. Use canais oficiais de denúncia e procure apoio de confiança; risco imediato exige ajuda de emergência local.",
        "example": "Uma mensagem ameaça divulgar dados se a pessoa fornecer um código; ela não envia o código e aciona suporte oficial.",
        "exercise": "Anote canais de suporte que já conhece e um roteiro de interrupção.",
        "checklist": [
          "Códigos protegidos",
          "Canal oficial",
          "Apoio previsto"
        ],
        "summary": "Ao concluir, você deve conseguir reconhecer pressão e usar canais de apoio. Use o exercício para verificar a aplicação.",
        "quiz": [
          {
            "prompt": "Pedido de código sob ameaça deve ser atendido?",
            "options": [
              "Sim",
              "Não",
              "Somente uma vez"
            ],
            "correct": 1,
            "explanation": "Não. Evite responder sob pressão, não envie códigos de segurança e preserve apenas informações necessárias por meios seguros, sem copiar material íntimo."
          },
          {
            "prompt": "Qual canal usar?",
            "options": [
              "Contato desconhecido",
              "Link da ameaça",
              "Oficial e verificado"
            ],
            "correct": 2,
            "explanation": "Oficial e verificado. Assédio, chantagem e fraude podem envolver urgência artificial, ameaças ou pedidos de informação pessoal."
          },
          {
            "prompt": "Risco imediato exige quê?",
            "options": [
              "Ajuda de emergência local",
              "Esperar relatório",
              "Divulgar dados"
            ],
            "correct": 0,
            "explanation": "Ajuda de emergência local. Use canais oficiais de denúncia e procure apoio de confiança; risco imediato exige ajuda de emergência local."
          }
        ]
      },
      {
        "id": "10-4",
        "title": "Separação de dados e comunicação",
        "objectives": [
          "Minimizar dados",
          "reconhecer exposição involuntária"
        ],
        "content": "Nem toda informação disponível precisa ser compartilhada. Separe contatos pessoais e profissionais quando viável, revise o que aparece em perfis e documentos e verifique permissões de aplicativos. Ao comunicar um limite, use apenas informação necessária. Não registre nomes, documentos ou informações identificáveis de terceiros neste sistema.",
        "example": "Um aviso de ausência informa apenas o período, sem endereço ou itinerário.",
        "exercise": "Revise um documento administrativo neutro e retire campos pessoais desnecessários.",
        "checklist": [
          "Dados minimizados",
          "Permissões revistas",
          "Contatos separados quando viável"
        ],
        "summary": "Ao concluir, você deve conseguir minimizar dados e reconhecer exposição involuntária. Use o exercício para verificar a aplicação.",
        "quiz": [
          {
            "prompt": "O que compartilhar?",
            "options": [
              "Localização por padrão",
              "Todos os dados",
              "Somente o necessário"
            ],
            "correct": 2,
            "explanation": "Somente o necessário. Nem toda informação disponível precisa ser compartilhada."
          },
          {
            "prompt": "O que revisar em aplicativos?",
            "options": [
              "Permissões",
              "Apenas ícone",
              "Apenas cor"
            ],
            "correct": 0,
            "explanation": "Permissões. Separe contatos pessoais e profissionais quando viável, revise o que aparece em perfis e documentos e verifique permissões de aplicativos."
          },
          {
            "prompt": "Registrar documentos de terceiros aqui?",
            "options": [
              "Sim",
              "Não",
              "Sempre"
            ],
            "correct": 1,
            "explanation": "Não. Não registre nomes, documentos ou informações identificáveis de terceiros neste sistema."
          }
        ]
      }
    ]
  },
  {
    "id": "11",
    "title": "Segurança digital, consentimento e privacidade",
    "lessons": [
      {
        "id": "11-1",
        "title": "Senhas e segundo fator",
        "objectives": [
          "Usar credenciais únicas",
          "reconhecer limites do MFA"
        ],
        "content": "Senhas longas e únicas reduzem a reutilização de credenciais comprometidas. Um gerenciador confiável ajuda a manter senhas distintas. O segundo fator acrescenta proteção, mas não elimina phishing nem compartilhamento voluntário. Guarde meios de recuperação separadamente e nunca registre segredos TOTP ou códigos neste aplicativo.",
        "example": "Uma conta de recuperação usa senha única e segundo fator, com códigos guardados separadamente.",
        "exercise": "Confira duas contas sem anotar senhas ou códigos.",
        "checklist": [
          "Senha exclusiva",
          "MFA conferido",
          "Recuperação protegida"
        ],
        "summary": "Ao concluir, você deve conseguir usar credenciais únicas e reconhecer limites do MFA. Use o exercício para verificar a aplicação.",
        "quiz": [
          {
            "prompt": "Senha deve ser quê?",
            "options": [
              "Única por conta",
              "Reutilizada",
              "Nome pessoal"
            ],
            "correct": 0,
            "explanation": "Única por conta. Senhas longas e únicas reduzem a reutilização de credenciais comprometidas."
          },
          {
            "prompt": "MFA elimina todo phishing?",
            "options": [
              "Sim",
              "Não",
              "Sempre"
            ],
            "correct": 1,
            "explanation": "Não. O segundo fator acrescenta proteção, mas não elimina phishing nem compartilhamento voluntário."
          },
          {
            "prompt": "Onde anotar segredo TOTP aqui?",
            "options": [
              "No perfil",
              "Em notas",
              "Em nenhum campo"
            ],
            "correct": 2,
            "explanation": "Em nenhum campo. Guarde meios de recuperação separadamente e nunca registre segredos TOTP ou códigos neste aplicativo."
          }
        ]
      },
      {
        "id": "11-2",
        "title": "Phishing e dispositivos",
        "objectives": [
          "Identificar sinais de fraude",
          "revisar atualizações"
        ],
        "content": "Desconfie de urgência, remetentes inconsistentes e pedidos inesperados de senha ou código. Acesse serviços pelo endereço conhecido, não pelo link recebido. Mantenha sistema e navegador atualizados e revise extensões e permissões. Em caso de suspeita de comprometimento, use dispositivo confiável para recuperar contas e revogar sessões.",
        "example": "Uma mensagem pede confirmação urgente de senha; a pessoa acessa o serviço pelo endereço conhecido.",
        "exercise": "Revise atualizações e extensões instaladas; anote somente o status.",
        "checklist": [
          "Atualizações",
          "Extensões",
          "Endereços oficiais"
        ],
        "summary": "Ao concluir, você deve conseguir identificar sinais de fraude e revisar atualizações. Use o exercício para verificar a aplicação.",
        "quiz": [
          {
            "prompt": "Como acessar serviço em mensagem suspeita?",
            "options": [
              "Link recebido",
              "Endereço conhecido",
              "Código enviado"
            ],
            "correct": 1,
            "explanation": "Endereço conhecido. Acesse serviços pelo endereço conhecido, não pelo link recebido."
          },
          {
            "prompt": "O que revisar?",
            "options": [
              "Somente bateria",
              "Só papel de parede",
              "Extensões e permissões"
            ],
            "correct": 2,
            "explanation": "Extensões e permissões. Mantenha sistema e navegador atualizados e revise extensões e permissões."
          },
          {
            "prompt": "Se suspeitar de comprometimento?",
            "options": [
              "Usar dispositivo confiável para recuperar",
              "Enviar senha",
              "Ignorar"
            ],
            "correct": 0,
            "explanation": "Usar dispositivo confiável para recuperar. Em caso de suspeita de comprometimento, use dispositivo confiável para recuperar contas e revogar sessões."
          }
        ]
      },
      {
        "id": "11-3",
        "title": "Metadados e localização",
        "objectives": [
          "Reconhecer dados invisíveis",
          "inspecionar arquivos neutros"
        ],
        "content": "Arquivos podem conter metadados como data, modelo de dispositivo e localização. A presença depende do formato e das configurações; ausência de EXIF não garante ausência de toda informação identificável. Elementos visíveis como documentos e reflexos também podem expor dados. Use arquivos de teste não íntimos e confira metadados antes de compartilhar.",
        "example": "Uma foto de uma caixa contém coordenadas, embora não haja indicação visual do local.",
        "exercise": "Inspecione um arquivo neutro e registre se há informação de localização, sem copiar coordenadas.",
        "checklist": [
          "Arquivo neutro",
          "Metadados",
          "Permissões de localização"
        ],
        "summary": "Ao concluir, você deve conseguir reconhecer dados invisíveis e inspecionar arquivos neutros. Use o exercício para verificar a aplicação.",
        "quiz": [
          {
            "prompt": "Metadados podem incluir quê?",
            "options": [
              "Senha obrigatória",
              "Somente cor",
              "Localização"
            ],
            "correct": 2,
            "explanation": "Localização. Arquivos podem conter metadados como data, modelo de dispositivo e localização."
          },
          {
            "prompt": "Sem EXIF há garantia de anonimato?",
            "options": [
              "Não",
              "Sim",
              "Sempre"
            ],
            "correct": 0,
            "explanation": "Não. A presença depende do formato e das configurações; ausência de EXIF não garante ausência de toda informação identificável."
          },
          {
            "prompt": "O que também pode expor informação?",
            "options": [
              "Somente nome do formato",
              "Elementos visíveis",
              "Somente tamanho"
            ],
            "correct": 1,
            "explanation": "Elementos visíveis. Elementos visíveis como documentos e reflexos também podem expor dados."
          }
        ]
      },
      {
        "id": "11-4",
        "title": "Backups e resposta a incidentes",
        "objectives": [
          "Proteger recuperação",
          "reconhecer limites locais"
        ],
        "content": "O cofre local protege dados persistidos com senha independente. Sem a senha, a recuperação pode ser impossível; sem backup, limpar o navegador pode destruir os registros. Guarde cópia criptografada e senha separadamente. Diante de vazamento ou perda de acesso, priorize segurança, revogue sessões comprometidas e use canais oficiais de suporte. Evite apagar evidências necessárias sem orientação.",
        "example": "Uma pessoa guarda uma cópia criptografada fora do navegador e testa a recuperação em ambiente seguro.",
        "exercise": "Exporte um backup, confira sua existência e registre um roteiro de recuperação.",
        "checklist": [
          "Cópia guardada",
          "Senha separada",
          "Roteiro registrado"
        ],
        "summary": "Ao concluir, você deve conseguir proteger recuperação e reconhecer limites locais. Use o exercício para verificar a aplicação.",
        "quiz": [
          {
            "prompt": "Limpar navegador pode apagar dados?",
            "options": [
              "Sim",
              "Não",
              "Nunca"
            ],
            "correct": 0,
            "explanation": "Sim. Sem a senha, a recuperação pode ser impossível; sem backup, limpar o navegador pode destruir os registros."
          },
          {
            "prompt": "Senha esquecida tem recuperação garantida?",
            "options": [
              "Sim",
              "Não",
              "Sempre"
            ],
            "correct": 1,
            "explanation": "Não. Sem a senha, a recuperação pode ser impossível; sem backup, limpar o navegador pode destruir os registros."
          },
          {
            "prompt": "Onde guardar senha e arquivo?",
            "options": [
              "Em mensagem aberta",
              "No mesmo texto público",
              "Separadamente"
            ],
            "correct": 2,
            "explanation": "Separadamente. Guarde cópia criptografada e senha separadamente."
          }
        ]
      }
    ]
  },
  {
    "id": "12",
    "title": "Evolução contínua e sustentabilidade profissional",
    "lessons": [
      {
        "id": "12-1",
        "title": "Linha de base e novo diagnóstico",
        "objectives": [
          "Comparar autoavaliações",
          "preservar histórico"
        ],
        "content": "A linha de base registra práticas em um momento específico. Um novo diagnóstico compara respostas e pontuações com o histórico, mantendo os registros originais. Uma tarefa concluída não altera automaticamente a maturidade, porque a prática pode não ter sido consolidada. Registre mudanças e limitações de contexto.",
        "example": "Uma pessoa passa de registro esporádico para rotina semanal e só muda a resposta na avaliação seguinte.",
        "exercise": "Escolha um pilar e descreva qual evidência justificaria uma resposta diferente.",
        "checklist": [
          "Histórico preservado",
          "Evidência",
          "Nova avaliação"
        ],
        "summary": "Ao concluir, você deve conseguir comparar autoavaliações e preservar histórico. Use o exercício para verificar a aplicação.",
        "quiz": [
          {
            "prompt": "Tarefa concluída altera pontuação automaticamente?",
            "options": [
              "Sim",
              "Não",
              "Sempre"
            ],
            "correct": 1,
            "explanation": "Não. Uma tarefa concluída não altera automaticamente a maturidade, porque a prática pode não ter sido consolidada."
          },
          {
            "prompt": "O que preservar?",
            "options": [
              "Somente maior nota",
              "Somente resultado recente",
              "Histórico original"
            ],
            "correct": 2,
            "explanation": "Histórico original. Um novo diagnóstico compara respostas e pontuações com o histórico, mantendo os registros originais."
          },
          {
            "prompt": "Nova avaliação mede quê?",
            "options": [
              "Práticas declaradas atuais",
              "Renda futura",
              "Valor pessoal"
            ],
            "correct": 0,
            "explanation": "Práticas declaradas atuais. A linha de base registra práticas em um momento específico."
          }
        ]
      },
      {
        "id": "12-2",
        "title": "Aprendizado aplicado",
        "objectives": [
          "Distinguir estudo e prática",
          "revisar conhecimento"
        ],
        "content": "Concluir uma aula demonstra que o conteúdo foi percorrido, não que a prática está consolidada. Use exercícios e avaliações para identificar dúvidas; depois aplique conceitos a situações neutras e registre o resultado. Revise o conteúdo quando a dúvida persistir. Não transforme progresso educacional em certificação profissional.",
        "example": "Uma pessoa estuda contraste, testa um documento neutro e registra dificuldades.",
        "exercise": "Escolha uma aula e anote um conceito, um teste e uma dúvida.",
        "checklist": [
          "Conceito",
          "Teste neutro",
          "Dúvida revisada"
        ],
        "summary": "Ao concluir, você deve conseguir distinguir estudo e prática e revisar conhecimento. Use o exercício para verificar a aplicação.",
        "quiz": [
          {
            "prompt": "Concluir aula certifica prática?",
            "options": [
              "Sempre",
              "Sim",
              "Não"
            ],
            "correct": 2,
            "explanation": "Não. Concluir uma aula demonstra que o conteúdo foi percorrido, não que a prática está consolidada."
          },
          {
            "prompt": "O que fazer se houver dúvida?",
            "options": [
              "Revisar e testar",
              "Ignorar",
              "Inventar acerto"
            ],
            "correct": 0,
            "explanation": "Revisar e testar. Revise o conteúdo quando a dúvida persistir."
          },
          {
            "prompt": "Qual atividade mostra aplicação?",
            "options": [
              "Somente abrir aula",
              "Teste com critério",
              "Somente tempo de tela"
            ],
            "correct": 1,
            "explanation": "Teste com critério. Concluir uma aula demonstra que o conteúdo foi percorrido, não que a prática está consolidada."
          }
        ]
      },
      {
        "id": "12-3",
        "title": "Revisão de metas e sustentabilidade",
        "objectives": [
          "Ajustar compromissos",
          "reconhecer limites de recursos"
        ],
        "content": "Metas devem acompanhar capacidade, orçamento e condições atuais. Revise prioridades periodicamente e identifique compromissos que deixaram de fazer sentido. Evite tomar decisões importantes com base em uma única semana ou indicador isolado. Preserve descanso e segurança como restrições do plano, não como itens negociáveis.",
        "example": "Uma meta de organização é adiada após uma semana de compromissos inesperados, sem apagar o histórico.",
        "exercise": "Revise duas metas e registre manter, ajustar ou encerrar, com justificativa.",
        "checklist": [
          "Capacidade revisada",
          "Decisão anotada",
          "Descanso preservado"
        ],
        "summary": "Ao concluir, você deve conseguir ajustar compromissos e reconhecer limites de recursos. Use o exercício para verificar a aplicação.",
        "quiz": [
          {
            "prompt": "Meta pode ser ajustada?",
            "options": [
              "Sim",
              "Não",
              "Nunca"
            ],
            "correct": 0,
            "explanation": "Sim. Metas devem acompanhar capacidade, orçamento e condições atuais."
          },
          {
            "prompt": "Decisão importante deve depender de um indicador isolado?",
            "options": [
              "Sim",
              "Não",
              "Sempre"
            ],
            "correct": 1,
            "explanation": "Não. Evite tomar decisões importantes com base em uma única semana ou indicador isolado."
          },
          {
            "prompt": "Descanso e segurança são quê?",
            "options": [
              "Dados irrelevantes",
              "Metas descartáveis",
              "Restrições do plano"
            ],
            "correct": 2,
            "explanation": "Restrições do plano. Preserve descanso e segurança como restrições do plano, não como itens negociáveis."
          }
        ]
      },
      {
        "id": "12-4",
        "title": "Encerramento de ciclo",
        "objectives": [
          "Consolidar práticas",
          "planejar próxima revisão"
        ],
        "content": "No fim de um ciclo, compare tarefas concluídas, registros, dificuldades e conhecimento aplicado. Separe resultados observados de hipóteses e escolha poucas ações para o próximo período. Preserve histórico e faça novo diagnóstico se quiser medir práticas declaradas. Um ciclo bem organizado pode terminar com tarefas pendentes sem representar fracasso.",
        "example": "Uma revisão final identifica dois procedimentos consolidados e uma pendência que será reavaliada.",
        "exercise": "Escreva uma retrospectiva com duas práticas, uma limitação e próxima data de revisão.",
        "checklist": [
          "Práticas registradas",
          "Limitação",
          "Próxima revisão"
        ],
        "summary": "Ao concluir, você deve conseguir consolidar práticas e planejar próxima revisão. Use o exercício para verificar a aplicação.",
        "quiz": [
          {
            "prompt": "Pendência significa fracasso automático?",
            "options": [
              "Sim",
              "Não",
              "Sempre"
            ],
            "correct": 1,
            "explanation": "Não. Um ciclo bem organizado pode terminar com tarefas pendentes sem representar fracasso."
          },
          {
            "prompt": "O que separar?",
            "options": [
              "Aula e senha",
              "Data e título apenas",
              "Observação e hipótese"
            ],
            "correct": 2,
            "explanation": "Observação e hipótese. No fim de um ciclo, compare tarefas concluídas, registros, dificuldades e conhecimento aplicado."
          },
          {
            "prompt": "Como medir maturidade novamente?",
            "options": [
              "Novo diagnóstico",
              "Marcar tarefas",
              "Inventar nota"
            ],
            "correct": 0,
            "explanation": "Novo diagnóstico. Preserve histórico e faça novo diagnóstico se quiser medir práticas declaradas."
          }
        ]
      }
    ]
  }
];
export const LESSONS=MODULES.flatMap(m=>m.lessons);
