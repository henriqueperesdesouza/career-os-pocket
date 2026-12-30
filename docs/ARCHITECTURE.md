# Arquitetura Conceitual — Career-OS Pocket (`v2.4.0-beta`)

Este documento detalha o desenho técnico do **Career-OS Pocket**: como um pacote de instruções transforma um assistente conversacional generalista (Muse / Meta AI) em um sistema de gestão de carreira com estado persistente, regras determinísticas de precedência e tratamento explícito de falhas.

---

## 1. Modelo de Execução (Sem Backend Próprio)

Diferente de um SaaS tradicional, o Career-OS Pocket utiliza o modelo **Bring Your Own Agent Runtime (BYOAR)**:

- **Camada de Distribuição (GitHub Pages):** entrega exclusivamente arquivos estáticos (`index.html`, `style.css`, `app.js`, pacote de configuração `config-v24.dat` e imagens). Não há API, banco de dados central nem coleta de dados pessoais.
- **Camada de Execução (Conta Muse do Usuário):** ao receber o Arquivo de Configuração, o agente da conta do usuário cria localmente na sua VM (`~/workspace/career_os/`) os arquivos de perfil, o banco SQLite e o painel web interativo acessível pela aba **Biblioteca**.
- **Camada de Interface Cotidiana (WhatsApp + Painel):** o WhatsApp funciona como canal assíncrono de notificações e comandos curtos; o painel web interativo funciona como interface de visualização, filtros e gestão do funil.

```mermaid
flowchart LR
    subgraph Dist["Camada de Distribuição (Estática)"]
        LP["GitHub Pages<br/>Landing Page + Pacote v2.4.0-beta"]
    end

    subgraph Runtime["Ambiente da Conta Muse do Usuário"]
        AG["Agente Muse<br/>(Regras + Guardrails)"]
        FS["Arquivos Estruturados<br/>perfil / currículo-base / preferências"]
        DB[("SQLite Local<br/>jobs / feedback / system_state")]
        UI["Painel Interativo<br/>(Aba Biblioteca)"]
        DOC["Gerador PDF & DOCX<br/>(Compatível com ATS)"]
    end

    subgraph Ext["Canais e Fontes Externas"]
        WA["WhatsApp do Usuário"]
        WEB["Portais Públicos de Vagas"]
        GM["Gmail (Opcional, Somente Leitura)"]
    end

    LP -->|Download 1 clique| AG
    AG <--> FS
    AG <--> DB
    AG --> UI
    UI <--> DB
    AG --> DOC
    AG <--> WA
    AG --> WEB
    GM -.->|Opcional| AG
```

> **Nota de transparência:** o pacote de configuração orienta o Muse a criar a estrutura em SQLite e arquivos locais utilizando os recursos disponibilizados pela plataforma. Comportamento exato, retenção de arquivos e limites de execução dependem do ambiente fornecido pela Meta no plano ativo da conta do usuário.

---

## 2. Protocolo Disco-Primeiro + Confirmação de Leitura (Read-Back)

Para combater a perda de memória entre conversas longas e evitar que o agente alucine que salvou uma informação sem gravá-la de fato, a configuração impõe o ciclo **Write → Read-Back → Confirm**:

1. **Interpretação explícita:** ao receber uma mudança de preferência ou feedback, o agente classifica a origem do dado (`fornecido pelo usuário`, `derivado pela IA` ou `fonte externa`).
2. **Persistência dupla:** grava a alteração no arquivo estruturado de perfil/preferências e na tabela correspondente do SQLite.
3. **Read-Back obrigatório:** relê o arquivo ou registro atualizado antes de responder.
4. **Confirmação honesta:** só afirma que foi salvo se a leitura confirmar o dado; em caso de erro de disco ou permissão, informa claramente que não conseguiu persistir.

---

## 3. Modelagem de Dados (SQLite Previsto)

### 3.1 Tabela `jobs` (Vagas e Funil)

| Campo | Tipo | Finalidade |
| --- | --- | --- |
| `id` | `INTEGER PK` | ID numérico curto para comandos no WhatsApp (`Aprovar 12`, `CV 12`). |
| `job_external_id` | `TEXT` | Identificador da vaga no portal de origem para evitar duplicação. |
| `dedupe_key` | `TEXT UNIQUE` | Chave normalizada `empresa + cargo + cidade` (não agrupa vagas iguais de cidades diferentes). |
| `title` / `company` / `city` | `TEXT` | Dados centrais da oportunidade. |
| `modality` / `work_schedule` | `TEXT` | Presencial, híbrido, remoto e escala/jornada quando informados. |
| `salary_raw` / `salary_min` | `TEXT` / `REAL` | Faixa salarial publicada (quando ausente, vaga não é descartada). |
| `deadline` | `TEXT` | Prazo de inscrição, quando disponível. |
| `url` / `source` | `TEXT` | Link direto e portal de origem. |
| `score` | `INTEGER` | Pontuação de aderência de `0` a `100`. |
| `score_reason` | `TEXT` | Explicação objetiva por critério (atividades, competências, senioridade, local, preferências). |
| `attention_flags` | `TEXT` | Alertas objetivos (requisitos faltantes, vaga afirmativa para conferência, prazo curto). |
| `verification_status` | `TEXT` | `aberta`, `encerrada` ou `inconclusiva` (falha temporária não marca vaga como encerrada). |
| `verification_evidence` | `TEXT` | Fonte e evidência da última verificação com data/hora no fuso `America/Sao_Paulo`. |
| `status` | `TEXT` | `descoberta`, `salva`, `aprovada`, `cv_pronto`, `aplicada`, `entrevista`, `descartada`, `expirada`. |
| `cv_pdf_path` / `cv_docx_path` | `TEXT` | Caminhos locais dos currículos gerados para reenvio sem regeração desnecessária. |
| `created_at` / `updated_at` | `TEXT` | Timestamps ISO-8601 no fuso de Brasília. |

