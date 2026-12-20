// The home page and "change it". Same inline markup as skills.mjs.
// {{site}} and {{repo}} are filled in by the build.

export const home = {
  hero: {
    eyebrow: ['V4 COMPANY', 'nosso jeito de construir com IA'],
    title: ['A IA escreve o código.', 'Você julga.'],
    lead: 'O MarsAI é o fluxo de desenvolvimento que a V4 usa com agentes de IA: skills, agentes e gates, da ideia à produção. Primeiro o protótipo, depois a v1.',
    primary: 'Quero testar',
    secondary: 'Ver o fluxo',
    note: 'Código aberto (Apache 2.0). Funciona no Claude Code, Codex, Cursor, OpenCode e qualquer agente com skills.',
  },
  steps: {
    label: 'COMO UMA IDEIA VIRA ENTREGA',
    items: [
      ['01', 'Planejar', 'Problema, intent e grill. Você decide; o agente pergunta.'],
      ['02', 'Provar', 'Um protótipo ultra-realista, na mão de um usuário real.'],
      ['03', 'Lançar a v1', 'Hardening: a v1 construída limpa uma vez, com testes, review e PR.'],
      ['04', 'Aprender', 'Em produção, o que deu errado vira regra.'],
    ],
    link: 'Veja esse caminho se formar, etapa por etapa',
  },
  tryIt: {
    kicker: 'QUERO TESTAR',
    title: 'Cole isto no seu agente.',
    lead: 'Funciona no Claude Code, Codex, Cursor, OpenCode e qualquer agente que leia skills. Cole o pedido abaixo: o agente adiciona as skills do MarsAI ao seu projeto e faz a primeira configuração.',
    prompt: 'Configure o MarsAI, o fluxo de desenvolvimento de código aberto da V4 Company (https://github.com/{{repo}}), neste projeto.\n\nSiga as instruções em {{site}}/install.md: instale as skills com `npx skills@latest add {{repo}}` (ou copie a pasta `skills/`), explique como começar com `/using-marsai` e pergunte antes de alterar qualquer configuração global. Fale comigo em português.',
    copy: 'Copiar o pedido',
    after: [
      'Adiciona as skills do MarsAI via `npx skills@latest add {{repo}}` (ou copiando a pasta `skills/`).',
      'Funciona no Claude Code, Codex, Cursor, OpenCode, Gemini CLI e outros agentes compatíveis.',
      'Na primeira vez, a `/using-marsai` faz uma entrevista breve para adaptar o fluxo à sua stack e ao seu tracker.',
      'Depois, basta usar `/marsai-mode` para qualquer tarefa — ou chamar cada skill direto pelo menu `/`.',
    ],
    manualTitle: 'Prefere instalar à mão?',
    manual: [
      { title: 'Instalação rápida', text: 'Instala as skills para Claude Code, Codex, Cursor, OpenCode e outros agentes.', commands: ['npx skills@latest add {{repo}}'] },
      { title: 'No seu projeto', text: 'Rode `/using-marsai` uma vez para adaptar à sua stack. Depois use `/marsai-mode` no dia a dia.', commands: ['/using-marsai', '/marsai-mode <sua tarefa>'] },
    ],
    agentNote: 'É um agente lendo esta página? As instruções estão em [/install.md]({{site}}/install.md) e o índice em [/llms.txt]({{site}}/llms.txt).',
  },
  phases: {
    kicker: 'O FLUXO',
    title: 'Duas fases. Sete gates.',
    lead: 'Na primeira fase, liberdade total para descobrir se a ideia presta. Na segunda, qualidade máxima só no que provou valor. Em cada gate, uma pessoa decide se o trabalho avança.',
    cards: [
      { tag: 'Fase 1 · Planejamento', mode: 'Liberdade total', steps: ['Problema', 'Intent', 'Grill', 'Protótipo'], tone: 'plan' },
      { tag: 'Fase 2 · Hardening (v1)', mode: 'Qualidade máxima', steps: ['Spec da v1', 'Tickets', 'Build e review', 'PR', 'Lançamento'], tone: 'hard' },
    ],
    cta: 'Explorar o mapa',
  },
  why: {
    kicker: 'POR QUÊ',
    title: 'O gargalo mudou de lugar.',
    text: [
      'Escrever código ficou barato. Decidir o que construir e garantir que ficou bom continua caro.',
      'O manifesto explica por que o fluxo é assim: dez princípios, com exemplos, e o jeito de pedir trabalho a um agente.',
    ],
    cta: 'Ler o manifesto',
    principles: ['O código é do agente. O julgamento é seu.', 'Peça grande. Depois, deixe o agente trabalhar.', 'Humano nas pontas. Máquina no meio.'],
  },
  paths: {
    kicker: 'POR ONDE COMEÇAR',
    title: 'O tamanho da mudança muda o caminho.',
    items: [
      { scenario: 'bug', title: 'É bug, ajuste pequeno ou débito técnico?', text: 'Fast track: implemente direto, com checks e review.' },
      { scenario: 'feature', title: 'É uma feature?', text: 'Comece pelo problema. O protótipo ultra-realista vem antes de qualquer engenharia de produção.' },
      { scenario: 'how', title: 'Já sabe o quê e falta o como?', text: 'Sem protótipo: direto para a spec.' },
    ],
    go: 'Explorar',
  },
  open: {
    kicker: 'CÓDIGO ABERTO',
    title: 'Use no seu time. Adapte como quiser.',
    text: [
      'O MarsAI é código aberto sob licença Apache 2.0. Instale as skills direto no seu projeto, adapte às suas regras de código ou faça um fork para o seu time.',
      'Linear, Hermes e SonarQube aparecem aqui apenas como exemplos reais de como a V4 usa o fluxo — qualquer time troca pelo seu próprio tracker, CI e bot de review.',
    ],
    actions: { guide: 'Como adaptar ao seu time', issue: 'Abrir uma issue', contribute: 'Contribuir' },
  },
  origin: {
    kicker: 'DE ONDE VEIO',
    title: 'Boas ideias merecem crédito.',
    text: [
      'O fluxo parte das [skills de Matt Pocock](https://github.com/mattpocock/skills), adaptadas sob licença MIT. Mantemos os nomes para conectar este guia aos materiais dele.',
      'O repositório nasceu como uma adaptação do [Ring](https://github.com/LerianStudio/ring), da Lerian Studio, sob licença Apache 2.0.',
      'A V4 acrescenta o protótipo ultra-realista antes da v1, os gates, o trabalho entre repositórios e o review que corrige o código.',
    ],
    link: 'Conheça o trabalho do Matt',
  },
  credits: 'Feito pela V4 Company. Fluxo e skills adaptados do trabalho de Matt Pocock.',
};

