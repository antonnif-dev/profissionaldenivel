# Estúdio audiovisual — patch 09

Rotas privadas `/app/estudio`, `/app/estudio/analisador`, `/app/estudio/iluminacao`, `/app/estudio/enquadramento`. Cada página verifica autorização no servidor e permanece dentro dos gates de sessão, cofre e onboarding. Acesso pelo menu desktop e por Ferramentas no mobile; atalhos no diagnóstico e dashboard.

## Análise técnica local

1. Use exclusivamente uma imagem estática de teste não íntima. Confirme a declaração.
2. Selecione JPEG, PNG ou WebP. Limites: 20 MiB, 40 MP e 16.384 pixels por lado. Arquivos animados PNG/WebP são recusados. A assinatura binária, não apenas extensão/MIME, identifica o formato.
3. O navegador inspeciona cabeçalhos, decodifica com `createImageBitmap` e usa Canvas 2D para calcular métricas em amostra proporcional de até 640 px no maior lado, sem ampliar imagens pequenas. Dimensões exibidas são as do bitmap decodificado, após orientação aplicada pelo navegador. O original não é exibido, enviado ou persistido; não existe endpoint de upload. O input é limpo, buffers acessíveis são zerados, bitmap fechado, canvas liberado. Não há garantia de eliminação forense de cópias mantidas pelo navegador/SO. Cancelamento é cooperativo: não interrompe decodificador nativo já iniciado.
4. Resultados: resolução, proporção, bytes, brilho (luma Rec.709 em RGB codificado), contraste (desvio padrão/255), frações de pixels ≤10 e ≥245 (luma), histograma de 16 intervalos, variância do Laplaciano (indicador comparativo de detalhes, nulo se menos de 100 vizinhanças válidas), EXIF e presença de campo GPS. Somente pixels totalmente opacos são medidos. A presença de GPS no EXIF não confirma coordenadas válidas. A inspeção não cobre XMP/IPTC, outros campos de localização, conteúdo visual ou todos os EXIF não convencionais; JPEG é inspecionado até o primeiro scan. O parser verifica limites e estrutura básica, não CRC PNG ou integridade integral; o decodificador do navegador complementa a leitura. A amostragem pode ocultar detalhes. Nenhum reconhecimento facial, classificação sexual, avaliação corporal ou garantia artística/comercial.
5. Consulte as métricas. O salvamento é opcional e exige confirmação. Entidade `image_analysis_reports`, schema 1: somente dimensões, tamanho, formato, contagens, métricas numéricas, estados EXIF/GPS e metadados de registro gerados pelo cofre. Nenhum nome de arquivo, coordenada, imagem original ou miniatura. Histórico consultável e excluível, integrado ao backup existente. PDF consolidado no patch 10.

## Laboratório de iluminação

Escolha frontal, lateral, diagonal, contraluz ou três pontos; modifique 1–3 fontes, ângulo/posição, distância, intensidade e temperatura ilustrativa. Vista superior e esfera neutra renderizadas em SVG. Modelo aproximado de Lambert, contribuição inversa ao quadrado da distância, termo visual de recorte e cor interpolada; não mede lux, não considera reflexões, ótica ou exposição física. Configurações experimentais mantidas somente em estado React, não persistidas. Controles por teclado e texto com valores. Sem dependências ou imagens externas.

## Laboratório de enquadramento

Cena vetorial original de vaso neutro. Proporções 16:9, 4:3, 1:1, 4:5, 9:16. Ajuste posição e escala, alterne terços, centro, diagonais, margem ilustrativa de 10% e destaque de área negativa. O destaque marca metade oposta à posição horizontal do objeto; não é segmentação de imagem. Atalhos para centralização, interseção dos terços e restauração. Estado temporário, sem envio ou armazenamento. Módulos educativos 3, 4 e 5 acessíveis.

## Validação

`npm run typecheck`, `npm run lint`, `npm test`, `npm run build` após instalar dependências. Verificação isolada disponível com TypeScript global:

```sh
tsc --strict --target es2022 --module commonjs --lib ES2022,DOM --outDir .tmp-studio src/features/studio/model.ts src/features/studio/metadata.ts src/features/studio/analyze.ts
node scripts/checks/patch09-domain.cjs .tmp-studio
```

O script aceita um diretório opcional com fixtures de imagem 48×32 sem EXIF. Neste ambiente foram criados quatro arquivos temporários neutros com Pillow (JPEG, PNG, WebP lossy e lossless) e verificados os cabeçalhos; não foram incluídos no pacote. Asserções sintéticas também verificam flags EXIF/GPS, dimensões, formatos inválidos, luminância e métricas, validação de relatórios e funções de simuladores. 105 asserções aprovadas com fixtures (89 sem fixtures). Sintaxe 149 arquivos TS/TSX sem erros. Não equivale ao Vitest, typecheck integral ou teste do Canvas. Registry NPM retornou EAI_AGAIN.

Homologação pendente: autenticar cliente real, completar onboarding, abrir as quatro rotas e testar em desktop e mobile; selecionar arquivo neutro de teste, verificar métricas, tentar formato inválido e arquivo acima dos limites, cancelar, salvar, bloquear cofre, reabrir e excluir relatório. Inspecionar DevTools Network durante análise e gravação; nenhum byte, nome ou métrica profissional deve sair para servidor. Testar backup e restauração na mesma conta, isolamento por UID, logout durante análise, navegação por teclado, Safari/iOS e Chrome Android. Não declarar homologado até executar testes. Navegadores sem `createImageBitmap` não conseguem analisar arquivos. Dispositivos com pouca memória ainda podem falhar com arquivos grandes.
