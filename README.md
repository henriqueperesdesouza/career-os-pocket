# Career-OS Pocket `v2.4.0-beta`

> **Sistema pessoal de busca de vagas, triagem e adaptação de currículos rodando dentro do Muse (Meta AI) + WhatsApp — gratuito, direto pelo celular e sem precisar de computador.**

[![Status](https://img.shields.io/badge/status-Beta%20Aberto-0f766e?style=flat-square)](#status-dos-recursos)
[![Versão](https://img.shields.io/badge/versão-2.4.0--beta-1e293b?style=flat-square)](./CHANGELOG.md)
[![Licença](https://img.shields.io/badge/licença-MIT-475569?style=flat-square)](./LICENSE)
[![Site Oficial](https://img.shields.io/badge/landing%20page-GitHub%20Pages-0f766e?style=flat-square)](https://henriqueperesdesouza.github.io/career-os-pocket/)

**Acesse a página de apresentação e download direto:**  
https://henriqueperesdesouza.github.io/career-os-pocket/

---

## O que é este projeto?

O **Career-OS Pocket** **não é um novo aplicativo de IA nem um SaaS hospedado por terceiros**. É um **pacote estruturado de engenharia de instruções e regras de negócio** que você entrega ao **Muse** (o assistente de IA da Meta, mesma empresa do WhatsApp, Instagram e Facebook).

Ao receber o **Arquivo de Configuração**, o Muse conduz uma entrevista inicial passo a passo, estrutura uma base persistente de dados no ambiente da sua própria conta, constrói um painel visual de acompanhamento de candidaturas na aba **Biblioteca** e integra a rotina diária ao seu **WhatsApp**.

- **Em uso real há semanas** no dia a dia de busca de vagas, agora aberto em **versão Beta** para testes públicos.
- **100% gratuito e independente:** pensado para quem busca emprego pelo celular, sem computador e sem assinatura paga de IA.
- **Sem servidor intermediário:** o Career-OS Pocket não recebe, armazena nem acessa seus currículos, conversas ou histórico de candidaturas. Os dados ficam organizados dentro da sua própria conta Muse, sujeitos às políticas e permissões da plataforma utilizada e dos serviços que você decidir conectar.

---

## Por que não apenas conversar com uma IA no chat?

Usar um chat comum para procurar emprego gera três problemas clássicos:
1. **Perda de contexto:** após algumas mensagens, a IA esquece salários, restrições de distância ou vagas já descartadas.
2. **Sem rastreabilidade:** você perde o controle do que já aplicou, do que salvou e dos prazos de resposta.
3. **Inconsistência na qualidade:** sem regras explícitas, a IA tende a inventar experiências ou sugerir vagas desalinhadas.

O Career-OS Pocket resolve isso orientando o Muse a operar como um **sistema com estado**: banco persistente, protocolo *Disco-Primeiro* com confirmação de leitura, deduplicação por cidade, score explicável e política explícita de falhas (*falha nunca é apresentada como sucesso*).

---

## Processo de Concepção e Desenvolvimento

Este repositório também funciona como **estudo de caso de produto e engenharia de agentes de IA** (ver [docs/CASE_STUDY.md](./docs/CASE_STUDY.md)):

1. **Identificação do problema:** criar uma versão acessível de um sistema completo de gestão de carreira (originalmente rodando em servidor local com Python, SQLite, Telegram e LLM) para pessoas que têm apenas um celular.
2. **Levantamento de requisitos e validação da plataforma:** mapeamento real dos recursos do Muse (persistência em disco, SQLite, painel interativo na Biblioteca, geração de PDF/DOCX, agendamentos e WhatsApp nativo).
3. **Arquitetura de estado e regras de negócio:** definição do schema de dados, protocolo *Disco-Primeiro*, tabela de precedência de comandos, critérios de aderência explicáveis e política de tratamento de falhas.
4. **Engenharia de instruções e defesa em profundidade:** escrita modular da configuração com isolamento contra *Indirect Prompt Injection*, filtro antigolpes, limpeza de dados sensíveis (LGPD) e leitura restrita de e-mails.
5. **Testes em uso real e auditoria iterativa:** semanas de uso prático no dia a dia seguidas de revisões críticas independentes que originaram a versão `v2.4.0-beta` (diagnóstico automático, política de falhas, permissividade para zero vagas e documentação técnica).

---

## Fluxo do Sistema

```mermaid
flowchart TD
    A["Usuário baixa o Arquivo de Configuração"] --> B["Anexa no Muse (Meta AI)"]
    B --> C["Muse inicializa estrutura + Banco + Painel"]
    C --> D["Diagnóstico Inicial do Sistema"]
    D --> E["Entrevista Guiada (Perfil, Preferências, Horário, Paleta)"]
    E --> F["Persistência Disco-Primeiro + Confirmação de Leitura"]
    F --> G["Busca Agendada / Sob Demanda em Portais Públicos"]
    G --> H{"Verificação de Vagas + Anti-Golpe + Score Explicável"}
    H -->|Aprovada / Comando CV| I["Geração de Currículo PDF & DOCX compatível com ATS"]
    H -->|Descartada / Feedback| J["Atualização de Preferências no Disco"]
    I --> K["Painel Interativo na Biblioteca + Notificações no WhatsApp"]
    K --> J
```

---

## Status dos Recursos (`v2.4.0-beta`)

Para total transparência durante o Beta, os recursos são classificados conforme o nível real de validação:

| Recurso | Classificação | Observações |
| --- | --- | --- |
| Entrevista guiada e perfil persistente | **Testado no uso real** | Executado e validado no ambiente Muse com atualização contínua. |
| Painel interativo de funil na Biblioteca | **Testado no uso real** | Com paleta personalizável, filtros, status de busca e histórico. |
| Busca em portais públicos de vagas | **Testado no uso real** | Sujeita à disponibilidade de cada portal; zero vagas é permitido quando nada atende ao filtro. |
| Geração de currículo em PDF e DOCX compatível com ATS | **Testado no uso real** | Focado em escrita natural baseada em fatos reais (sem garantia de aprovação em ATS específicos). |
| Integração e comandos via WhatsApp | **Testado no uso real** | Comandos curtos (`Aprovar`, `CV`, `Salvar`, `Apliquei`, `Descartar`, `Diagnóstico do sistema`). |
| Política de falhas e diagnóstico automático | **Disponível no fluxo** | Introduzido na `v2.4.0-beta` para evitar erros silenciosos e confirmar persistência. |
| Monitoramento somente-leitura de Gmail | **Disponível no fluxo** | Opcional; exige autorização explícita da conta Google pelo usuário. |
| Exportação completa (`export_bundle.json`) | **Em validação Beta** | Schema v1.0 definido para portabilidade dos dados do usuário. |
| Agendamento diário em plano gratuito | **Em validação Beta** | Sujeito aos limites semanais de uso e cotas da plataforma Muse. |

---

## Instalação Rápida (3 Passos no Celular)

1. **Instale o aplicativo Muse (Meta AI)** no seu celular (Android ou iOS) e entre com sua conta.
2. **Baixe o Arquivo de Configuração** gratuitamente na [página oficial do projeto](https://henriqueperesdesouza.github.io/career-os-pocket/) (download direto em 1 clique, sem cadastro).
3. **Anexe o arquivo na conversa do Muse** pelo botão `+` e envie:
   > `Leia este arquivo de configuração por completo, execute o diagnóstico inicial e inicie a instalação do meu Career-OS Pocket.`

Guia ilustrado completo, como fixar atalho da Biblioteca e solução de problemas frequentes em **[docs/INSTALLATION.md](./docs/INSTALLATION.md)**.

---

## Estrutura do Repositório

```text
career-os-pocket/
├── index.html                  # Landing page pública (HTML semântico + CSP restrita)
├── assets/
│   ├── style.css               # Design system editorial responsivo
│   ├── app.js                  # Download direto, cópia com fallback iOS e simulador ilustrativo
│   ├── config-v24.dat          # Pacote de configuração distribuído (v2.4.0-beta)
│   └── *.jpg / *.svg           # Identidade visual e fotografias da landing page
├── docs/
│   ├── ARCHITECTURE.md         # Modelo de dados, Disco-Primeiro, Precedência e Política de Falhas
│   ├── INSTALLATION.md         # Guia passo a passo no celular + Troubleshooting
│   ├── SECURITY.md             # Defesa em profundidade, LGPD, Anti-Golpe e limites da plataforma
│   └── CASE_STUDY.md           # Estudo de caso de produto e decisões de engenharia
├── .github/workflows/pages.yml # Deploy automatizado no GitHub Pages (apenas assets públicos)
├── CHANGELOG.md                # Histórico formal de versões
├── LICENSE                     # Licença MIT
└── README.md                   # Este documento
```

> **Nota de publicação:** o workflow do GitHub Actions publica exclusivamente `index.html`, `.nojekyll` e `assets/` no GitHub Pages. A pasta `docs/` e o `CHANGELOG.md` ficam organizados no repositório como documentação técnica e portfólio.

---

## Aviso Legal e Independência

O **Career-OS Pocket** é um projeto independente, gratuito e comunitário, em versão **Beta**. **Não é um produto oficial da Meta**, nem é desenvolvido, mantido ou endossado pela Meta Platforms, Inc.

- A configuração orienta recursos de plataformas de terceiros (como o Muse, WhatsApp e, opcionalmente, Google), cujas condições de disponibilidade, privacidade, cotas e funcionamento são definidas exclusivamente por seus respectivos fornecedores.
- Conteúdos, buscas e documentos gerados por inteligência artificial podem conter imprecisões, vagas desatualizadas ou interpretações parciais. **Confira sempre os dados da vaga, os requisitos e o conteúdo final do currículo antes de se candidatar.**

---

## Licença

Distribuído sob a licença **MIT**. Consulte [LICENSE](./LICENSE) para mais detalhes.
