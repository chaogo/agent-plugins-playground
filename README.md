# agent-plugins-playground

A small demo of the [Agent Plugins](https://agent-plugins.org/) format: one plugin that bundles skills and an MCP server, so you can install them together.

You need Node.js on your `PATH`, plus VS Code with Copilot or the Copilot CLI.

## What's in it

| Component | What it does | Shows |
|---|---|---|
| `standup` skill | Drafts a standup update from your git commits | A skill that is only instructions |
| `explain-jargon` skill | Explains team terms | A skill that uses a bundled MCP server |
| `jargon-quiz` skill | Quizzes you on team terms | Two skills sharing one MCP server |
| `team-glossary` MCP server | Tools: `lookup_term`, `list_terms` | A local server with no `npm install` |

```text
.github/plugin/marketplace.json    Lists the plugins in this repo
plugins/demo-toolkit/
├── plugin.json                    Manifest: name, version, description
├── mcp.json                       MCP servers to start
├── server/                        MCP server code and glossary.json
└── skills/<name>/SKILL.md         One folder per skill
```

Skills and `mcp.json` are found by location. You don't list them in `plugin.json`.

## Install

Plugins can run code on your machine, so look through `plugins/demo-toolkit` first. It's short.

**VS Code:** add this repo to your *user* settings. It doesn't work in workspace settings.

```json
"chat.plugins.marketplaces": ["chaogo/agent-plugins-playground"]
```

Then run **Chat: Open Customizations**, go to **Plugins**, and install `demo-toolkit`.

**Copilot CLI:**

```sh
copilot plugin marketplace add chaogo/agent-plugins-playground
copilot plugin install demo-toolkit@agent-plugins-playground
```

## Try it

- "What does Moonbase mean in our team?" This is a made-up term, so a correct answer (our staging environment) proves the MCP server was called.
- "Explain the jargon: we wrote an ADR for the blue-green deploy, then got stuck yak shaving."
- "Draft my standup for the last week."

## Change it

Clone the repo and load the plugin from your working copy.

**VS Code**, in user settings, with the absolute path:

```json
"chat.pluginLocations": { "/absolute/path/to/agent-plugins-playground/plugins/demo-toolkit": true }
```

**Copilot CLI:** `copilot --plugin-dir ./plugins/demo-toolkit`

If you also installed the plugin from the marketplace, uninstall that copy first so you don't load it twice.

Some first changes:

- **Add a term:** edit `server/glossary.json`.
- **Add a skill:** create `skills/my-skill/SKILL.md`. The `name` in its frontmatter must match the folder name.
- **Add your own MCP server:** add an entry to `mcp.json`. Use `${PLUGIN_ROOT}` for paths to bundled files, and keep secrets out of the file.

When you publish a change, raise `version` in both `plugin.json` and `marketplace.json`.

## Good to know

- **Stay on schema 1.0.0 for now.** The spec is at 1.1.0, which adds portable hooks, but VS Code 1.151 and Copilot CLI 1.0.77 are built against 1.0.0. `plugin.json` and `mcp.json` must use the same version.
- **Custom agents, slash commands, rules and hooks** aren't portable in 1.0.0. For VS Code and Copilot they go in a `com.github.copilot/` folder inside the plugin.

References: [Agent Plugins spec](https://agent-plugins.org/specification), [VS Code plugin docs](https://code.visualstudio.com/docs/agent-customization/agent-plugins)
