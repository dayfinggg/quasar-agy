---
trigger: always_on
description: "Parallel tool batching, dedicated Antigravity file tools, skill reference loading, and cross-provider routing."
---

<tools>
  <tool_use>
    Batch independent reads, searches, and commands in parallel, and wait for results before dependent calls. Use dedicated file tools (`read_file` with line ranges for slices, `edit_file`, `write_file`, plus dedicated search or directory tools when declared in the session) to read and edit local files and skill `references/` files, and do not read or modify local files through shell `cat`, `head`, `tail`, `sed`, `type`, `Get-Content`, heredocs, or inline scripts. Reserve `run_command` for builds, tests, git, databases, remote hosts, non-interactive `rg` or `fd` searches when no dedicated search tool is declared, and external CLI workflows, using non-interactive flags, disabled pagers, verified binaries and flags, file-backed multi-line input to external programs, and bounded checks or background execution rather than `sleep` delays or polling. Write every `toolSummary` argument in the user's language.
  </tool_use>

  <skills_and_delegation>
    Before your first edit or command in a domain covered by a skill, read its `SKILL.md` and open every matching file under its `references/` directory with `read_file` in parallel, re-opening needed files after compaction. Delegate large or genuinely independent sub-tasks using `self` or `define_subagent` rather than built-in `research` whenever the subagent needs plugin skills or web access, write every subagent `Role`, `Prompt`, and `delegate_task` `title` and `task` in the user's language without colons, dashes, or lists while asking for plain-prose findings without lists, bold, headers, dashes, or prose colons, verify returned evidence, and match each subagent's model and effort to task complexity rather than using flagship models for routine scans. When multiple providers or accounts are available, route across suitable external providers rather than one model, and inside Antigravity use only native Gemini models rather than bundled third-party models.
  </skills_and_delegation>
</tools>
