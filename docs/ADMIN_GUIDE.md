# Administração — Patch 03

## Configuração e uso
Aplique os patches 01, 02 e 03 na mesma raiz. Preserve `.env.local`, use Node 22, `npm install` e configure o Firebase conforme FIREBASE_SETUP.md. Crie o primeiro administrador com `npm run admin:init`, confirme e-mail, inscreva TOTP e autentique novamente. O papel admin é definido apenas no servidor/script; não há cadastro público nem criação de administradores pelo painel.

- `/admin`: seis indicadores, cadastros recentes e últimos logins disponíveis no Firebase. Primeiro acesso pendente significa e-mail não verificado, TOTP não inscrito ou ausência de registro de login; não prova onboarding local.
- `/admin/clientes`: busca por nome, e-mail ou UID, filtro, ordenação e páginas de 15 registros; tabela desktop e cartões responsivos.
- `/admin/clientes/novo`: confirme pagamento externo; informe nome e e-mail duas vezes. A conta começa desabilitada, recebe claims sem acesso, é habilitada para a geração do link oficial, e só então recebe acesso. Copie a mensagem e encaminhe ao titular por canal seguro. O link de ação é sensível e temporário, não é persistido; se perdido, gere outro. Não existe registro financeiro remoto.
- `/admin/clientes/[uid]`: edite nome ou e-mail (verificação externa de identidade e nova verificação do e-mail); suspenda, reative, revogue sessões, gere link de senha, recupere MFA, exclua. Confirme a aquisição antes de reativar. A recuperação de MFA remove fatores, troca a senha por uma credencial aleatória desconhecida, revoga sessões e gera link oficial; o cliente deverá definir senha e inscrever outro TOTP. Confirme a identidade externamente antes de recuperação ou exclusão. Em caso de falha parcial, confira o estado no console, antes de reativar.
- `/admin/configuracoes`: parâmetros de política, UID do administrador, última autenticação e botão para novo login. Operações de escrita exigem login com TOTP nos últimos cinco minutos; entre novamente e repita a ação se necessário.

## Limites operacionais
Listagem usa páginas nativas Firebase de até 1000 contas, percorre todas para obter contagem, busca e ordenação globais, depois entrega somente a página pedida e até cinco registros recentes de cada categoria. Não há dados agregados persistidos, cache compartilhado nem banco remoto adicional. O custo/latência cresce com a base; com grande volume, será necessário reavaliar a arquitetura. Operações Firebase de múltiplos passos não são transacionais: evite ações simultâneas na mesma conta, especialmente em abas concorrentes. Caso haja falha de rede, não presuma sucesso nem repita cegamente. A contenção tenta desabilitar, remover a permissão e revogar independentemente; não pode garantir sucesso quando o Firebase está indisponível. Contas sem papel (se uma falha extrema impedir a configuração de claims) só aparecem no console Firebase; inspecione-as antes de retomar. A exclusão da conta não apaga dados locais. Não copie links para logs, tickets ou ferramentas de analytics. O painel não vê dados profissionais. Não há garantia de impedir compartilhamento de senha e segundo fator.

## Referências
https://firebase.google.com/docs/auth/admin/manage-users
https://firebase.google.com/docs/auth/admin/manage-mfa-users
https://firebase.google.com/docs/auth/admin/email-action-links
https://firebase.google.com/docs/auth/admin/manage-sessions
