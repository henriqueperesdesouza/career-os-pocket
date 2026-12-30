# Changelog — Career-OS Pocket

Todas as mudanças relevantes no pacote de configuração, na landing page e na documentação são registradas aqui seguindo versionamento semântico (`MAJOR.MINOR.PATCH`).

---

## [2.4.0-beta] — 2026-12-29

Foco principal: **confiabilidade operacional, tratamento explícito de falhas, honestidade na comunicação e abertura em Beta público sem atrito.**

### Configuração do Assistente (Muse)
- **Política de Falhas ("Falha nunca é sucesso"):** regras explícitas para fontes de vagas bloqueadas/indisponíveis, erro na geração de PDF/DOCX, falha de persistência em banco/painel, falha de agendamento, WhatsApp desconectado e limite de cota semanal atingido.
- **Zero vagas permitido:** removido o incentivo que pressionava o assistente a retornar 3 a 5 vagas na estreia mesmo quando nenhuma vaga atendia aos critérios — evitando invenção de oportunidades ou vagas fracas.
- **Diagnóstico do Sistema:** adicionado resumo de **Diagnóstico Inicial** logo após a instalação e comando sob demanda `Diagnóstico do sistema` para testar leitura/gravação, painel, geração de documentos e agendamentos.
- **Protocolo Disco-Primeiro + Read-Back:** o assistente só pode confirmar que uma preferência ou atualização foi salva após reler o registro persistido.
- **Tabela de Precedência de Comandos:** formalizadas as regras exatas para `Aprovar <ID>`, `CV <ID>`, aprovação pelo painel, reaproveitamento de CV já gerado e `Reenviar CV <ID>`.
- **Novos comandos de funil:** adicionados `Salvar <ID>` e `Apliquei <ID>` para manter o funil sincronizado pelo WhatsApp.
- **Horário explícito na entrevista:** o Passo 3 agora pergunta o horário preferido da rotina diária (ex.: `08h`, `12h` ou `18h`, fuso de Brasília).
- **Pausa separada:** distinção entre `search_paused_manual` (pedida pelo usuário) e `search_paused_inactivity` (por inatividade), contando mensagens no WhatsApp, chat e painel como atividade.
- **Filtro de salário mínimo:** descarta vagas com salário publicado abaixo do mínimo configurado e mantém vagas sem salário informado para avaliação.
- **Vagas afirmativas/exclusivas:** o assistente nunca deduz características pessoais; sinaliza o requisito na vaga para que o próprio usuário decida, salvo configuração explícita.
- **Modelagem aprimorada do banco:** incluídos `job_external_id`, `verification_status` (`aberta`, `encerrada`, `inconclusiva`), `verification_evidence`, `work_schedule`, `salary_raw`, `deadline`, `score_reason`, `last_sync_at` e `last_sync_status`, além de deduplicação sensível à cidade (`empresa + cargo + cidade`).
- **Score explicável:** obriga justificativa por critério (atividades, competências, senioridade, localização e preferências) deixando claro que o score não representa probabilidade de contratação.
- **Melhorias no painel:** indicador de última atualização da base, status da última busca, filtro de período em Métricas e botão `Já me apliquei`.

### Landing Page e Distribuição
- **Download aberto em 1 clique (sem formulário obrigatório):** removido o gate de cadastro/e-mail durante o Beta para eliminar atrito de entrada; mantida cópia da configuração com fallback compatível com iOS Safari e navegador interno do WhatsApp.
- **Revisão de promessas e transparência:** removidas expressões absolutas ("100% privado / ninguém mais tem acesso", "ATS blindado"), substituídas por comunicação precisa sobre escopo, políticas de terceiros e boas práticas compatíveis com ATS.
- **Classificação de maturidade dos recursos:** badges claros diferenciando recursos *Testados no uso real*, *Disponíveis no fluxo* e *Em validação Beta*.
- **Comunicação e hierarquia comercial:** Hero reescrito com proposta ampla (*"Sua busca por emprego merece mais organização."*), redução de repetições, adição das seções **Sobre o Projeto** e **Problemas Frequentes**, e rótulo explícito de demonstração ilustrativa no simulador (com datas do currículo de exemplo corrigidas).
- **CSP endurecida:** `connect-src 'self'` aplicada no HTML já que não há envio de dados para backend externo.

### Documentação de Portfólio (GitHub)
- Reestruturação completa do `README.md` com diagrama Mermaid, processo de concepção e tabela de status real.
- Adição de `CHANGELOG.md` e da pasta `docs/` (`ARCHITECTURE.md`, `INSTALLATION.md`, `SECURITY.md`, `CASE_STUDY.md`).

---

## [2.3.0-beta] — 2026-12-28

- Adicionada opção de personalização de paleta de cores do painel durante o onboarding.
- Fortalecimento de segurança contra *Indirect Prompt Injection*, filtro antigolpes e proteção de PII (LGPD).
- Adição de selo Beta e guia de acesso ao painel via aba **Biblioteca** no Muse.
- Atualização visual da landing page com carrossel fotográfico e ilustrações reais de contexto cotidiano.

---

## [2.2.0] — 2026-12-27

- Introduzida estrutura modular de 4 blocos para operação persistente no Muse.
- Adicionado ID numérico sequencial por vaga para comandos curtos via WhatsApp.
- Adicionada revisão de compatibilidade ATS focada em coluna única, texto selecionável e linguagem natural.

---

## [2.1.0] — 2026-12-26

- Adicionada etapa guiada de entrevista inicial e registro contínuo de aprendizados e feedbacks do usuário.
- Adicionada especificação de painel visual com funil de candidaturas e busca em múltiplas fontes públicas.

---

## [2.0.0] — 2026-12-25

- Primeira versão portátil do conceito Career-OS adaptada para rodar exclusivamente pelo celular no Muse + WhatsApp, sem necessidade de servidor próprio.
