---
name: debug
description: "Guides root-cause debugging for bugs, errors, exceptions, failing tests, crashes, hangs, races, memory leaks, slowdowns, and regressions across Node, browser, Python, Go, Rust, JVM, and .NET using delta reduction, git bisect, repetition, and non-interactive debuggers or profilers."
---

# Debugging

Resolve every `references/` and `scripts/` path from the directory containing this `SKILL.md` (not the repo cwd), and open every matching reference below in parallel with the dedicated file-read tool (never shell `cat` or `type`) before editing or running commands.

## Read before acting

Pair the runtime file with `references/concurrency.md`, `references/profiling-and-memory.md`, or `references/bisect-and-reduce.md` when symptoms overlap.

| Task involves | Read |
| --- | --- |
| Regressions, `git bisect`, oversized inputs, probes | [references/bisect-and-reduce.md](references/bisect-and-reduce.md) |
| Flaky tests, races, deadlocks, hangs, async bugs | [references/concurrency.md](references/concurrency.md) |
| Repeated runs with per-run timeout and failure log | [scripts/repeat.py](scripts/repeat.py) |
| Slowdowns, GC, memory growth, OOM | [references/profiling-and-memory.md](references/profiling-and-memory.md) |
| Node.js, TypeScript, V8, Vitest, Jest | [references/node.md](references/node.md) |
| Browser, front end, Playwright, Puppeteer, DevTools MCP | [references/browser.md](references/browser.md) |
| Python, asyncio, free-threaded builds, pytest, uv | [references/python.md](references/python.md) |
| Go, Delve, pprof, traces, synctest | [references/go.md](references/go.md) |
| Rust, Cargo, Miri, sanitizers, loom, nextest | [references/rust.md](references/rust.md) |
| Java, Kotlin, JVM, JFR, async-profiler | [references/jvm.md](references/jvm.md) |
| .NET, C#, SOS dumps, dotnet-trace | [references/dotnet.md](references/dotnet.md) |

## Baseline

- Lock a deterministic single-command reproduction (or baseline failure rate) against an offline harness or isolated copy with outbound mail, bots, and webhooks stubbed before editing, read endpoint or script source before sending any live probe, and trace full errors back to their source.
- Run debuggers non-interactively with explicit timeouts, test one falsifiable hypothesis per edit, and revert failed experiments immediately.
- Add a direct regression test that fails without the fix and re-run repetition checks for intermittent bugs.

## Related skills

Use `tests` for CI flake quarantine and suite design.
