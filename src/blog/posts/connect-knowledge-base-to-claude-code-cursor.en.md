If you already use Claude Code or Cursor for writing, coding or research, you have probably pasted saved excerpts into a prompt by hand. MCP removes that step: it lets those agents query your knowledge base directly, so a question about your own reading can be answered without you copying the relevant notes into the chat first.

This guide shows how to connect your knowledge base to Claude Code or Cursor with MCP, what the two connection options are, and what "read-only" means in practice.

### Why MCP matters for a knowledge base

MCP, the Model Context Protocol, is a standard way for an AI application to call tools offered by another program. For a knowledge base, the tool you care about is search: give it a question or a few words, and it returns the matching excerpts, with enough information to cite them.

That is a different experience from asking a general model. When Claude Code is working in a repository and needs to know what you wrote about a concept last year, it can search your library instead of relying on training data. The answer can point back to what you actually saved.

MCP does not merge two databases into one. Your knowledge base stays where it is — on your device or in your Renota account, depending on which option you choose — and the agent reads from it through the protocol.

### Two ways to connect: cloud and local

Renota offers two MCP routes, and they differ in who runs the server:

- **Cloud MCP** is part of the Pro plan. It uses the knowledge base that syncs across your devices, so anything under the same account is searchable. Pro costs US$9.90 per month with a 3-day free trial and includes 200 MB of cloud storage; the cloud endpoint is read-only.
- **Local MCP** runs the `renota-mcp` server on your own machine. It is free and open source, and it is read-only as well. It reads the knowledge base stored locally, which means your excerpts do not have to be uploaded for an agent to use them.

Both routes are read-only. An agent can search and quote what you saved; it cannot write new entries into your knowledge base, edit them or delete them. That is a deliberate boundary, not a missing feature: it keeps an agent from quietly altering your library while it is working.

Pick the cloud route if you want the agent on a machine without the local library, or if you already pay for sync. Pick the local route if you want everything to stay on your machine and you do not need the library available elsewhere.

### Set it up in five steps

The exact menu can change between versions, so treat these as the shape of the process and follow each client's own documentation for its current wording.

1. Decide on cloud or local. For cloud, make sure sync is enabled on the device where you are running the agent. For local, install the `renota-mcp` server following the instructions in its repository.
2. Find the connection details. For cloud, copy the MCP endpoint shown in your Renota account or settings page. For local, use the command and configuration described in the `renota-mcp` repository.
3. Add the server to your client. In Claude Code, add an MCP server with its documented command for the transport you are using. In Cursor, open the MCP settings and add a new server with the same details.
4. Ask a test question you know the answer to — for example, a term you highlighted from a particular book — and check that the result cites an excerpt you actually saved.
5. Use it in a real task: ask the agent to list the passages you have saved about a side project, or to find where you read a specific claim, and evaluate whether the citations point to the right notes.

If you get stuck on a step, the [FAQ](/faq/) covers common questions about the apps, the Zotero plugin and connecting to Claude Code or Cursor. The [Renota home page](/) also has an MCP section that explains the plan split.

### What read-only means in practice

A read-only connection can still be useful for writing. You can ask Claude Code to draft a document and cite the passages it found in your library; it just cannot turn the draft into new knowledge-base entries. If you want to save a conclusion you reached with the agent, do it yourself from the reading app — for example by capturing a note in the [Renota Chrome extension](/chrome/) or by annotating the book in [Renota for Zotero (EPUB & PDF)](/zotero/).

Read-only also means a misbehaving prompt or a mistaken agent cannot delete your notes. When you are working with an agent that has several tools, that is worth a lot: you do not need to think about whether it might edit something you saved.

### Try a question you already know the answer to

The fastest way to trust an MCP connection is to test it against something you remember. Pick a book you read in Zotero and a term from it, then ask your agent what you saved about that term. If it returns the right excerpt with a citation, the connection is doing its job; if it returns nothing, check that the library you expect is the one the server is reading.

If you do not have a library to connect yet, start by reading with [Renota for Zotero (EPUB & PDF)](/zotero/) or capturing from the browser with the [Renota Chrome extension](/chrome/); a handful of saved excerpts is enough to make the first query useful.
