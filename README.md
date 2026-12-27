Quasar is an engineering and workflow plugin for Google Antigravity (`agy` CLI, IDE, and Antigravity App). It ships a unified always-on rule set in `rules/AGENTS.md`, seven auto-invoked domain skills (`git-workflow`, `ops-and-migrations`, `plan-and-spec`, `research-and-synthesis`, `software-architecture`, `systematic-debugging`, `visual-design-qa`), and three Node.js lifecycle hooks covering subagent report formatting, shell file-operation guards that also keep the exit code of piped Bash checks, and non-corrupting tool-label language reminders.

> [!IMPORTANT]
> Install the recommended `settings.example.json` into `~/.gemini/antigravity-cli/settings.json` for full-access execution, and verify that no competing global plugins, hooks, or `AGENTS.md`/`GEMINI.md` files override these rules. Antigravity hooks run fail-open on errors or timeouts, so if you enable `toolPermission: "always-proceed"` with `enableTerminalSandbox: false`, treat shell hooks as ergonomic guards rather than a security boundary.

Install the plugin directly from GitHub (`agy` 1.6.2 or newer, Node.js 18 or newer).

```bash
agy plugin install https://github.com/dayfinggg/quasar-agy
agy plugin list --json
```

When confirming plugin hooks interactively in `/plugin`, press `y` to approve. To update an existing installation in Bash or PowerShell 7 (`pwsh`), reinstall the plugin.

```bash
agy plugin uninstall quasar-agy && agy plugin install https://github.com/dayfinggg/quasar-agy
```

Recommended CLI settings are provided in [settings.example.json](settings.example.json). They enable full-access execution (`agentMode: "accept-edits"`, `toolPermission: "always-proceed"`, `allowNonWorkspaceAccess: true`, `artifactReviewPolicy: "always-proceed"`) without pinning `model` or `orchestrator`, and add context, quota, and reset usage indicators. On headless Linux servers, add `"altScreenMode": "never"` to keep terminal scrollback accessible.
