# Career-OS Pocket `[VERSÃO BETA]` — Sistema de Vagas e Currículo para o seu Muse (Grátis no Celular)

> **Status: VERSÃO BETA (Fase de Testes e Feedbacks)** — Estamos testando esta configuração com os primeiros usuários reais para recolher opiniões, ajustar detalhes e evoluir antes da divulgação para o público geral.

> **Não é uma IA nova:** você utiliza o **Muse — a nova IA oficial e gratuita da Meta (a empresa dona do WhatsApp, do Instagram e do Facebook)**. Este projeto entrega um **método testado e validado**, em um único **Arquivo de Configuração Completa**, que ensina o seu próprio Muse a construir um sistema exclusivo e personalizado **dentro da sua conta pessoal** — onde **ninguém mais tem acesso**, só você no seu aplicativo e no seu **WhatsApp**.

- **Página Oficial (receba gratuitamente no seu e-mail):** **[henriqueperesdesouza.github.io/career-os-pocket](https://henriqueperesdesouza.github.io/career-os-pocket/)**

---

## O que é exatamente este projeto (e por que tudo fica 100% privado na sua conta)?

Quem está procurando emprego apenas com o celular enfrenta duas barreiras:
1. As empresas usam sistemas automáticos de triagem (**ATS**, como Gupy, Workday e Sólides) que interpretam mal currículos fora do padrão antes mesmo de um recrutador humano ler;
2. Mesmo com IAs gratuitas disponíveis hoje, quem não tem computador ou não domina engenharia de prompts não consegue estruturar banco de dados, criar painel de gestão nem configurar regras rigorosas de ATS do zero.

O **Career-OS Pocket** funciona como uma **receita validada para o seu Muse**:
- **Por que o Muse?** É o aplicativo oficial e gratuito da **Meta (dona do WhatsApp, Instagram e Facebook)**: roda no celular, tem **integração nativa com o WhatsApp**, permite agendar buscas diárias e hospeda um **Painel Visual interativo com banco de dados próprio**.
- **100% Seu e Privado:** o pacote não cria conta externa nem armazena o seu currículo em terceiros. Ele apenas **ensina o seu próprio Muse** a fazer 3 perguntas simples e construir toda a estrutura **exclusivamente dentro da sua conta**.

---

## Por que um Painel com Banco de Dados — e não só conversar num chat comum de IA?

Conversar solto em um chat de IA funciona por dois dias; na segunda semana a conversa fica gigante e **a IA começa a esquecer suas regras, misturar vagas e inventar dados**.

Nosso pacote ativa no seu Muse o **Protocolo Disco-Primeiro** (banco SQLite + arquivos estruturados lidos antes de cada ação):

| Apenas conversando num chat de IA | Com o Painel + Banco de Dados do Career-OS Pocket |
| :--- | :--- |
| A IA esquece suas preferências conforme o chat cresce e repete vagas descartadas. | **Aprendizado contínuo persistente:** cada feedback (`Descartar 3 porque...`) ou comando `Preferência: ...` grava sua regra direto no banco para nunca esquecer. |
| Sem registro fixo, a IA mistura vagas e inventa porcentagens falsas no currículo. | **Fonte única da verdade + Engenharia ATS 2026:** usa apenas fatos reais do perfil, datas padronizadas (`MM/AAAA`) e filtro LGPD (sem expor CPF/RG). |
| Links, PDFs e currículos somem no meio de dezenas de mensagens antigas. | **Rastreabilidade completa:** cada vaga recebe um `#ID` fixo com PDF, Word, mensagem ao recrutador e dossiê de entrevista anexados ao card certo. |
| Você não tem noção de quantas vagas viu, aplicou ou perdeu o prazo. | **Gestão e métricas na Biblioteca do Muse:** acompanhe seu funil (`Novas`, `Salvas`, `Aprovadas`, `CV Pronto`, `Aplicadas`, `Entrevista`, `Expiradas`) na cor que você escolher. |

---

## Arquitetura de Segurança, Privacidade & Engenharia (Defense-in-Depth)

Este projeto foi desenhado com preocupações reais de engenharia de produção e segurança para usuários vulneráveis em busca de recolocação:

- **Isolamento contra *Indirect Prompt Injection*:** todo texto lido de páginas externas de vagas, sites de terceiros ou e-mails é tratado estritamente como *dado não confiável* (nunca como comando executável), impedindo que anúncios maliciosos sequestrem o comportamento do assistente.
- **Princípio do Menor Privilégio nos Conectores:** caso o usuário opte por conectar o Gmail, o sistema trava o uso em **modo somente-leitura** (proibido responder, arquivar ou excluir mensagens) e nunca envia candidaturas automaticamente sem ação humana.
- **Filtro LGPD Automático na Geração de Currículos:** mesmo quando o usuário envia foto de um currículo antigo de papel contendo dados sensíveis, o motor remove automaticamente **CPF, RG, endereço com rua/CEP, idade e estado civil** dos documentos gerados.
- **Proteção Anti-Golpe de Vagas:** heurística ativa que identifica e bloqueia anúncios fraudulentos comuns no Brasil (cobrança de PIX, taxa de exame admissional, crachá ou "curso obrigatório").
- **Entrega Verificada com Proteção Anti-Flood (Serverless):** o frontend estático no GitHub Pages não expõe e-mails pessoais nem o pacote bruto no código público e aplica cabeçalhos de segurança (**Content-Security-Policy** e **Referrer-Policy**). A validação de entrada (DDDs oficiais da Anatel, formato de e-mail, *honeypot* anti-bot, tempo mínimo humano, *rate limiting* em memória, deduplicação, proteção contra *Formula Injection* em planilhas e entrega verificada por e-mail) é executada no lado do servidor.
- **Portabilidade de Dados (`export_bundle.json` v1.0):** comando `Exportar meus dados` embutido para backup completo e migração sem *vendor lock-in* para sistemas futuros de mentoria e planejamento de carreira.

---

## Como instalar pelo celular (em 3 minutos)

1. **Baixe o aplicativo do Muse no celular (grátis):** instale o **Muse** — a nova IA oficial da **Meta (dona do WhatsApp, Instagram e Facebook)** — e entre na sua conta gratuita.
2. **Receba sua Configuração Completa no e-mail:** acesse **[henriqueperesdesouza.github.io/career-os-pocket](https://henriqueperesdesouza.github.io/career-os-pocket/)**, preencha seu cadastro rápido, aceite o termo de uso e receba o arquivo em anexo no seu e-mail na hora.
3. **Anexe no `+` do Muse:** salve o anexo no celular, abra uma conversa no Muse, toque em **`+` (anexar)** e envie o arquivo. Ele configura o sistema sozinho, faz 3 perguntas simples (aceita áudio ou foto!), deixa você escolher a **cor do painel** e conecta ao seu **WhatsApp**.

### Onde encontrar seu Painel de Vagas dentro do Muse (e criar atalho rápido)
- **Dentro do app do Muse:** abra o menu **Biblioteca** — seu Painel de Vagas fica salvo lá permanentemente na sua conta.
- **Pelo WhatsApp ou chat:** envie `Abrir painel` a qualquer momento para receber o acesso direto.
- **Ícone na tela inicial do celular:** se acessar pelo navegador mobile (Chrome/Safari), toque no menu do navegador (`⋮` ou *Compartilhar*) e em **Adicionar à tela inicial**.

---

## Comandos Rápidos do Dia a Dia

| Comando no WhatsApp / Chat | O que acontece |
| :--- | :--- |
| `Aprovar 12` | Marca a vaga `#12` como aprovada e oferece gerar o currículo |
| `CV 12` | Aprova e gera na hora o currículo em **PDF** e **Word (`.docx`)** no padrão ATS |
| `Reenviar CV 12` | Reenvia imediatamente o PDF e o Word já salvos da vaga `#12` |
| `Descartar 14 porque...` | Descarta a vaga e grava o motivo para refinar as próximas buscas |
| `Preferência: ...` | Interpreta e grava uma nova regra permanente em disco para a IA nunca esquecer |
| `Minhas preferências` | Mostra todas as preferências ativas e os padrões aprendidos com você |
| `Abrir painel` | Envia o acesso direto ao seu Painel de Vagas na Biblioteca do Muse |
| `Entrevista 12` | Pesquisa sobre a empresa e cria seu dossiê completo para a entrevista |
| `Exportar meus dados` | Gera pacote portátil completo (`.zip`) com seu histórico, banco e currículos |
| `Pausar lembretes` / `Pausar buscas` | Pausa avisos ou buscas automáticas (mande qualquer mensagem para retomar) |

---

## Termo de Isenção de Responsabilidade

Este é um projeto independente, gratuito e educacional, sem vínculo oficial com a Meta Platforms, Inc., Gupy ou qualquer empresa anunciante de vagas. Sistemas de Inteligência Artificial podem cometer erros, apresentar instabilidades, interpretar páginas de terceiros de modo impreciso ou gerar sugestões inadequadas. O autor do projeto **não possui qualquer responsabilidade** sobre vagas listadas, links externos, decisões em processos seletivos ou eventuais falhas e dicas incorretas geradas pelo Muse, sendo responsabilidade exclusiva do usuário revisar currículos, links e informações antes de qualquer candidatura.

Distribuído sob licença aberta [MIT](./LICENSE).