### 3.2 Tabela `system_state` (Controle Operacional)

Mantém o estado observável do assistente e alimenta o cabeçalho do painel:
- `last_sync_at` (data/hora da última busca no fuso de Brasília)
- `last_sync_status` (`concluida`, `parcial`, `nao_executada`, `pausada`)
- `search_paused_manual` (pausa solicitada explicitamente pelo usuário)
- `search_paused_inactivity` (pausa automática por falta de interação; mensagens no WhatsApp, chat e ações no painel zeram o contador de inatividade)
- `daily_schedule_time` (horário escolhido na entrevista, ex.: `08:00`, `12:00` ou `18:00`)
- `theme_palette` (paleta escolhida pelo usuário para o painel)

---

## 4. Tabela de Precedência de Comandos

Para eliminar ambiguidades entre ações disparadas no WhatsApp, no chat principal e no painel interativo:

| Ação / Comando | Comportamento Obrigatório |
| --- | --- |
| `Aprovar <ID>` (WhatsApp/Chat) | Move a vaga para `aprovada` e pergunta se o usuário quer gerar o currículo agora. |
| `CV <ID>` (WhatsApp/Chat) | Move para `aprovada` (se ainda não estiver) e gera PDF + DOCX imediatamente. |
| Aprovar pelo Painel | Move para `aprovada` e enfileira a geração para a próxima rotina agendada (ou sob demanda com `CV <ID>`). |
| `CV <ID>` quando já existe CV gerado | Reutiliza os arquivos já gravados em disco e reenvia, salvo pedido explícito de atualização (`Refazer CV <ID>`). |
| `Reenviar CV <ID>` | Apenas reenvia os arquivos existentes sem regenerar. |
| `Salvar <ID>` | Move para `salva` (decidir depois), preservando no painel sem descartar. |
| `Apliquei <ID>` | Move para `aplicada` com data registrada, mantendo métricas do funil reais. |
| `Descartar <ID> [motivo]` | Move para `descartada` e, havendo motivo, atualiza o aprendizado de preferências via Disco-Primeiro. |
| `Diagnóstico do sistema` | Verifica arquivos de perfil, leitura/gravação no banco, disponibilidade do painel, capacidade de gerar PDF/DOCX e status dos agendamentos. |

---

## 5. Política de Falhas ("Falha Nunca é Sucesso")

Um dos maiores riscos para usuários não técnicos é o agente mascarar erros operacionais com respostas otimistas. Na `v2.4.0-beta`, cada cenário de erro tem fallback obrigatório:

1. **Zero vagas encontradas:** é explicitamente permitido e esperado reportar `0 vagas compatíveis hoje` em vez de inventar oportunidades ou relaxar critérios silenciosamente.
2. **Portal bloqueado ou instável:** registra a busca como `parcial`, informa quais fontes responderam e mantém vagas já salvas como `inconclusiva` (nunca `encerrada`).
3. **Falha na geração de PDF ou DOCX:** informa qual formato falhou, entrega o formato que funcionou (ou o texto estruturado para revisão) e não marca o documento como pronto se não existir em disco.
4. **Falha de banco ou painel:** relata o erro de persistência em linguagem simples e orienta o comando `Diagnóstico do sistema`.
5. **Falha de agendamento ou WhatsApp desconectado:** nunca afirma que o agendamento está ativo sem confirmação da ferramenta da plataforma.
6. **Limite semanal de cota (plano gratuito):** avisa com transparência que a cota do Muse foi atingida, orienta modo econômico (busca única diária + CV apenas para vagas aprovadas) e preserva o histórico já salvo.

---

## 6. Score Explicável e Critérios de Curadoria

O score (`0–100`) é calculado a partir de cinco dimensões transparentes:
1. **Compatibilidade de atividades** (alinhamento entre rotina real da pessoa e descrição da vaga);
2. **Competências técnicas e ferramentas** (requisitos obrigatórios vs. desejáveis);
3. **Senioridade e escopo** (evitando desalinhamento grosseiro de nível);
4. **Localização, modalidade e jornada** (respeitando distância/remoto/híbrido);
5. **Preferências e salário mínimo** (descarta salário publicado abaixo do mínimo; mantém vagas sem salário informado).

> **Regra de comunicação:** o score é sempre acompanhado de uma justificativa curta (pontos fortes + pontos de atenção) e **nunca é apresentado como probabilidade de contratação**.

---

## 7. Portabilidade de Dados (`export_bundle.json` v1.0)

Para evitar *vendor lock-in* caso o usuário queira fazer backup pessoal ou migrar futuramente para outra ferramenta, a configuração prevê o comando `Exportar meus dados` (em validação Beta), estruturando um pacote `career_pocket_export_v1.zip` contendo:
- `export_bundle.json` (versão de schema `1.0`, perfil, preferências, histórico de aprendizados e tabela completa de vagas);
- `curriculos/` (cópia dos PDFs e DOCXs gerados).
