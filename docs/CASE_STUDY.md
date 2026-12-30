# Estudo de Caso — Career-OS Pocket

> **Como transformar um sistema pessoal de carreira (originalmente rodando em servidor Linux + Python + Telegram) em uma solução gratuita, instalável pelo celular por qualquer pessoa sem conhecimento técnico.**

---

## 1. Contexto e Problema

A busca por emprego no Brasil hoje apresenta uma barreira dupla para grande parte dos candidatos:
- **Desorganização e desgaste:** acompanhar dezenas de portais (LinkedIn, Gupy, Workday, Greenhouse, Catho, InfoJobs), adaptar currículos para cada vaga e lembrar onde já aplicou consome horas diárias.
- **Barreira técnica e financeira:** muitas pessoas desempregadas têm **apenas o celular**, não possuem computador nem assinatura paga de IA, e quando usam chats gratuitos de IA esbarram em perda de contexto, currículos genéricos e falta de acompanhamento.

Originalmente, construí uma versão completa desse fluxo para uso próprio em um servidor doméstico (`Armbian + Python + SQLite + Telegram + Web App`). O desafio deste projeto foi responder a uma pergunta prática:

> *Como levar a mesma disciplina de funil, banco de dados e adaptação honesta de currículos para quem só tem um smartphone e zero familiaridade com programação ou engenharia de prompts?*

---

## 2. Público-Alvo e Proposta de Valor

- **Público principal:** pessoas em busca de emprego ou transição de carreira usando principalmente o celular, sem domínio técnico de IA e sem orçamento para assinaturas pagas.
- **Proposta de valor:** entregar um **pacote de configuração validado em uso real** que ensina o **Muse (Meta AI)** a construir, dentro da conta do próprio usuário, um assistente de carreira com painel visual, rotina diária e comandos simples pelo WhatsApp.

---

## 3. Requisitos Definidos

### Funcionais
1. **Onboarding guiado passo a passo:** conduzir entrevista inicial sem supor dados do candidato, aceitando currículo em PDF, Word, foto ou relato em áudio/texto.
2. **Gestão de funil com estado persistente:** acompanhar vagas por ID curto (`Descobertas → Salvas → Aprovadas → CV Pronto → Aplicadas → Entrevista`).
3. **Curadoria com score explicável:** justificar objetivamente pontos fortes e gaps de cada vaga, respeitando salário mínimo e localidade.
4. **Adaptação honesta de currículo (PDF e DOCX):** reorganizar experiências reais em layout limpo de coluna única, sem inventar habilidades e sem tom artificial.
5. **Aprendizado contínuo:** atualizar preferências em disco a partir dos motivos de descarte e feedbacks do usuário.
6. **Diagnóstico e recuperação de falhas:** permitir que um usuário leigo descubra rapidamente o que funcionou ou falhou na instalação.

### Não Funcionais
- **Zero custo de infraestrutura para o usuário e para o mantenedor** (arquitetura estática sem backend central).
- **Privacidade por isolamento de conta:** nenhum dado do candidato trafega por servidores do projeto.
- **Usabilidade mobile-first:** instalação em 3 passos, comandos curtos no WhatsApp e fallback de cópia para navegadores restritos (iOS Safari / navegador interno do WhatsApp).
- **Comunicação honesta:** nenhuma promessa irreal sobre aprovação automática em ATS ou disponibilidade garantida de terceiros.

---

## 4. Principais Decisões de Projeto

| Decisão | Alternativa Descartada | Motivo da Escolha |
| --- | --- | --- |
| **Distribuição via Arquivo de Configuração para o Muse** | Construir um SaaS multi-usuário com API paga | Elimina custo de tokens e infraestrutura, permitindo acesso 100% gratuito no Beta e isolamento dos dados na conta do usuário. |
| **Protocolo Disco-Primeiro + Read-Back** | Confiar apenas na memória conversacional da IA | Evita alucinação de salvamento e esquecimento de filtros após semanas de conversa. |
| **Política "Falha nunca é sucesso" + Zero vagas permitido** | Exigir mínimo de 3–5 vagas por busca | Exigir cota mínima de vagas pressiona o modelo a inventar oportunidades ou relaxar filtros; reportar `0 vagas` preserva confiança. |
| **Download aberto em 1 clique no Beta** | Gate obrigatório com nome, telefone e e-mail | Reduz atrito de entrada para o público-alvo e evita problemas de LGPD/spam antes de validar retenção real. |
| **Exportação estruturada (`export_bundle.json` v1.0)** | Deixar dados presos no painel | Garante portabilidade para backup pessoal ou eventual migração futura para plataformas avançadas. |

---

## 5. Validação em Uso Real e Ciclos de Iteração

1. **Validação prática no próprio ambiente (semanas de uso contínuo):** confirmou que o Muse consegue persistir SQLite e arquivos em `~/workspace`, gerar PDF/DOCX reais, ler páginas públicas de portais (Gupy, LinkedIn público, Greenhouse, Workday), enviar alertas proativos no WhatsApp e manter um painel interativo na aba Biblioteca.
2. **Descoberta de pontos de atrito em uso real:**
   - Falta de ID curto por vaga dificultava pedir currículo pelo WhatsApp → resolvido com IDs sequenciais (`CV 12`).
   - Dúvida sobre onde os CVs gerados ficavam salvos e como reenviá-los → resolvido com caminhos persistidos no banco e comando `Reenviar CV <ID>`.
   - Risco de usuários leigos não saberem se a instalação deu certo → resolvido na `v2.4.0-beta` com **Diagnóstico Inicial** e comando `Diagnóstico do sistema`.
3. **Auditoria crítica independente (`v2.3.0-beta` → `v2.4.0-beta`):**
   - Revisão de promessas exageradas ("privacidade absoluta", "ATS blindado") para posicionamento técnico preciso;
   - Inclusão de comandos faltantes (`Salvar`, `Apliquei`), tabela de precedência, pergunta explícita do horário de busca e separação entre pausa manual e pausa por inatividade;
   - Separação clara entre recursos testados, disponíveis e em validação Beta.

---

## 6. Limitações Atuais e Próximos Passos

### Limitações Honestas
- **Dependência da plataforma Muse:** limites semanais do plano gratuito e mudanças no aplicativo podem afetar a frequência das rotinas.
- **Instalação ainda depende de 3 ações manuais do usuário** (não existe empacotamento nativo em 1 clique dentro da plataforma Muse).
- **Validação com usuários leigos externos ainda em curso:** o próximo marco decisivo é acompanhar testes de instalação com usuários fora da área de tecnologia e mapear exatamente onde travam.

### Evolução Futura (Fora do Escopo Gratuito Atual)
- **Guia visual com capturas reais anonimizadas** da interface do Muse para reduzir ainda mais a curva de entrada.
- **Camada opcional de Mentoria de Carreira (longo prazo):** enquanto o Career-OS Pocket gratuito resolve a organização diária de vagas, a estrutura de exportação (`export_bundle.json`) abre caminho para uma futura camada dedicada a análise profunda de gaps, plano de estudos e preparação personalizada para entrevistas com modelos avançados.
