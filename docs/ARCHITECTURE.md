# Arquitetura
Next.js App Router, SSR para autorização e páginas públicas, componentes cliente para operações locais. Firebase Authentication exclusivamente para contas, sem Firestore ou Storage. Futuro cofre Dexie + Web Crypto isolado pelo UID. As rotas são compartilhadas por desktop e mobile; a navegação se adapta ao viewport. Não serão usados endpoints para receber dados profissionais.

Patches são sobreposições cumulativas, não projetos independentes. Dependências são adicionadas por etapa para minimizar riscos de regressão. O tema visual não sensível é a única preferência mantida no localStorage nesta fundação; dados profissionais não o utilizarão.
