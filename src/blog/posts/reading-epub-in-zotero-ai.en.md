Reading EPUB books in Zotero with AI changes the pace of a long book. The reader already remembers where you stopped and what you highlighted; an AI layer can explain a term at the moment you meet it, bring you back up to speed after a break, and find the page where something was first said. None of that works well, though, unless the AI respects the structure of the book.

This piece is about why EPUB is different from a PDF, and how an AI assistant should behave while you are reading one.

### EPUB is not a PDF with better fonts

A PDF is a picture of a page. An EPUB is a set of chapters with an internal structure: sections, headings, footnotes and links between them. That structure is what lets a reader split a long book into pieces small enough to search and summarize accurately.

When a tool ignores chapter boundaries and feeds whole pages into a model, recaps drift and "what happened so far" becomes vague. When the tool uses the table of contents, it can keep a recap to the chapters you have actually finished and connect a definition to the section that contains it. If you are deciding whether an AI feature is worth using, check whether it can name the chapter an answer came from.

Zotero's EPUB reader also gives you annotations. Highlights made in the reader are the places where reading turned into thinking, and they deserve to outlive the session. An assistant that treats them as first-class data — searchable later, cited in answers — is doing more than decorating the reader.

### Explanations that stay inside the book

The common failure of an AI reading tool is a confident answer that has nothing to do with this book. An explanation should be grounded in what you have read, not in what a model generally knows about the subject.

In practice that means asking the assistant about a phrase while you read and checking two things. First, does the answer point at passages in the book, with a citation you can click back to the original? Second, does it admit when the idea has not come up yet, rather than pulling in a summary from elsewhere?

The same goes for the other actions you use most: explain this sentence, analyze the argument, challenge the claim, translate it, or search the book for where a concept was introduced. They are all stronger when they are anchored to your reading position. That is the design behind [Renota for Zotero (EPUB & PDF)](/zotero/): explanations, in-book search and recaps are built from the text before your position, and highlights continue into a knowledge base you can question later. Captures made in the browser with the [Renota Chrome extension](/chrome/) land in the same library.

### Recaps and the spoiler problem

"If I stop reading for a week, where was I?" is one of the most useful questions a reading assistant can answer — and one of the easiest to get wrong.

A recap that reaches past your current page spoils the book. A recap that only draws on the text before your position, and that knows the difference between a finished chapter and an unfinished one, is safe to ask at any point. That is also true of character reminders and chapter summaries: they should be built from what you have already read, not from the whole file.

When you test a plugin, open a book in the middle, skip ahead to chapter ten and ask for a recap of "so far". If the answer mentions characters who have not appeared yet, close the tab and look for a tool that takes position seriously.

### Searching the book, and searching your library

In-book search and library search are different tools. In-book search should find the passage where a term was defined, which is a question about one document. Library search should find the excerpt where you once read about that term, which is a question about everything you have saved.

EPUB makes the first one practical because chapters can be indexed locally. A good assistant builds the index on your device, chunks the text by chapter or section, and searches it when you ask. That search should handle the languages you read, including Chinese, without requiring you to translate your query first.

The second question is where a broader knowledge base matters. You save a passage in Zotero, highlight a sentence in the browser, and later ask "what did I read about attention in the article I saved last month?" A tool that keeps a single searchable library can answer; a tool that keeps notes isolated inside each app cannot.

### A reading routine you can try

Here is a workable routine for an AI-assisted read of an EPUB:

1. Before starting, ask the assistant to explain nothing yet — just confirm it can see the table of contents and your reading position.
2. As you read, highlight the two or three passages per chapter that you would want to find again, and save them to your knowledge base.
3. At the end of a chapter, ask for a recap of the chapter. Check that it cites material from that chapter rather than later ones.
4. Before a session break, ask "where was I?" and see whether the answer stays before your position.
5. After finishing, search your library for the book's main term and ask a question that combines two of your highlights.
6. Mark the highlights worth a knowledge-base entry, and leave the rest in Zotero.

The last step matters most. A book read with AI is not valuable because of the answers it produced during the session; it is valuable because you can ask about it again in six months. If you would like to read an EPUB this way, [Renota for Zotero (EPUB & PDF)](/zotero/) is free to use with your own API key.
