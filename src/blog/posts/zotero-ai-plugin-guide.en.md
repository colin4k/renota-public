A Zotero AI plugin is an easy thing to install and a surprisingly hard thing to choose. The store listings all promise answers while you read, but two plugins that look alike can differ on the things that matter once a real book is open: which formats they read, whether they see text beyond where you are, and where your API key and notes actually live.

This guide walks through the questions worth asking before you install one, and what a good answer sounds like for each.

### What an AI plugin for Zotero should actually do

Start with the job. An AI plugin that only forwards a selected paragraph to a chat model adds little that a browser tab could not. The useful version sits inside the reading loop: highlight a phrase and get an explanation, ask what a passage means in context, translate it, or search the whole book for where a term was defined.

Look for a plugin that keeps the conversation tied to the book. An explanation that is grounded in the text you have already read is more useful than a generic essay about the topic, and it is far easier to check. If a plugin can only summarize from what it already knows, it will quietly invent details this particular author never wrote.

The stronger plugins go one step further and let you save highlights and annotations back into your library. Those annotations are the raw material for a knowledge base later — which is the reason to care about format and key handling at all.

### EPUB, PDF and the reading position

Format support is where most comparisons should begin. PDFs are everywhere, but EPUB is the format academic and technical books mostly arrive in, and it carries chapter structure that a reader can use. A plugin that handles PDF only will leave you switching tools exactly when the books get long.

Ask how it handles position. The best design sends only the text before your current reading position to the model, so that a question about a character or a term cannot return an answer from a chapter you have not reached. This is the difference between a tool you can trust while reading fiction or a first-pass textbook, and one you have to keep at arm's length.

Ask, too, whether the plugin indexes the book locally. A local index of chapters and passages is what makes in-book search fast and makes a recap of the chapter you just finished possible. If the whole book has to be uploaded first, note that in your notes before you install.

### A six-question checklist before you install

Before you commit to a plugin, answer these from its own documentation rather than its landing page:

1. Does it support both EPUB and PDF, not just one of them?
2. Does it limit model requests to the text before your reading position?
3. Can it search inside the current book, and does it say where an answer came from?
4. Does it mirror your highlights and annotations into a knowledge base you can search later?
5. Can you bring your own API key from OpenAI, DeepSeek, OpenRouter or another compatible provider, or are you locked to the vendor's own model?
6. Where do your notes live by default, and what does a cloud plan upload?

The answers matter more than the feature list. Number two and number six are the ones people skip and regret. Number five determines your running cost: a plugin with a fixed monthly fee and its own model can be convenient, but with your own key model usage is billed directly by the provider you chose, and the app itself can stay free.

### Where your key and notes live

This is the part the marketing pages tend to blur. A local-first plugin keeps excerpts, highlights and notes on your device by default. Your API key stays on the device too, and requests go from your machine to the provider you configured; cloud sync is an optional add-on, not a precondition for reading.

That design has a practical consequence: you can use the plugin offline for browsing and note-taking, and you decide when syncing is worth it. In Renota, for example, the apps are free with your own key. Pro adds cloud sync across devices and a cloud MCP endpoint at US$9.90 per month with a 3-day free trial; the local MCP server, renota-mcp, is free and open source. The point is not which plan you pick — it is that the free tier should be a complete reading tool, not a demo.

One more question worth adding to the checklist: can the plugin read what you saved, or only what you save inside it? A knowledge base that accepts entries from the browser as well as from Zotero is more useful than a silo. The [Renota for Zotero (EPUB & PDF)](/zotero/) plugin and the [Renota Chrome extension](/chrome/) share the same library, so a passage highlighted on a web page and a page from a book end up side by side.

### Try it against one real book

The fastest way to choose is to test three plugins on the same EPUB and compare one thing: ask a question about a term that appears in chapter one and see whether the answer can draw from chapters you have not read. Then look at whether the citation points back to the page.

If you would rather see those questions answered on a real EPUB or PDF, [Renota for Zotero (EPUB & PDF)](/zotero/) is a free place to start, and you can read more about the people and approach behind it on the [Renota home page](/).
