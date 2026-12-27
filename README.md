# Portfolio chat

A chat that answers questions about my projects and shows which ones it read. Built with [AI Connect](https://github.com/tensorpass/aiconnect).

Page: https://xlart5.github.io/portfolio-chat

## How it works

- `projects.js` holds the facts, the instructions and three tools: `list_projects`, `read_project` and `read_profile`.
- `app.js` draws the project list from the same facts and gives the tools to `<aiconnect-chat>` through its `tools` property. There is no server.
- When the model reads a project, the page marks it on the list and links it under the chat.

## Run it

```bash
npm test                      # the tools, with Node.js
python -m http.server 4179    # then open http://localhost:4179
```

Made by Brayan Terceros Coca with help from Claude Opus 5.6.
