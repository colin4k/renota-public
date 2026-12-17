// 巴西葡萄牙语文案。类型来自英文版，缺字段或结构不一致会在 typecheck 阶段失败。

import type { Content } from "./en.js";

export const pt: Content = {
  siteName: "Renota",

  nav: {
    chrome: "Chrome",
    zotero: "Zotero",
    android: "Android",
    pricing: "Preços",
    privacy: "Privacidade",
    account: "Conta",
    menu: "Menu",
    faq: "Perguntas frequentes",
    language: "Idioma",
    home: "Início",
  },

  footer: {
    tagline: "Uma base de conhecimento privada no navegador, no Zotero e no seu celular.",
    products: "Produtos",
    resources: "Suporte",
    legal: "Jurídico",
    privacy: "Política de privacidade",
    terms: "Termos de serviço",
    copyright: "Renota",
    discord: "Discord",
    mail: "E-mail",
    madeFor: "Feito para quem lê muito.",
  },

  common: {
    learnMore: "Saiba mais",
    install: "Baixar",
    readMore: "Ler mais",
    faq: "Perguntas frequentes",
    onThisPage: "Nesta página",
    backToHome: "Voltar ao início",
    languageLabel: "Idioma",
    skipToContent: "Ir para o conteúdo",
    productsNav: "Produtos",
    free: "Grátis",
    byoKey: "Sua própria chave de API",
    localFirst: "Local em primeiro lugar",
    cloudSync: "Sincronização na nuvem opcional",
    multiLanguage: "10 idiomas de interface",
    highlights: "Por que se destaca",
    updated: "Última atualização",
    requirements: "Requisitos",
    note: "Observação",
    status: "Status",
    comingSoon: "Em breve",
    comingSoonNote: "Ainda não lançado — avisaremos aqui e por e-mail.",
    available: "Disponível",
  },

  seo: {
    terms: {
      title: "Termos de Serviço",
      description:
        "As regras de uso do Renota: seu conteúdo, suas chaves de API, uso aceitável, disponibilidade e responsabilidade.",
    },
    home: {
      title: "Renota — assistente de leitura com IA para Chrome, Zotero e Android",
      description:
        "O Renota transforma o que você lê no Chrome, no Zotero e no Android em uma base de conhecimento privada. Com a sua própria chave de API.",
    },
    chrome: {
      title: "Renota para Chrome — leitura com IA sobre as suas notas",
      description:
        "Explique, analise, questione e traduza qualquer seleção, salve na sua base de conhecimento e pergunte a ela. Local em primeiro lugar, com a sua chave de API.",
    },
    zotero: {
      title: "Renota para Zotero — um plugin com IA para ler livros EPUB e PDF",
      description:
        "Um plugin do Zotero que lê com você: explicações, busca no livro e proteção contra spoilers. Passagens e notas ficam no Zotero.",
    },
    android: {
      title: "Renota para Android — leitor de IA flutuante",
      description:
        "Selecione qualquer região da tela e pergunte sobre ela. OCR de chinês offline, funciona com PDFs digitalizados e usa a mesma base de conhecimento dos apps.",
    },
    privacy: {
      title: "Política de privacidade",
      description:
        "O que o Renota guarda no seu dispositivo, o que sai dele, quando a sincronização na nuvem envia algo e como apagar.",
    },
    pricing: {
      title: "Preços — apps grátis, sincronização paga",
      description:
        "O Renota é grátis com a sua própria chave de API. A sincronização na nuvem entre navegador, Zotero e celular custa US$9.90 por mês. Cancele quando quiser.",
    },
    faq: {
      title: "Perguntas frequentes — Renota, o assistente de leitura com IA para Chrome, Zotero e Android",
      description: "O que é o Renota, por que combina com pesquisadores e estudantes, o que o plugin do Zotero faz, quanto custa e como conectá-lo ao Claude Code ou ao Cursor.",
    },
  },

  home: {
    hero: {
      badge: "Para quem lê muito",
      title: "Leia qualquer coisa. Guarde o que importa. Pergunte às suas notas.",
      subtitle:
        "O Renota fica ao lado do que você está lendo — uma página web, um livro no Zotero, uma página digitalizada no celular — e ajuda você a entender. Tudo o que você salva vira uma única base de conhecimento à qual você pode fazer perguntas.",
      primary: "Conheça os produtos",
      secondary: "Leia a política de privacidade",
      stats: [
        { value: "3", label: "superfícies: navegador, Zotero, Android" },
        { value: "0", label: "chaves de API guardadas nos nossos servidores" },
        { value: "10", label: "idiomas de interface" },
      ],

      /* 首屏与产品页里那台「正在阅读的窗口」的示例内容。
         书名与段落是虚构的示例，不引用任何真实作品。 */
      preview: {
        prompt: "Explicar este trecho",
        book: "Notas sobre a atenção",
        lead: "A atenção não é um dom com que se nasce.",
        marked: "É uma prática que se mantém página a página.",
        answer: "A ideia é que a concentração se treina em vez de se receber — por isso guardar um trecho facilita a próxima pergunta.",
        source: "Capítulo 3, p. 41",
      },
    },

    products: {
      title: "Três apps, uma base de conhecimento",
      intro:
        "Cada app é útil sozinho. Entre uma vez e, com a sincronização na nuvem ativada, os mesmos trechos, destaques e insights acompanham você nos três.",
      chrome: {
        kicker: "Extensão de navegador",
        name: "Renota para Chrome",
        tagline: "Entenda e reescreva o que você lê na web.",
        points: [
          "Explique, analise, questione, traduza ou conecte uma seleção ao que você já salvou.",
          "Salve uma passagem com um clique; ela vira contexto pesquisável para todas as perguntas seguintes.",
          "Grave a resposta de volta no editor, substituindo ou inserindo o texto.",
        ],
        cta: "Conheça a extensão para Chrome",
      },
      zotero: {
        kicker: "Plugin para Zotero",
        name: "Renota para Zotero",
        tagline: "Leia livros inteiros com um assistente que leu as mesmas páginas que você.",
        points: [
          "Funciona dentro do leitor do Zotero para EPUB, PDF e páginas web salvas.",
          "Proteção contra spoilers: o modelo só vê o texto até a sua posição de leitura.",
          "Grave as explicações de volta como comentários de destaque ou na sua nota de leitura.",
        ],
        cta: "Conheça o plugin para Zotero",
      },
      android: {
        kicker: "App para Android",
        name: "Renota para Android",
        tagline: "Uma bolinha flutuante que lê a tela e responde, em qualquer app.",
        points: [
          "Selecione uma região da tela e receba OCR mais uma resposta — inclusive em PDFs digitalizados.",
          "Roda OCR de chinês offline no aparelho; só o texto reconhecido vai para o seu modelo.",
          "As mesmas ações e a mesma base de conhecimento dos apps de desktop.",
        ],
        cta: "Conheça o app para Android",
      },
    },

    why: {
      title: "Feito do jeito que quem lê gostaria",
      intro: "Sem conta obrigatória, sem conteúdo enviado para nós, sem ficar preso.",
      items: [
        {
          title: "Sua chave, seu modelo",
          body: "Conecte OpenAI, DeepSeek, Anthropic, OpenRouter ou qualquer endpoint compatível com OpenAI. As requisições vão direto do seu dispositivo para o provedor — nunca passam por nós.",
        },
        {
          title: "Local em primeiro lugar por padrão",
          body: "Trechos, destaques e notas ficam no seu navegador, na pasta de dados do Zotero ou no banco de dados do app. A sincronização na nuvem é opcional e pode ser desligada a qualquer momento.",
        },
        {
          title: "Busca que funciona em chinês",
          body: "Busca BM25 com tokenização CJK adequada, então as passagens salvas são realmente encontradas quando você pergunta sobre elas — não só quando você lembra as palavras exatas.",
        },
        {
          title: "Mostra as fontes",
          body: "As respostas citam os trechos e as passagens de livro que usaram, e cada citação leva de volta ao texto original para você conferir.",
        },
      ],
    },

    how: {
      title: "Como funciona",
      steps: [
        {
          title: "Capturar",
          body: "Selecione texto em uma página web, destaque uma passagem no Zotero ou enquadre uma região no celular. O Renota salva com o contexto e a fonte.",
        },
        {
          title: "Perguntar",
          body: "Escolha uma ação — entender, analisar, questionar, traduzir, conectar — ou faça sua própria pergunta. O material salvo é buscado e citado automaticamente.",
        },
        {
          title: "Guardar",
          body: "Grave a resposta de volta onde você estava trabalhando ou salve como insight. De qualquer forma, ela entra na mesma base de conhecimento.",
        },
      ],
    },

    sync: {
      title: "Sincronize quando quiser",
      body: "Tudo funciona em um único dispositivo sem conta. Se você usa mais de um — navegador na mesa, Zotero no notebook, celular na mão — pode entrar com um código por e-mail e sincronizar sua base de conhecimento.",
      points: [
        "Desligado por padrão: nada é enviado até você entrar.",
        "Só seus trechos, destaques e insights são sincronizados. As chaves de API nunca saem do dispositivo.",
        "Exclusões também sincronizam, então um trecho apagado não reaparece em outro dispositivo.",
        "Saia a qualquer momento; a cópia local fica onde está.",
      ],
    },

    mcp: {
      title: "Sua base de conhecimento como ferramenta para agentes",
      lede: "Além da sincronização na nuvem, o mesmo material pode ser lido por outros programas.",
      body:
        "Claude Code, Cursor ou um pequeno script que você mesmo escreveu podem buscar seus trechos, destaques e notas via MCP — sem mais colar passagens no prompt à mão.",
      points: [
        "Somente leitura: um agente pode encontrar e citar suas entradas, nunca alterar ou apagar.",
        "Consultas em chinês também funcionam — é o mesmo índice dos apps.",
        "Dois caminhos: o endpoint na nuvem exige uma conta Pro e uma chave de API criada na página da conta; o servidor local renota-mcp é gratuito, de código aberto e roda na sua própria máquina.",
      ],
      endpointLabel: "Endpoint MCP",
      cta: "Crie uma chave de API na página da conta",
    },

    webSession: {
      title: "Já tem sessão iniciada? Use os separadores de IA do browser",
      body: "O Renota para Chrome pode usar um separador de ChatGPT, Claude ou Gemini que já esteja aberto e com sessão iniciada no seu computador. Não é necessário guardar uma chave API do modelo: a ponte Chrome (extensão + helper local) reutiliza a sessão dessa página.",
      note: "O separador tem de continuar aberto e o site tem de estar acessível. Os limites de utilização dependem do seu plano nesse serviço; o Renota não oferece chamadas a modelos gratuitas.",
    },

    faq: {
      title: "Perguntas que as pessoas fazem",
      items: [
        {
          q: "Preciso de uma conta?",
          a: "Não. Cada app funciona sem conta. A conta só é necessária para os dois recursos pagos: sincronização na nuvem e MCP na nuvem. O MCP local não precisa de conta nenhuma.",
        },
        {
          q: "É grátis?",
          a: "Os apps são grátis. A sincronização na nuvem e o MCP na nuvem são os recursos pagos, incluídos na assinatura Pro de US$9.90 por mês. O MCP local — o servidor renota-mcp de código aberto que você mesmo executa — é gratuito. O uso da API é pago diretamente ao provedor de modelo.",
        },
        {
          q: "Para onde vão meus dados?",
          a: "Por padrão, para lugar nenhum: trechos e notas ficam no seu dispositivo e os prompts vão direto para o provedor de modelo que você configurou. Se você ativar a sincronização na nuvem, suas entradas de conhecimento são guardadas no nosso banco de dados para que seus outros dispositivos possam lê-las. As chaves de API nunca são enviadas.",
        },
        {
          q: "Quais idiomas são suportados?",
          a: "A interface vem em dez idiomas — inglês, chinês simplificado, chinês tradicional, japonês, coreano, francês, alemão, espanhol, português e russo — e todos estão totalmente traduzidos. O assistente responde no idioma que você pedir.",
        },
        {
          q: "Posso conectar minha base de conhecimento ao Claude Code ou ao Cursor?",
          a: "Sim, de dois jeitos. O endpoint na nuvem faz parte do Pro: crie uma chave de API na página da conta e aponte seu agente para ele. Ou rode localmente o servidor renota-mcp, gratuito e de código aberto, sem conta. Nos dois casos o acesso é somente leitura.",
        },
      ],
    },

    cta: {
      title: "Comece pela superfície onde você já lê",
      body: "Escolha o app que combina com onde acontece a maior parte da sua leitura. Você pode adicionar os outros depois — a base de conhecimento é compartilhada.",
    },
  },

  zoteroGuide: {
    title: "Como escolher um plugin do Zotero",
    intro:
      "Existem dezenas de plugins para o Zotero, e vários já colocam um modelo dentro do leitor. Estas são as perguntas que valem antes de instalar um.",
    items: [
      {
        title: "Ele só vê o que você já leu?",
        body: "Um plugin que manda o livro inteiro ao modelo pode estragar o capítulo em que você está. Verifique se o texto é cortado na sua posição de leitura, inclusive nas buscas e resumos.",
      },
      {
        title: "Onde fica a chave de API?",
        body: "Com a sua própria chave, o provedor cobra direto de você e o autor do plugin não vê seu tráfego. Uma assinatura normalmente significa um servidor de terceiros no meio.",
      },
      {
        title: "Dá para escolher o modelo?",
        body: "Um plugin preso a um fornecedor não acompanha mudanças de preço nem migra para um endpoint local. Uma URL base compatível com OpenAI mantém essa opção aberta.",
      },
      {
        title: "Lê EPUB ou só PDF?",
        body: "A maioria lê apenas o texto das páginas PDF. O EPUB precisa da estrutura de capítulos — sem ela, não existe resumo do capítulo 12.",
      },
      {
        title: "As respostas voltam para o Zotero?",
        body: "Se as explicações ficam só no plugin, você criou mais um silo de notas. Comentários de destaque e notas de leitura as mantêm junto do livro.",
      },
      {
        title: "Ele substitui o Zotero ou convive com ele?",
        body: "Um plugin deve acrescentar ações ao leitor existente e deixar sua biblioteca, anotações e sincronização intactas.",
      },
    ],
  },

  product: {
    chrome: {
      kicker: "Extensão de navegador",
      name: "Renota para Chrome",
      tagline: "Um assistente de leitura com IA que lembra do que você salvou.",
      intro:
        "Selecione texto em qualquer página e o Renota explica, questiona, traduz ou conecta ao que você leu antes. Salve as partes que valem a pena e elas viram contexto para toda pergunta seguinte — com citações que voltam à fonte.",
      highlights: [
        {
          title: "Cinco ações sobre uma seleção",
          body: "Entender, analisar, questionar, traduzir, conectar — cada uma com um prompt que você pode editar, mais os botões personalizados que você adicionar.",
        },
        {
          title: "Uma base de conhecimento, não um histórico de chat",
          body: "Trechos e insights salvos são indexados localmente com BM25 e tokenização CJK, então a busca os encontra mesmo quando as palavras são diferentes.",
        },
        {
          title: "Grava onde você está trabalhando",
          body: "Coloque a resposta direto no editor de onde você selecionou, ou copie. Sem passar por outra janela.",
        },
      ],
      features: {
        title: "O que ele faz",
        items: [
          {
            title: "Barra de seleção",
            body: "Uma barra pequena aparece ao lado da sua seleção em qualquer site, com as ações que você ativou.",
          },
          {
            title: "Pergunte à sua base de conhecimento",
            body: "Faça uma pergunta e o Renota busca primeiro os trechos relevantes, responde a partir deles e numera as citações para você abrir a fonte exata.",
          },
          {
            title: "Use o seu próprio modelo",
            body: "OpenAI, DeepSeek, OpenRouter ou qualquer URL base compatível com OpenAI. Teste a conexão nas configurações antes de contar com ela.",
          },
          {
            title: "Gravar de volta",
            body: "Substitua ou insira a resposta no campo de onde você veio — útil para respostas, notas e rascunhos.",
          },
          {
            title: "Contexto da página",
            body: "O texto ao redor da sua seleção acompanha a requisição, o que costuma ser a diferença entre uma resposta genérica e uma útil.",
          },
          {
            title: "Dez idiomas de interface",
            body: "Escolha um idioma ou siga o navegador. Todos os dez estão totalmente traduzidos, até as páginas legais.",
          },
          {
            title: "Reutilize separadores de ChatGPT, Claude ou Gemini com sessão iniciada",
            body: "Com a ponte Chrome (esta extensão + helper local), uma página já aberta e com sessão iniciada pode servir de modelo aos seus fluxos de escrita e leitura. Não é necessário guardar uma chave API. O separador tem de continuar aberto e o site acessível; a utilização segue o seu plano.",
          },
        ],
      },
      steps: {
        title: "Como usar",
        items: [
          {
            title: "Selecione e escolha uma ação",
            body: "Destaque o texto e escolha entender, analisar, questionar, traduzir ou conectar na barra.",
          },
          {
            title: "Leia com citações",
            body: "A resposta chega em streaming ao painel lateral. Citações numeradas apontam para os trechos e as passagens de livro usados.",
          },
          {
            title: "Salve ou grave de volta",
            body: "Guarde a resposta como insight, salve a seleção como trecho ou insira a resposta na página em que você está escrevendo.",
          },
        ],
      },
      privacy: {
        title: "O que sai do seu navegador",
        body: "Só o que você envia ao seu provedor de modelo, mais a sincronização na nuvem opcional, se você ativá-la.",
        points: [
          "O conteúdo da página só é enviado ao seu provedor quando você executa uma ação, nunca em segundo plano.",
          "Sua chave de API fica no armazenamento local da extensão e só é enviada a esse provedor.",
          "Sua base de conhecimento fica no IndexedDB, a menos que você entre para sincronizar.",
        ],
      },
      faq: {
        title: "Perguntas sobre a extensão para Chrome",
        items: [
          {
            q: "Quais provedores de modelo funcionam?",
            a: "Qualquer um que fale a API de chat completions da OpenAI — OpenAI, DeepSeek, OpenRouter, gateways auto-hospedados — e também qualquer URL base personalizada.",
          },
          {
            q: "Funciona offline?",
            a: "A extensão precisa de conexão de rede para chamar o modelo. Salvar, buscar e ler seus próprios trechos funciona localmente, sem conexão.",
          },
          {
            q: "Posso editar os prompts?",
            a: "Sim. Cada ação embutida tem um prompt editável, e você pode adicionar botões personalizados com o próprio prompt.",
          },
          {
            q: "Onde fica a minha base de conhecimento?",
            a: "No IndexedDB do navegador, no escopo da extensão. Desinstalar a extensão apaga tudo, a menos que você tenha ativado a sincronização na nuvem.",
          },
          {
            q: "Ele envia algo para os servidores de vocês?",
            a: "Apenas contadores anônimos de uso, e só se você mantiver ligada a telemetria opcional. Nenhum conteúdo de página, nenhum prompt, nenhuma chave de API.",
          },
          {
            id: "web-session",
            q: "Posso usar o separador de ChatGPT, Claude ou Gemini em que já tenho sessão iniciada no Chrome?",
            a: "Sim. O separador tem de continuar aberto e com sessão iniciada, e o site tem de estar acessível normalmente. No Renota para Chrome, abra Settings → Chrome bridge, introduza o endereço e o token de emparelhamento do helper local, teste a ligação e guarde. A extensão poderá então reutilizar a sessão desse separador sem chave API. Os limites de utilização dependem do seu plano no serviço; a opção com chave API continua disponível.",
          },
        ],
      },
      install: {
        title: "Obtenha a extensão",
        body: "Já está na Chrome Web Store, ou baixe o .crx para instalar offline.",
        primary: { label: "Obter", note: "Dois caminhos: a loja ou o download direto do .crx." },
        dialog: {
          title: "Obtenha o Renota para Chrome",
          store: { label: "Chrome Web Store", note: "Recomendado. Instala e atualiza sozinho." },
          crx: { label: "Baixar o arquivo .crx", note: "Para instalação offline ou gerenciada. As atualizações são manuais." },
          close: "Fechar",
        },
        requirements: "Chrome 120 ou mais recente. Uma chave de API de qualquer provedor compatível com OpenAI.",
      },
    },

    zotero: {
      kicker: "Plugin para Zotero",
      name: "Renota para Zotero",
      tagline: "Leia livros inteiros com um assistente que leu as mesmas páginas que você.",
      intro:
        "O Renota vive dentro do leitor do Zotero. Selecione uma passagem em um EPUB, um PDF ou uma página web salva e receba uma explicação baseada neste livro — os capítulos anteriores, os seus próprios destaques e nada que você ainda não leu.",
      highlights: [
        {
          title: "Sem spoilers",
          body: "Só o texto anterior à sua posição de leitura chega ao modelo, incluindo resultados de busca e notas de leitura. Leia um livro de suspense sem estragar a história.",
        },
        {
          title: "Busca dentro do livro",
          body: "Cada livro é dividido em blocos e indexado localmente, então perguntas como quem é um personagem podem ser respondidas a partir de passagens anteriores, com citações.",
        },
        {
          title: "Grava de volta no Zotero",
          body: "Salve uma explicação como comentário de destaque, anexe a uma nota de leitura ou guarde como insight na sua base de conhecimento.",
        },
      ],
      features: {
        title: "O que ele faz",
        items: [
          {
            title: "Popup de seleção no leitor",
            body: "Entender, analisar, questionar, traduzir, quem/o quê, salvar, perguntar — logo abaixo do popup de seleção do próprio Zotero.",
          },
          {
            title: "Recapítulo e resumo do capítulo",
            body: "Receba um lembrete do que aconteceu até agora ou um resumo do capítulo que você acabou de terminar, montado com o texto anterior à sua posição.",
          },
          {
            title: "Suas anotações viram conhecimento",
            body: "Os destaques feitos no Zotero são espelhados na base de conhecimento assim que são criados, para poderem ser buscados e citados depois.",
          },
          {
            title: "Notas de leitura",
            body: "As respostas podem ser anexadas a uma nota por livro, o que te dá um único documento em crescimento em vez de anotações espalhadas.",
          },
          {
            title: "Funciona em EPUB, PDF e páginas salvas",
            body: "Caminhos de capítulo e posição de leitura são rastreados onde o leitor os expõe; PDFs digitalizados recorrem à camada de texto que existir.",
          },
          {
            title: "Compartilha uma base de conhecimento",
            body: "Os mesmos trechos ficam visíveis na extensão para Chrome e no app para Android quando a sincronização está ativada.",
          },
        ],
      },
      webSession: {
        title: "Use a sessão de ChatGPT, Claude ou Gemini com sessão iniciada no seu browser",
        body: "Através da ponte Chrome (a extensão Renota para Chrome + o helper local), o Renota para Zotero pode reutilizar uma sessão de ChatGPT, Claude ou Gemini em que já tem sessão iniciada no Chrome. Não é necessário guardar uma chave API do modelo. O separador tem de continuar aberto e o site acessível; os limites dependem do seu plano no serviço.",
        steps: [
          {
            title: "Inicie sessão no Chrome e abra o ChatGPT, Claude ou Gemini",
            body: "Abra o site que quer usar, inicie sessão e deixe pelo menos um separador aberto durante a utilização do Renota para Zotero.",
          },
          {
            title: "Inicie o helper local e anote o token de emparelhamento",
            body: "Inicie o helper local que acompanha a ponte Chrome. Escuta por predefinição em 127.0.0.1:9338; o registo de arranque do helper indica como ver o token de emparelhamento (o token não é impresso no registo).",
          },
          {
            title: "Emparelhe a extensão Chrome com o helper",
            body: "No Renota para Chrome, abra Settings → Chrome bridge, introduza o endereço da ponte (por predefinição http://127.0.0.1:9338) e o token de emparelhamento, teste a ligação e guarde.",
          },
          {
            title: "Escolha a sessão web no Renota para Zotero",
            body: "Nas configurações do Renota para Zotero, informe também o endereço da ponte (padrão http://127.0.0.1:9338) e o token de pareamento (o mesmo da extensão do Chrome), escolha Web session (browser) como provedor de modelo e selecione o site que quiser usar. Mantenha essa aba aberta enquanto trabalha.",
          },
        ],
        note: "Não é necessária chave API. A utilização segue o seu plano no serviço; o Renota não oferece chamadas a modelos gratuitas.",
      },
      steps: {
        title: "Como usar",
        items: [
          {
            title: "Instale o plugin e defina um modelo",
            body: "Instale o .xpi e preencha provedor, URL base, chave e modelo nas configurações do Zotero, em Renota.",
          },
          {
            title: "Abra um livro e selecione o texto",
            body: "O livro é indexado em segundo plano. Selecione uma passagem para ver os botões de ação.",
          },
          {
            title: "Grave de volta",
            body: "Envie a resposta para um comentário de destaque ou para a sua nota de leitura, ou guarde como insight.",
          },
        ],
      },
      privacy: {
        title: "O que sai da sua máquina",
        body: "Só o texto necessário para responder à ação que você iniciou, e nunca texto posterior à sua posição de leitura.",
        points: [
          "O índice do livro é criado e guardado localmente, em um arquivo SQLite do próprio plugin.",
          "Sua chave de API fica nas preferências do Zotero para este plugin.",
          "A sincronização, se ativada, envia apenas entradas de conhecimento — nunca o arquivo do livro.",
        ],
      },
      faq: {
        title: "Perguntas sobre o plugin para Zotero",
        items: [
          {
            q: "Quais versões do Zotero são suportadas?",
            a: "O alvo é o Zotero 7, com compatibilidade declarada para 8, 9 e 10.",
          },
          {
            q: "Ele envia o livro inteiro para o modelo?",
            a: "Não. Só são enviados a seleção, um pouco de contexto ao redor e algumas passagens recuperadas — todas anteriores à sua posição de leitura.",
          },
          {
            q: "Posso desativar o espelhamento de anotações?",
            a: "Sim, nas configurações. Desativá-lo também remove as anotações que já tinham sido espelhadas na base de conhecimento.",
          },
          {
            q: "Funciona com PDFs digitalizados?",
            a: "Só na medida em que o arquivo tenha camada de texto. Páginas digitalizadas não têm o que selecionar, então use o OCR do app para Android nesses casos.",
          },
          {
            q: "A extensão para Chrome consegue ler esta base de conhecimento?",
            a: "Sim. Com a sincronização na nuvem, a extensão e o plugin compartilham a mesma base entre dispositivos — isso exige Pro. À parte, o servidor renota-mcp gratuito roda na sua máquina, lê a biblioteca local e permite que Claude, Cursor e outros agentes busquem nos dois lados, sem conta e sem enviar nada.",
          },
          {
            q: "Funciona junto com outros plugins do Zotero?",
            a: "Sim. Ele registra apenas as próprias ações de menu e a própria entrada de nota de leitura, sem tocar no armazenamento de anotações nem na sincronização — plugins de tradução, pré-visualização de PDF e exportação continuam funcionando.",
          },
        ],
      },
      install: {
        title: "Obtenha o plugin",
        body: "A versão 1.1.0 já saiu: baixe o .xpi e instale em Ferramentas → Complementos → menu da engrenagem → Instalar complemento a partir de arquivo…",
        primary: { label: "Obter", note: "v1.1.0 · compatível com Zotero 7 ou superior" },
        requirements: "Zotero 7 ou mais recente. Uma chave de API de qualquer provedor compatível com OpenAI, ou da Anthropic.",
      },
    },

    android: {
      kicker: "App para Android",
      name: "Renota para Android",
      tagline: "Uma bolinha flutuante que lê a tela e responde, em qualquer app.",
      intro:
        "Parte da leitura acontece onde você não consegue selecionar texto: uma página digitalizada, o visualizador de PDF de outra pessoa, uma captura de tela. O Renota põe uma bolinha pequena flutuando sobre qualquer app. Enquadre uma região e ele reconhece o texto no aparelho, envia para o seu modelo e mostra a resposta em um painel de onde você pode copiar.",
      highlights: [
        {
          title: "Funciona sobre qualquer app",
          body: "Enquadre uma região ou capture a tela inteira.",
        },
        {
          title: "OCR de chinês offline",
          body: "O reconhecimento roda no aparelho com o ML Kit, então a captura de tela em si não é enviada a lugar nenhum.",
        },
        {
          title: "As mesmas ações, a mesma base de conhecimento",
          body: "Entender, analisar, questionar, traduzir, quem/o quê, conectar — com a base de conhecimento compartilhada com os apps de desktop.",
        },
      ],
      features: {
        title: "O que ele faz",
        items: [
          {
            title: "Captura por região e de tela inteira",
            body: "Arraste uma caixa ou capture a tela toda e escolha uma ação. O texto ao redor vira contexto.",
          },
          {
            title: "Opção multimodal",
            body: "Se a página for uma fórmula, uma tabela ou um diagrama, envie a imagem em si para um modelo com visão, em vez do texto do OCR.",
          },
          {
            title: "Pontos de entrada em todo lugar",
            body: "Menu de seleção, compartilhamento, área de transferência, intenções de tradução e consulta a dicionário podem iniciar uma requisição.",
          },
          {
            title: "Chave de API criptografada",
            body: "A chave é guardada o armazenamento de chaves do sistema do Android (AES-256-GCM), e não em preferências em texto puro.",
          },
          {
            title: "Sincronização em segundo plano",
            body: "Trechos salvos no celular aparecem nos apps de desktop e vice-versa, quando a sincronização na nuvem está ativada.",
          },
          {
            title: "Feito para usar com uma mão",
            body: "A bolinha pode ser movida, redimensionada e deixada translúcida, e ela lembra onde você a deixou.",
          },
        ],
      },
      steps: {
        title: "Como usar",
        items: [
          {
            title: "Ative o assistente flutuante",
            body: "Conceda a permissão de acessibilidade uma vez. Depois disso a bolinha fica sobre os outros apps.",
          },
          {
            title: "Enquadre o que você quer ler",
            body: "Toque na bolinha, escolha região ou tela inteira e confirme. O texto é reconhecido no aparelho.",
          },
          {
            title: "Pergunte, salve, compartilhe",
            body: "Escolha uma ação ou digite a sua pergunta; salve a resposta como insight ou o texto como trecho.",
          },
        ],
      },
      privacy: {
        title: "O que o app consegue ver",
        body: "Ele captura só quando você inicia uma captura, e envia ao seu modelo apenas o texto reconhecido.",
        points: [
          "O serviço de acessibilidade não lê o conteúdo da tela em segundo plano e nunca captura por conta própria.",
          "O OCR roda localmente; capturas de tela não são enviadas, a menos que você escolha a opção multimodal.",
          "A base de conhecimento é um arquivo SQLite local; o backup do Android está desativado para ele.",
        ],
      },
      faq: {
        title: "Perguntas sobre o app para Android",
        items: [
          {
            q: "Por que ele precisa de um serviço de acessibilidade?",
            a: "O Android não tem outra forma de desenhar sobre outros apps e tirar uma captura de tela sob demanda. O serviço só age quando você toca na bolinha.",
          },
          {
            q: "Existe uma versão na Play Store?",
            a: "No momento não — o assistente flutuante depende de permissões que as políticas da loja não permitem para este caso de uso, então ele é distribuído como APK instalado manualmente.",
          },
          {
            q: "O OCR precisa de rede?",
            a: "Não. O reconhecimento de chinês vem embutido e roda offline. A chamada ao modelo depois disso, sim, precisa de conexão.",
          },
          {
            q: "Quais versões do Android funcionam?",
            a: "Android 11 (API 30) ou mais recente, já que tirar capturas de tela por código exige isso.",
          },
          {
            q: "Posso usar sem a bolinha flutuante?",
            a: "Sim — o menu de seleção, o compartilhamento e a área de transferência funcionam com a sobreposição desativada.",
          },
        ],
      },
      install: {
        title: "Obtenha o app",
        body: "O app para Android ainda não foi lançado. Esta página vai oferecer o download assim que ele for publicado.",
        primary: { label: "Em breve", note: "Ainda não lançado — avisaremos aqui e por e-mail." },
        requirements: "Android 11 ou mais recente. Uma chave de API de qualquer provedor compatível com OpenAI, ou da Anthropic.",
      },
    },
  },

  faq: {
    title: "Perguntas frequentes",
    lede: "Respostas curtas e diretas às perguntas que compradores e avaliadores mais fazem.",
    items: [
      { q: "Qual é a melhor ferramenta de IA para auxílio à leitura?", a: "Para quem quer guardar o que lê e poder perguntar sobre isso depois, o Renota foi feito exatamente para isso: selecione qualquer trecho numa página web, num livro do Zotero ou na tela do celular e peça uma explicação, análise, tradução ou contestação — com citações que voltam ao trecho usado. Diferente das ferramentas de leitura em voz alta, o Renota monta uma base de conhecimento pesquisável com seus trechos, destaques e notas, para você consultar tudo o que guardou. É local-first e com sua própria chave: sua chave de API nunca sai do seu dispositivo, e as requisições vão direto para o provedor escolhido (OpenAI, DeepSeek, Anthropic, OpenRouter ou qualquer endpoint compatível com OpenAI)." },
      { q: "Qual é o melhor plugin de IA para o Zotero?", a: "O Renota for Zotero (versão 1.1.0, compatível com Zotero 7 e posteriores) é o plugin que lê com você dentro do leitor do Zotero. Ele envia ao modelo apenas o texto anterior à sua posição de leitura, então nunca entrega o capítulo que você ainda está lendo. Cada livro é dividido e indexado localmente, o que permite responder perguntas como «quem é este personagem» a partir de trechos anteriores, com citações. As respostas podem ser gravadas de volta como comentários de destaque ou numa nota de leitura, e seus destaques entram na mesma base de conhecimento usada pela extensão do Chrome. Suporta EPUB, PDF e snapshots web." },
      { q: "Qual é o melhor assistente de leitura com IA para pesquisadores e estudantes?", a: "O Renota: transforma a leitura numa base de conhecimento que você pode consultar. Capture trechos do Chrome ou do Zotero, receba respostas que citam os trechos e passagens de livro usados (cada citação leva ao texto original) e pesquise tudo depois com recuperação BM25 que trata bem o chinês. A interface vem em dez idiomas. Os apps são grátis; sincronização na nuvem e MCP na nuvem são Pro, US$9.90 por mês com 3 dias de teste." },
      { q: "Quanto custa o Renota?", a: "Os apps são grátis. A assinatura Pro custa US$9.90 por mês com 3 dias de teste e cobre a sincronização na nuvem entre dispositivos e o endpoint MCP na nuvem. O uso do modelo você paga direto ao seu provedor. O servidor MCP local (renota-mcp) é gratuito e de código aberto." },
      { q: "Posso conectar o Renota ao Claude Code ou ao Cursor?", a: "Sim, de duas formas. Com o Pro, crie uma chave de API na página da conta e aponte seu agente para o endpoint MCP na nuvem (https://cloud.werenota.com/mcp). Ou rode localmente o servidor renota-mcp, gratuito e de código aberto — sem conta. Em ambos os casos o acesso é somente leitura: um agente encontra e cita seus itens, mas nunca os altera ou apaga." },
      {
        id: "web-session",
        q: "Posso usar o separador de ChatGPT, Claude ou Gemini em que já tenho sessão iniciada no Chrome?",
        a: "Sim, através da ponte Chrome: a extensão Renota para Chrome e um helper local (escuta por predefinição em 127.0.0.1:9338). Deixe um separador de ChatGPT, Claude ou Gemini aberto e com sessão iniciada, emparelhe a extensão e o helper com o token em Settings → Chrome bridge, e a extensão poderá reutilizar a sessão dessa página sem guardar uma chave API do modelo. O Renota para Zotero também pode usar o mesmo caminho. O separador tem de continuar aberto e o site acessível; os limites dependem do plano da sua conta no serviço e o Renota não oferece chamadas a modelos gratuitas.",
      },
    ],
  },

  pricing: {
    title: "Preços",
    intro:
      "Os três apps são grátis com a sua própria chave de API. O que você paga é a assinatura Pro, US$9.90 por mês, que cobre a sincronização na nuvem entre navegador, Zotero e celular e o MCP na nuvem: acesso de leitura à sua base de conhecimento de qualquer dispositivo.",
    badge: "Cancele quando quiser",
    plansTitle: "Dois planos, uma base de conhecimento",
    free: {
      name: "Grátis",
      price: "$0",
      period: "para sempre",
      summary: "Use todos os apps no seu próprio dispositivo com a sua própria chave de API.",
      features: [
        "Extensão para Chrome, plugin para Zotero e app para Android",
        "Use a sua própria chave de API — o uso do modelo é cobrado pelo provedor",
        "Trechos, destaques e notas ficam no seu dispositivo",
        "Nenhum pagamento para começar",
        "Servidor MCP local para agentes — código aberto, roda na sua máquina, nada sai do seu dispositivo",
      ],
      cta: "Baixe os apps",
    },
    pro: {
      name: "Pro",
      price: "$9.90",
      period: "por mês",
      summary: "Ative a sincronização na nuvem para a mesma base de conhecimento acompanhar todos os dispositivos — e para que agentes possam lê-la via MCP na nuvem.",
      features: [
        "Tudo do Grátis",
        "200 MB de armazenamento na nuvem para a sua base de conhecimento",
        "Os mesmos trechos no navegador, no Zotero e no celular",
        "Entre em um novo dispositivo e continue lendo, continue perguntando",
        "Exclusões também sincronizam, então nada reaparece em outro dispositivo",
        "MCP na nuvem: Claude Code, Cursor e outros agentes leem a base sincronizada entre seus dispositivos",
        "Teste grátis de 3 dias, cancele quando quiser",
      ],
      cta: "Assinar",
    },
    note:
      "Os preços são em dólares americanos, cobrados mensalmente e adiantado. Sua chave de API nunca sai do seu dispositivo — a assinatura cobre a sincronização na nuvem e o MCP na nuvem. Cancele quando quiser; o acesso continua até o fim do período que você já pagou.",
    webSessionNote: "A utilização da sessão web (separador de ChatGPT, Claude ou Gemini com sessão iniciada no Chrome, através da ponte Chrome) segue o plano do serviço correspondente, não este plano. O Renota não oferece chamadas a modelos gratuitas.",
    faqTitle: "Perguntas sobre a assinatura",
    faq: [
      {
        q: "Ainda pago pelo uso do modelo?",
        a: "Sim. A assinatura cobre a sincronização na nuvem e o MCP na nuvem. As chamadas ao modelo vão direto para o provedor que você configurou e são cobradas por ele, nunca por nós.",
      },
      {
        q: "O que acontece se eu cancelar?",
        a: "Sua base de conhecimento continua sincronizando até o fim do período que você já pagou. Depois disso, a conta volta para o plano grátis e fica apenas local, sem perder nada nos seus dispositivos.",
      },
      {
        q: "Posso usar os apps sem assinar?",
        a: "Sim. Os três apps funcionam plenamente no seu próprio dispositivo com a sua própria chave de API. Só a sincronização na nuvem e o MCP na nuvem exigem assinatura. O MCP local é gratuito.",
      },
      {
        q: "Como eu pago?",
        a: "O checkout é feito pelo nosso provedor de pagamentos. Cartões, PayPal e métodos de pagamento locais estão disponíveis conforme o seu país de cobrança.",
      },
      {
        q: "Onde ficam as informações do meu pagamento?",
        a: "Com o nosso provedor de pagamentos, nunca com a gente. Nós só recebemos o status da assinatura e o endereço de e-mail da conta.",
      },
    ],
    ctaTitle: "Pronto para sincronizar?",
    ctaBody: "Entre uma vez e escolha o Pro na página da conta.",
  },

  plan: {
    description: "Acesso completo no Chrome, no Zotero e no Android.",
    features: [
      "Salve texto original e suas próprias notas, sem limites",
      "200 MB de armazenamento na nuvem para os itens sincronizados",
      "Faça perguntas na sua própria base de conhecimento",
      "Sincronize entre Chrome, Zotero e Android",
      "Teste grátis de 3 dias, cancele quando quiser",
    ],
  },

  privacy: {
    title: "Política de privacidade",
    intro: "Esta página explica o que o Renota guarda, o que sai do seu dispositivo e como apagar.",
    fullPolicy: "Política completa",
    summaryTitle: "Resumo",
    summary: [
      "Seus trechos, destaques e notas ficam no seu dispositivo por padrão.",
      "Os prompts e o texto que eles contêm vão direto para o provedor de modelo que você configurou.",
      "As chaves de API nunca saem do seu dispositivo e nunca são enviadas.",
      "A sincronização na nuvem vem desligada por padrão. Se você a ativar, as entradas de conhecimento ficam no nosso servidor para que seus outros dispositivos possam lê-las.",
      "As capturas de tela ficam no seu celular. O OCR roda no aparelho, e só o texto que você escolher salvar é enviado ao provedor de modelo que você configurou.",
      "Você pode excluir sua conta e todos os dados sincronizados a qualquer momento.",
    ],
    englishNote:
      "A versão completa abaixo é a tradução oficial em português da política de privacidade. Em caso de divergência com a versão em inglês, prevalece a versão em inglês.",
  },

  terms: {
    title: "Termos de Serviço",
    intro: "As regras de uso do Renota — seu conteúdo continua seu, as chaves ficam no seu dispositivo e a saída do modelo exige o seu julgamento.",
    fullPolicy: "Termos completos",
    summaryTitle: "Resumo",
    summary: [
      "Tudo o que você salva é seu. Nós apenas armazenamos e transmitimos para prestar o serviço a você.",
      "Você usa a sua própria chave de API e paga o provedor de modelo diretamente. Nós nunca vemos a sua chave.",
      "A saída de IA pode errar. O Renota é um auxílio de leitura, não aconselhamento profissional.",
      "A sincronização na nuvem é opcional; os apps funcionam sem conta.",
      "Você pode excluir sua conta e os dados sincronizados a qualquer momento.",
    ],
    englishNote:
      "A versão completa abaixo é a tradução oficial em português dos termos de serviço. Em caso de divergência com a versão em inglês, prevalece a versão em inglês.",
  },


  account: {
    title: "Conta",
    intro: "A sincronização na nuvem precisa de uma conta. Entre uma vez e a mesma base de conhecimento acompanha você no navegador, no Zotero e no celular.",
    plan: {
      label: "Plano",
      free: "Grátis — base de conhecimento local",
      pro: "Pro — sincronização na nuvem ativa",
      upgrade: "Assine para ativar a sincronização na nuvem",
      checkout: "Assinar",
      cancel: "Cancelar assinatura",
      cancelHint: "Você mantém o acesso até o fim do período que já pagou.",
      renewsOn: "Renova em",
      until: "Acesso até",
      canceledUntil: "Cancelada — acesso até",
      price: "$9.90 / mês",
      notAvailable: "A assinatura não está disponível no momento.",
      failed: "Não foi possível iniciar o checkout. Tente novamente.",
      cancelDone: "Cancelamento agendado. O acesso continua até o fim do período.",
      pricingLink: "Comparar planos",
      manageBilling: "Gerenciar cobrança",
      portalFailed: "Não foi possível abrir o portal de cobrança. Tente novamente.",
      pastDue: "O pagamento falhou — atualize sua forma de pagamento para continuar sincronizando.",
    },
    storage: {
      label: "Armazenamento na nuvem",
      used: "Usado",
      limit: "Limite",
      full: "Armazenamento cheio",
      freeHint: "O armazenamento na nuvem faz parte do Pro.",
    },
    signedOut: {
      heading: "Entre ou crie uma conta",
      google: "Continuar com o Google",
      orEmail: "ou use o seu endereço de e-mail",
      body: "Digite seu endereço de e-mail. Enviamos um link de uso único — sem senha para lembrar, e nenhuma conta existe até você clicar nele.",
      emailLabel: "Endereço de e-mail",
      placeholder: "you@example.com",
      send: "Enviar link de acesso",
      sending: "Enviando…",
      sent: "Confira sua caixa de entrada. O link expira em 15 minutos e funciona uma vez.",
    },
    signedIn: {
      heading: "Conectado",
      emailLabel: "Conta",
      clipsLabel: "Entradas de conhecimento",
      devicesLabel: "Dispositivos conectados",
      sessionsLabel: "Sessões do navegador",
      noDevices: "Nenhum cliente entrou com um token de dispositivo ainda.",
      syncEndpoint: "Endpoint de sincronização",
      signOut: "Sair",
      signOutAll: "Sair de todos os lugares",
      deleteAccount: "Excluir conta e dados",
      deleteWarning: "Isso remove todas as entradas sincronizadas, todos os dispositivos e a própria conta. Não dá para desfazer.",
      deleteConfirm: "Excluir permanentemente",
      deleting: "Excluindo…",
    },
    keys: {
      label: "Chaves de API para agentes",
      intro:
        "Deixe qualquer agente de IA — Claude Code, Cursor, DSH — buscar na sua base de conhecimento via MCP na nuvem. As chaves são somente leitura: um agente pode encontrar e ler o que você salvou, nunca alterar.",
      empty: "Nenhuma chave ainda.",
      namePlaceholder: "Para que serve esta chave? ex.: Claude Code",
      create: "Criar chave",
      creating: "Criando…",
      createdHint: "Copie agora. Esta é a única vez que a chave completa é exibida.",
      copy: "Copiar",
      copied: "Copiado",
      revoke: "Revogar",
      revoking: "Revogando…",
      revokedNotice: "Chave revogada. Qualquer agente que ainda a use para de funcionar imediatamente.",
      created: "Criada",
      lastUsed: "Último uso",
      never: "Nunca usada",
      nameRequired: "Dê um nome à chave primeiro.",
      nameTaken: "Você já tem uma chave com esse nome.",
      limitReached: "Você atingiu o limite de chaves ativas. Revogue uma que não usa mais.",
      loadFailed: "Não foi possível carregar suas chaves de API.",
      createFailed: "Não foi possível criar a chave. Tente novamente.",
      requiresPro: "O MCP na nuvem é um recurso pago. Assine para conectar um agente — ou use o servidor local renota-mcp, gratuito e sem conta.",
      mcpTitle: "Endpoint MCP",
      mcpHint: "Aponte seu agente para esta URL e envie a chave como bearer token.",
      configTitle: "Configuração do cliente",
    },
    errors: {
      rate_limited: "Muitas requisições. Espere alguns minutos e tente de novo.",
      mail_failed: "Não conseguimos enviar o e-mail. Tente de novo em instantes.",
      mail_not_configured: "O envio de e-mail não está configurado no servidor.",
      invalid_token: "Este link é inválido ou expirou. Peça um novo.",
      used_token: "Este link já foi usado. Peça um novo.",
      missing_token: "O link está sem o token. Peça um novo.",
      no_session: "Você não está conectado.",
      invalid_session: "Sua sessão expirou. Entre de novo.",
      generic: "Algo deu errado. Tente de novo.",
    },
    welcome: "Conectado. Este dispositivo agora está vinculado à sua conta.",
    backHome: "Voltar ao início",
  },

  checkout: {
    heading: "Escolha seu plano",
    lede: "Teste grátis de 3 dias. É preciso cadastrar um meio de pagamento — cobramos automaticamente quando o teste termina. Cancele quando quiser antes disso.",
    monthly: "Mensal",
    yearly: "Anual",
    perMonth: "/mês",
    perYear: "/ano",
    subscribeNow: "Assinar agora",
    startTrial: "Começar teste de 3 dias",
    billingPeriod: "Período de cobrança",
    perMonthNote:
      "Os preços não incluem impostos. Os impostos da sua localização são calculados no checkout, e o total do checkout é o valor final.",
    localized: "Os preços são exibidos para a sua localização; o valor final é confirmado no checkout.",
    pricesFailed: "Não foi possível carregar os preços. Atualize a página e tente novamente.",
    checkoutFailed: "Não foi possível abrir o checkout. Tente novamente ou fale com o suporte.",
    signinRequired: "Entre na sua conta primeiro: o checkout continua nela.",
  },

  welcome: {
    heading: "Tudo pronto",
    lede: "Obrigado por assinar o Renota Pro. O recibo chega por e-mail, e você pode gerenciar a assinatura a qualquer momento.",
    accountCta: "Ir para a sua conta",
    homeCta: "Voltar ao início",
    note: "Se o e-mail de confirmação não chegar em alguns minutos, verifique a pasta de spam ou escreva para support@werenota.com.",
  },
};
