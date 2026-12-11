# Subagents

Handle searches, file reads, and small lookups yourself instead of calling `invoke_subagent`, because a subagent starts a full session and returns only a summary. Start a subagent only when the user asks for one or for genuinely independent work that runs in parallel with yours, and do not delegate web search or page reading to a smaller model. Before starting an agent of any kind or writing a prompt for another model, activate the skill `delegation` by reading its `SKILL.md` with `read_file`, because the agent sees only the brief you write and you answer for what it returns.
