# Firebase Authentication — configuração obrigatória

1. Crie um projeto Firebase de homologação, sem Firestore, Storage ou Realtime Database. Em Authentication, habilite somente e-mail/senha. Faça upgrade para Authentication with Identity Platform; confira preços, limites e eventuais requisitos de faturamento antes de publicar.
2. Em Google Cloud > Identity Platform > Settings, desabilite criação e exclusão de contas por usuários finais. Confira que as permissões `client.permissions.disabledUserSignup` e `disabledUserDeletion` estejam ambas `true`. Não basta esconder a tela de cadastro. Habilite proteção contra enumeração de e-mail. Não habilite SMS nem provedores sociais.
3. Firebase > Authentication > Settings > Password policy: modo Require, mínimo 12, maiúscula, minúscula, número e símbolo. Não permita bypass dessa política. Confira o comportamento de contas antigas.
4. Registre um aplicativo web no Firebase e copie os quatro campos públicos para `.env.local`, criado a partir de `.env.example`. Em Authentication > Settings > Authorized domains, inclua `localhost` para homologação e o domínio de produção. Não autorize domínios desnecessários.
5. Configure as credenciais de uma conta de serviço restrita ao gerenciamento de Authentication (Firebase Authentication Admin; configuração do projeto exige permissões correspondentes). Não compartilhe o JSON, não coloque chaves em NEXT_PUBLIC e não versione `.env.local`. Preencha FIREBASE_ADMIN_PROJECT_ID, FIREBASE_ADMIN_CLIENT_EMAIL, FIREBASE_ADMIN_PRIVATE_KEY; o projeto deve ser o mesmo do SDK cliente. A chave PEM pode usar `\n` em uma linha entre aspas duplas.
6. `APP_URL=http://localhost:3000` no desenvolvimento; em produção use a origem HTTPS final exata. O controle CSRF não aceita outra origem. Em Vercel, configure as variáveis no ambiente correspondente e faça novo deploy (variáveis públicas são incorporadas durante o build).
7. Execute `npm install` e `npm run firebase:totp` no ambiente local configurado para habilitar somente TOTP, com janela adjacente de 1 intervalo. Confira o resultado nas configurações do Identity Platform. Não execute contra projeto compartilhado com outros produtos sem avaliar o impacto dessa configuração.
8. Em Firebase > Authentication > Templates, personalize mensagens de recuperação de senha e verificação de e-mail. Configure a URL de ação personalizada de ambas para `https://SEU-DOMINIO/auth/acao` (em desenvolvimento, `http://localhost:3000/auth/acao`, se aceito pelo console). O Firebase acrescenta `mode` e `oobCode`; nunca copie códigos para logs ou tickets. Se usar a URL padrão hospedada pelo Firebase, a ação será feita na página oficial e o usuário voltará ao login. O modo resetPassword também é utilizado para definir a senha inicial.
9. Para criar o primeiro administrador, execute uma única vez `npm run admin:init -- "admin@seu-dominio.com" "Administrador"`. O script cria uma conta desabilitada, atribui claims e só então habilita. Não exibe senha aleatória. Use Recuperar senha na aplicação para receber o link por e-mail. Em caso de falha, inspecione a conta parcial desabilitada no console, sem liberar manualmente uma conta que não tenha as claims corretas. O script recusa a criação quando encontra outro admin; execute em um único terminal, sem concorrência.
10. `npm run dev`. Defina a senha, entre, envie verificação de e-mail, confirme o link, volte à aba original ou entre novamente, configure QR e valide o código. Após inscrição no MFA, entre de novo e forneça código TOTP. O cookie só é emitido quando o token confirma o segundo fator efetivamente utilizado.
11. Para testar um cliente antes do patch 03, use Admin SDK em um ambiente controlado para criar a conta e aplicar `role: client, accessGranted: true`; não crie uma rota de cadastro público. O painel de criação será entregue no patch 03.
12. Vercel: configure o projeto Next.js, Node 22, comandos padrão npm, variáveis, domínio final, links de ação e domínios autorizados. Não use exportação estática; precisa de runtime Node para Firebase Admin. Execute as verificações de homologação antes da produção.

## Referências oficiais
- https://firebase.google.com/docs/auth/web/totp-mfa
- https://firebase.google.com/docs/auth/admin/manage-cookies
- https://firebase.google.com/docs/auth/web/password-auth
- https://docs.cloud.google.com/identity-platform/docs/concepts-manage-users
- https://firebase.google.com/docs/auth/custom-email-handler
- https://firebase.google.com/docs/auth/admin/manage-sessions

Não há garantia de custo zero. Não há garantia absoluta contra compartilhamento de contas. O administrador poderá revogar sessões e recuperar MFA pelo painel a partir do patch 03.

## Patch 03
O teste de cliente do passo 11 passa a ser realizado no painel `/admin/clientes/novo`. O administrador recebe o link oficial via `generatePasswordResetLink`; confira que os templates de ações estejam apontando para o handler correto. Não compartilhe o link com terceiros. A recuperação de MFA usa Admin SDK `updateUser` com `multiFactor.enrolledFactors:null`, senha aleatória e revogação de sessões. Teste em homologação real antes de utilizar em produção. Consulte ADMIN_GUIDE.md.

## Patch 12 — revisão de produção
Use projetos Firebase separados para homologação e comercial. Após a configuração acima, rode `npm run firebase:check`. O script consulta a configuração Identity Platform pela API administrativa, usando a conta de serviço definida em `.env.local`; verifica subtipo, login e senha, bloqueio de criação/exclusão pelo cliente, privacidade do e-mail, domínio, TOTP e política de senha. É leitura, não modifica o projeto. Pode falhar se a API ou a permissão de leitura não estiver disponível. Confira manualmente provedores sociais, links de ação e faturamento, e realize os fluxos reais descritos em TESTING.md e PRODUCTION_CHECKLIST.md. A execução remota do script ainda não foi homologada. A configuração de senha deve exigir a política no login, inclusive para contas antigas. Não execute scripts de alteração de projeto em produção sem confirmar que o ID corresponde ao ambiente desejado.

- https://docs.cloud.google.com/identity-platform/docs/reference/rest/v2/Config
- https://docs.cloud.google.com/identity-platform/docs/password-policy
- https://docs.cloud.google.com/identity-platform/docs/concepts-manage-users
