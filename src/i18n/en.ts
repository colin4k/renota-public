// English copy. This file is the source of truth for the content shape:
// every other locale is typed against `typeof en`, so a missing field fails the build.

export const en = {
  siteName: "Renota",

  nav: {
    chrome: "Chrome",
    zotero: "Zotero",
    android: "Android",
    pricing: "Pricing",
    privacy: "Privacy",
    account: "Account",
    menu: "Menu",
    faq: "FAQ",
    language: "Language",
    home: "Home",
  },

  footer: {
    tagline: "One private knowledge base across the browser, Zotero and your phone.",
    products: "Products",
    resources: "Support",
    legal: "Legal",
    privacy: "Privacy policy",
    terms: "Terms of service",
    copyright: "Renota",
    discord: "Discord",
    mail: "Mail",
    madeFor: "Made for people who read a lot.",
  },

  common: {
    learnMore: "Learn more",
    install: "Get it",
    readMore: "Read more",
    faq: "Frequently asked",
    onThisPage: "On this page",
    backToHome: "Back to home",
    languageLabel: "Language",
    skipToContent: "Skip to content",
    productsNav: "Products",
    free: "Free",
    byoKey: "Your own API key",
    localFirst: "Local-first",
    cloudSync: "Optional cloud sync",
    multiLanguage: "10 interface languages",
    highlights: "Why it stands out",
    updated: "Last updated",
    requirements: "Requirements",
    note: "Note",
    status: "Status",
    comingSoon: "Coming soon",
    comingSoonNote: "Not released yet — we will announce it here and by email.",
    available: "Available",
  },

  seo: {
    terms: {
      title: "Terms of Service",
      description:
        "The terms that govern your use of Renota: your content, your API keys, acceptable use, availability, and liability.",
    },
    home: {
      title: "Renota — AI Reading Assistant & Private Knowledge Base",
      description:
        "Renota is an AI reading assistant for Chrome, Zotero and Android. Save what you read into one private, local-first personal knowledge base you can ask questions to — with your own API key.",
    },
    chrome: {
      title: "AI Reading Assistant Chrome Extension · Renota",
      description:
        "Explain, analyze, challenge and translate any selected text, save it to your own knowledge base, and ask that library questions. Local-first, works with OpenAI, DeepSeek, OpenRouter or any compatible API.",
    },
    zotero: {
      title: "Zotero AI Plugin for EPUB & PDF Reading · Renota",
      description:
        "A Zotero AI plugin for EPUB and PDF books: explanations grounded in what you've read, in-book search, chapter recaps and spoiler protection. Highlights and notes stay in Zotero.",
    },
    android: {
      title: "Renota for Android — a floating AI reader for any app",
      description:
        "Select any region on screen and ask about it. Offline Chinese OCR, works with scanned PDFs, and shares the same knowledge base as the desktop apps.",
    },
    privacy: {
      title: "Privacy policy",
      description:
        "What Renota stores on your device, what leaves it, when cloud sync uploads anything, and how to delete it.",
    },
    pricing: {
      title: "Renota Pricing: Free Apps, Pro Cloud Sync & MCP",
      description:
        "Renota is free with your own API key. Cloud sync across the browser, Zotero and your phone is US$9.90 per month. Cancel anytime.",
    },
    faq: {
      title: "Renota FAQ: AI Reading Assistant, Zotero Plugin & MCP",
      description: "What Renota is, why it fits researchers and students, what the Zotero plugin does, what it costs, and how to connect it to Claude Code or Cursor.",
    },
  },

  home: {
    hero: {
      badge: "For people who read a lot",
      title: "Read anything. Keep what matters. Ask your own notes.",
      subtitle:
        "Renota sits next to whatever you are reading — a web page, a book in Zotero, a scanned page on your phone — and helps you understand it. Everything you save becomes one knowledge base you can ask questions to.",
      primary: "See the products",
      secondary: "Read the privacy policy",
      stats: [
        { value: "3", label: "surfaces: browser, Zotero, Android" },
        { value: "0", label: "API keys stored on our servers" },
        { value: "10", label: "interface languages" },
      ],

      /* 首屏与产品页里那台「正在阅读的窗口」的示例内容。
         书名与段落是虚构的示例，不引用任何真实作品。 */
      preview: {
        prompt: "Explain this passage",
        book: "Notes on Attention",
        lead: "Attention is not something you are born with.",
        marked: "It is a practice you keep, one page at a time.",
        answer: "The claim is that focus is trained, not given — which is why saving a passage makes the next question easier to ask.",
        source: "Chapter 3, p. 41",
      },
    },

    products: {
      title: "Three apps, one knowledge base",
      intro:
        "Each app is useful on its own. Sign in once and, when cloud sync is enabled, the same clips, highlights and insights follow you across all three.",
      chrome: {
        kicker: "Browser extension",
        name: "Renota for Chrome",
        tagline: "Understand and rewrite anything you read on the web.",
        points: [
          "Explain, analyze, challenge, translate, or connect a selection to what you already saved.",
          "Save a passage in one click; it becomes searchable context for every later question.",
          "Write the answer back into the editor, replacing or inserting it.",
        ],
        cta: "Explore the Chrome extension",
      },
      zotero: {
        kicker: "Zotero plugin",
        name: "Renota for Zotero",
        tagline: "Read whole books with an assistant that has read the same pages you have.",
        points: [
          "Works inside the Zotero reader for EPUB, PDF and web snapshots.",
          "Spoiler protection: the model only ever sees text up to your reading position.",
          "Write explanations back as highlight comments or into your reading note.",
        ],
        cta: "Explore the Zotero plugin",
      },
      android: {
        kicker: "Android app",
        name: "Renota for Android",
        tagline: "A floating ball that reads the screen and answers, in any app.",
        points: [
          "Select a region on screen and get OCR plus an answer — including scanned PDFs.",
          "Runs offline Chinese OCR on the device; only the recognized text is sent to your model.",
          "The same actions and knowledge base as the desktop apps.",
        ],
        cta: "Explore the Android app",
      },
    },

    why: {
      title: "Built the way a reader would want it",
      intro: "No account required, no content sent to us, no lock-in.",
      items: [
        {
          title: "Your key, your model",
          body: "Connect OpenAI, DeepSeek, Anthropic, OpenRouter or any OpenAI-compatible endpoint. Requests go straight from your device to the provider — never through us.",
        },
        {
          title: "Local-first by default",
          body: "Clips, highlights and notes live in your browser, in Zotero's data folder, or in the app's database. Cloud sync is opt-in and can be switched off at any time.",
        },
        {
          title: "Retrieval that works in Chinese",
          body: "BM25 search with proper CJK tokenization, so saved passages are actually found when you ask about them — not just when you remember the exact words.",
        },
        {
          title: "Shows its sources",
          body: "Answers cite the clips and book passages they used, and every citation links back to the original text so you can check it.",
        },
      ],
    },

    how: {
      title: "How it works",
      steps: [
        {
          title: "Capture",
          body: "Select text on a web page, highlight a passage in Zotero, or frame a region on your phone. Renota saves it with its context and source.",
        },
        {
          title: "Ask",
          body: "Pick an action — understand, analyze, challenge, translate, connect — or ask your own question. Your saved material is retrieved and cited automatically.",
        },
        {
          title: "Keep",
          body: "Write the answer back where you were working, or save it as an insight. Either way it joins the same knowledge base.",
        },
      ],
    },

    sync: {
      title: "Sync when you want it",
      body: "Everything works on one device without an account. If you use more than one — browser at your desk, Zotero on a laptop, phone in hand — you can sign in with an email code and sync your knowledge base.",
      points: [
        "Off by default: nothing is uploaded until you sign in.",
        "Only your clips, highlights and insights are synced. API keys never leave the device.",
        "Deletions sync too, so a deleted clip does not reappear on another device.",
        "Sign out at any time; the local copy stays where it is.",
      ],
    },

    mcp: {
      title: "Your knowledge base, as a tool for agents",
      lede: "Beyond cloud sync, the same material can be read by other programs.",
      body:
        "Claude Code, Cursor, or a small script you wrote yourself can search your clips, highlights and notes over MCP — no more pasting passages into the prompt by hand.",
      points: [
        "Read-only: an agent can find and quote your entries, never change or delete them.",
        "Chinese queries work too — it uses the same index as the apps.",
        "Two ways in: the cloud endpoint needs a Pro account and an API key from the account page; the local renota-mcp server is free, open source, and runs on your own machine.",
      ],
      endpointLabel: "MCP endpoint",
      cta: "Create an API key on the account page",
    },

    webSession: {
      title: "Already signed in? Use your browser's AI tabs",
      body: "Renota for Chrome can talk to a ChatGPT, Claude or Gemini tab that is already open and signed in on your computer. No model API key needed: the Chrome bridge (extension plus local helper) reuses that page's session.",
      note: "The tab must stay open and the site reachable. Usage limits follow your plan with that service; Renota does not provide free model calls.",
    },

    faq: {
      title: "Questions people ask",
      items: [
        {
          q: "Do I need an account?",
          a: "No. Each app works without one. An account is only needed for the two paid features — cloud sync and the cloud MCP endpoint. Local MCP needs no account at all.",
        },
        {
          q: "Is it free?",
          a: "The apps are free. Cloud sync and the cloud MCP endpoint are the paid features, and both come with the Pro subscription at US$9.90 per month. Local MCP — the open-source renota-mcp server you run yourself — is free. You pay your model provider directly for API usage — the cost depends on which model you choose.",
        },
        {
          q: "Where does my data go?",
          a: "By default nowhere: clips and notes stay on your device and prompts go directly to the model provider you configured. If you enable cloud sync, your knowledge entries are stored in our database so your other devices can read them. API keys are never uploaded.",
        },
        {
          q: "Which languages are supported?",
          a: "The interface ships in ten languages — English, Simplified Chinese, Traditional Chinese, Japanese, Korean, French, German, Spanish, Portuguese and Russian — and all of them are fully translated. The assistant answers in whatever language you ask it to.",
        },
        {
          q: "Can I connect my knowledge base to Claude Code or Cursor?",
          a: "Yes, two ways. The cloud endpoint is part of Pro: create an API key on the account page and point your agent at it. Or run the free, open-source renota-mcp server locally, with no account. Either way access is read-only: an agent can read your entries, not change them.",
        },
      ],
    },

    cta: {
      title: "Start with the surface you already read on",
      body: "Pick the app that matches where most of your reading happens. You can add the others later — the knowledge base is shared.",
    },
  },

  /* Zotero 页专用的一段选购指南：插件这个品类里用户真正会问的问题，
     也是「zotero plugin epub」「zotero ai plugin api key」这类长尾词的落点。 */
  zoteroGuide: {
    title: "How to choose a Zotero AI plugin (EPUB & PDF)",
    intro:
      "There are dozens of Zotero plugins, and several now put a model inside the reader. These are the questions worth asking before you install one.",
    items: [
      {
        title: "Does it see only what you have read?",
        body: "A plugin that sends the whole book to the model can spoil the chapter you are still on. Look for one that cuts the text at your reading position, in search results and recaps too.",
      },
      {
        title: "Where does the API key live?",
        body: "With your own key the provider bills you directly and the plugin author never sees your traffic. A subscription usually means the text passes through someone else's server.",
      },
      {
        title: "Can you pick the model?",
        body: "A plugin tied to one vendor cannot follow price changes or move to a local endpoint. An OpenAI-compatible base URL keeps that choice open.",
      },
      {
        title: "Does it handle EPUB, or only PDF?",
        body: "Most plugins only read PDF page text. EPUB needs chapter paths — which is what makes a recap of chapter 12 possible at all.",
      },
      {
        title: "Do the answers go back into Zotero?",
        body: "If explanations only live inside the plugin, you have built another notes silo. Highlight comments and reading notes keep them next to the book.",
      },
      {
        title: "Does it replace Zotero, or sit beside it?",
        body: "A plugin should add actions to the existing reader and leave your library, annotations and sync untouched.",
      },
    ],
  },

  product: {
    chrome: {
      kicker: "Browser extension",
      name: "Renota for Chrome",
      tagline: "An AI reading assistant that remembers what you saved.",
      intro:
        "Select text on any page and Renota explains it, challenges it, translates it, or connects it to what you read before. Save the parts worth keeping and they become context for every later question — with citations back to the source.",
      highlights: [
        {
          title: "Five actions on a selection",
          body: "Understand, analyze, challenge, translate, connect — each with a prompt you can edit, plus any custom buttons you add.",
        },
        {
          title: "A knowledge base, not a chat log",
          body: "Saved clips and insights are indexed locally with BM25 and CJK tokenization, so retrieval finds them even when your wording differs.",
        },
        {
          title: "Writes where you are working",
          body: "Put the answer straight into the editor you selected from, or copy it. No round trip through another window.",
        },
      ],
      features: {
        title: "What it does",
        items: [
          {
            title: "Selection toolbar",
            body: "A small toolbar appears next to your selection on any site, with the actions you enabled.",
          },
          {
            title: "Ask your library",
            body: "Ask a question and Renota retrieves the relevant clips first, answers from them, and numbers its citations so you can open the exact source.",
          },
          {
            title: "Bring your own model",
            body: "OpenAI, DeepSeek, OpenRouter, or any OpenAI-compatible base URL. Test the connection from settings before you rely on it.",
          },
          {
            title: "Writing back",
            body: "Replace or insert the answer into the field you came from — useful for replies, notes and drafts.",
          },
          {
            title: "Page context",
            body: "The text around your selection travels with the request, which is usually the difference between a generic and a useful answer.",
          },
          {
            title: "Ten interface languages",
            body: "Pick a language or follow the browser. All ten are fully translated, down to the legal pages.",
          },
          {
            title: "Reuse signed-in ChatGPT, Claude or Gemini tabs",
            body: "With the Chrome bridge (extension plus local helper), a page already open and signed in can act as the model for your writing and reading workflows. No API key to store. The tab must stay open and the site reachable; usage follows your account's plan.",
          },
        ],
      },
      steps: {
        title: "How to use it",
        items: [
          {
            title: "Select and pick an action",
            body: "Highlight text, then choose understand, analyze, challenge, translate or connect from the toolbar.",
          },
          {
            title: "Read with citations",
            body: "The answer streams into the side panel. Numbered citations point at the clips and book passages it used.",
          },
          {
            title: "Save or write back",
            body: "Keep the answer as an insight, save the selection as a clip, or insert the answer into the page you are writing in.",
          },
        ],
      },
      privacy: {
        title: "What leaves your browser",
        body: "Only what you send to your model provider, plus optional cloud sync if you turn it on.",
        points: [
          "Page content is sent to your provider only when you run an action, never in the background.",
          "Your API key is stored in the extension's local storage and sent only to that provider.",
          "Your knowledge base stays in IndexedDB unless you sign in for sync.",
        ],
      },
      faq: {
        title: "Chrome extension questions",
        items: [
          {
            q: "Which model providers work?",
            a: "Anything that speaks the OpenAI chat completions API — OpenAI, DeepSeek, OpenRouter, self-hosted gateways — plus any custom base URL.",
          },
          {
            q: "Does it work offline?",
            a: "The extension needs a network connection for model calls. Saving, searching and reading your own clips works locally without one.",
          },
          {
            q: "Can I edit the prompts?",
            a: "Yes. Each built-in action has an editable prompt, and you can add custom buttons with their own prompt.",
          },
          {
            q: "Where is my knowledge base stored?",
            a: "In the browser's IndexedDB, scoped to the extension. Uninstalling the extension removes it unless you enabled cloud sync.",
          },
          {
            q: "Does it send anything to your servers?",
            a: "Only anonymous usage counters, and only if you leave the opt-in telemetry switch on. No page content, no prompts, no API keys.",
          },
          {
            id: "web-session",
            q: "Can Renota use the ChatGPT, Claude or Gemini tab I'm already signed in to?",
            a: "Yes. Keep the tab open and signed in, and make sure the site loads normally. In Renota for Chrome, open Settings → Chrome bridge, enter the address and pairing token for the local helper, then test and save. After that, the extension can use that tab's session without an API key. Usage limits still follow your plan with the service; the API key option keeps working as before.",
          },
        ],
      },
      install: {
        title: "Get the extension",
        body: "Available now on the Chrome Web Store, or download the .crx to install it offline.",
        primary: { label: "Get", note: "Two ways in: the Web Store, or a direct .crx download." },
        dialog: {
          title: "Get Renota for Chrome",
          store: { label: "Chrome Web Store", note: "Recommended. Installs and updates automatically." },
          crx: { label: "Download the .crx file", note: "For offline or managed installs. Updates are manual." },
          close: "Close",
        },
        requirements: "Chrome 120 or newer. An API key from any OpenAI-compatible provider.",
      },
    },

    zotero: {
      kicker: "Zotero plugin",
      name: "Renota for Zotero",
      tagline: "Read whole books with an assistant that has read the same pages you have.",
      intro:
        "Renota lives inside the Zotero reader. Select a passage in an EPUB, a PDF or a web snapshot and get an explanation grounded in this book — the earlier chapters, your own highlights, and nothing you have not read yet.",
      highlights: [
        {
          title: "No spoilers",
          body: "Only text before your reading position reaches the model, including search results and reading notes. Read a mystery without ruining it.",
        },
        {
          title: "In-book search",
          body: "Every book is chunked and indexed locally, so questions like who a character is can be answered from earlier passages with citations.",
        },
        {
          title: "Writes back into Zotero",
          body: "Save an explanation as a highlight comment, append it to a reading note, or keep it as an insight in your knowledge base.",
        },
      ],
      features: {
        title: "What it does",
        items: [
          {
            title: "Selection popup in the reader",
            body: "Understand, analyze, challenge, translate, who/what, save, ask — right below Zotero's own selection popup.",
          },
          {
            title: "Recap and chapter summary",
            body: "Get a reminder of what happened so far, or a summary of the chapter you just finished, built from text before your position.",
          },
          {
            title: "Your Zotero annotations become knowledge",
            body: "Highlights made in Zotero are mirrored into the knowledge base as they are created, so they can be searched and cited later.",
          },
          {
            title: "Reading notes",
            body: "Answers can be appended to a note per book, giving you one growing document instead of scattered annotations.",
          },
          {
            title: "Works on EPUB, PDF and snapshots",
            body: "Chapter paths and reading position are tracked where the reader exposes them; scanned PDFs fall back to whatever text layer exists.",
          },
          {
            title: "Shares one knowledge base",
            body: "The same clips are visible in the Chrome extension and the Android app when sync is enabled.",
          },
        ],
      },
      webSession: {
        title: "Use your browser's signed-in ChatGPT, Claude or Gemini session",
        body: "With the Chrome bridge (the Renota Chrome extension plus the local helper), Renota for Zotero can reuse a ChatGPT, Claude or Gemini session that is already signed in in your Chrome. No model API key needed. The tab must stay open and the site reachable; usage limits follow your account's plan with the service.",
        steps: [
          {
            title: "Sign in to ChatGPT, Claude or Gemini in Chrome and leave the site open in a tab",
            body: "Open the site you want to use in Chrome, sign in, and keep at least one tab open while Renota for Zotero runs.",
          },
          {
            title: "Start the local helper and copy the pairing token",
            body: "Start the local helper that comes with the Chrome bridge. It listens on 127.0.0.1:9338 by default. The helper's startup output tells you how to view the pairing token; the startup log does not print the token itself.",
          },
          {
            title: "Pair the Chrome extension with the helper",
            body: "In Renota for Chrome, go to Settings → Chrome bridge, enter the helper address (default http://127.0.0.1:9338) and the pairing token, then test the connection and save.",
          },
          {
            title: "Choose the web session in Renota for Zotero",
            body: "In the Renota for Zotero settings, also enter the bridge address (default http://127.0.0.1:9338) and the pairing token (the same one you entered in the Chrome extension), choose Web session (browser) as the model provider, pick the site you want to use, and keep its tab open while you work.",
          },
        ],
        note: "No API key. Usage follows your plan with the service; Renota does not provide free model calls.",
      },
      steps: {
        title: "How to use it",
        items: [
          {
            title: "Install the plugin and set a model",
            body: "Install the .xpi, then fill in the provider, base URL, key and model in Zotero's settings under Renota.",
          },
          {
            title: "Open a book and select text",
            body: "The book is indexed in the background. Select a passage to get the action buttons.",
          },
          {
            title: "Write it back",
            body: "Send the answer to a highlight comment or your reading note, or keep it as an insight.",
          },
        ],
      },
      privacy: {
        title: "What leaves your machine",
        body: "Only the text needed to answer the action you started, and never text after your reading position.",
        points: [
          "The book index is built and stored locally in a plugin-owned SQLite file.",
          "Your API key lives in Zotero's preferences for this plugin.",
          "Sync, if enabled, uploads knowledge entries only — never the book file.",
        ],
      },
      faq: {
        title: "Zotero plugin questions",
        items: [
          {
            q: "Which Zotero versions are supported?",
            a: "Zotero 7 is the target, with compatibility declared for 8, 9 and 10.",
          },
          {
            q: "Does it send the whole book to the model?",
            a: "No. Only the selection, a little surrounding context and a handful of retrieved passages are sent — all from before your reading position.",
          },
          {
            q: "Can I turn off annotation mirroring?",
            a: "Yes, in settings. Turning it off also removes annotations that were already mirrored into the knowledge base.",
          },
          {
            q: "Does it work with scanned PDFs?",
            a: "Only to the extent the file has a text layer. Scanned pages have nothing to select, so use the Android app's OCR for those.",
          },
          {
            q: "Can the Chrome extension read this library?",
            a: "Yes. With cloud sync on, the extension and the plugin share the same knowledge base across devices — that part needs Pro. Separately, the free renota-mcp server runs on your own machine, reads the local library and lets Claude, Cursor and other agents search both sides at once, with no account and nothing uploaded.",
          },
          {
            q: "Does it work alongside other Zotero plugins?",
            a: "Yes. It registers its own menu actions and its own reading-note entry, and leaves Zotero's annotation store and sync untouched — translators, PDF previews and export plugins keep working as before.",
          },
          {
            id: "data-flow",
            q: "What does the plugin send to cloud.werenota.com?",
            a: "Renota is local-first: your knowledge lives on your device by default, and cloud sync is an optional copy you turn on yourself. Nothing until you sign in to cloud sync yourself. cloud.werenota.com is Renota's own cloud service. With cloud sync on (off by default; Settings → Cloud sync), the plugin uploads knowledge entries — clips, highlights, insights, annotations and notes with their source metadata — on startup and every 10 minutes, plus a plan/usage check when the settings panel asks. It does not upload book files, the local book index, model API keys or AI conversations; model requests go straight from your device to the provider you configured. Turn it off by unticking Enable cloud sync or signing out. Details: https://www.werenota.com/faq/#data-flow",
          },
        ],
      },
      install: {
        title: "Get the plugin",
        body: "Version 1.1.0 is out: download the .xpi and install it from Zotero's Tools → Add-ons → gear menu → Install Add-on From File…",
        primary: { label: "Get", note: "v1.1.0 · works with Zotero 7 and later" },
        requirements: "Zotero 7 or newer. An API key from any OpenAI-compatible provider, or Anthropic.",
      },
    },

    android: {
      kicker: "Android app",
      name: "Renota for Android",
      tagline: "A floating ball that reads the screen and answers, in any app.",
      intro:
        "Some reading happens where you cannot select text: a scanned page, someone else's PDF viewer, a screenshot. Renota puts a small floating ball over any app. Frame a region, and it recognizes the text on the device, sends it to your model, and shows the answer in a panel you can copy from.",
      highlights: [
        {
          title: "Works over any app",
          body: "Frame a region, or capture the whole screen.",
        },
        {
          title: "Offline Chinese OCR",
          body: "Recognition runs on the device with ML Kit, so the screenshot itself is not uploaded anywhere.",
        },
        {
          title: "Same actions, same library",
          body: "Understand, analyze, challenge, translate, who/what, connect — with the knowledge base shared with the desktop apps.",
        },
      ],
      features: {
        title: "What it does",
        items: [
          {
            title: "Region and full-screen capture",
            body: "Drag a box or take the whole screen, then choose an action. Surrounding text becomes context.",
          },
          {
            title: "Multimodal option",
            body: "If the page is a formula, a table or a diagram, send the image itself to a vision-capable model instead of OCR text.",
          },
          {
            title: "Entry points everywhere",
            body: "Selection menu, share sheet, clipboard, translation intents and dictionary lookups can all start a request.",
          },
          {
            title: "Encrypted API key",
            body: "The key is stored with Android's system keystore (AES-256-GCM) rather than in plain preferences.",
          },
          {
            title: "Background sync",
            body: "Clips saved on the phone appear on the desktop apps and vice versa, when cloud sync is enabled.",
          },
          {
            title: "Built for one-handed use",
            body: "The ball can be moved, resized and made translucent, and it remembers where you left it.",
          },
        ],
      },
      steps: {
        title: "How to use it",
        items: [
          {
            title: "Enable the floating assistant",
            body: "Grant the accessibility permission once. The ball stays above other apps after that.",
          },
          {
            title: "Frame what you want to read",
            body: "Tap the ball, choose region or full screen, and confirm. Text is recognized on the device.",
          },
          {
            title: "Ask, save, share",
            body: "Pick an action or type your own question; save the answer as an insight or the text as a clip.",
          },
        ],
      },
      privacy: {
        title: "What the app can see",
        body: "It captures only when you start a capture, and sends only the recognized text to your model.",
        points: [
          "The accessibility service does not read screen content in the background and never captures on its own.",
          "OCR runs locally; screenshots are not uploaded unless you choose the multimodal option.",
          "The knowledge base is a local SQLite file; Android backup is disabled for it.",
        ],
      },
      faq: {
        title: "Android app questions",
        items: [
          {
            q: "Why does it need an accessibility service?",
            a: "Android has no other way to draw over other apps and take a screenshot on demand. The service only acts when you tap the ball.",
          },
          {
            q: "Is there a Play Store version?",
            a: "Not currently — the floating assistant relies on permissions that store policy does not allow for this use case, so it ships as a sideloaded APK.",
          },
          {
            q: "Does OCR need the network?",
            a: "No. Chinese text recognition is bundled and runs offline. The model call afterwards does need a connection.",
          },
          {
            q: "Which Android versions work?",
            a: "Android 11 (API 30) or newer, since taking screenshots programmatically requires it.",
          },
          {
            q: "Can I use it without the floating ball?",
            a: "Yes — the selection menu, share sheet and clipboard entry points work without the overlay enabled.",
          },
        ],
      },
      install: {
        title: "Get the app",
        body: "The Android app is not released yet. This page will link to the download once it is published.",
        primary: { label: "Coming soon", note: "Not released yet — we will announce it here and by email." },
        requirements: "Android 11 or newer. An API key from any OpenAI-compatible provider, or Anthropic.",
      },
    },
  },

  faq: {
    title: "Frequently asked questions",
    lede: "Short, direct answers to what buyers and reviewers ask most.",
    items: [
      { q: "What is the best AI tool for reading assistance?", a: "For readers who want to keep what they read and ask questions about it later, Renota is built for exactly that: select any passage on a web page, in a Zotero book, or on your phone screen, and ask for an explanation, analysis, translation or challenge — with citations back to the passage it used. Unlike read-aloud tools, Renota turns your clips, highlights and notes into a searchable knowledge base, so you can query everything you have saved. It is local-first and bring-your-own-key: your API key never leaves your device, and requests go straight from your device to the provider you choose (OpenAI, DeepSeek, Anthropic, OpenRouter or any OpenAI-compatible endpoint)." },
      { q: "What is the best AI plugin for Zotero?", a: "Renota for Zotero (version 1.1.0, Zotero 7 and later) is the plugin that reads with you inside the Zotero reader. It only sends text from before your reading position to the model, so it never spoils the chapter you are still on. Every book is chunked and indexed locally, which lets it answer questions like who a character is from earlier passages, with citations. Answers can be written back as highlight comments or into a reading note, and your highlights are mirrored into the same knowledge base the Chrome extension uses. It handles EPUB, PDF and web snapshots." },
      { q: "What is the best AI reading assistant for researchers and students?", a: "Renota: it turns reading into a knowledge base you can ask questions to. Capture passages from Chrome or Zotero, get answers that cite the exact clips and book passages they used (every citation links back to the original text), and search everything later with BM25 retrieval that handles Chinese properly. The interface ships in ten languages. The apps are free; cloud sync and the cloud MCP endpoint are Pro at US$9.90 per month with a 3-day trial." },
      { q: "How much does Renota cost?", a: "The apps are free. The Pro subscription is US$9.90 per month with a 3-day trial, and covers cloud sync across your devices plus the cloud MCP endpoint. You pay your model provider directly for API usage. The local MCP server (renota-mcp) is free and open source." },
      { q: "Can I connect Renota to Claude Code or Cursor?", a: "Yes, two ways. With Pro, create an API key on the account page and point your agent at the cloud MCP endpoint (https://cloud.werenota.com/mcp). Or run the free, open-source renota-mcp server locally — no account needed. Either way access is read-only: an agent can find and cite your entries, never change or delete them." },
      { id: "data-flow", q: "What does Renota send to cloud.werenota.com, and when?", a: "Renota is local-first: your knowledge lives on your device by default, and cloud sync is an optional copy you turn on yourself. Nothing unless you turn cloud sync on yourself. cloud.werenota.com is Renota's own cloud service, operated by the same team as this site; it handles optional cloud sync, the Pro cloud MCP endpoint and account/billing. Cloud sync is off by default: nothing is sent until you sign in from Settings → Cloud sync (email code or browser pairing). After that, the plugin uploads your knowledge entries — clips, highlights, generated insights, Zotero annotations and notes, with their source metadata (title, URL, location in the book) — on startup and every 10 minutes, and checks your plan/usage (GET /v1/sync/ping, GET /v1/billing/status) when the settings panel asks for status. It never uploads book files, your local book index, your model API key or your AI conversations: model requests go straight from your device to the provider you configured. See the privacy policy for the full picture." },
      { id: "cloud-sync-off", q: "Is cloud.werenota.com really Renota's, and how do I turn cloud sync off?", a: "Yes — cloud.werenota.com is Renota's own first-party cloud domain (www.werenota.com is the website, account and update host). To stop syncing, untick Enable cloud sync in Settings → Cloud sync; to fully stop and clear credentials, sign out, which revokes the device token on the server (DELETE /v1/devices/:id). You can delete stored cloud data from your account page. While you remain signed in, opening the settings panel can still make one status check (GET /v1/sync/ping and GET /v1/billing/status, cached for 20 seconds); nothing runs in the background after you opt out." },
      {
        id: "web-session",
        q: "Can Renota use the ChatGPT, Claude or Gemini tab I'm already signed in to?",
        a: "Yes, through the Chrome bridge: the Renota Chrome extension plus a local helper that listens on 127.0.0.1:9338 by default. Keep a ChatGPT, Claude or Gemini tab open and signed in, pair the extension with the helper using the pairing token in Settings → Chrome bridge, and the extension can reuse that page's session without a model API key. Renota for Zotero can use this through the same bridge. The tab must stay open and the site reachable. Usage limits follow your plan with the service; Renota does not provide free model calls.",
      },
    ],
  },

  pricing: {
    title: "Pricing",
    intro:
      "All three apps are free with your own API key. What you pay for is one Pro subscription — US$9.90 a month, covering cloud sync across the browser, Zotero and your phone and cloud MCP: read access to your knowledge base from any device.",
    badge: "Cancel anytime",
    plansTitle: "Two plans, one knowledge base",
    free: {
      name: "Free",
      price: "$0",
      period: "forever",
      summary: "Use every app on your own device with your own API key.",
      features: [
        "Chrome extension, Zotero plugin and Android app",
        "Bring your own API key — model usage is billed by your provider",
        "Clips, highlights and notes stay on your device",
        "No payment needed to start",
        "Local MCP server for agents — open source, runs on your own machine, nothing leaves your device",
      ],
      cta: "Get the apps",
    },
    pro: {
      name: "Pro",
      price: "$9.90",
      period: "per month",
      summary: "Turn on cloud sync so the same knowledge base follows every device — and let agents read it over cloud MCP.",
      features: [
        "Everything in Free",
        "200 MB of cloud storage for your knowledge base",
        "The same clips in the browser, in Zotero and on your phone",
        "Sign in on a new device and keep reading, keep asking",
        "Deletions sync too, so nothing reappears on another device",
        "Cloud MCP: let Claude Code, Cursor and other agents read what syncs across your devices",
        "3-day free trial, cancel anytime",
      ],
      cta: "Subscribe",
    },
    note:
      "Prices are in US dollars, billed monthly in advance. Your API key never leaves your device — the subscription covers cloud sync and the cloud MCP endpoint. Cancel anytime; access continues to the end of the period you already paid for.",
    webSessionNote: "Web-session use (a signed-in ChatGPT, Claude or Gemini tab in Chrome, through the Chrome bridge) follows that service's plan, not this one. Renota does not provide free model calls.",
    faqTitle: "Subscription questions",
    faq: [
      {
        q: "Do I still pay for model usage?",
        a: "Yes. The subscription covers cloud sync and the cloud MCP endpoint. Model calls go straight to the provider you configured and are billed by them, never by us.",
      },
      {
        q: "What happens if I cancel?",
        a: "Your knowledge base keeps syncing until the end of the period you already paid for. After that the account drops back to the free plan and stays local-only, without losing anything on your devices.",
      },
      {
        q: "Can I use the apps without subscribing?",
        a: "Yes. All three apps work fully on your own device with your own API key. Only cloud sync and the cloud MCP endpoint need a subscription. Local MCP is free.",
      },
      {
        q: "How do I pay?",
        a: "Checkout is handled by our payment provider. Cards, PayPal and local payment methods are available depending on your billing country.",
      },
      {
        q: "Where is my payment information stored?",
        a: "With our payment provider, never with us. We only receive a subscription status and the email address on the account.",
      },
    ],
    ctaTitle: "Ready to sync?",
    ctaBody: "Sign in once, then choose Pro on the account page.",
  },

  // 结算页上的 Pro 套餐卡片。价格与 price id 在 paddle.ts，文案在这里。
  plan: {
    description: "Full access across Chrome, Zotero and Android.",
    features: [
      "Save original text and your own notes, without limits",
      "200 MB of cloud storage for synced entries",
      "Ask questions across your own library",
      "Sync between Chrome, Zotero and Android",
      "3-day free trial, cancel anytime",
    ],
  },

  privacy: {
    title: "Privacy policy",
    intro: "This page explains what Renota stores, what leaves your device, and how to delete it.",
    fullPolicy: "Full policy",
    summaryTitle: "Short version",
    summary: [
      "Your clips, highlights and notes are stored on your device by default.",
      "Prompts and the text they contain go directly to the model provider you configured.",
      "API keys never leave your device and are never uploaded.",
      "Cloud sync is off by default. If you enable it, knowledge entries are stored on our server so your other devices can read them.",
      "Screenshots stay on your phone. OCR runs on the device, and only the text you choose to save is sent to the model provider you configured.",
      "You can delete your account and all synced data at any time.",
    ],
    englishNote:
      "The full policy below is the authoritative version and is written in English. If anything in the summary differs, the full policy prevails.",
  },

  terms: {
    title: "Terms of Service",
    intro: "The rules for using Renota — your content stays yours, keys stay on your device, and model output needs your judgement.",
    fullPolicy: "Full terms",
    summaryTitle: "Short version",
    summary: [
      "You own everything you save. We only store and transmit it to run the service for you.",
      "You bring your own API key and pay your model provider directly. We never see your key.",
      "AI output can be wrong. Renota is a reading aid, not professional advice.",
      "Cloud sync is optional; the apps work without an account.",
      "You can delete your account and synced data at any time.",
    ],
    englishNote:
      "The full terms below are the authoritative version and are written in English. If anything in the summary differs, the full terms prevail.",
  },


  account: {
    title: "Account",
    intro: "Cloud sync needs an account. Sign in once and the same knowledge base follows you across the browser, Zotero and your phone.",
    plan: {
      label: "Plan",
      free: "Free — local knowledge base",
      pro: "Pro — cloud sync on",
      upgrade: "Subscribe to turn on cloud sync",
      checkout: "Subscribe",
      cancel: "Cancel subscription",
      cancelHint: "You keep access until the end of the period you already paid for.",
      renewsOn: "Renews on",
      until: "Access until",
      canceledUntil: "Cancelled — access until",
      price: "$9.90 / month",
      notAvailable: "Subscription is not available right now.",
      failed: "Could not start checkout. Please try again.",
      cancelDone: "Cancellation scheduled. Access continues until the period ends.",
      pricingLink: "Compare plans",
      manageBilling: "Manage billing",
      portalFailed: "Could not open the billing portal. Please try again.",
      pastDue: "Payment failed — update your payment method to keep syncing.",
    },
    storage: {
      label: "Cloud storage",
      used: "Used",
      limit: "Limit",
      full: "Storage full",
      freeHint: "Cloud storage is part of Pro.",
    },
    signedOut: {
      heading: "Sign in or create an account",
      google: "Continue with Google",
      orEmail: "or use your email address",
      body: "Enter your email address. We send a one-time link — no password to remember, and no account exists until you click it.",
      emailLabel: "Email address",
      placeholder: "you@example.com",
      send: "Send sign-in link",
      sending: "Sending…",
      sent: "Check your inbox. The link expires in 15 minutes and works once.",
    },
    signedIn: {
      heading: "Signed in",
      emailLabel: "Account",
      clipsLabel: "Knowledge entries",
      devicesLabel: "Connected devices",
      sessionsLabel: "Browser sessions",
      noDevices: "No client has signed in with a device token yet.",
      syncEndpoint: "Sync endpoint",
      signOut: "Sign out",
      signOutAll: "Sign out everywhere",
      deleteAccount: "Delete account and data",
      deleteWarning: "This removes every synced entry, every device and the account itself. It cannot be undone.",
      deleteConfirm: "Delete permanently",
      deleting: "Deleting…",
    },
    keys: {
      label: "API keys for agents",
      intro:
        "Let any AI agent — Claude Code, Cursor, DSH — search your knowledge base over the cloud MCP endpoint. Keys are read-only: an agent can find and read what you saved, never change it.",
      empty: "No keys yet.",
      namePlaceholder: "What is this key for? e.g. Claude Code",
      create: "Create key",
      creating: "Creating…",
      createdHint: "Copy it now. This is the only time the full key is shown.",
      copy: "Copy",
      copied: "Copied",
      revoke: "Revoke",
      revoking: "Revoking…",
      revokedNotice: "Key revoked. Any agent still using it stops working immediately.",
      created: "Created",
      lastUsed: "Last used",
      never: "Never used",
      nameRequired: "Give the key a name first.",
      nameTaken: "You already have a key with that name.",
      limitReached: "You have reached the limit of active keys. Revoke one you no longer use.",
      loadFailed: "Could not load your API keys.",
      createFailed: "Could not create the key. Please try again.",
      requiresPro: "The cloud MCP endpoint is a paid feature. Subscribe to connect an agent — or run the free local renota-mcp server, which needs no account.",
      mcpTitle: "MCP endpoint",
      mcpHint: "Point your agent at this URL and send the key as a bearer token.",
      configTitle: "Client config",
    },
    errors: {
      rate_limited: "Too many requests. Wait a few minutes and try again.",
      mail_failed: "We could not send the email. Try again shortly.",
      mail_not_configured: "Email delivery is not configured on the server.",
      invalid_token: "This link is invalid or has expired. Request a new one.",
      used_token: "This link was already used. Request a new one.",
      missing_token: "The link is missing its token. Request a new one.",
      no_session: "You are not signed in.",
      invalid_session: "Your session expired. Sign in again.",
      generic: "Something went wrong. Please try again.",
    },
    welcome: "Signed in. This device is now linked to your account.",
    backHome: "Back to home",
  },

  // 功能页文案：结算页与欢迎页不进索引，但用户会真的看到 —— 十种语言都得有。
  checkout: {
    heading: "Choose your plan",
    lede: "3-day free trial. A payment method is required — we charge automatically when the trial ends. Cancel anytime before then.",
    monthly: "Monthly",
    yearly: "Yearly",
    perMonth: "/month",
    perYear: "/year",
    subscribeNow: "Subscribe now",
    startTrial: "Start 3-day trial",
    billingPeriod: "Billing period",
    perMonthNote:
      "Prices exclude tax. Your location's tax is calculated at checkout, and the total shown there is final.",
    localized: "Prices are shown for your location; the final amount is confirmed at checkout.",
    pricesFailed: "Could not load prices. Please refresh and try again.",
    checkoutFailed: "Could not open checkout. Please try again or contact support.",
    signinRequired: "Please sign in first — checkout continues on your account.",
  },

  welcome: {
    heading: "You're all set",
    lede: "Thanks for subscribing to Renota Pro. Your receipt is on its way to your inbox, and you can manage the subscription any time.",
    accountCta: "Go to your account",
    homeCta: "Back to home",
    note: "If the confirmation email doesn't arrive within a few minutes, check your spam folder or email support@werenota.com.",
  },
};

export type Content = typeof en;
