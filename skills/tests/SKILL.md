---
name: tests
description: "Guides writing, adding, and running unit, integration, E2E, and regression tests across Jest, Vitest, Node test runner, Playwright, pytest, Go, cargo test, nextest, JUnit, and xUnit covering TDD, doubles, property, snapshot, coverage, and CI flakes. Use whenever adding, editing, or running tests or test configs."
---

# Automated testing

Resolve every `references/` and `scripts/` path from the directory containing this `SKILL.md` (not the repo cwd), and open the matching language runner file together with `references/techniques.md` in parallel with the dedicated file-read tool (not shell `cat` or `type`) before editing or running tests, adding `references/ci-and-flakiness.md` for CI or flake work.

## Read before acting

| Task involves | Read |
| --- | --- |
| CI jobs, sharding, reports, retries, flakes | [references/ci-and-flakiness.md](references/ci-and-flakiness.md) |
| Design, doubles, property, snapshot, coverage, mutation | [references/techniques.md](references/techniques.md) |
| Vitest, `node:test`, Jest, Playwright | [references/javascript.md](references/javascript.md) |
| pytest, Hypothesis, pytest-xdist, coverage | [references/python.md](references/python.md) |
| Go tests, `synctest`, fuzzing, benchmarks | [references/go.md](references/go.md) |
| `cargo test`, nextest, `insta`, `proptest` | [references/rust.md](references/rust.md) |
| JUnit 6, Gradle, Surefire, JaCoCo, PIT | [references/jvm.md](references/jvm.md) |
| xUnit v3, MSTest, MTP | [references/dotnet.md](references/dotnet.md) |

## Baseline

- Read manifest, test config, CI job, and two nearby tests first; check runner version and run touched tests.
- Test observable behavior at the lowest level; watch each new behavior or regression test fail first.
- Prefer real collaborators and fakes; inject clocks, seed randomness, skip fixed sleeps.
- Run touched tests and project checks; inspect snapshot diffs and strip newly added `.only` or skips.

## Related skills

Load `code` alongside `tests` whenever editing production source files, and use `debug` for flaky reproduction, bisection, and non-interactive debuggers.
