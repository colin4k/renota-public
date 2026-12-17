// 简体中文文案。类型来自英文版，缺字段或结构不一致会在 typecheck 阶段失败。

import type { Content } from "./en.js";

export const zhCN: Content = {
  siteName: "睿记",

  nav: {
    chrome: "Chrome 扩展",
    zotero: "Zotero 插件",
    android: "安卓版",
    pricing: "价格",
    privacy: "隐私",
    account: "账号",
    menu: "菜单",
    faq: "常见问题",
    language: "语言",
    home: "首页",
  },

  footer: {
    tagline: "浏览器、Zotero 和手机共用一份私有知识库。",
    products: "产品",
    resources: "支持",
    legal: "法律",
    privacy: "隐私政策",
    terms: "服务条款",
    copyright: "睿记 Renota",
    discord: "Discord",
    mail: "邮件",
    madeFor: "为读得多的人做的。",
  },

  common: {
    learnMore: "了解详情",
    install: "获取",
    readMore: "继续阅读",
    faq: "常见问题",
    onThisPage: "本页内容",
    backToHome: "返回首页",
    languageLabel: "语言",
    skipToContent: "跳到正文",
    productsNav: "产品",
    free: "免费",
    byoKey: "自带 API Key",
    localFirst: "本地优先",
    cloudSync: "可选云同步",
    multiLanguage: "10 种界面语言",
    highlights: "亮点",
    updated: "更新时间",
    requirements: "环境要求",
    note: "说明",
    status: "状态",
    comingSoon: "即将推出",
    comingSoonNote: "尚未发布，上线时会在本页和邮件里通知。",
    available: "已上架",
  },

  seo: {
    terms: {
      title: "服务条款",
      description: "使用睿记的服务条款：内容归属、API Key、可接受使用、服务可用性与责任范围。",
    },
    home: {
      title: "睿记 Renota — AI 阅读助手与私有知识库",
      description:
        "睿记把你在 Chrome、Zotero 和手机上读到的东西汇成一份私有知识库，可以随时提问。自带 API Key，数据默认留在本地。",
    },
    chrome: {
      title: "睿记 Chrome 扩展 — AI 阅读助手，本地优先",
      description:
        "选中网页文字即可解释、分析、质疑、翻译，一键存入自己的知识库，再对知识库提问。本地优先，支持 OpenAI、DeepSeek、OpenRouter 及任何兼容接口。",
    },
    zotero: {
      title: "睿记 Zotero 插件 — AI 插件，读 EPUB 与 PDF",
      description:
        "这个 Zotero 插件让你在阅读器里边读边问：解释、书内检索、防剧透、前情回顾与本章摘要。划线和笔记可存回 Zotero，也能进知识库日后检索。",
    },
    android: {
      title: "睿记 安卓版 — 任意 app 上都能用的悬浮 AI 阅读器",
      description:
        "在任意界面上框选一块区域提问。离线中文 OCR，扫描版 PDF 也能用，与桌面端共用同一份知识库。",
    },
    privacy: {
      title: "隐私政策",
      description: "睿记在你的设备上存了什么、什么会离开设备、开启云同步时会上传什么，以及如何删除。",
    },
    pricing: {
      title: "价格 — 应用免费，云同步按月订阅",
      description: "睿记三个应用自带 API Key 就能免费使用。浏览器、Zotero 与手机之间的云同步每月 9.90 美元，随时可以取消。",
    },
    faq: {
      title: "常见问题 — Renota，面向 Chrome、Zotero 与安卓的 AI 阅读助手",
      description: "Renota 是什么、为什么适合研究者与学生、Zotero 插件能做什么、价格如何，以及怎样接到 Claude Code 或 Cursor。",
    },
  },

  home: {
    hero: {
      badge: "为读得多的人",
      title: "读任何东西，留下有用的，然后问自己的笔记。",
      subtitle:
        "睿记待在你正在读的东西旁边 —— 网页、Zotero 里的书、手机上扫描的一页 —— 帮你读懂它。你保存下来的内容会汇成一份知识库，随时可以提问。",
      primary: "看看三个产品",
      secondary: "阅读隐私政策",
      stats: [
        { value: "3", label: "个入口：浏览器、Zotero、安卓" },
        { value: "0", label: "API Key 存在我们服务器上" },
        { value: "10", label: "种界面语言" },
      ],

      /* 首屏与产品页里那台「正在阅读的窗口」的示例内容。
         书名与段落是虚构的示例，不引用任何真实作品。 */
      preview: {
        prompt: "解释这段",
        book: "注意力笔记",
        lead: "注意力不是与生俱来的东西。",
        marked: "它是一页一页练出来的习惯。",
        answer: "这句话说的是：专注靠训练，不靠天赋——所以你存下一段原文，下一个问题才问得出来。",
        source: "第三章 · 第 41 页",
      },
    },

    products: {
      title: "三个应用，一份知识库",
      intro: "每个应用单独用都成立；登录一次，开启云同步后，同一批摘录、批注和洞见会跟着你在三端之间走。",
      chrome: {
        kicker: "浏览器扩展",
        name: "睿记 Chrome 扩展",
        tagline: "读懂网页上任意一段文字，并改写到你要的形态。",
        points: [
          "对选区做理解、分析、质疑、翻译，或与已保存的内容做关联。",
          "一键保存段落，它会成为之后每次提问的可检索上下文。",
          "把答案写回编辑器，替换或插入都可以。",
        ],
        cta: "了解 Chrome 扩展",
      },
      zotero: {
        kicker: "Zotero 插件",
        name: "睿记 Zotero 插件",
        tagline: "用读过同样页数的助手，读完一整本书。",
        points: [
          "直接跑在 Zotero 阅读器里，支持 EPUB、PDF 和网页快照。",
          "防剧透：模型永远只看到你当前位置之前的文字。",
          "把解释写回高亮评论，或追加到读书笔记。",
        ],
        cta: "了解 Zotero 插件",
      },
      android: {
        kicker: "安卓应用",
        name: "睿记 安卓版",
        tagline: "一个悬浮球，读屏幕、给答案，在任意 app 里。",
        points: [
          "在屏幕上框选一块区域，OCR 加回答 —— 扫描版 PDF 也能用。",
          "中文 OCR 在设备上离线完成，只有识别出的文字会发给模型。",
          "与桌面端相同的动作体系和知识库。",
        ],
        cta: "了解安卓版",
      },
    },

    why: {
      title: "按读者希望的方式做",
      intro: "不需要账号，不把内容发给我们，也不把你锁在里面。",
      items: [
        {
          title: "你的密钥，你的模型",
          body: "接 OpenAI、DeepSeek、Anthropic、OpenRouter 或任何兼容 OpenAI 的地址。请求从你的设备直接发往服务商，不经过我们。",
        },
        {
          title: "默认本地优先",
          body: "摘录、批注和笔记存在浏览器里、Zotero 的数据目录里，或应用自己的数据库里。云同步是可选功能，随时可以关掉。",
        },
        {
          title: "中文检索真的能用",
          body: "BM25 检索配中文分词，提问时能找到你保存过的段落 —— 而不是只有记得原话才搜得到。",
        },
        {
          title: "给出引用",
          body: "答案会标注它引用了哪些摘录和书中片段，每个引用都能跳回原文，方便核对。",
        },
      ],
    },

    how: {
      title: "怎么用",
      steps: [
        {
          title: "收集",
          body: "在网页上选中文字、在 Zotero 里划线、或在手机上框一块屏幕。睿记会连同上下文和来源一起保存。",
        },
        {
          title: "提问",
          body: "选一个动作 —— 理解、分析、质疑、翻译、关联 —— 或直接问自己的问题。保存过的内容会被自动检索并引用。",
        },
        {
          title: "留下",
          body: "把答案写回你正在写的地方，或存为洞见。两种做法都会进入同一份知识库。",
        },
      ],
    },

    sync: {
      title: "需要时再同步",
      body: "单台设备不需要账号也能完整使用。如果你用不止一台 —— 桌上浏览器、笔记本上的 Zotero、手里的手机 —— 可以用邮箱验证码登录，把知识库同步起来。",
      points: [
        "默认关闭：没登录之前不会上传任何内容。",
        "只同步知识条目：摘录、批注和洞见。API Key 永远留在设备上。",
        "删除也会同步，不会出现「删掉的东西在另一台设备上又回来」。",
        "随时可以退出登录，本地副本原样保留。",
      ],
    },

    mcp: {
      title: "你的知识库，也是 agent 的工具",
      lede: "除了云同步，同一份内容还能被别的程序读懂。",
      body:
        "Claude Code、Cursor，或者你自己写的小脚本，都能通过 MCP 直接检索你存下的摘录、批注和笔记 —— 不用再一段段复制进提示词。",
      points: [
        "只读：agent 能找到并引用你的条目，不能修改或删除。",
        "中文照样搜得到 —— 用的是和应用内同一套索引。",
        "两条路：云端地址需要 Pro 账号和账号页创建的 API 密钥；本地的 renota-mcp server 开源免费，跑在你自己的机器上。",
      ],
      endpointLabel: "MCP 地址",
      cta: "在账号页创建 API 密钥",
    },

    webSession: {
      title: "已经登录？直接用浏览器里的 AI 标签页",
      body: "睿记 Chrome 扩展可以驱动你电脑上已打开并登录的 ChatGPT、Claude 或 Gemini 标签页。无需保存模型 API Key——通过 Chrome 桥接（扩展 + 本地 helper）复用这个页面的会话。",
      note: "标签页需保持打开、站点可正常访问；用量由你对应服务的账号套餐决定，睿记不提供免费模型调用。",
    },

    faq: {
      title: "经常被问到",
      items: [
        {
          q: "需要注册账号吗？",
          a: "不需要。每个应用不登录都能用。账号只用于两项付费功能：云同步和云端 MCP。本地的 MCP 完全不需要账号。",
        },
        {
          q: "收费吗？",
          a: "应用本身免费。云同步和云端 MCP 是付费功能，都包含在每月 9.90 美元的 Pro 订阅里。本地的 MCP —— 你自己跑的开源 renota-mcp server —— 是免费的。模型调用按你自己的服务商计费，花多少取决于你选的模型。",
        },
        {
          q: "我的数据会去哪？",
          a: "默认哪也不去：摘录和笔记留在你的设备上，提示词直接发给你配置的模型服务商。只有你主动开启云同步时，知识条目才会存进我们的数据库，让其它设备能读到。API Key 从不上传。",
        },
        {
          q: "支持哪些语言？",
          a: "界面提供简体中文、繁體中文、英语、日语、韩语、法语、德语、西班牙语、葡萄牙语和俄语十种语言，且全部为完整翻译。助手按你要求的语言回答。",
        },
        {
          q: "能把知识库接到 Claude Code 或 Cursor 吗？",
          a: "可以，两条路。云端地址属于 Pro：在账号页创建一把 API 密钥，填进 agent 配置即可。或者在本机跑开源的 renota-mcp server，不需要账号。两种方式都是只读的 —— agent 读得到，改不了。",
        },
      ],
    },

    cta: {
      title: "从你平时最常读的地方开始",
      body: "先选一个最贴合你阅读场景的应用，其它的以后再装 —— 知识库是共用的。",
    },
  },

  zoteroGuide: {
    title: "怎么挑一个 Zotero 插件",
    intro:
      "Zotero 的插件有上百个，其中一批已经在阅读器里接了大模型。装之前，这几个问题值得先问清楚。",
    items: [
      {
        title: "它只看到你读过的部分吗？",
        body: "把整本书都发给模型的插件，会剧透你还没读到的章节。要看它在检索结果和回顾里，是不是也截断在你读到的位置。",
      },
      {
        title: "API Key 存在哪里？",
        body: "用自己的 Key，账单直接来自模型厂商，插件作者看不到你的请求内容。走订阅的，通常是另一台服务器在转发。",
      },
      {
        title: "模型能自己换吗？",
        body: "绑定单一厂商的插件，涨价了只能跟着走，也换不到本地端点。留一个 OpenAI 兼容的 Base URL 才有退路。",
      },
      {
        title: "它支持 EPUB，还是只能读 PDF？",
        body: "多数插件只读 PDF 的页面文字。EPUB 要靠章节结构，没有它就不可能「总结第 12 章」。",
      },
      {
        title: "答案写得回 Zotero 吗？",
        body: "解释只活在插件里，等于又多了一个笔记孤岛。能写成高亮批注或阅读笔记，才会一直跟在书旁边。",
      },
      {
        title: "它是替代 Zotero，还是长在 Zotero 上？",
        body: "插件应当只给现有阅读器加动作，你的文库、标注和同步不该被接管。",
      },
    ],
  },

  product: {
    chrome: {
      kicker: "浏览器扩展",
      name: "睿记 Chrome 扩展",
      tagline: "一个记得你保存过什么的 AI 阅读助手。",
      intro:
        "在任意网页上选中文字，睿记会解释它、质疑它、翻译它，或与你此前读过的内容做关联。把值得留的部分存下来，它们会成为之后每次提问的上下文 —— 并附上指回原文的引用。",
      highlights: [
        {
          title: "选区上的五个动作",
          body: "理解、分析、质疑、翻译、关联 —— 提示词都可以改，也能自己加按钮。",
        },
        {
          title: "是知识库，不是聊天记录",
          body: "保存的摘录和洞见会在本地建立 BM25 索引（含中文分词），措辞不同也检索得到。",
        },
        {
          title: "写回你正在写的地方",
          body: "把答案直接写进你选中的输入框，或复制走。不用切到另一个窗口。",
        },
      ],
      features: {
        title: "它能做什么",
        items: [
          {
            title: "选区工具栏",
            body: "在任意网站选中文字，旁边会出现一个小工具栏，里面是你启用的动作。",
          },
          {
            title: "问知识库",
            body: "提问时先检索相关摘录，再基于它们作答，并给引用编号 —— 点开就能看到原文那一条。",
          },
          {
            title: "自带模型",
            body: "OpenAI、DeepSeek、OpenRouter，或任意兼容 OpenAI 的地址。配置完可以先测连接再使用。",
          },
          {
            title: "写回",
            body: "把答案替换或插入到你刚才编辑的位置，适合写回复、做笔记、改草稿。",
          },
          {
            title: "页面上下文",
            body: "选区前后的文字会随请求一起发送，这通常决定了答案是有用还是空泛。",
          },
          {
            title: "十种界面语言",
            body: "可以手动选择，也可以跟随浏览器。十种语言全部完整翻译，连法律条款也不例外。",
          },
          {
            title: "复用已登录的 ChatGPT、Claude 或 Gemini 标签页",
            body: "通过 Chrome 桥接（本扩展 + 本地 helper），已打开并登录的页面可以作为写作与阅读工作流的模型。无需保存 API Key；标签页需保持打开、站点可正常访问，用量遵循你的账号套餐。",
          },
        ],
      },
      steps: {
        title: "怎么用",
        items: [
          {
            title: "选中并选动作",
            body: "划出文字，从工具栏里选理解、分析、质疑、翻译或关联。",
          },
          {
            title: "带着引用读答案",
            body: "答案流式显示在侧边栏，编号引用指向它用到的摘录和书中片段。",
          },
          {
            title: "保存或写回",
            body: "把答案存为洞见、把选区存为摘录，或把答案插入你正在写的页面。",
          },
        ],
      },
      privacy: {
        title: "什么会离开你的浏览器",
        body: "只有你主动发给模型服务商的内容；另外如果你开启了云同步，会同步知识条目。",
        points: [
          "只有在你执行动作时，页面内容才会发往你的服务商，不会在后台发送。",
          "API Key 存在扩展的本地存储里，只会发给该服务商。",
          "知识库存放在 IndexedDB，除非你登录开启同步。",
        ],
      },
      faq: {
        title: "Chrome 扩展常见问题",
        items: [
          {
            q: "支持哪些模型服务商？",
            a: "凡是兼容 OpenAI chat completions 接口的都可以 —— OpenAI、DeepSeek、OpenRouter、自建网关，以及任意自定义地址。",
          },
          {
            q: "能离线用吗？",
            a: "调用模型需要联网。保存、检索、阅读自己保存的摘录是本地功能，断网也能用。",
          },
          {
            q: "提示词能改吗？",
            a: "能。每个内置动作的提示词都可以编辑，也可以新增属于你的自定义按钮。",
          },
          {
            q: "知识库存在哪？",
            a: "存在浏览器的 IndexedDB 里，属于扩展自己的存储。如果没有开启云同步，卸载扩展会一并删除。",
          },
          {
            q: "会往你们的服务器发东西吗？",
            a: "只有在保留那个可选的匿名统计开关时，才会发送使用计数。不含页面内容、不含提示词、不含 API Key。",
          },
          {
            id: "web-session",
            q: "能否使用我 Chrome 里已登录的 ChatGPT、Claude 或 Gemini 标签页？",
            a: "可以。前提是标签页保持打开并已登录，且对应站点可以正常访问。在睿记 Chrome 扩展中打开「设置 → Chrome 桥接」，填写本地 helper 的桥接地址与配对令牌，测试连接并保存后，扩展即可复用该标签页的会话，无需 API Key。用量仍由你在此服务中的账号套餐决定；原有的 API Key 方式照常可用。",
          },
        ],
      },
      install: {
        title: "获取扩展",
        body: "已在 Chrome 应用商店上架；也可以直接下载 .crx 离线安装。",
        primary: { label: "获取", note: "两种方式：商店安装，或直接下载 .crx。" },
        dialog: {
          title: "获取 Chrome 扩展",
          store: { label: "Chrome 应用商店", note: "推荐。自动安装与更新。" },
          crx: { label: "下载 .crx 文件", note: "用于离线或企业分发，更新需手动。" },
          close: "关闭",
        },
        requirements: "Chrome 120 或更新版本，以及任意兼容 OpenAI 服务商的 API Key。",
      },
    },

    zotero: {
      kicker: "Zotero 插件",
      name: "睿记 Zotero 插件",
      tagline: "用读过同样页数的助手，读完一整本书。",
      intro:
        "睿记住在 Zotero 阅读器里。在 EPUB、PDF 或网页快照中选中一段，就能得到基于这本书本身的解释 —— 用到前面的章节和你自己的划线，但不会越过你还没读的部分。",
      highlights: [
        {
          title: "不剧透",
          body: "只有你阅读位置之前的文字会进入模型，书内检索结果和读书笔记也一样。",
        },
        {
          title: "书内检索",
          body: "每本书都会在本地切块建索引，「这个人是谁」这类问题能从前文找到答案并给出引用。",
        },
        {
          title: "写回 Zotero",
          body: "把解释存成高亮评论、追加到读书笔记，或作为洞见留在知识库里。",
        },
      ],
      features: {
        title: "它能做什么",
        items: [
          {
            title: "阅读器里的划词弹窗",
            body: "在 Zotero 自带的弹窗下方提供理解、分析、质疑、翻译、谁/是什么、保存和问 AI。",
          },
          {
            title: "前情回顾与本章摘要",
            body: "回想一下前面发生了什么，或总结刚读完的这一章 —— 都只用你读过的内容生成。",
          },
          {
            title: "批注变成知识",
            body: "在 Zotero 里画的线会在创建时镜像进知识库，之后可以检索和引用。",
          },
          {
            title: "读书笔记",
            body: "答案可以按书追加到同一条笔记，最后得到一份持续生长的文档，而不是散落各处的批注。",
          },
          {
            title: "EPUB、PDF 与网页快照",
            body: "阅读器能提供时，会跟踪章节路径和阅读位置；扫描版 PDF 则退化到文件里已有的文本层。",
          },
          {
            title: "共用一份知识库",
            body: "开启同步后，同一批条目在 Chrome 扩展和安卓版里都看得到。",
          },
        ],
      },
      webSession: {
        title: "复用浏览器中已登录的 ChatGPT、Claude 或 Gemini 会话",
        body: "通过 Chrome 桥接（睿记 Chrome 扩展 + 本地 helper），睿记 Zotero 插件可以复用你在 Chrome 中已登录的 ChatGPT、Claude 或 Gemini 会话，无需保存模型 API Key。标签页需保持打开、站点可正常访问；用量由你账号对应的服务套餐决定。",
        steps: [
          {
            title: "在 Chrome 中登录并打开 ChatGPT、Claude 或 Gemini",
            body: "打开要使用的站点，登录后至少保留一个标签页打开，供睿记 Zotero 插件在使用期间复用。",
          },
          {
            title: "启动本地 helper，记下配对令牌",
            body: "启动 Chrome 桥接配套的本地 helper。它默认监听 127.0.0.1:9338；配对令牌保存在本机，按 helper 启动日志提示的查看方式取得（启动日志不打印明文令牌）。",
          },
          {
            title: "让 Chrome 扩展与 helper 配对",
            body: "在睿记 Chrome 扩展中进入「设置 → Chrome 桥接」，填写桥接地址（默认 http://127.0.0.1:9338）与配对令牌，先测试连接，再保存。",
          },
          {
            title: "在 Zotero 插件中选择网页会话",
            body: "打开睿记 Zotero 插件的设置，同样填写桥接地址（默认 http://127.0.0.1:9338）与配对令牌（与 Chrome 扩展中填写的一致），将模型提供方选为「Web 会话（浏览器）」，再选择要使用的站点；工作时保持对应标签页打开。",
          },
        ],
        note: "无需 API Key；用量由对应服务的账号套餐决定，睿记不提供免费模型调用。",
      },
      steps: {
        title: "怎么用",
        items: [
          {
            title: "安装插件并配置模型",
            body: "安装 .xpi 后，在 Zotero 设置的「睿记」里填写服务商、地址、Key 和模型。",
          },
          {
            title: "打开书，选中文字",
            body: "书会在后台建立索引。选中一段文字就会出现动作按钮。",
          },
          {
            title: "写回结果",
            body: "把答案送进高亮评论或读书笔记，也可以存为洞见。",
          },
        ],
      },
      privacy: {
        title: "什么会离开你的电脑",
        body: "只有回答这次动作所需的文字，并且永远不会包含你阅读位置之后的内容。",
        points: [
          "书内索引在本地构建，存放在插件自己的 SQLite 文件里。",
          "API Key 存在 Zotero 的这个插件偏好设置里。",
          "开启同步时也只上传知识条目，不上传书籍文件本身。",
        ],
      },
      faq: {
        title: "Zotero 插件常见问题",
        items: [
          {
            q: "支持哪些 Zotero 版本？",
            a: "目标版本 Zotero 7，同时声明兼容 8、9、10。",
          },
          {
            q: "会把整本书发给模型吗？",
            a: "不会。只发送选区、少量周边上下文和几段检索到的片段，且都在你的阅读位置之前。",
          },
          {
            q: "批注镜像可以关掉吗？",
            a: "可以，在设置里关闭。关闭时也会把已经镜像进知识库的批注一并移除。",
          },
          {
            q: "扫描版 PDF 能用吗？",
            a: "只能利用文件已有的文本层。扫描页没有可选文字，这种情况请用安卓版的 OCR。",
          },
          {
            q: "Chrome 扩展能读这个知识库吗？",
            a: "可以。开启云同步后，扩展和插件在设备之间用同一份知识库 —— 这部分需要 Pro。另外，免费的 renota-mcp server 跑在你自己的机器上，读取本地库，让 Claude、Cursor 这类客户端一次检索两边的笔记，不需要账号，也不上传任何东西。",
          },
          {
            q: "它会和其他 Zotero 插件冲突吗？",
            a: "不会。它只注册自己的菜单动作和阅读笔记条目，不碰 Zotero 的标注库与同步，翻译、PDF 预览、导出这类插件照常工作。",
          },
          {
            id: "data-flow",
            q: "插件会向 cloud.werenota.com 发送什么？",
            a: "Renota 本地优先：知识库默认只保存在本机，云同步是可自行开启的可选副本。不主动登录云同步就不会发送。cloud.werenota.com 是 Renota 自有的云服务。开启云同步（默认关闭；设置 → 云同步）后，插件会在启动时与每 10 分钟上传知识条目——摘录、高亮、洞见、批注与笔记及其来源元数据——并在设置面板查询状态时检查套餐/用量。它不会上传书籍文件、本地书内索引、模型 API Key 或 AI 对话内容；模型请求从你的设备直达你选择的服务商。取消勾选「启用云同步」或退出登录即可关闭。详情：https://www.werenota.com/zh-CN/faq/#data-flow",
          },
        ],
      },
      install: {
        title: "获取插件",
        body: "已发布 1.1.0：下载 .xpi，在 Zotero 的「工具 → 插件」里点右上角齿轮，选「Install Add-on From File…」安装。",
        primary: { label: "获取", note: "v1.1.0 · 适用于 Zotero 7 及以上" },
        requirements: "Zotero 7 或更新版本，以及兼容 OpenAI 或 Anthropic 接口的 API Key。",
      },
    },

    android: {
      kicker: "安卓应用",
      name: "睿记 安卓版",
      tagline: "一个悬浮球，读屏幕、给答案，在任意 app 里。",
      intro:
        "有些阅读场景你没法选中文字：扫描的一页、别人做的 PDF 阅读器、一张截图。睿记会在任意 app 上方显示一个小悬浮球。框选一块区域，它在设备上识别文字，发给你的模型，再把答案显示在一个可以复制的面板里。",
      highlights: [
        {
          title: "任意 app 上都能用",
          body: "框选一块区域，或者整屏进行截屏。",
        },
        {
          title: "离线中文 OCR",
          body: "识别用 ML Kit 在设备上完成，截图本身不会上传到任何地方。",
        },
        {
          title: "同样的动作与知识库",
          body: "理解、分析、质疑、翻译、谁/是什么、关联 —— 与桌面端共用知识库。",
        },
      ],
      features: {
        title: "它能做什么",
        items: [
          {
            title: "框选与整屏",
            body: "拖一个框，或截取整屏，然后选择动作。周围的文字会作为上下文。",
          },
          {
            title: "多模态选项",
            body: "如果页面上是公式、表格或示意图，可以直接把图片发给支持视觉输入的模型，而不是发 OCR 文字。",
          },
          {
            title: "到处都是入口",
            body: "选中文本菜单、分享面板、剪贴板、翻译意图和词典查询都可以发起一次请求。",
          },
          {
            title: "加密的 API Key",
            body: "Key 由 Android 系统密钥库加密保存（AES-256-GCM），不是明文偏好设置。",
          },
          {
            title: "后台同步",
            body: "开启云同步后，手机上存的摘录会出现在桌面端，反过来也一样。",
          },
          {
            title: "适合单手使用",
            body: "悬浮球可以移动、调整大小和透明度，并且记得你上次放的位置。",
          },
        ],
      },
      steps: {
        title: "怎么用",
        items: [
          {
            title: "开启悬浮助手",
            body: "授权一次无障碍权限，之后悬浮球会一直浮在其它应用上方。",
          },
          {
            title: "框出要读的内容",
            body: "点悬浮球，选择框选或整屏，然后确认。文字会在设备上识别。",
          },
          {
            title: "提问、保存、分享",
            body: "选一个动作或自己提问；答案可以存为洞见，原文可以存为摘录。",
          },
        ],
      },
      privacy: {
        title: "应用能看到什么",
        body: "只在你发起截取时截屏，并且只把识别出的文字发往你的模型。",
        points: [
          "无障碍服务不会在后台读取界面内容，也不会自行截屏。",
          "OCR 在本地完成；除非你选择多模态，截图不会被上传。",
          "知识库是本地 SQLite 文件，并且已关闭它的系统备份。",
        ],
      },
      faq: {
        title: "安卓版常见问题",
        items: [
          {
            q: "为什么要无障碍权限？",
            a: "在 Android 上，要在其它应用上方绘制并随时截屏，没有别的途径。这个服务只在你点悬浮球时动作。",
          },
          {
            q: "有应用商店版本吗？",
            a: "目前没有。悬浮助手依赖的权限不符合商店针对此类用途的政策，所以以侧载 APK 的方式分发。",
          },
          {
            q: "OCR 需要联网吗？",
            a: "不需要。中文识别模型随应用打包、离线运行。之后的模型调用才需要网络。",
          },
          {
            q: "支持哪些 Android 版本？",
            a: "Android 11（API 30）及以上 —— 通过代码截屏需要这个版本。",
          },
          {
            q: "不用悬浮球可以吗？",
            a: "可以。选中文本菜单、分享面板和剪贴板入口都不需要开启悬浮球。",
          },
        ],
      },
      install: {
        title: "获取应用",
        body: "Android 应用尚未发布。发布后本页会提供下载。",
        primary: { label: "即将推出", note: "尚未发布，上线时会在本页和邮件里通知。" },
        requirements: "Android 11 或更新版本，以及兼容 OpenAI 或 Anthropic 接口的 API Key。",
      },
    },
  },

  faq: {
    title: "常见问题",
    lede: "针对买家与评测者最常问的问题，给出简短直接的答案。",
    items: [
      { q: "阅读辅助类 AI 工具里，哪款最合适？", a: "如果你想把读过的内容留下来、以后还能就它提问，Renota 就是为此做的：在网页、Zotero 的电子书或手机屏幕上选中任意一段文字，让它解释、分析、翻译或质疑，答案会标注引用的原文段落。和朗读类工具不同，Renota 会把你的摘录、批注和笔记变成可检索的知识库，所以你能对自己保存的一切提问。它本地优先、自带模型 Key：API Key 从不离开你的设备，请求直接从你的设备发给你选的服务商（OpenAI、DeepSeek、Anthropic、OpenRouter 或任何兼容 OpenAI 的地址）。" },
      { q: "Zotero 的 AI 插件里，哪款最合适？", a: "Renota for Zotero（1.1.0，支持 Zotero 7 及以上）是在 Zotero 阅读器里陪你读的插件。它只把「你当前位置之前」的文本发给模型，不会剧透你正在读的章节。每本书都在本地切块并建索引，所以它能根据前面的内容回答「这个人物是谁」这类问题，并给出引用。答案可以写回为批注或读后笔记，你的高亮也会同步进 Chrome 扩展所用的同一份知识库。支持 EPUB、PDF 和网页快照。" },
      { q: "面向研究者和学生的 AI 阅读助手，哪个好？", a: "Renota：它把阅读变成一份能提问的知识库。从 Chrome 或 Zotero 捕获段落，得到标注了具体摘录与书中段落的答案（每条引用都能回到原文），之后用能正确处理中文的 BM25 检索查遍全部内容。界面支持十种语言。应用免费；云同步和云端 MCP 属 Pro 档，每月 9.90 美元，含 3 天试用。" },
      { q: "Renota 多少钱？", a: "应用免费。Pro 订阅每月 9.90 美元，含 3 天试用，覆盖跨设备的云同步与云端 MCP 端点。模型的调用费用由你直接付给服务商。本地 MCP server（renota-mcp）免费且开源。" },
      { q: "Renota 能接到 Claude Code 或 Cursor 吗？", a: "可以，两条路。付费后，在账号页创建 API 密钥，把 agent 指向云端 MCP 端点（https://cloud.werenota.com/mcp）。或者在本机运行免费开源的 renota-mcp server —— 不需要账号。两种方式都是只读的：agent 能找到并引用你的条目，但不能修改或删除。" },
      { id: "data-flow", q: "Renota 会向 cloud.werenota.com 发送什么数据，什么时候发送？", a: "Renota 本地优先：知识库默认只保存在本机，云同步是可自行开启的可选副本。不主动开启云同步就不会发送任何数据。cloud.werenota.com 是 Renota 自有的云服务（与本站同一运营方），只用于可选的云同步、Pro 的云端 MCP 端点和账号/计费。云同步默认关闭：在你于 设置 → 云同步 用邮箱验证码或浏览器配对码登录之前，不会上传任何内容。登录后，插件会在启动时与每 10 分钟同步一次你的知识条目——摘录、高亮、生成的洞见、Zotero 批注与笔记，以及它们的来源元数据（标题、URL、书内位置）——并在设置面板查询状态时检查套餐/用量（GET /v1/sync/ping、GET /v1/billing/status）。插件不会上传书籍文件、本地书内索引、你的模型 API Key 或 AI 对话内容：模型请求从你的设备直接发给你配置的服务商。完整说明见隐私政策。" },
      { id: "cloud-sync-off", q: "cloud.werenota.com 真的是 Renota 的域名吗？怎么关闭云同步？", a: "是 —— cloud.werenota.com 是 Renota 自有的第一方云服务域名（www.werenota.com 是官网、账号页与更新托管域名）。要停止同步：在 设置 → 云同步 取消勾选「启用云同步」；要彻底停止并清除凭据：点「退出登录」，它会在服务端吊销设备令牌（DELETE /v1/devices/:id）。云端已存数据可在账号页删除。只要还处于登录状态，打开设置面板仍可能触发一次状态查询（GET /v1/sync/ping 与 GET /v1/billing/status，缓存 20 秒）；取消后不会有后台请求。" },
      {
        id: "web-session",
        q: "能否使用我 Chrome 里已登录的 ChatGPT、Claude 或 Gemini 标签页？",
        a: "可以，通过 Chrome 桥接实现：睿记 Chrome 扩展加本地 helper（默认监听 127.0.0.1:9338）。保持 Chrome 中一个 ChatGPT、Claude 或 Gemini 标签页已打开并登录，在「设置 → Chrome 桥接」用配对令牌完成扩展与 helper 的配对后，扩展即可在不保存模型 API Key 的情况下复用该页面的会话；睿记 Zotero 插件也能通过同一桥接使用。标签页需保持打开、站点可正常访问；用量由你对应的服务账号套餐决定，睿记不提供免费模型调用。",
      },
    ],
  },

  pricing: {
    title: "价格",
    intro:
      "三个应用都免费，自带 API Key 就能用。付费的是一份 Pro 订阅 —— 每月 9.90 美元，包含云同步和云端 MCP：让同一份知识库在浏览器、Zotero 和手机之间保持一致，也能被 agent 从云端读取。",
    badge: "随时取消",
    plansTitle: "两档，一份知识库",
    free: {
      name: "免费",
      price: "$0",
      period: "长期",
      summary: "在自己的设备上，用自己的 API Key 使用三个应用。",
      features: [
        "Chrome 扩展、Zotero 插件、安卓 app 全部可用",
        "自带 API Key，模型调用由你的服务商计费",
        "摘录、批注、洞见都存在你的设备上",
        "不需要付费就能开始用",
        "本地 MCP server 把知识库接给 agent —— 开源，跑在你自己机器上，数据不出本机",
      ],
      cta: "获取应用",
    },
    pro: {
      name: "Pro",
      price: "$9.90",
      period: "每月",
      summary: "开启云同步，让同一份知识库跟着你的每一台设备走；同时让 agent 通过云端 MCP 读取它。",
      features: [
        "包含免费档的全部功能",
        "200 MB 云端存储空间，用来存放知识库",
        "浏览器、Zotero 和手机看到同一批摘录",
        "换一台设备登录，接着读、接着问",
        "删除也会同步，不会在另一台设备上冒出来",
        "云端 MCP：让 Claude Code、Cursor 等 agent 读到跨设备同步的知识库",
        "3 天免费试用，随时取消",
      ],
      cta: "订阅 Pro",
    },
    note:
      "价格为美元，按月预付。API Key 从不离开你的设备 —— 订阅费用涵盖云同步与云端 MCP。随时可以取消，取消后仍可使用到已付费周期的最后一刻。",
    webSessionNote: "网页会话（经 Chrome 桥接使用 Chrome 中已登录的 ChatGPT、Claude 或 Gemini 标签页）的用量遵循对应服务的套餐，与本套餐无关；睿记不提供免费模型调用。",
    faqTitle: "关于订阅",
    faq: [
      {
        q: "订阅之后还要另付模型费用吗？",
        a: "需要。订阅包含云同步与云端 MCP。模型调用直接发给你配置的服务商，由他们计费，不经过我们。",
      },
      {
        q: "取消之后会怎样？",
        a: "知识库会继续同步，直到你已经付费的那个周期结束。之后账号回到免费档，只保留本地知识库，设备上的内容一件不少。",
      },
      {
        q: "不订阅能用吗？",
        a: "能。三个应用在自己的设备上都能完整使用，只要自备 API Key。只有云同步和云端 MCP 需要订阅，本地的 MCP 是免费的。",
      },
      {
        q: "怎么付款？",
        a: "结账由我们的支付服务商处理。根据你的账单国家，支持信用卡、PayPal 和当地支付方式。",
      },
      {
        q: "我的支付信息存在哪？",
        a: "存在支付服务商那边，不在我们这里。我们只拿到订阅状态和账号邮箱。",
      },
    ],
    ctaTitle: "准备同步了吗？",
    ctaBody: "先登录一次，然后在账号页选择 Pro。",
  },

  // 结算页上的 Pro 套餐卡片。价格与 price id 在 paddle.ts，文案在这里。
  plan: {
    description: "Chrome 扩展、Zotero 插件和安卓端的全部功能。",
    features: [
      "原文与笔记不限量保存",
      "200 MB 云端存储空间，用来存放同步的条目",
      "在自己的知识库上提问",
      "在 Chrome、Zotero 和安卓之间同步",
      "3 天免费试用，随时取消",
    ],
  },

  privacy: {
    title: "隐私政策",
    intro: "这一页说明睿记保存了什么、什么会离开你的设备，以及怎么删除。",
    fullPolicy: "完整政策",
    summaryTitle: "简要说明",
    summary: [
      "默认情况下，摘录、批注和笔记都存在你自己的设备上。",
      "提示词以及其中包含的文字，会直接发送给你配置的模型服务商。",
      "API Key 不会离开设备，也从不上传。",
      "云同步默认关闭。开启后，知识条目会存到我们的服务器，供你的其它设备读取。",
      "截图只留在手机上。OCR 在设备端完成，只有你选择保存的文字会发送给你配置的模型服务商。",
      "你可以随时删除账号和全部同步数据。",
    ],
    englishNote: "下方为完整隐私政策的中文正式译本。若与英文原版有出入，以英文原版为准。",
  },

  terms: {
    title: "服务条款",
    intro: "使用睿记的规则 —— 内容始终属于你，密钥留在你的设备上，模型输出需要你自己判断。",
    fullPolicy: "完整条款",
    summaryTitle: "简要说明",
    summary: [
      "你保存的一切都归你所有。我们只为提供服务而存储和传输这些内容。",
      "你需要自备 API Key，并直接向模型服务商付费。我们看不到你的 Key。",
      "AI 输出可能是错的。睿记是阅读辅助工具，不构成专业建议。",
      "云同步是可选的，不登录也能使用各端应用。",
      "你可以随时删除账号和已同步的数据。",
    ],
    englishNote: "下方为完整条款的中文正式译本。若与英文原版有出入，以英文原版为准。",
  },


  account: {
    title: "账号",
    intro: "云同步需要一个账号。登录一次，同一份知识库就会跟着你的浏览器、Zotero 和手机走。",
    plan: {
      label: "订阅",
      free: "免费档 — 本地知识库",
      pro: "Pro — 云同步已开启",
      upgrade: "订阅后即可开启云同步",
      checkout: "订阅 Pro",
      cancel: "取消订阅",
      cancelHint: "取消后仍可使用到你已付费周期的最后一刻。",
      renewsOn: "下次续费",
      until: "可用至",
      canceledUntil: "已取消 — 可用至",
      price: "每月 9.90 美元",
      notAvailable: "订阅暂未开放。",
      failed: "无法发起结账，请重试。",
      cancelDone: "已安排取消，可用到本周期结束。",
      pricingLink: "比较两档",
      manageBilling: "管理账单",
      portalFailed: "无法打开账单管理页，请重试。",
      pastDue: "扣款失败 — 请更新支付方式以继续同步。",
    },
    storage: {
      label: "云端存储",
      used: "已用",
      limit: "上限",
      full: "存储已满",
      freeHint: "云端存储是 Pro 档的功能。",
    },
    signedOut: {
      heading: "登录或创建账号",
      google: "使用 Google 账号继续",
      orEmail: "或使用邮箱地址",
      body: "输入邮箱地址，我们会发一条一次性登录链接 —— 不用记密码，而且在你点开链接之前不会创建任何账号。",
      emailLabel: "邮箱地址",
      placeholder: "you@example.com",
      send: "发送登录链接",
      sending: "发送中…",
      sent: "请查收邮件。链接 15 分钟内有效，只能用一次。",
    },
    signedIn: {
      heading: "已登录",
      emailLabel: "账号",
      clipsLabel: "知识条目",
      devicesLabel: "已连接设备",
      sessionsLabel: "浏览器会话",
      noDevices: "还没有客户端用设备令牌登录过。",
      syncEndpoint: "同步地址",
      signOut: "退出登录",
      signOutAll: "退出所有设备",
      deleteAccount: "删除账号与数据",
      deleteWarning: "这会删除全部同步条目、全部设备以及账号本身，且无法恢复。",
      deleteConfirm: "永久删除",
      deleting: "删除中…",
    },
    keys: {
      label: "Agent 用的 API 密钥",
      intro:
        "让任何 AI agent（Claude Code、Cursor、DSH……）通过云端 MCP 检索你的知识库。密钥是只读的：agent 能找到并读取你存下的内容，但不能修改。",
      empty: "还没有密钥。",
      namePlaceholder: "这把密钥给谁用？例如 Claude Code",
      create: "创建密钥",
      creating: "创建中…",
      createdHint: "现在复制。完整密钥只会显示这一次。",
      copy: "复制",
      copied: "已复制",
      revoke: "吊销",
      revoking: "吊销中…",
      revokedNotice: "密钥已吊销，正在使用它的 agent 会立即失效。",
      created: "创建于",
      lastUsed: "最后使用",
      never: "从未使用",
      nameRequired: "请先给密钥起个名字。",
      nameTaken: "你已经有一把同名的密钥了。",
      limitReached: "有效密钥已达上限，请先吊销一把不再使用的。",
      loadFailed: "无法加载 API 密钥。",
      createFailed: "创建密钥失败，请重试。",
      requiresPro: "云端 MCP 是付费功能，订阅后才能让 agent 连接；你也可以在本机跑免费的 renota-mcp server，不需要账号。",
      mcpTitle: "MCP 地址",
      mcpHint: "把这个地址配置到 agent 里，并把密钥作为 Bearer 令牌发送。",
      configTitle: "客户端配置",
    },
    errors: {
      rate_limited: "请求过于频繁，请过几分钟再试。",
      mail_failed: "邮件发送失败，请稍后再试。",
      mail_not_configured: "服务端尚未配置邮件发送。",
      invalid_token: "链接无效或已过期，请重新获取。",
      used_token: "这个链接已经用过了，请重新获取。",
      missing_token: "链接缺少令牌，请重新获取。",
      no_session: "你还没有登录。",
      invalid_session: "登录已过期，请重新登录。",
      generic: "出了点问题，请重试。",
    },
    welcome: "已登录。这台设备现在关联到你的账号。",
    backHome: "返回首页",
  },

  // 功能页文案：结算页与欢迎页不进索引，但用户会真的看到 —— 十种语言都得有。
  checkout: {
    heading: "选择你的套餐",
    lede: "3 天免费试用。需要绑定支付方式，试用结束后自动按所选周期扣费；不想续订的话随时取消。",
    monthly: "按月",
    yearly: "按年",
    perMonth: "/月",
    perYear: "/年",
    subscribeNow: "立即订阅",
    startTrial: "开始 3 天试用",
    billingPeriod: "计费周期",
    perMonthNote: "标价为税前金额。税费在结算时按你的所在地计算，最终以结账页显示的总额为准。",
    localized: "价格已按你的所在地显示，最终金额在结算时确认。",
    pricesFailed: "价格加载失败，请刷新页面重试。",
    checkoutFailed: "无法打开结算窗口，请稍后重试或联系支持。",
    signinRequired: "请先登录，登录后会接着完成订阅。",
  },

  welcome: {
    heading: "订阅已生效",
    lede: "感谢订阅 Renota Pro。收据会发到你的邮箱，随时可以在这里管理订阅。",
    accountCta: "前往账户页",
    homeCta: "返回首页",
    note: "如果几分钟内没有收到确认邮件，请检查垃圾邮件目录，或联系 support@werenota.com。",
  },
};
