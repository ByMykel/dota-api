---
title: Quick start
description: {{summary}} {{purpose}}
subtitle: {{summary}}
markdown: index.md
---

{{purpose}}

{{markdown-link}}

```stats
Items: {{count.all}}
Heroes: {{count.heroes}}
Cosmetics: {{count.cosmetics}}
Sets: {{count.sets}}
```

## Base URL {#base-url}

Every endpoint follows this pattern. Fill in a file name, like `heroes.json`. Only English for now.

```txt Base URL
{{raw}}/{file}
```

## Working with LLMs {#llms}

Every page has a Markdown version. Give your agent one of these:

- [llms.txt](llms.txt): short index with every endpoint and its size
- [llms-full.txt](llms-full.txt): all schemas and examples in one file
- `<file>.json.md`: one endpoint, e.g. [heroes.json.md](heroes.json.md)

### Good to know

{{tips}}

## Contributors {#contributors}

Thanks to everyone who has helped out.

{{contributors}}
