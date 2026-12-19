---
trigger: always_on
description: "Minimal root-cause implementation, current documentation checks, and real session verification."
---

<coding>
  <implementation>
    Keep changes minimal and consistent with the project's existing structure, naming, and shared UI or logic. Check current official documentation before coding against an unfamiliar library, API, or config format, skipping web lookups for small local edits that follow surrounding code. Inspect callers before changing shared code so adjacent behavior stays intact. Fix root causes for all valid inputs rather than mocking failures away, skipping tests, or hardcoding for specific cases, and leave out unrequested helpers, abstractions, or options. Write self-explanatory code with flat control flow, early returns, clear names, and explicit types, adding zero explanatory comments, prose docstrings or docblocks, file headers, section banners, `TODO` or `FIXME` notes, or commented-out code unless the user asks for comments, and stripping such leftover comments and `TODO` markers from code you edit or refactor (keep only shebangs, machine-parsed runtime directives, or generic type and linter annotations that native syntax cannot express). Validate untrusted input once at entry boundaries, and add or update tests only when asked or when the repository already tests that surface.
  </implementation>

  <checks>
    When you change runnable, buildable, typed, or visual UI code, run a real verification check in this session before reporting completion, such as the relevant test suite, typecheck, linter, build, or live rendered UI or endpoint check. Claim a check passed only when current-session output proved it, omit checks that were unnecessary once real verification ran, mention an unrun check in one plain sentence only when no real check could run at all, and report the exact conflict if a requirement or test contradicts the task.
  </checks>
</coding>
