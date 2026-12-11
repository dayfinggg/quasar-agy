# Choosing the agent, the model, and the account

Hosts differ in what they offer. Antigravity provides `invoke_subagent` with built-in types (`research`, `self`, and any configured custom agents), model tiers (`inherit`, `flash_lite`, `flash`, `pro`), and workspace isolation (`inherit`, `share`, `branch`), and some hosts also expose cross-provider orchestrator tools that list available providers, models, and accounts.

## Learn what is there

- Read the declarations of the host's agent-spawning tools, and call the capabilities listing tool where the host provides one. Choose only from the agent types, models, providers, and accounts listed there.
- When the user names a model, a provider, an account, or a setting, use exactly that. When it is not available, say so, and do not switch to another one in silence.
- Use a specialized agent type defined for the job, such as `research` for read-only codebase exploration, before a general one such as `self`.

## Which model

- Choose by the cost of a mistake. Finding files, running tests, and reading logs suit a smaller and cheaper model tier such as `flash` or `flash_lite`, because a slip there is easy to see.
- Keep edits of code, judgment calls, and the plan on the strongest model at hand (`inherit` or `pro`).
- Do not give work of many steps to the cheapest model to save quota. It takes more turns and fails more often, so the task costs more in the end. Use a middle model at least for such work and for reviews.
- Do not hand web search or page reading to a smaller model, since a misread source is hard to notice later, and remember that `research` has no network access.
- For bulk work in many independent pieces, a strong lead with cheaper workers costs less for about the same result.
- Set the effort level for the task where the host exposes it. A simple lookup needs little, and a hard change needs the most.

## Review and second opinions

- Let another agent review important work in a fresh context, with the material and the criteria and without your reasoning.
- Where the host offers a model of another family or vendor, prefer it for the review. A model tends to favor text that it wrote itself.
- A reviewer needs tools that only read, such as `research` or a custom read-only agent.

## When a cheaper attempt fails

- Start the stronger model fresh, with a short account of the task and of what failed. A long failed attempt handed over whole makes the stronger model slower and worse than a clean start.

## Tools, rights, and places

- Give an agent the fewest tools and rights the task needs. An agent that explores gets no right to write.
- Give an agent that writes its own isolated workspace (`Workspace: "share"` or `"branch"`, or a separate worktree) when others write at the same time.
- Leave actions that cannot be undone, and actions that reach outside, to yourself and to the user's confirmation.

## Several providers or accounts

- Spread work that runs in parallel over the accounts and providers the user has made available, so one limit does not stop everything.
- Send a follow-up to the same agent that did the work via `send_message`, since it still holds its context. A new agent starts from nothing.
- Keep data the user would not share with a provider out of a brief for that provider.
