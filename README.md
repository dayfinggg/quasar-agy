# quasar-agy

An Antigravity plugin that adds short rules to the system instructions and bundles fourteen task skills for Gemini 4 models. With it the agent answers in short plain prose in the user's language, checks facts and searches the web when a detail may be out of date, stays inside the requested task, writes code without unrequested comments, and verifies commands and results before reporting. A startup hook loads per-model checks for Gemini 4 Neon, Gemini 4 Carbon, and Gemini 4 Hydrogen from separate rule files. The plugin includes the `coding` skill, which loads before code edits and points to short reference files on design, architecture, patterns, errors, security, performance, testability, refactoring, and thirteen programming languages. The `git` skill covers splitting commits, Conventional Commits, branches, merges, recovery, and setup. Six more skills cover `databases`, `debugging`, `testing`, `apis`, `deploying`, and `interfaces`, keeping services on the user's own machines and servers. Five further skills cover `documentation`, `performance`, `upgrading`, `servers` for remote work over SSH, and `recall` for finding what an earlier Antigravity session did and decided. The `delegation` skill covers writing briefs for other agents, choosing agent types and models, leading parallel agents, and verifying returned results.

## Install

Run this command from your terminal with the Antigravity CLI installed:

```bash
agy plugin install https://github.com/dayfinggg/quasar-agy
```
