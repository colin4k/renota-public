Local-first AI reading starts from a simple claim: the things you read and the notes you make about them should live on your device, even if you also use an AI. The model is a tool you call. It should not become the place where your library is stored.

That distinction matters more for reading than for almost any other kind of software. A reading library accumulates slowly and personally: half-finished books, passages that mattered at a particular moment, margins that are really your own thinking. If you want to use AI to question that library, you should be able to do it without handing over the whole of it.

### What local-first means here

In this article, local-first means four concrete things:

1. Your excerpts, highlights and notes are stored on your device by default.
2. Your API key stays on your device, rather than being stored by a service that talks to the model for you.
3. Requests go from your machine to the model provider you choose. Only the text needed for what you asked is sent, not your whole library as a matter of course.
4. Cloud sync is optional. If you turn it on, it is an add-on with a clear scope, not a precondition for the app to work.

A local-first tool can still use cloud services — for sync, or for a hosted endpoint — but the local copy stays authoritative, and you can read and capture without being signed in.

### Where your API key goes

When you bring your own key, you decide which provider sees your text. Point the app at OpenAI, DeepSeek, OpenRouter or another compatible API, and requests go directly from your device to that endpoint. You pay the provider for model usage, and the cost is visible in their billing rather than bundled into an app subscription.

That arrangement has a price in convenience: you have to create a key and paste it into the app's settings. In exchange, the key is not held by a vendor that could use it to run your requests on their own account. If a reading tool requires you to buy credits from it before it will answer anything, ask where those requests are actually going.

The same question applies to a reading assistant's features. An explanation of a highlighted sentence needs that sentence and some context around it. A recap needs the text before your position. A good tool sends what the task requires and no more. If a tool uploads your whole library up front, you are no longer in a local-first arrangement, whatever the landing page says.

### What cloud sync does — and does not — upload

Cloud sync exists so that the same knowledge base follows you across devices. In Renota, sync is a Pro feature priced at US$9.90 per month with a 3-day free trial, and it covers 200 MB of cloud storage for your knowledge base. The app stays usable without a subscription: the Chrome extension and the Zotero plugin run on your device with your own key.

When sync is on, your knowledge entries are copied to the cloud; your API key is not. Deletions sync as well, so removing something on one device does not leave it resurrected on another. The detail is documented in the privacy policy — if you are evaluating any tool, read that page rather than trusting a summary, and check what it says about keys, note text and account data separately.

Local-first does not mean no server ever sees your text. It means the default is on your device, the exceptions are stated, and you can choose them.

### Questions to ask any reading tool

Before you install an AI reading tool, ask four questions of the product itself:

- Where are excerpts and notes stored by default?
- Does the app send only the text around my request, or larger portions of my library?
- Whose key is used for model requests, and who is billed?
- If I stop paying, does my local library still open and still work offline?

The last question is the one that reveals the real design. A tool whose free tier is a complete local app will answer yes. A tool that is a thin front end for a subscription will not.

If you want to see the answers for one product, the [privacy policy](/privacy/) sets out what Renota stores on your device, what leaves it when you use cloud sync, and how to delete it. The [Renota home page](/) summarizes the three apps; the browser side is covered by the [Renota Chrome extension](/chrome/), and the Zotero side by [Renota for Zotero (EPUB & PDF)](/zotero/).

### Reading with your own key

The practical result of local-first reading is that your library becomes something you can trust with a question. You read in the browser, in Zotero, and later ask about what you saved — and the answer is grounded in your own excerpts, with citations. The model never has to be the owner of the library for that to work.

Try it on one book. If the local notes survive a week without any subscription, and the key you created is the only one in use, you have most of what local-first promises.

A useful check is to turn the network off for a minute. You should still be able to open the library, search your saved excerpts and save a new one. Reading that works while the model is unavailable — and asks it for help only when you want an answer — is local-first in the ordinary sense of the word.
