---
name: plan
description: "Plans multi-stage migrations, cross-module architectures, and parallel multi-agent campaigns using vertical decomposition, Definition of Done, fresh-context verification, and bounded retries. Use for multi-stage migrations, large cross-cutting changes, or explicit planning requests."
---

# Plan

Resolve every `references/` and `scripts/` path from the directory containing this `SKILL.md` (not the repo cwd), and open every matching reference below in parallel with the dedicated file-read tool (never shell `cat` or `type`) before editing or running commands.

## Read before acting

| Task involves | Read |
| --- | --- |
| Stages, acceptance checks, JSON/log/ADR state, checkpoints | [references/decomposition-and-state.md](references/decomposition-and-state.md) |
| Parallelism, failure modes, roles, briefs | [references/multi-agent-roles.md](references/multi-agent-roles.md) |
| Fresh review, retry caps, milestones, blockers | [references/verification-and-control.md](references/verification-and-control.md) |
| Topology, guardrails, isolated checkouts, tiers | [references/orchestration.md](references/orchestration.md) |

## Baseline

- Choose the simplest topology; parallelize only disjoint write scopes with a coordinator and fresh verifier.
- Lock immutable pre-edit acceptance checks from real user flows before editing code.
- Use the environment's built-in checklist tool for single-session tracking; create scratch state files (`checklist.json`, `progress.md`, `decisions.md`) outside the repo only on multi-session or multi-agent campaigns and clean temporary files when done.
- Cap fix-verify loops at three rounds; land isolated checkout edits before deleting workspaces.

## Related skills

Use `git` for checkpoints/worktrees and `tests` for acceptance and differential tests.