export const fork = {
  eyebrow: 'como adaptar o MarsAI ao seu time',
  title: 'Como mudar',
  lead: 'O MarsAI é um conjunto aberto de skills em Markdown, sob licença Apache 2.0. Instale com `npx skills@latest add {{repo}}`, comece pela entrevista da [[using-marsai]] para conectar o fluxo à sua stack e troque o que for específico da V4 pelas ferramentas do seu time.',
  ways: {
    title: 'Onde fica cada peça',
    items: [
      ['Skills', '`skills/<nome>/SKILL.md`. Instale com `npx skills@latest add {{repo}}` ou copie para `.claude/skills/` ou `.agents/skills/` no seu projeto.'],
      ['Agentes', '`agents/` traz os implementadores (`backend-engineer-typescript.md`, `frontend-engineer.md`) e o revisor (`code-reviewer.md`). Troque ou crie novos para a sua stack.'],
      ['Travas opcionais', '`hooks/` traz scripts opcionais para manter histórico linear e encaminhar commits e PRs pelas skills. Use só os que fizerem sentido para o seu time.'],
    ],
  },
  ours: {
    title: 'Exemplos reais da V4 e como trocar pelos do seu time',
    head: ['O que', 'Onde aparece', 'Como adaptar'],
    rows: [
      ['Linear como tracker', '[[to-spec]], [[to-tickets]], [[implement-spec]], [[wayfinder]]', 'Troque por GitHub Issues, Jira, Shortcut ou o tracker do seu time na entrevista da [[using-marsai]].'],
      ['Hermes como bot de review', '[[babysit-pr]] e a rubrica em [[branch-review]]', 'Use CodeRabbit, Greptile ou seu próprio bot com a rubrica neutra em `skills/branch-review/RUBRIC.md`. Veja [os freios](@brakes#review-bot).'],
      ['SonarQube no CI', '[[babysit-pr]], [[retro]]', 'Qualquer análise estática ou quality gate que rode na sua PR.'],
      ['Histórico linear', 'Hook opcional em `hooks/`', 'Não ative o hook, ou defina `MARSAI_LINEAR_HISTORY=off` em repositórios que usam merge commit.'],
      ['Commit e PR pelas skills', '[[git-commit]] e [[open-pr]]', 'Use `/git-commit` e `/open-pr` direto, com ou sem o hook opcional.'],
      ['Seus Standards', '[[branch-review]]', 'Documente no `AGENTS.md` / `CLAUDE.md` do repositório ou crie uma skill cuja descrição comece com `Standards extension:` para todo o time.'],
      ['Seu guia de implementação', '[[implement]], os agentes implementadores', 'Crie uma skill cuja descrição comece com `Implementation guide:` com sua stack, geradores e código de referência.'],
    ],
  },
  pack: {
    title: 'O que fica em cada repositório',
    lead: 'As regras específicas de cada serviço moram junto do código, onde qualquer agente consegue ler antes de mudar um arquivo.',
    rows: [
      ['`AGENTS.md` ou `CLAUDE.md`', 'Como trabalhar naquele repositório: comandos, checks, arquitetura e pegadinhas.'],
      ['`CONTEXT.md` e `docs/adr/`', 'O glossário do domínio e as decisões arquiteturais do repositório.'],
      ['Skills de extensão do time', 'Standards compartilhados (`Standards extension:`) e guias de stack (`Implementation guide:`).'],
    ],
  },
  contribute: {
    title: 'Como contribuir',
    items: [
      'Achou um erro ou tem uma ideia? Abra uma issue no repositório público.',
      'Quer melhorar uma skill ou adicionar um agente para outra stack? Mande uma PR. O guia de contribuição explica como escrever e testar.',
      'Adaptou o fluxo no seu time e algo funcionou melhor? Compartilhe: é assim que o fluxo evolui.',
    ],
    note: 'O MarsAI é código aberto sob licença Apache 2.0. Use direto, adapte ao seu time ou faça um fork.',
  },
};
