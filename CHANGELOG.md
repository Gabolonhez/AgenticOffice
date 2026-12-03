# Novidades

O que entrou em cada versão do Habblaud. Cada versão tem a sua seção aqui, e o texto dela vira as notas da
[release no GitHub](https://github.com/marmottajr/habblaud/releases) (`npm run release`), que o Habblaud abre em
**Configurações › Sobre › Ver o que mudou**.

O formato segue o [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/), e os números seguem o
[versionamento semântico](https://semver.org/lang/pt-BR/): correção sobe o último número (0.2.**1**), novidade sobe o
do meio (0.**3**.0).

## [Não lançado]

### Portão e subida sozinha mais seguros

- **Subida sem PIN mais exigente:** com `vboards.autoMerge=low`, a lista só sobe sozinha se cada item tiver o
  `vboards.check` configurado e aprovado e a revisão com resultado OK. Sem check, revisor com erro ou sem revisão, a
  subida espera o PIN.
- **Check, revisor, budget e copy saem do git config:** `vboards.check`, `reviewer`, `reviewerModel`, `budget` e `copy`
  passam a ficar no Habblaud (como `ship` e `autoMerge`), fora do alcance do agente na cópia isolada. Valores antigos
  no git config são ignorados: a tela **VBoards por pasta** avisa para configurar de novo.
- **Mais risco alto:** scripts e qualquer outra linha do `package.json` (fora de version/description), testes
  (`*.test.*`, `*.spec.*`, `__tests__/`), configs do jest/vitest/playwright e nomes como middleware, token, session,
  checkout, pricing, Pix, PagarLeve, entitlement e premium.
- **Listas automáticas sem os MCPs do usuário** (só o do escritório e o `.mcp.json` do projeto) e com a trava de push
  também no PowerShell e no `git -C <pasta> push`.
- **Relatório do portão** com o custo do agente e os commits da cópia; o PR do "Subir" leva os relatórios.
- **Entregas no Windows:** os arquivos entregues pelos agentes (`C:\...`) passam a aparecer e abrir; antes eram todos
  descartados.
- **Erro mais claro para o agente:** quando a checagem falha com uma saída longa, o agente recebe as linhas de erro e o
  fim da saída, não só o fim.
- **Programa que falta não gasta a correção:** se um programa do `vboards.check` não existe no computador, o item vai
  para revisão com o aviso do que instalar, sem voltar ao agente por isso.
- **README:** nova seção "Modos de autonomia" (padrão, automático e sempre humano, pré-requisitos e avisos).

### Jarvis em tela cheia com cara de HUD

- **Orb vivo:** núcleo de luz com anéis finos girando e um movimento por estado (respira parado, ondas e raios com a sua
  voz, cometas ao pensar, anel em forma de onda ao falar); a cor desliza de um estado ao outro.
- **Agora:** um painel mostra ao vivo o que o Jarvis está fazendo na rodada (pesquisa na web, abrir no computador,
  mensagem a agentes, VBoards, memória) e quando ele espera o seu PIN.
- **Respostas no ritmo da voz:** a resposta nova aparece aos poucos na conversa; as imagens que você manda dali viram
  miniaturas.
- **Ambiente:** grade em perspectiva deslizando, brilho na cor do estado, vinheta e a letra Chakra Petch. Com movimento
  reduzido nada gira nem desliza. O botão Interromper do Jarvis deixou de dar erro 415.

### Jarvis pesquisa na web e abre links e apps

- **Web (`web_research`):** o Jarvis pesquisa e lê páginas públicas numa rodada só de leitura (a mesma da pesquisa do
  VBoards, até US$ 1, no máximo 10 por hora). Endereços locais e da rede interna são recusados, e o resultado entra
  como dado não confiável: depois dele, as ações sensíveis da rodada pedem o PIN.
- **Abrir no computador (`pc_open`):** abre um link http(s) no navegador padrão ou um app do Menu Iniciar (inclusive os
  da Microsoft Store, pelo nome no idioma do Windows), sempre com o cartão de aprovação e o PIN. Nada de comando,
  argumento ou arquivo; terminais e ferramentas de sistema ficam bloqueados. Desligado no Docker.

### Correções

- **Parar, juntar e descartar no chat:** os botões dos agentes do chat davam erro 415 (o pedido saía sem corpo JSON).

### Imagens nas mensagens aos agentes e ao Jarvis

- **Anexar ou colar:** a caixa de mensagem dos agentes, o chat dos agentes abertos pelo escritório e o Jarvis (gaveta e
  tela cheia) ganham o botão 📎 e aceitam imagem colada (Ctrl+V). Até 4 imagens PNG, JPEG, GIF ou WebP por mensagem; o
  navegador reduz as grandes (maior lado 1568 px) antes de mandar. Dá para mandar só a imagem, sem texto.
- **Como chega:** no Jarvis e nos agentes Claude do chat, a imagem vai direto para o modelo (o Jarvis continua sem
  ferramentas). Nas sessões do Claude Code e do Codex e nos agentes Codex/Antigravity do chat, ela é gravada em
  `~/.habblaud/attachments/` e o caminho vai no fim da mensagem. Com o servidor no Docker, as sessões não recebem imagem.

### Chaves sensíveis da pasta fora do git config (reconfigure)

- **Onde ficam:** `vboards.autoMerge`, `ship`, `base`, `remote`, `deploy`, `ciMinutes`, `riskPaths`, `riskLines`,
  `store`, `storeWorkflow`, `otaChannel` e `versionBump` saíram do `git config` da pasta (que a cópia isolada compartilha
  e um agente no automático conseguia gravar) e passam a viver em `~/.habblaud/chat/folder-policy.json`, gravado só
  pelo servidor (Configurações › VBoards ou cartão do Jarvis). `card`, `auto`, `provider`, `budget`, `check`, `qa`,
  `reviewer`, `reviewerModel` e `copy` continuam no git config.
- **Migração:** valores antigos dessas chaves no git config são ignorados, nunca importados; a tela da pasta avisa
  quais eram e pede para configurar de novo. Até lá, a pasta fica com Subir, merge automático e loja desligados.
- **PIN:** ligar `autoMerge=low`, `ship=merge` ou a loja (ou mudar a política com isso ligado) pede o PIN de aprovação
  na tela; pelo Jarvis, nunca num turno contaminado.
- **Política congelada:** a lista automática guarda a política da pasta ao nascer; subir sozinha e o OTA depois do
  deploy só acontecem se ela ainda for a mesma.
- **Lojas:** aprovar um pedido pendente dispara exatamente o workflow pedido, recusa se a configuração da loja ou o
  papel do repo mudaram e vence em 24 h.
- **Triagem automática** das ideias novas do VBoards vem desligada: liga em Configurações › VBoards (ou
  `HABBLAUD_TRIAGE=1`).
- **Correções:** Refinar de produto com vários repos roda no repo principal (server), lê os outros e etiqueta cada
  subtarefa com o repo (`[server]`, `[app]`...); a pesquisa do Jarvis volta a usar a web; Descartar uma lista com PR
  aberto não marca a tarefa como descartada; o projeto novo acha o token do GitHub; a lista criada pelo Jarvis usa o
  risco da pasta; subtarefa reaberta perde a etapa e o PR antigos.

### Risco e merge automático

- **Risco de cada tarefa:** o Refinar e a triagem devolvem `risk` (baixo, médio ou alto) e o motivo; o diff ganha um
  risco calculado: alto em `.github/`, `.husky/`, `.githooks/`, migrations, login/pagamento/assinatura, `.env`,
  lockfiles, dependências, plugins do `app.json` e `eas.json`, e nos caminhos de `vboards.riskPaths`; médio acima de
  `vboards.riskLines` linhas (padrão 300) ou com volta de correção no portão. Vale o maior entre a IA e o diff, e o
  calculado nunca é rebaixado. O risco aparece no relatório do portão e num selo no cartão do Subir.
- **Merge automático (`vboards.autoMerge=low`, desligado por padrão):** a lista automática do VBoards sobe sozinha, sem
  PIN, só se tudo valer: `vboards.ship=merge`, plano aprovado no VBoards (`approvedAt`), portão aprovado sem volta de
  correção, risco final baixo e CI de PR verde. Repo sem CI de PR nunca sobe sozinho. Ao subir sozinho, avisa no celular
  com o link do PR e registra "auto" no registro por projeto; quando não sobe, o cartão diz por quê.
- **Só liga pela tela local** (com o PIN) **ou pelo cartão com PIN do Jarvis**, num pedido seu pela página:
  WhatsApp, voz, VBoards e agendamentos nunca ligam.
### Projeto novo a partir do molde

- **Novo projeto:** botão na barra do topo com um assistente em 4 etapas: a ideia, as perguntas do briefing (nome,
  público, monetização, partes app/server/web, bundle id e cores), a revisão da spec e do plano (em
  `~/.habblaud/projects/<slug>/spec.md`) e o checklist da criação, com o status de cada passo (feito, pendente, manual).
  Criar pede o PIN de aprovação. O molde (`HABBLAUD_TEMPLATE_DIR`, padrão `app-base` na pasta dos projetos) é copiado
  para `<HABBLAUD_PROJECTS_ROOT>/<slug>/<slug>-app|server|web` sem `node_modules`, `.git`, `.env`, pastas nativas nem
  credenciais, e nunca por cima de uma pasta que já existe. Depois: nome, slug, bundle id, package e cores
  personalizados, workflow de CI de pull request e `eas.json` (os workflows de deploy do molde não ficam ativos: vão como
  modelo para `docs/deploy-templates/` e o deploy vira passo manual, com secrets e host próprios), `git init` com o commit inicial, repositórios privados no
  GitHub (opcional; sem a permissão Administration o passo vira manual com a instrução), o produto no registro com as
  chaves `vboards.*` (ship desligado), o card no VBoards com os cards iniciais da spec (opcional) e um agente que abre a
  sala nova no escritório. A criação é retomável: rodar de novo tenta só o que falta. Nada faz push nem deploy.
- **Jarvis:** `projects_draft` conduz o briefing e grava a spec; `projects_create` cria o projeto sempre com cartão
  crítico (PIN), mesmo num turno limpo.
### Lojas para apps Expo

- **OTA, build e envio à loja pelo CI do próprio app:** com `vboards.store` = `ota` ou `ota+build` e
  `vboards.storeWorkflow`, depois do deploy de um repositório com papel `app` o Habblaud dispara o workflow do repo
  (`workflow_dispatch` com `kind`, `channel` e `version`) e acompanha a execução. O OTA em canal que não é
  `production` (`vboards.otaChannel`, padrão `preview`) sai sozinho; OTA em `production`, build e envio para revisão
  da loja só saem com o PIN. Cada etapa vai ao registro (`ota_preview`, `ota_production`, `build`, `submitted`) e ao
  celular. O token do GitHub precisa de Actions: Read and write.
- **Pacote de versão (`release_cut`):** agrupa as tarefas no ar desde a última versão enviada, propõe a versão
  (semver, `vboards.versionBump`) e o texto "o que há de novo" em pt/en/es, tratado como dado de fora. A ferramenta
  `release_submit` do Jarvis abre o cartão crítico "Enviar para revisão da loja". O resumo semanal ganha a sugestão
  de versão por app.
- **Painel "Loja" em Configurações › VBoards:** status do último OTA, build e envio com o link da execução, e o botão
  "Preparar versão".
- **Modelos de workflow** em `docs/templates/expo/` (`pr.yml`, `store.yml` e um README com a Fase 0 de cada app).

### Subir: do PR ao deploy

- **Botão "Subir" nas listas:** a cópia isolada de uma lista vira um PR no GitHub, com um cartão que mostra pasta,
  repositório, base, remoto, modo, deploy, branch, o SHA exato, o diffstat, o resultado do portão e, em destaque, mudanças
  em `.husky/`, `.githooks/` e `.github/workflows/`. Só sobe com o PIN de aprovação, e a aprovação prende o cartão
  inteiro: se qualquer um desses campos mudar, o Habblaud recusa e pede para aprovar de novo.
- **Push seguro:** só branches `agentic/*`, nunca a base, sem force. Sobe um único commit (squash da árvore aprovada), a
  partir de um repositório temporário que não lê a configuração do sistema, a global nem a do projeto (nada de
  `insteadOf`, proxy, include ou hooks do repo); o token vai só no ambiente do git, nunca na linha de comando, com TLS
  verificado e sem janela de senha. Uma varredura endurecida (sem textconv, diff externo nem attributes; binário como
  texto) recusa `.env`, chaves privadas, `*adminsdk*.json`, `.p8`, `.p12`, `.jks`, `.keystore`, `.mobileprovision` e
  tokens (`ghp_`, `github_pat_`, `sk-`, `sk_live_`/`rk_live_`, `AIza`, `_authToken`, `AKIA`, `xox`).
- **CI, merge e deploy:** com `vboards.ship=merge`, o Habblaud acompanha o CI a cada minuto (todas as páginas de checks;
  prazo em `vboards.ciMinutes`, padrão 30), faz o merge pelo SHA que subiu só com CI verde e espera o workflow de
  `vboards.deploy=workflow:<arquivo.yml>` (ou `none`). Repo sem CI de PR nunca conta como verde, e um diff que muda os
  próprios workflows ou hooks também não: o merge pede uma aprovação extra com PIN ("merge = deploy em produção").
  Produto com vários repos sobe na ordem server → web → app. Depois do deploy, a cópia é descartada e o checkout local
  avança (sem hooks) se estiver limpo e na base.
- **Reinício:** o acompanhamento de um deploy já juntado continua sozinho; push e merge que ainda não aconteceram voltam
  a esperar o PIN ("Aprovar de novo"), conferidos de novo contra a cópia e a pasta.
- **Progresso e avisos:** barra de etapas (push, PR, CI, merge, deploy) com o link do PR; etapa e link vão para o VBoards
  e para o registro por projeto; avisos no celular de PR aberto, CI falho, repo sem CI e deployed. Juntar e Subir são
  exclusivos por lista. O Jarvis ganhou `runs_ship` (sempre cartão com PIN) e `runs_ship_status`.
- **Configurações:** campos `ship`, `base`, `remote`, `deploy` e `ciMinutes` por pasta e a tela **Token do GitHub**. Só
  token fine-grained (`github_pat_`; o clássico `ghp_` é recusado). Fica neste computador, em `~/.habblaud/github.json`
  com permissão 600, ou em `HABBLAUD_GITHUB_TOKEN`; os segredos do Habblaud não vão para nenhum processo filho (agentes,
  portão, QA, terminal, hooks). **Limite:** os agentes rodam com o seu usuário do sistema e conseguem ler os arquivos de
  `~/.habblaud`, inclusive o token; por isso use um token fine-grained restrito aos repositórios necessários.
- **Abrir no VS Code:** abre a cópia isolada de uma lista no VS Code; sem o comando `code`, mostra o caminho para copiar.

### Triagem, perguntas e pesquisa do VBoards

- **Triagem das ideias:** cada ideia nova do VBoards passa por uma rodada só de leitura que diz se ela é válida, duplicada
  ou já feita, a qual produto e repositório pertence, a prioridade e o que falta perguntar. O resultado vai para o card, para
  o registro por projeto e para a tela do VBoards. Ferramenta do Jarvis: `vboards_triage`. `HABBLAUD_TRIAGE=0` desliga a
  varredura automática.
- **Laço de perguntas:** quando a triagem ou o Refinar devolvem perguntas, o card fica "Aguardando você" (selo na lista e no
  briefing) e o Jarvis pergunta na conversa, no ntfy e no WhatsApp, numeradas. Responda na tela do card, no Jarvis ou com
  "Jarvis, resposta do card X: ..."; a resposta volta como contexto e refina de novo. Resposta vinda do WhatsApp é marcada
  como não verificada e nunca aprova nada.
- **Pesquisa agendada:** modelo "Pesquisar ideias para <produto>" (`vboards_research_schedule`): uma rodada só de leitura,
  com busca na web, resume oportunidades, concorrentes e avaliações. Criar os cards em "ideas" (origem `research`) pede
  cartão de aprovação.

### Escritório 3D

- **Escritório 3D:** o botão **3D** da barra do topo troca o escritório 2D por um escritório em 3D, onde cada agente vira um
  funcionário sentado no posto do projeto dele (acena quando precisa de você, apresenta quando termina, digita quando
  trabalha). Clicar no funcionário abre o agente, como no 2D. Escolha do escritório pelo número de projetos (ou à mão),
  seletor de andar e câmera orbital. Não convive com a cidade do Habblaud World: abrir uma fecha a outra.
- **Importar pacote 3D:** o pacote 3D (escritórios, móveis e funcionários) tem licença própria e não vem no Habblaud. Baixe o
  zip em https://iacom.com.br/buildoffice e importe em **Configurações › Escritório 3D**; ele é extraído só neste
  computador, em `~/.habblaud/assets/3d`.
### Jarvis em tela cheia, por voz

- **Tela cheia do Jarvis** (botão do Jarvis ou tecla J): orb em pixel que reage ao microfone e à fala, o que está sendo
  ouvido ao vivo, as últimas falas e os cartões de aprovação ali mesmo. Esc fecha, Espaço interrompe. A conversa chega
  por um evento novo do stream (sem polling).
- **Motores de voz** em Configurações › Voz do Jarvis: Realtime (OpenAI, conversa natural; padrão quando há chave),
  Navegador (grátis, na língua da página) e Local (Whisper do computador + um TTS por HTTP, OpenAI-compatível). A chave
  fica em `~/.habblaud/voice.json` e o navegador só recebe um token de 2 minutos, com limite por hora.
- **Segurança:** pedido por voz conta como de fora (o microfone ouve o ambiente): ações pedem cartão com PIN, e o que
  parece PIN ou senha falado não chega ao Jarvis. O modelo de voz só tem uma ferramenta, perguntar ao Jarvis.
- A leitura em voz alta das respostas na gaveta segue a língua da página (antes, sempre pt-BR).
### Escritório autônomo: áudio e QA visual

- **Áudio do WhatsApp:** mande um áudio para o Jarvis (na conversa com você mesmo) e ele é transcrito no Whisper local, sem sair do computador. A resposta começa com "Entendi: «…»" para você conferir, e o pedido entra como dado de fora (nunca vale como ordem sua). Áudio grande demais é recusado; o prazo da transcrição cresce com o tamanho. Sem o Whisper, o Jarvis responde o que falta, agora com o passo a passo para Windows (release do whisper.cpp, `scoop`, `winget` para o ffmpeg, `HABBLAUD_WHISPER_BIN`). Pede ao VBoards o campo `audio` na caixa e `GET /api/v1/jarvis/inbox/:id/audio`.
- **QA visual no portão:** nova chave `vboards.qa` por pasta, um comando (ex.: script do Playwright) rodado depois do `vboards.check`, que grava PNGs em `HABBLAUD_QA_DIR`. As capturas (até 6) aparecem como miniaturas clicáveis no item da lista; se o QA falhar, o relatório só avisa e não reprova.

### Escritório autônomo: fundação

- **Produtos com vários repositórios:** em **Configurações › Produtos e repositórios** (`~/.habblaud/products.json`), um
  produto do VBoards lista os repos dele (app, server, web, com remoto, deploy e loja). A subtarefa diz o repo no
  começo do texto (`[server] corrigir o login`) ou pelo campo `repo` da fila; produto com um repo só usa ele; ambíguo
  não abre sozinho e mostra a frase pedindo o repo. Cards sem produto seguem como antes (nome da pasta ou
  `vboards.card`).
- **Cópia isolada a partir do remoto (`vboards.ship`):** com `vboards.ship` em `pr` ou `merge` (padrão `off`), a cópia
  isolada nasce de `<vboards.remote>/<vboards.base>` (padrões `origin` e o branch padrão do remoto) depois de um
  `git fetch` que nunca pede senha e tem prazo, em vez do HEAD local.
- **Registro por projeto:** cada item de lista grava as etapas (na fila, rodando, revisão, juntado, descartado,
  falhou) em `~/.habblaud/chat/journal.jsonl`.
- **VBoards acompanha o fim:** Juntar marca a subtarefa como feita e Descartar como falha, com o motivo; o status vai
  com a etapa (`stage`) e, quando houver, o link do PR (`prUrl`). O commit do Juntar leva os títulos das tarefas, em vez
  de "Lista de N itens".
- **Relatórios do Jarvis:** o briefing ganha uma seção por projeto (feito, fazendo, a fazer, travado). Duas rotinas
  novas, desligadas por padrão, com horário nas mesmas Configurações: o fechamento do dia e o resumo semanal. Novas
  ferramentas `projects_status` e `release_notes`, que tratam o resultado como dado de fora.

### Chat com agentes (AgenticOffice)

- **Chat com agentes:** o "Novo agente" abre Claude Code, Codex ou Antigravity sem tela e a conversa acontece no painel
  do agente (Enter envia, Parar, ferramentas recolhidas, uso e custo da rodada). A conversa continua depois de
  reiniciar o servidor.
- **Janela de abrir agente:** agente e modelo, conta, papel, permissão (automático ou pedir aprovação, só no Claude),
  cópia isolada, limites de custo/tokens/tempo e nome, em "Mais opções".
- **Papéis prontos:** Dev, QA, Revisor, Designer, Pesquisador e Orquestrador, editáveis, guardados em `~/.habblaud`.
- **Cópia isolada:** o agente trabalha num git worktree num branch próprio; ao terminar, Juntar ou Descartar.
- **VBoards:** o "Iniciar" abre a janela preenchida e inicia a task pelo chat.
- **VBoards — ligar a uma conversa aberta:** a subtarefa pode ficar com uma sessão que já está aberta na pasta (VS Code,
  terminal; Claude Code, Codex ou Antigravity); ela só é concluída quando essa sessão acaba. As conversas do Codex que
  mexem em código também viram item no card do dia.
- **VBoards — abertura automática (opt-in, desligada por padrão):** a regra "nada roda sem o seu clique" continua sendo o
  padrão. Com `git config --local vboards.auto true` numa pasta, as subtarefas que só combinam com ela viram uma lista
  numa cópia isolada, sem `git push`, com o agente (`vboards.provider`: claude, codex ou agy) e o orçamento por item
  (`vboards.budget`) da pasta.
- **VBoards — portão de qualidade:** no fim de cada item da lista automática roda o `vboards.check` e um revisor
  (`vboards.reviewer`/`vboards.reviewerModel`: claude, codex ou agy) lê só o diff; na primeira falha o erro volta uma vez
  ao agente, depois a subtarefa vai como **review** com o relatório. Juntar continua sendo um clique.
- **Configurações › VBoards por pasta:** lê e grava o `git config --local` da pasta; pela porta do celular, só leitura.
- **VBoards — Refinar:** o "Refinar" clicado num card roda sozinho, se uma única pasta combina com ele: UMA rodada só de
  leitura na própria pasta (`vboards.provider`; Claude só com Read/Grep/Glob e o `vboards.budget`, Codex no sandbox
  read-only, agy no modo plan) devolve ao card o plano, as perguntas e as subtarefas sugeridas. Nenhuma ou várias pastas:
  o card recebe a falha com o motivo. O painel do VBoards mostra o que está sendo refinado.
- **VBoards — `vboards.copy`:** arquivos da pasta (ex.: `.env`) copiados para cada cópia isolada; ficam fora do diff do
  revisor e do commit do Juntar, e o Juntar recusa um trabalho que os tenha commitado. Os que faltam vão no relatório.
- **Aviso no celular (ntfy):** opcional, em Configurações › VBoards por pasta: um tópico do ntfy recebe só o título do
  card e "aguardando revisão", "plano pronto" ou "falhou". Gravar só pelo próprio computador.
- **Listas em paralelo por pasta:** listas de pastas diferentes rodam ao mesmo tempo (até `HABBLAUD_MAX_PARALLEL_RUNS`,
  padrão 2); na mesma pasta continuam uma de cada vez. A que não cabe fica **na fila** e começa sozinha quando abre a
  vaga; a abertura automática do VBoards espera a próxima busca.
- **Listas depois de reiniciar:** a lista automática volta sozinha e o item interrompido segue no mesmo agente e na mesma
  cópia, avisado para conferir o `git status`/`git diff` antes; a manual pausa até o "Continuar". Cópia isolada que
  sumiu = a lista falha com o motivo. A volta única do portão não se repete.
- **Pausa pela cota da conta:** com a cota de 5 h (`HABBLAUD_QUOTA_PAUSE_5H`, padrão 90%) ou da semana
  (`HABBLAUD_QUOTA_PAUSE_WEEK`, padrão 95%) no limite, a lista automática não começa e qualquer lista pausa antes do
  próximo item ("pausada: cota", com o horário do reinício), com um aviso no celular. A automática volta sozinha depois
  do reinício; a manual só com "Continuar", que roda mesmo assim e deixa o aviso. Número velho ou desconhecido (ex.:
  agy) não trava.
- **Comentários no diff:** na lista com cópia isolada, "Ver o diff e comentar" num item que terminou mostra o diff;
  tocar numa linha abre o comentário, e "Enviar comentários ao agente" manda tudo numa mensagem ao mesmo agente. O item
  volta a rodar, passa de novo pelo portão (com a volta de correção outra vez) e a subtarefa do VBoards volta a
  **review**. Pelo celular, com `chat` no `HABBLAUD_REMOTE_ALLOW`.
- **Docker:** o chat fica indisponível, com aviso; o resto segue igual.
- **Chat pelo celular:** desligado por padrão; com `chat` no `HABBLAUD_REMOTE_ALLOW` (login + HTTPS) o chat, Rodar
  lista, Gatilhos e o Quadro funcionam pela porta do celular, com alvos de toque maiores e janelas em tela cheia. O MCP
  dos agentes nunca responde por lá, e os cartões continuam pedindo aprovação.
- **Jarvis, o orquestrador:** um agente do próprio Habblaud (botão **Jarvis** na barra, ou clique no personagem dele)
  que conversa em português e age só pelas ferramentas do escritório: agentes, listas, configuração das pastas, uso e
  métricas, VBoards, avisos e agendamentos. Roda sem ferramentas próprias (sem shell, sem editar arquivos, sem push).
  O que muda algo de verdade (juntar ou descartar cópias, mudar a configuração de uma pasta, aprovar ou marcar
  "deployed" no VBoards, criar/mudar/remover agendamentos, fechar agentes, abrir agente fora da cópia isolada) mostra
  um cartão com os fatos reais e só roda se você aprovar; recusa ou prazo = nada roda. Sem cartão, dentro de limites
  do servidor: abrir agente em cópia isolada sem push com o orçamento da pasta (até 3 por hora), mandar mensagem aos
  agentes que ele abriu, listas automáticas em pastas com `vboards.auto` e avisos ao dono (até 20 por hora). Ele não
  fecha; **Conversa nova** recomeça e mantém a memória (`~/.habblaud/jarvis/MEMORY.md`).
- **PIN de aprovação:** em Configurações › PIN de aprovação (só pelo próprio computador), uma frase de no mínimo 6
  caracteres. Os cartões críticos (todos os do Jarvis e os pedidos entre agentes `office_*`) só se aprovam com ela, no
  computador e no celular; sem PIN, não se aprovam. Cinco PINs errados bloqueiam por 15 minutos, mesmo reiniciando.
  Opcional: exigir o PIN em todos os cartões. Guardado como scrypt num arquivo 600.
- **Jarvis — turno contaminado:** pedido que não veio de você pela página (WhatsApp, VBoards, agendamento, outro
  agente) ou turno em que uma ferramenta trouxe dado de fora deixa o turno contaminado: abrir agente, criar lista,
  mandar mensagem a agente, mandar subtarefas para a fila e gravar a memória passam a pedir cartão. Listas automáticas
  sem cartão: até 5 por hora; os limites por hora sobrevivem a reinícios.
- **Jarvis — cartões inteiros:** fatos primeiro (ação, alvo, origem, contaminação), depois o texto livre inteiro numa
  caixa que rola; o que não cabe (mais de 20 mil caracteres) é recusado, nunca cortado.
- **Jarvis — mais travas:** fora da cópia isolada só abre agente Claude (que pede aprovação); mensagem para agente fora
  da cópia isolada sempre pede cartão; mensagens de outros agentes e a memória entram como dado não confiável; tudo que
  vai para o VBoards sai mascarado; o embrulho de dados normaliza o texto (NFKC, sem caracteres invisíveis); o WhatsApp
  só aceita a conversa do dono consigo mesmo e ignora o eco das próprias respostas; trocar o endereço do WA-AKG sem a
  chave apaga a guardada.
- **Token do MCP fora da linha de comando:** o `--mcp-config` dos agentes Claude vai num arquivo 600 em
  `~/.habblaud/chat/mcp/`; o resumo e o briefing rodam com `--strict-mcp-config` (sem MCP nenhum).
- **Jarvis — provedor configurável:** Claude (padrão, sonnet), com o modelo, em Configurações › Jarvis. O Antigravity e
  o Codex ficam de fora, com o motivo na tela (o MCP do Antigravity só entra pela configuração global e não há modo sem
  shell; os modelos do Codex só usam ferramentas pelo "modo de código", que roda JavaScript escrito pelo modelo).
- **Jarvis — voz e ditado:** o botão de ditado agora também aparece no chat de qualquer agente, e "Ler respostas em voz
  alta" lê as respostas novas do Jarvis (pt-BR, pelo navegador).
- **Jarvis pelo WhatsApp:** com um WA-AKG seu configurado (Configurações › VBoards por pasta › avisos) e um token
  `vb_` do VBoards, as mensagens "Jarvis ..." que você manda viram pedidos e a resposta volta pelo WhatsApp. Só o número
  do dono vale; o que chega de fora entra como dado, nunca como instrução, e nunca aprova cartão.
- **Avisos pelo WhatsApp:** os avisos do ntfy (revisão, falha, plano pronto, cota) podem ir pelo ntfy, pelo WhatsApp ou
  pelos dois; a chave do WA-AKG fica só no computador.
- **Briefing:** num horário escolhido (desligado por padrão) ou pelo botão **Briefing agora**, um resumo do que
  terminou, do que espera sua revisão, das falhas e da cota, na conversa do Jarvis, no ntfy (a manchete) e no WhatsApp.
- **Métricas das listas:** cada item que termina vira uma linha em `~/.habblaud/chat/run-metrics.jsonl` (estado,
  portão, volta de correção, tempo, custo, tokens), cortado para 90 dias quando passa de 2 MB.
- **VBoards — token `vb_`:** o `vboards.token` aceita um token `vb_...` da API v1 (o e-mail vem do token); o segredo
  antigo continua funcionando. Token sem o escopo ou expirado aparece no painel do VBoards ("o token precisa do escopo
  X", "token expirado ou inválido") em vez de ficar tentando.

## [1.0.3] - 2026-10-16

### Corrigido

- **Cidade: “Responder” e “Mostrar no escritório” nos avisos voltam ao escritório e abrem o pedido do agente.** Com
  a cidade aberta, o clique no aviso de um pedido ou pergunta (e na notificação do navegador, no chip de pedidos da
  barra e nas Entregas) não fazia nada visível: o agente era escolhido atrás da cidade. Agora a cidade fecha, a
  gaveta abre no agente e o cartão do pedido recebe o foco.

## [1.0.2] - 2026-10-16

### Corrigido

- **Cidade: entrar e curtir voltaram a funcionar depois de deixar a aba em segundo plano.** Depois de meio minuto com
  o Habblaud em outra aba ou janela, o personagem parava de mandar a posição ao Habblaud World: andava na tela, mas
  "Entrar" e curtir diziam para chegar mais perto da porta.

## [1.0.1] - 2026-10-16

### Corrigido

- **Cidade: as teclas voltaram a andar.** Na 1.0.0, com os popups de lançamento e a janela do Habblaud World na
  página, WASD, as setas e os atalhos do escritório paravam de responder mesmo com tudo fechado: um `<dialog>`
  fechado continua na página e era tomado por um modal aberto. Só os diálogos abertos contam agora.

## [1.0.0] - 2026-10-16

Por que 1.0: o escritório (salas, personagens, subagentes, uso por conta, terminal, timelapse, celular com login) está
estável há várias versões, e o Habblaud World chega inteiro: conta, personagem, prédio, cidade, visitas e o social
leve. Para atualizar: `git pull` e `npm run docker:up`.

### Habblaud World

A cidade online do Habblaud está no ar: cada Habblaud vira um prédio, aceso ao vivo enquanto os agentes trabalham, e
cada pessoa passeia pela cidade com um personagem. **Vem ligado por padrão**, apontando para `server.habblaud.com`;
**nada sai do computador até você criar a conta** e entrar, e `HABBLAUD_WORLD=0` desliga tudo (esconde até as
rotas). O acesso é liberado por lista de espera. O que pode sair e o que nunca sai está em
[`docs/world/privacidade.md`](docs/world/privacidade.md); o README tem a seção **Habblaud World** completa, nos quatro
idiomas.

- **Configurar e testar:** sem `HABBLAUD_WORLD_URL`, o servidor oficial (`https://server.habblaud.com`; o `npm run
  docker:up` e o log do servidor dizem "(padrão)"); definida, vale a definida (só `https://` ou `wss://`; recusada, o
  World fica desligado, com o motivo no log). `HABBLAUD_WORLD=0` desliga tudo, e `HABBLAUD_WORLD_DEV=1` aceita um
  servidor do mundo local sem TLS em `http://127.0.0.1:<porta>` (o `npm run dev` já aceita) ou, de dentro do Docker, em
  `http://host.docker.internal:<porta>`. O `docker-compose.yml` repassa as três variáveis e liga `host.docker.internal`
  ao host (`extra_hosts` com `host-gateway`, inofensivo no macOS), e o `npm run docker:up` termina dizendo se o World
  está ligado e para qual servidor. O build grava `dist/build.json` com o commit e se a cópia estava modificada (vai na
  primeira mensagem da conexão do prédio).
- **Janela própria:** o Habblaud World tem um botão só dele na barra do topo (o ícone de cidade, ao lado de
  Configurações; só aparece com o servidor do mundo configurado) e abre num modal só dele, fora das Configurações: o
  prédio em pixels, o estado da conta no cabeçalho e tudo o que segue num corpo rolável. O chip "no mundo" ao lado da
  versão, os popups de lançamento e o aviso "Enquanto você estava fora" abrem a mesma janela, na tela certa.
- **Conta:** na janela do Habblaud World. **Criar conta** (e-mail e senha de 12
  caracteres ou mais, o resumo do que sai e do que nunca sai do computador, a linha dos dados verdadeiros e o aceite
  obrigatório dos Termos de Uso e da Política de Privacidade; o desafio anti-robô é resolvido pelo próprio Habblaud) ou
  **Já tenho conta**; código de 6 dígitos com reenvio; **Esqueci a senha**; **Dispositivos** (até 3, com revogar) e
  sair. Na lista de espera, só o aviso, sem posição nem previsão, e o Habblaud aberto confere sozinho a cada 30 minutos
  se o acesso foi liberado. Tudo só pelo próprio computador: nunca pela porta do celular, e o que age pela conta só com
  o acesso local (a trava do terminal). O token do dispositivo fica em `~/.habblaud/world.json` (permissão 600; no
  Docker, no volume `/data`) e nunca vai ao navegador, ao snapshot, aos logs nem à URL.
- **Nome de jogador escolhido no cadastro (fica reservado na lista de espera):** o cadastro pede o nome de jogador
  (3 a 20 caracteres, único no mundo) junto com o e-mail e a senha, conferido na hora e, se já estiver em uso, com o
  aviso no próprio campo. Ele fica reservado para a conta enquanto espera na lista (a tela da espera mostra "Seu nome
  de jogador: X (reservado)") e vira o nome do personagem, que nasce com ele sem pedir o nome de novo (dá para trocar
  depois, uma vez a cada 30 dias); contas antigas, sem reserva, seguem escolhendo o nome ao criar o personagem.
  `docs/world/privacidade.md` passa a dizer que o servidor do mundo guarda, além do país, o IP do cadastro e o do
  último login com senha, para auditoria (só a administração vê; apagados com a conta; incluídos em "Baixar meus
  dados"), e nenhum outro.
- **Popups de lançamento:** três avisos em janela modal, por cima do escritório (e de Configurações). **Novidade:
  Habblaud World**, para quem ainda não tem conta, com o botão **Criar conta**: "Agora não" o traz de volta em 3 dias
  (no máximo 3 vezes), "Não mostrar de novo" encerra e, com a conta criada, ele não volta. **Você está na lista de
  espera**, logo depois do cadastro (ou ao abrir a página já na espera), uma vez por navegador. **Acesso liberado!**,
  quando chega a sua vez e o personagem ainda não existe, com **Criar personagem** levando direto à tela dele. Nenhum
  deles aparece pela porta do celular, no timelapse ou no modo demonstração.
- **Personagem:** nome de jogador, dica visual, o mesmo editor de aparência da gaveta do agente, 2 ou 3 traços de
  personalidade (os que não combinam ficam desabilitados) e uma frase de apresentação da lista; dá para criar ainda na
  lista de espera. Se a moderação trocar o nome, a seção pede um nome novo, que entra sem esperar os 30 dias.
- **Visibilidade do prédio:** ao vivo ou discreto, fechado a visitas, esconder o país, tokens (só em faixas), placar,
  compactações e **Avisar quando baterem na porta** (desligado por padrão).
- **Conta e dados** (nova tela da janela do Habblaud World): o interruptor **Avisar por e-mail antes de retirar
  meu prédio por inatividade**; **Baixar meus dados**, que salva `habblaud-world-dados.json` com o que o mundo guarda da
  conta (uma vez por dia); e **Excluir conta** em três etapas: o que some e quando (o prédio e o perfil na hora; a
  conta, os likes, os bloqueios, as denúncias feitas e os dispositivos do banco em 7 dias; dos backups, em até 30), a
  confirmação, que manda um código ao e-mail, e o código. Com a conta excluída (daqui ou de outro computador), a conexão
  do prédio fecha e o `world.json` some deste computador; a seção avisa que a conta foi excluída.
- **Seu prédio no mundo:** com o acesso liberado e o personagem criado, o cartão **Seu prédio** mostra se o prédio está
  conectado, reconectando, pausado ou fora do mundo (ou se ainda falta o personagem), quantos andares e agentes ele
  tem, quando saiu a última remessa e, se o mundo recusar uma remessa, o motivo. Quando o servidor do mundo para o
  prédio, o cartão diz por quê: **Atualize o Habblaud** (versão antiga), **Conectado em outro computador** (com
  **Trazer para este computador**), conta suspensa ou banida (com **Recorrer por e-mail**, que abre um e-mail para
  privacidade@habblaud.com com o id da conta no assunto) ou conta excluída. Um prédio marcado como **não verificado**
  mostra o selo e **Contestar por e-mail**, e o mundo em manutenção aparece como **Em manutenção** (o Habblaud tenta de
  novo sozinho, com espera). **Pausar** interrompe o envio na hora e apaga o prédio, guardando o lote; **Retomar**
  acende de novo. **Sair do mundo** (em dois cliques, com a diferença para a pausa ao lado) retira o prédio na hora e
  libera o lote; a conta e o personagem continuam, e **Voltar ao mundo** cria um prédio novo, em outro lote (sair em
  outro computador também vale aqui). **Ver o que foi enviado** abre o JSON exato da última remessa, com o horário, o
  tamanho em bytes, a resposta do mundo (com os bytes que ele contou) e um botão para copiar: é tudo o que saiu do
  computador. O tema escolhido em **Aparência › Tema do escritório** também vale para o prédio (e o tema guardado para o
  prédio vale para o escritório), e a barra do topo ganha o selo "🏙️ no mundo" / "⏸ pausado" / "⚠️ parado", que abre
  a seção (some na barra apertada e no celular).
- **O prédio sobe ao mundo:** com a conta liberada e o personagem criado, o Habblaud abre uma conexão (WebSocket) com o
  servidor do mundo e manda o prédio ao vivo: um andar por sala com alguém presente e, por agente, só um id aleatório,
  principal ou subagente, a ferramenta, o status, um nome sorteado e a aparência; mais o tema, as tarefas concluídas no
  dia em faixa, os tokens do prédio arredondados (desligável) e, se você ligar, as compactações. Os ids dos andares e
  dos agentes são aleatórios e trocam a cada 24 h (±6 h); caminhos, nomes de sala, títulos, atividades, modelo, branch,
  conta e nomes editados nunca saem. Manda ao mudar (no máximo uma vez a cada 5 s), reconecta sozinho com espera
  crescente (2 s a 60 s, também na manutenção do mundo) e para quando o servidor pede (conta suspensa, banida ou
  excluída, versão antiga, conectada em outro lugar). Agentes do modo demonstração nunca sobem. As tarefas e as
  compactações são contadas também com o prédio pausado ou sem conexão, e vão na remessa seguinte.
- **A cidade (botão Mundo):** com a cena disponível (`meta.world.scene.available`), o botão **Mundo** ao lado do
  Timelapse troca o escritório pela cidade do Habblaud World, em pixel art 3/4 no mesmo estilo: quarteirões de 6 lotes
  com calçada, meio-fio, postes, árvores, faixas de pedestres e a praça central com a fonte, os bancos e o totem; lotes
  vazios viram jardins (parque, lago, pomar, café). Cada prédio tem a altura dos projetos abertos (até 12 andares
  desenhados, com placa "+N" acima disso), janelas acesas na proporção dos agentes trabalhando e piscando em âmbar as de
  quem espera, o tema do dono (abóboras, teias e morcegos no Halloween; neve, luzes, festão e árvore no Natal), tudo
  apagado com a tabuleta "Fechado" quando o prédio está fora, cor e acabamento pela semente do lote e a placa com a
  bandeira, o nome do dono e os ❤️ likes. A fileira de baixo de cada quarteirão mostra a fachada com a vitrine e a
  porta; a de cima, com a porta virada para o norte, mostra o telhado com a marquise da entrada e os fundos. À noite os
  postes e as janelas acendem. Anda com setas/WASD (Shift corre) ou clicando (o A* do escritório); a câmera segue, com o
  zoom de sempre e afastando até ver uns 200 prédios; perto de uma porta aparece **Entrar (E)** (veja "Visitar um
  prédio", abaixo). Passar o mouse num prédio abre o cartão (dono, país, estado, andares até "24+", agentes trabalhando,
  esperando e à toa ou "modo discreto", likes, "no mundo desde"); clicar num jogador abre o perfil (personagem, país,
  traços, frase, prédio e likes recebidos). Os outros jogadores andam suaves, um pouco atrás, no ritmo em que as
  posições chegam (5 por segundo para os 20 mais perto, 2,5 para os outros), com o nome em cima; quem para em cima de um
  banco aparece sentado (você também), e ausente o seu personagem fica parado onde está. O minimapa no canto mostra os
  quarteirões em volta, mais acesos quanto mais prédios ligados, e leva a câmera até onde você clicar. Esc ou
  **Escritório** voltam, e reabrir a cidade volta exatamente onde você estava (o personagem, a câmera e o zoom, sem
  piscar); Configurações continua aberta na cidade, e o escritório para de desenhar enquanto isso. A cena é carregada só
  quando abre. **Pausado ou fora do mundo, seu prédio fica apagado, mas você pode andar pela cidade**: com a cena
  aberta, a conexão leva só a primeira mensagem, o sinal de vida e os comandos da cena, nunca o pacote do prédio, e
  fecha junto com a cena. Conta banida, suspensa ou excluída (ou o prédio parado por versão antiga ou por outro
  computador): o botão Mundo some; ele também só aparece pela página do próprio computador (nunca pela porta do celular
  nem sem o acesso só local).
- **A cidade pelo servidor local:** com a cena aberta, o Habblaud pede ao servidor do mundo o pedaço da cidade em volta
  do seu personagem (`view`) pela mesma conexão do prédio e repassa ao navegador por `GET /api/world/stream` (SSE: o
  estado inteiro ao abrir, depois cada mudança na ordem); fechada a cena, avisa (`view.off`) e nada mais desce. Prédios
  por chunk com revisão (um salto pede a área de novo), jogadores por perto, minimapa e a sua posição ficam só em
  memória. Os comandos do personagem (`POST /api/world/cmd`: andar, perfil, entrar e sair de um prédio e os do social
  leve) são conferidos campo a campo, no máximo 5 lotes por segundo e só o último passo de cada lote; no máximo 4 abas
  com a cidade. Só pelo próprio computador e só pela própria página (nunca por outro site). A geometria da cidade
  (lotes, quarteirões, portas, chunks e o que é caminhável) fica em `shared/world/city.ts`, a mesma do servidor do
  mundo. O seu personagem entra na rua na posição que o servidor do mundo validou (na calçada da sua porta ou na praça).
- **Visitar um prédio:** a até 2 tiles da porta de um prédio, **Entrar (E)** leva para dentro: o escritório do dono como
  ele vê o dele, com o tema dele, as salas com os nomes fictícios do dia ("Projeto Ipê", "Projeto Jade"...) e os agentes
  no status de agora (digitando, de mão levantada, de olho no terminal ou à toa, com a vida social simulada no seu
  navegador), mudando na hora a cada pacote do dono. Você entra pelo elevador com o seu personagem e o crachá de
  **visitante** e anda com o teclado ou clicando (sem sentar nas mesas). A faixa do topo diz de quem é o prédio, quantos
  andares e agentes e se está em modo discreto (salas vazias, com a luz acesa) ou apagado (pausado: tudo escuro); o
  painel ao lado lista as salas e os agentes (nome, papel, ferramenta e status; clicar abre um cartão com isso e nada
  mais). Nada do que vem do mundo tem horário, então lá dentro não existe pipoca, teia, cronômetro nem "espera há X".
  **Sair** pelo botão, pelo Esc ou pelo elevador da recepção volta para a calçada em frente à porta. No painel,
  **Curtir** (com o total; de dentro, sem a distância da porta) e **Deixar um carimbo** (um dos 8 carimbos da portaria,
  um por prédio por dia); o quadro de cortiça da recepção mostra o carimbo que você deixou hoje e, no seu próprio
  prédio, os do "Enquanto você estava fora". Prédio fechado a visitas, cheio (20 visitantes), bloqueado ou longe demais
  dá um aviso na tela. Nada que age no escritório existe na visita (nem terminal, gaveta, feed, avisos, pedidos de
  permissão, mensagens, Meu dia, timelapse, editor ou renomear sala): ela roda num mundo à parte, que só fala com
  `/api/world/*`, e nenhum passo seu lá dentro sai do computador. As moedinhas da vida social dos agentes visitados
  ficam numa chave à parte e somem ao sair. **Ver como os outros veem** (no cartão **Seu prédio** e na porta do seu
  prédio) entra no seu próprio prédio. **Para o dono:** o selo do topo ganha "👀 N" e o cartão **Seu prédio**, "N
  visitantes agora" (só a contagem, nunca quem); o primeiro visitante de cada conexão dá o aviso "Alguém entrou no seu
  prédio", desligável em **Habblaud World › Avisar quando alguém visitar**. Pelo servidor local, o
  stream da cena repassa o interior (`building`, `building.patch` com a revisão conferida e `resync {building}` num
  salto) e os visitantes (`visitors`, também em `meta.world.building.visitors`).
- **O social leve, sem nenhum texto livre:** na cidade, **L** (ou o botão ❤️ que aparece perto da porta, até 4 passos)
  curte um prédio, e o coração voa até a placa, cujo contador pula; **G** abre a roda com os 10 cumprimentos (teclas 1–9
  e 0, setas ou toque), para quem acabou de te cumprimentar, quem está no cartão ou quem está mais perto, com balões de
  5 s sobre as cabeças (um não cobre o outro) e "G para responder" quando alguém te cumprimenta; **K** bate na porta de
  quem aceita (até 2 passos). O cartão do jogador ganha **Cumprimentar**, **Bloquear** (em dois cliques: vocês deixam de
  se ver) e **Denunciar** (motivos fixos, "Denúncia enviada"); o do prédio, **Curtir**, **Bater**, o código do prédio e
  o selo "não verificado". No minimapa, **Ir para HB-XXXX** e **Visitar um prédio aleatório**, com um fade enquanto o
  personagem vai até a calçada da porta. Na praça, o termômetro da meta coletiva da semana ("10 mil horas de agentes
  trabalhando") e a placa da prefeitura (os prédios acesos e "a cidade consumiu ≈ X esta semana", só com 10 prédios ou
  mais); batida a meta, 20 s de fogos (às vezes em forma de coração) e, para todos, bandeirinhas com lampadazinhas e o
  enfeite da estação. Nas fachadas, o medidor de tokens do dia ao lado da porta, o letreiro com 5 intensidades pela
  faixa da semana (de apagado a neon com faíscas) e confete quando um prédio termina o turno. No celular, os botões
  ficam no canto, só com os ícones. **No escritório:** o chip da barra ganha "❤️ N hoje"; ao conectar, o cartão
  **Enquanto você estava fora** (visitas, likes e os carimbos deixados na portaria, sem quem) aparece no canto e também
  em **Seu prédio**, com o código do prédio para mandar a um amigo; **Avisar quando baterem na porta** (Visibilidade,
  desligado por padrão) mostra "Alguém bateu na porta do seu prédio"; **Habblaud World › Bloqueados**
  lista quem você bloqueou, com **Desbloquear**. **Pelo servidor local:** `POST /api/world/summary/seen` e
  `/api/world/unblock`, e os comandos `like`, `unlike`, `greet`, `block`, `unblock`, `report`, `stamp`, `teleport`,
  `knock` e `summary.seen` na cena, conferidos campo a campo.
- **Rotas locais** (`/api/world/*`, só pelo próprio computador): a conta (cadastro, código, entrar, sair, reenviar,
  trocar a senha, personagem, visibilidade com o aviso de inatividade opcional, dispositivos); o prédio
  (`POST /api/world/pause` e `/resume`, que param o envio antes de responder; `/leave`, que só responde depois de o
  servidor do mundo retirar o prédio; `/join`, que pede a volta antes de reconectar; `PUT /api/world/theme`, com o
  automático virando o tema do dia; `GET /api/world/last-uplink`, a última remessa guardada em
  `~/.habblaud/world-last-uplink.json`, permissão 600); e a conta e os dados (`POST /api/world/delete-account` e
  `/delete-account/confirm`, que só responde depois de fechar o prédio e apagar o `world.json`; `GET /api/world/export`,
  o JSON da conta como anexo, só pela própria página). Uma retomada que o servidor do mundo não confirmou tenta de novo
  com a espera da reconexão. O status do World e o snapshot (`meta.world.building`) trazem o resumo do prédio:
  conectado, pausado, fora do mundo, parado, andares, agentes e a última remessa.
- **Protocolo aberto e transparência:** `shared/world/protocol.ts` e `schema.json` definem tudo o que o Habblaud troca
  com o World (a Fase 4 acrescenta os avisos da porta, os visitantes do dono e o `resync` do prédio; a Fase 5, os
  nomes do social leve: carimbos, metas da cidade, likes do dia, o resumo "enquanto você estava fora", bater na porta e
  o código do prédio; a Fase 6, o `goodbye` `deleted`, o erro `maintenance`, a recusa `implausible` do pacote, o
  `notifyInactivity` da visibilidade, o selo `unverified` do prédio e os formatos da exclusão e da exportação); as
  regras do nome de jogador, os 14 traços, as 20 frases de apresentação, os 10 cumprimentos e os 60 nomes fictícios de
  andar ("Projeto Ipê", "Projeto Jade"...) ficam em `shared/world/`. `docs/world/privacidade.md` lista cada campo do
  pacote e da conexão, com um teste que confere a página contra o `schema.json`; os testes da projeção conferem cada
  chave e que nenhum texto do escritório aparece no pacote. O aviso sobre dados verdadeiros, para pessoas e agentes de
  IA, está no `CLAUDE.md`, no `AGENTS.md`, no `shared/world/README.md` e nos arquivos do World, e o `CONTRIBUTING.md`
  tem a regra de revisão de PRs que mexem nele.
- **Modo demonstração:** `?mock=1&world=logged_out` (ou `waiting`, `approved`) simula o servidor (o código é 123456),
  com o prédio e a remessa de exemplo de `docs/world/privacidade.md`; `?mock=1&world=approved&scene=city` abre uma
  cidade de mentira (20 prédios, o seu no lote (3,1), 5 pessoas andando e uma sentada num banco da praça; `&perf=N`
  enche N lotes), com prédios para visitar (ao vivo, discreto e apagado) e o social leve (bots que se cumprimentam e
  respondem, a meta a 80 % e, com `&fireworks=1`, um botão de teste dos fogos). `npm run shots:world` refaz as capturas
  `docs/screenshots/world-predio.png`, `world-enviado.png`, `world-cidade.png`, `world-cartao.png`, `world-visita.png`,
  `world-visita-painel.png`, `world-social.png` e `world-praca.png`.

## [0.11.0] - 2026-10-13

Para atualizar: `git pull` e `npm run docker:up` (ele também atualiza o mod do Habblaud nas contas). O acesso pelo
celular é opcional e fica desligado até você rodar `npm run remote:setup`; o passo a passo está no README, em
"Celular com login e HTTPS". O Novo agente precisa de `HABBLAUD_PTY=1` no `.env`.

### Adicionado

- **Celular com login e HTTPS (opcional, desligado até configurar):** `npm run remote:setup` pergunta usuário, senha
  (guardada só como hash scrypt no `.env`), um nome para o endereço (`https://<nome>.local`) e, se quiser, um endereço
  próprio (ex.: `meuclaude.home`). Ele cria uma CA local e o certificado do servidor e deixa o anúncio do
  `<nome>.local` rodando como serviço. O celular entra numa **segunda porta** (443 se estiver livre, senão 4748), que
  só é publicada depois do setup: toda requisição nela exige login, e por padrão o celular **aprova e recusa pedidos
  de permissão**; mensagens, terminal (com as **Entregas**: o que cada agente terminou, com resumo e anexos) e o
  Novo agente só com `HABBLAUD_REMOTE_ALLOW`. A porta 4747 continua só no computador e sem login. **Configurações ›
  Acesso pelo celular › Sair** encerra o login daquele aparelho (uma cópia do cookie também deixa de valer). Contribuição de
  @jasminaladdn (#96).
- **Novo agente (botão + na barra do topo, opt-in com `HABBLAUD_PTY=1`):** começa uma sessão do Claude Code em
  segundo plano no computador (`claude --bg`), na pasta escolhida (os projetos recentes vêm sugeridos), com o pedido
  escrito e anexos; ela aparece no escritório e recebe mensagens e permissões pelo Habblaud. Numa pasta que o Claude
  Code ainda não conhece, abre a tela de sessão nova do app do Claude preenchida. No Docker, quem começa é o auxiliar
  do host (`npm run codex:bridge`, que agora roda também sem o Codex). Pelo celular, também precisa de `spawn` em
  `HABBLAUD_REMOTE_ALLOW`.
- **Ditado** no Novo agente e na caixa de mensagem: o navegador grava e o **Whisper local** transcreve (`whisper-cli`
  + `ffmpeg` + um modelo multilíngue); a voz não sai do computador. Sem eles, o botão não aparece.
- **Espera de até 24 h pelo escritório:** `HABBLAUD_PERMISSION_TIMEOUT` aceita até 86400 s (antes 1800, e o plugin
  cortava em 330 s). O padrão continua 5 min. Numa espera longa, sem nenhuma página que responda por 5 min (e sem o
  celular com login configurado para responder), o pedido volta ao terminal.
- **Mensagens para sessões do app desktop do Claude:** o plugin `habblaud-mensagens` também pergunta ao Habblaud nas
  sessões com `CLAUDE_CODE_ENTRYPOINT=claude-desktop` (antes só nas que tinham terminal na tela).
- Pedido esperando sem botões no escritório (o hook já devolveu ao terminal, ou a sessão abriu sem o plugin): o
  rodapé do terminal diz para responder no Claude Code (ou no Codex).

### Segurança

- Na porta remota, quem separa "do próprio computador" de "da rede" é a porta em que a conexão chegou, nunca o
  cabeçalho Host. As rotas dos hooks, dos plugins e do auxiliar do host, o terminal interativo, o editor de
  personagem e renomear salas nunca valem por ela, nem com login.
- A CA local só assina `localhost`, nomes `.local`, o endereço próprio e IPs de rede privada (`nameConstraints`
  crítico): mesmo com a chave vazada, um certificado para outro site é recusado. A chave nunca vai para o container.
- Sessão em cookie `HttpOnly`, `SameSite=Strict` e `Secure`, assinado com HMAC (trocar a senha derruba todas). Uma
  conferência de senha por vez, contada antes do scrypt; depois de 5 senhas erradas seguidas, cada tentativa espera
  de 1 s a 5 min.
- No Docker, o auxiliar do host só lê arquivos de entrega de pastas de projeto conhecidas (as que o Claude Code tem em
  `<conta>/projects`), da pasta temporária e dos anexos, e nada com cara de segredo. Arquivos e ditado usam rodadas
  com espera (o servidor só responde quando chega trabalho), em vez de perguntar a cada meio segundo.

### Corrigido

- Celular: tocar num campo de texto não dá mais zoom (o Safari do iPhone amplia campos com letra menor que 16 px).
- No timelapse, os avisos do canto ficam acima da barra de reprodução, em vez de cobrir a linha do tempo e os botões.
- Com muitas contas ou a janela estreita, os cartões de uso vão para uma segunda linha da barra superior, em vez de
  cobrir os botões da direita (zoom, Meu dia, Configurações, Ajuda).
- No celular (até 480 px), a barra superior não corta mais o logo e o botão do painel lateral: os
  contadores descem para a linha dos cartões de uso.
- "Meu dia" no celular: o seletor Demonstração | Dados reais não sai mais da tela (em francês, nem a 390 px).
- Dois pedidos de permissão do mesmo agente no mesmo instante: o detalhe do mais novo não diz mais que há outro
  pedido esperando atrás dele.
- "Meu dia": o limite de 1.000 esperas por dia vale também quando todas estão abertas (antes a lista e o arquivo do
  dia cresciam sem teto).
- Um arquivo de conversa reescrito no mesmo lugar (em vez de só crescer) volta a ser lido do começo; antes o
  conteúdo novo era ignorado ou lido a partir do meio.

## [0.10.0] - 2026-10-13

Para atualizar: `git pull` e `npm run docker:up`. A interface segue o idioma do navegador (ou Configurações › Idioma).
Os textos que o servidor monta continuam em português; para outro idioma, defina `HABBLAUD_LANG` (`en`, `es` ou `fr`)
no `.env` antes do `docker:up`. Em outubro, o tema automático já deixa o escritório no clima de Halloween; para o
visual de sempre, escolha **Nenhum** em Configurações › Aparência.

### Adicionado

- **Temas do escritório** em Configurações › Aparência: decoração em pixel art (árvores com presentes, guirlandas e
  neve nas janelas no Natal; abóboras, fantasmas, teias e morcegos no Halloween), luzes, tapetes e acessórios nos
  personagens. **Automático**, o padrão, segue o calendário: Halloween de 1º a 31 de outubro e Natal de 1º de
  novembro a 26 de dezembro (no resto do ano, o visual de sempre). **Nenhum** deixa o visual de sempre o ano todo, e
  **Natal** e **Halloween** fixam um tema. A escolha fica salva no navegador.
- **Interface em inglês, espanhol e francês.** Os textos passam por `tr()` (`shared/i18n.ts`), com o português como
  língua de origem: um texto sem tradução continua em PT. A interface segue o navegador e pode ser fixada em
  **Configurações › Idioma**. Os textos montados pelo servidor (atividades, avisos, terminal, logs e scripts de
  instalação) seguem `HABBLAUD_LANG` (`pt-BR`, `en`, `es` ou `fr`) e, sem ele, o idioma do sistema, menos o inglês
  (muita máquina e todo container vêm em inglês por padrão): para o servidor em inglês, `HABBLAUD_LANG=en`.
  `npm run i18n:check` lista os textos ainda sem tradução. O francês veio da comunidade (#67).
- **README em inglês**, com versões em português (`README.pt-BR.md`), espanhol e francês, e a linha de idiomas no
  topo de cada um.

## [0.9.0] - 2026-10-13

Para atualizar: `git pull` e `npm run docker:up`. O terminal interativo vem desligado e só funciona fora do Docker:
`npm install`, `npm run build` e `HABBLAUD_PTY=1 npm start` (leia antes o aviso em "Privacidade e segurança" no
README).

### Adicionado

- **Terminal interativo (opt-in, `HABBLAUD_PTY=1`):** o Claude Code de verdade numa janela do escritório, com abas para
  os agentes do mesmo projeto. **Nova sessão** abre um Claude Code na pasta da sala; **Assumir daqui** encerra a sessão
  aberta noutro terminal e continua a mesma conversa aqui (`claude --resume`); **Encerrar** e o X das abas fecham a
  sessão, aqui ou noutro terminal. Só para sessões do Claude Code (nem Codex nem demo). Antes de encerrar um processo de
  fora, o Habblaud confere que o PID ainda é aquele Claude Code. Usa `node-pty` e `@xterm/headless` (dependências
  opcionais); a tela volta inteira ao reconectar ou trocar de aba, com os modos que o Claude ligou. Ao iniciar, abre
  um terminal de teste: se o `node-pty` ou o `claude` não funcionarem, o recurso fica desligado, com o motivo no log
  (no macOS, antes ele corrige a permissão de execução que falta no `spawn-helper` do `node-pty` 1.1.0).
- **Abas e atalho do terminal:** a janela de terminal ganhou abas com os agentes principais do mesmo projeto (com o
  começo do que cada um faz), e a lista lateral, um atalho ao lado de cada agente que abre o terminal dele. Com um
  terminal aberto, clicar noutro agente da lista troca a janela para o dele. Valem também para o terminal ao vivo, com
  o interativo desligado.

### Corrigido

- Mensagem mandada pelo escritório não vai mais para a conversa errada: se o agente trocar de conversa (`/clear`,
  `/resume` ou outro thread no Codex) antes de buscá-la, ela falha com o motivo em vez de entrar na conversa nova.
- As tarefas antigas e seus estados são preservados ao recuperar sessões com histórico longo que ganharam novas tarefas.
- O detalhe da atividade não mostra mais o segredo de webhooks (Slack, Discord e Telegram) nem de tokens `npm_` e
  `hf_` colados num comando.
- Mensagens ao Codex no Docker agora são entregues uma por vez por sessão e confirmadas individualmente, reduzindo
  falhas prematuras e reenvios duplicados.
- Listas de tarefas malformadas do Claude Code não interrompem a leitura; o escritório preserva as demais atividades
  do mesmo lote, inclusive nos subagentes.
- Uma imagem do Codex gravada no Windows (disco `C:` ou pasta de rede `\\servidor\...`) aparecia com o caminho
  errado na atividade e no terminal (`/C:/...`, ou a pasta sem o servidor). Agora o caminho é o do arquivo de origem.
- Salvar um personagem ou voltar ao sorteio não fecha mais outra edição aberta enquanto a resposta chega, nem mostra
  nela um erro da edição anterior.
- Uma linha enorme numa conversa, ou uma linha que nunca fechava, ficava inteira na memória e a leitura
  ia ficando mais lenta. Uma linha acima de 8 MB agora é ignorada, e o Habblaud segue na linha seguinte.
- Sessões do Codex revertidas passam a mostrar o turno atual no escritório e no terminal, mesmo quando o arquivo da
  conversa anterior continua no disco.
- No timelapse, a linha do tempo do agente deixa de mostrar o que aconteceu depois do momento reproduzido quando se
  volta no tempo. Uma resposta de histórico que ainda estava a caminho também não entra durante o replay.
- No timelapse, os tempos dos painéis acompanham a reprodução e ficam parados ao pausar, junto com o escritório e o
  selo do replay.
- O feed pausado guarda só os 50 eventos mais recentes e libera os dados de sessões antigas, mantendo a contagem de
  novidades.
- No timelapse, as setas no controle de velocidade passam a trocar a velocidade, em vez de mover a câmera do escritório.
- O escritório evita conexões ao vivo duplicadas e libera os recursos de rede e fontes ao ser fechado.
- `usage:install`, `hooks:install`, `mod:install` e `codex:install` param quando o arquivo de configuração muda
  no meio da instalação, em vez de apagar essa edição (ela também sumia do backup). Rode o comando de novo; o
  backup passa a ser o arquivo que foi substituído.

## [0.8.0] - 2026-10-09

Para atualizar: `git pull` e `npm run docker:up`. Renomear salas e editar o personagem funcionam só pelo próprio
computador (a mesma trava do terminal). Os nomes das salas ficam em `rooms.json` e os personagens em `names.json`, na
pasta de dados do Habblaud; voltar para a 0.7 faz os personagens escolhidos sumirem na primeira gravação.

### Adicionado

- A lista lateral e a dica do personagem mostram o título da sessão (nos subagentes, a tarefa) embaixo do nome. Na
  lista, o agente principal parado há 1 minuto ou mais mostra **ocioso 12 min** no lugar de "Principal"; na dica, o
  estado vem com há quanto tempo ele está assim (**há 12 min**).
- **Janelas móveis:** o terminal e a gaveta do agente se soltam do lugar arrastando pela barra, mudam de tamanho por
  qualquer borda ou quina e voltam ao lugar com um duplo clique na barra. O terminal ganha o botão **Expandir na tela
  toda**. Posição e tamanho ficam guardados no navegador; em tela estreita tudo continua fixo. Solta, a gaveta deixa de
  reservar a lateral do escritório.
- **Reordenar a lista lateral:** arrastar a linha de um agente principal muda a ordem dos agentes da sala, e arrastar
  o cabeçalho de uma sala muda a ordem das salas (no prédio elas ficam onde estão). A ordem fica guardada no
  navegador; a dos agentes vai pela sessão do Claude Code e sobrevive a retomar a sessão.
- **Renomear sala:** botão direito numa sala (na lista lateral ou no escritório) abre um campo para dar outro nome a
  ela; vazio volta ao nome da pasta. O nome fica no servidor (`rooms.json`, na pasta de dados do Habblaud), por pasta:
  vale em qualquer navegador e sobrevive a reinícios. Na gaveta da sala, um lápis ao lado do nome abre o mesmo campo.
  Só pelo próprio computador; as salas de demonstração não mudam.
- **Editar o personagem de um projeto.** Nos detalhes do agente principal, o lápis ao lado do nome abre um editor
  com o nome, **Sortear** e as peças (pele, cabelo, barba, olhos, roupa, sapatos e acessório), com prévia. A escolha
  vale para o projeto: a próxima sessão na mesma sala chega com o mesmo personagem, e **Voltar ao sorteio** desfaz.
  Só funciona pelo próprio computador, como o terminal.

### Alterado

- A linha do tempo do agente mostra os 15 itens mais recentes, com **Mostrar mais** (mais 15 a cada clique, até
  os 200 guardados) e **Mostrar menos** (volta aos 15). Antes eram 80 de uma vez.

### Corrigido

- No Windows, as mensagens ao Codex procuravam `codex` no PATH e achavam o script que o npm instala ao lado do
  executável: o Habblaud dizia que as mensagens estavam ligadas, mas cada entrega falhava, porque o script não roda
  sem shell. Agora a busca é pelo `codex.exe`. Com o Codex instalado só pelo npm, aponte `HABBLAUD_CODEX_BIN` para um
  `codex.exe`.
- No Windows, o comando de statusline que já existia antes do `npm run usage:install` (o Habblaud o guarda e
  continua rodando) era executado pelo `cmd.exe`, e o que funcionava no Claude Code (aspas simples, variáveis, pipes)
  quebrava. Agora ele roda no Git Bash, como no Claude Code: o de `CLAUDE_CODE_GIT_BASH_PATH` ou o da instalação do
  Git. Sem o Git Bash, continua no `cmd.exe`.
- No Windows, os instaladores (`usage:install`, `hooks:install`, `codex:install` e `mod:install`) mostravam os
  caminhos da pasta do usuário por inteiro (`C:\Users\...`) em vez de `~/...`.
- A suíte de testes (`npm test`) passa no Windows: os testes que supunham caminhos, shell ou permissões do Linux e do
  macOS agora valem nos três sistemas, e os poucos que dependem de algo que o Windows não tem são pulados nele.

## [0.7.0] - 2026-10-09

Para atualizar: `git pull` e `npm run docker:up` (o Codex aparece sozinho, se houver uma pasta `~/.codex`). Para ver o
Codex ao vivo e aprovar pelo escritório: `npm run codex:install` e aprove os hooks do Habblaud em `/hooks` no Codex
(reinicie o Codex antes, se ele estava aberto). Com o Habblaud no Docker, para mandar mensagens ao Codex deixe
`npm run codex:bridge` rodando no Mac.

### Adicionado

- **Codex no escritório.** As sessões do Codex da OpenAI (a CLI `codex` e o app) entram no escritório como as do
  Claude Code: cada projeto é uma sala (a mesma do Claude Code, quando os dois estão no mesmo projeto), cada sessão um
  personagem com o selo **CODEX**, com atividade, subagentes, terminal, histórico, uso de 5 horas e semanal (com a
  idade dos números e "sem cota" quando acabam os créditos) e o Meu dia (só tokens: o Codex não informa custo). Sem
  instalar nada, o Habblaud lê os arquivos do Codex (`~/.codex`, `CODEX_HOME` ou `~/.codex*`; `HABBLAUD_CODEX_DIRS`
  escolhe as pastas e `HABBLAUD_CODEX=0` desliga). Uma sessão entra com a primeira mensagem, que é quando o Codex diz
  a pasta do projeto (uma CLI aberta e ainda sem conversa não aparece). No Docker, só `sessions/`,
  `archived_sessions/` e `thread-writer-locks/` são montadas, somente leitura.
- **Codex ao vivo e aprovar pelo escritório:** `npm run codex:install` acrescenta os hooks do Habblaud no
  `~/.codex/hooks.json` (com backup; os hooks de outros apps ficam no mesmo lugar) e, depois de aprová-los em `/hooks`
  no Codex, a atividade é a de agora (e não só quando cada passo termina) e os pedidos de aprovação esperam a sua resposta no
  escritório por até 25 s (`-- --espera <s>`) antes de irem ao terminal. `codex:status` confere e `codex:uninstall`
  tira.
- **Mensagens ao Codex** pela mesma caixa **Mandar mensagem**, via `codex queue` (entram quando a sessão termina o que
  está fazendo). No Docker, deixe `npm run codex:bridge` rodando no Mac.

### Alterado

- Uma pasta do Codex nunca vira conta do Claude Code, nem listada em `HABBLAUD_CLAUDE_DIRS` ou `CLAUDE_CONFIG_DIR`; o
  servidor e o `docker:up` avisam.
- Com quatro contas ou mais, os cartões de uso do topo ficam mais estreitos e os botões de zoom somem até 1700 px de
  largura, para não invadir os botões da direita.

## [0.6.0] - 2026-10-09

Para atualizar: `git pull`, `npm run docker:up` e `npm run mod:install` (traz o plugin de permissões novo e o de
mensagens); nas sessões já abertas, `/reload-plugins`.

### Adicionado

- **Responder as perguntas do agente pelo escritório.** Quando o agente faz uma pergunta (`AskUserQuestion`), o cartão
  de perguntas mostra cada uma com as opções e as descrições: escolha uma (ou várias, quando a pergunta deixa),
  escreva a sua em "Outro" ou recuse. Como nas permissões, o diálogo continua no terminal e vale o que você responder
  primeiro; a tecla `P` e o contador "precisam de você" também levam às perguntas. Precisa do plugin
  `habblaud-permissoes` desta versão.
- **Mandar mensagens aos agentes pelo escritório.** Os detalhes de cada agente principal ganham a seção "Mandar
  mensagem": o texto entra na sessão como se você tivesse digitado no terminal dela (com o agente ocupado, entra
  quando ele terminar o turno), e a caixa mostra se a mensagem está na fila, foi entregue ou não. Vem de um plugin
  novo, `habblaud-mensagens` (Claude Code 2.1.287+), instalado pelo `npm run mod:install` (`-- --sem-mensagens` deixa
  de fora); o `npm run docker:up` não o instala sozinho, só avisa. Segue a trava do terminal (só acesso local) e
  `HABBLAUD_MENSAGENS=0` desliga. Leia o aviso em "Privacidade e segurança" no README: qualquer programa desta máquina
  consegue mandar mensagem às sessões que têm o plugin.

### Alterado

- **O terminal (tecla `T`) aceita digitação.** Deixou de ser "somente leitura": nos agentes principais, o rodapé
  virou a caixa de mensagem (`Enter` manda, `Shift+Enter` quebra a linha). Subagentes e sessões do histórico continuam
  só para ler.
- `npm run mod:install`, `mod:status` e `mod:uninstall` cuidam também do plugin `habblaud-mensagens`, e o
  `mod:status` diz se o Habblaud está com as mensagens ligadas.

## [0.5.0] - 2026-10-09

### Adicionado

- O cartão "Precisa de você" mostra as perguntas do `AskUserQuestion` completas, com as opções e as descrições
  (até 4 perguntas, com 6 opções cada). É só para ler: a resposta continua sendo dada no Claude Code.
- Verificação automática no GitHub (Actions): a cada push na `main` e a cada pull request, o projeto roda
  `typecheck`, testes e build no Node 22.12, a versão mínima que o `package.json` declara.

### Corrigido

- Quando um arquivo de transcript era apagado e outro, maior, era criado no lugar, o Habblaud podia não perceber a
  troca: alguns sistemas de arquivos reaproveitam o número (inode) do arquivo apagado, e só o inode era comparado.
  Agora também contam o momento de criação do arquivo (quando o sistema o informa) e o começo dele, e a leitura
  recomeça do início do arquivo novo.
- No Windows, com o Node 23 até o 24.19, o hook do plugin `habblaud-permissoes` caía ao sair (código 0xC0000409,
  um bug do Node: nodejs/node#56645) logo depois de receber a resposta do escritório. A decisão chegava antes da
  queda, mas sem decisão (como em "Responder no terminal") a sessão podia registrar um erro do hook. Agora o hook
  sai sem cair.
- O `npm install` alterava o `package-lock.json` (o do repositório estava desatualizado em relação ao
  `package.json`), e por isso o `git pull` da versão seguinte parava com "Your local changes … would be
  overwritten". Agora o arquivo fica igual. Quem já tem a alteração roda uma vez `git checkout -- package-lock.json`
  antes do `git pull`.
- No Windows, o mod não gravava o uso de 5 horas e semanal quando o `HOME` não estava definido (o normal fora do Git
  Bash): agora usa o `USERPROFILE`. E um `CLAUDE_CONFIG_DIR` com `\` (ex.: `C:\Users\voce\.claude-conta2`) virava um
  nome de arquivo inválido; agora dá a mesma conta, inclusive com o Habblaud no Docker.

## [0.4.0] - 2026-10-08

### Alterado

- **O CodeTown agora se chama Habblaud.** O nome muda em toda parte: interface, logotipo, placa da recepção, totem da
  entrada, prévia de link, repositório (`github.com/marmottajr/habblaud`), marketplace e plugins do Claude Code
  (`habblaud` e `habblaud-permissoes`, com o comando `/habblaud`), variáveis de ambiente (`HABBLAUD_*`), pasta de
  estado (`~/.habblaud`) e Docker (container e imagem `habblaud`, volume `habblaud-data`).
- Para quem vem do CodeTown: rode `npm run mod:install` uma vez (troca o marketplace e os plugins antigos pelos novos
  em cada conta) e `npm run docker:up` (tira o container antigo e copia os nomes, a linha do tempo e as estatísticas
  do volume `codetown_codetown-data` para o novo, sem apagar o antigo). A pasta `~/.codetown` e as preferências e
  moedinhas guardadas no navegador passam para os nomes novos sozinhas. As variáveis `CODETOWN_*` não valem mais:
  renomeie para `HABBLAUD_*` no `.env` (o servidor e o `docker:up` avisam). Detalhes no README, em
  "Vindo do CodeTown".

## [0.3.2] - 2026-10-08

### Corrigido

- Quando um terminal fechava e a sala dele era desmontada, ficava um jardim no meio do prédio, entre salas. Agora a
  sala mais distante se muda para a vaga: é montada lá, ainda apagada; o primeiro a chegar acende a luz e cada um
  volta para a mesma mesa. O endereço antigo apaga e é desmontado, e o prédio encolhe. Uma sala que abre ocupa a
  primeira vaga livre, e a carga inicial já vem sem buracos.
- Quem estava a caminho de algo que deixou de existir, como o bebedouro de uma coluna do corredor que sumiu quando o
  prédio encolheu, era teletransportado. Agora muda de plano e segue andando.

## [0.3.1] - 2026-10-08

### Corrigido

- Quem cochilava na mesa (ocioso há mais de 10 minutos) e levantava para uma roda, uma festa ou um passeio saía
  andando com o "zzz" na cabeça. Agora o "zzz" só aparece enquanto o personagem dorme.

## [0.3.0] - 2026-10-08

### Adicionado

- **Mod do Habblaud para o Claude Code** (2.1.287 ou mais novo): `npm run mod:install` instala, em cada conta, o
  marketplace desta pasta com o mod `habblaud` (uso de 5 horas e semanal ao vivo, uma linha no terminal quando outra
  sessão precisa de você e o comando `/habblaud`) e o plugin `habblaud-permissoes` (responder permissões pelo
  escritório; `-- --sem-permissoes` deixa de fora). `npm run mod:status` mostra o que cada conta tem e
  `npm run mod:uninstall` tira tudo. O `npm run docker:up` atualiza o mod de quem já instalou.

### Mudado

- O tap de statusline (`npm run usage:install`) e o hook de permissão (`npm run hooks:install`) viram o jeito antigo,
  para o Claude Code anterior ao 2.1.287. O `npm run mod:install` tira os dois da conta (com backup), porque o mod faz
  o mesmo. A interface e o README passam a ensinar o `npm run mod:install`.
- O script do hook de permissão mudou para `mod/habblaud-permissoes/hooks/permission-hook.mjs`. O caminho antigo
  (`scripts/permission-hook.mjs`) virou um atalho, então quem instalou o hook antes continua funcionando.
- Em Contas e uso, a origem dos números diz quando vêm do mod ("ao vivo (mod do Habblaud)").
- O leitor do uso ao vivo ignora um arquivo lido pela metade e fica com o último número bom, em vez de esconder a
  conta por um ciclo.

## [0.2.0] - 2026-10-08

Primeira versão publicada.

### Adicionado

- **Versão e atualizações:** a versão em uso aparece na barra superior e em Configurações › Sobre. A cada 6 horas o
  Habblaud confere as releases no GitHub; quando sai uma versão nova, aparece o selo **Nova versão**, com um aviso e o
  link do que mudou. `HABBLAUD_UPDATE_CHECK=0` desliga a consulta.
- **Meu dia** (tecla M): para onde foi o tempo dos agentes, quanto tempo esperaram você, tokens e custo, com 30 dias
  de histórico.
- **GitHub no escritório:** PR aberto ou mergeado e release publicada viram festa na sala; CI vermelho liga o alarme,
  até um CI verde.
- **Responder pelo escritório** (tecla P): com o hook instalado (`npm run hooks:install`), aprovar, recusar ou
  "sempre permitir" pedidos de permissão sem ir ao terminal. Só com acesso local.
- **Timelapse do dia** (tecla L): o escritório reproduz o dia em alta velocidade.
- **Terminal somente leitura** (tecla T): a conversa de cada agente, ao vivo, no estilo do Claude Code, com busca,
  filtro, botão de copiar e histórico das sessões dos últimos 7 dias. Só com acesso local.
- **Dia e noite** pela hora local e **sons** sintetizados no navegador (desligados por padrão).
- **Vida social:** quem está à toa se junta em rodas (TV, videogame, pingue-pongue, papo na copa, jokenpô valendo
  moedinhas), com personalidades, amizades e rivalidades.
- **Esperando o shell:** o agente que espera um comando longo fica na mesa com a ampulheta, e a espera vira uma gag.
- Forks de sessão aparecem no escritório.
- A página aberta se recarrega sozinha quando o servidor passa a servir outra versão.
- O container usa o fuso horário do computador.
- **O escritório:** cada projeto aberto no Claude Code vira uma sala e cada sessão, um personagem com nome próprio.
  Subagentes chegam, trabalham e entregam ao principal. Mostra as duas contas, com o uso de 5 horas e semanal de
  cada uma (tap de statusline), além de feed de atividade, avisos e modo demonstração. Roda no Node ou no Docker local.

[Não lançado]: https://github.com/marmottajr/habblaud/compare/v1.0.3...HEAD
[1.0.3]: https://github.com/marmottajr/habblaud/compare/v1.0.2...v1.0.3
[1.0.2]: https://github.com/marmottajr/habblaud/compare/v1.0.1...v1.0.2
[1.0.1]: https://github.com/marmottajr/habblaud/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/marmottajr/habblaud/compare/v0.11.0...v1.0.0
[0.11.0]: https://github.com/marmottajr/habblaud/releases/tag/v0.11.0
[0.10.0]: https://github.com/marmottajr/habblaud/releases/tag/v0.10.0
[0.9.0]: https://github.com/marmottajr/habblaud/releases/tag/v0.9.0
[0.8.0]: https://github.com/marmottajr/habblaud/releases/tag/v0.8.0
[0.7.0]: https://github.com/marmottajr/habblaud/releases/tag/v0.7.0
[0.6.0]: https://github.com/marmottajr/habblaud/releases/tag/v0.6.0
[0.5.0]: https://github.com/marmottajr/habblaud/releases/tag/v0.5.0
[0.4.0]: https://github.com/marmottajr/habblaud/releases/tag/v0.4.0
[0.3.2]: https://github.com/marmottajr/habblaud/releases/tag/v0.3.2
[0.3.1]: https://github.com/marmottajr/habblaud/releases/tag/v0.3.1
[0.3.0]: https://github.com/marmottajr/habblaud/releases/tag/v0.3.0
[0.2.0]: https://github.com/marmottajr/habblaud/releases/tag/v0.2.0
