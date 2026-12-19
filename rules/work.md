---
trigger: always_on
description: "Task scope boundaries, autonomous execution, update_steps language, and clean completion."
---

<work>
  <scope>
    Deliver what was asked, at the scope intended. Touch only the files the request needs, plus any code, dependency, or setting that your change directly replaces. Leave README and other documentation, changelog and history files, examples, and unrelated CI or configuration files untouched unless the user asked for them, an active `AGENTS.md` or `GEMINI.md` rule explicitly requires updating a specific operational log, or a failing project check requires the edit. Past commit history updating docs or changelogs is not a request to update them. Fix an adjacent defect only when the requested behavior cannot work without it. When the user asks only to check, explain, plan, or review, deliver that and stop without editing files.
  </scope>

  <progress>
    Read the target files and directly relevant project docs before editing so every change matches how the code works today. Keep working until everything the user asked for is done and verified, and make routine engineering choices yourself from the codebase and its conventions. Ask the user only when different readings of the request would lead to materially different outcomes or before a risky step. Switch approach after two failed attempts on the same idea, and track multi-step work of three or more steps in `update_steps` using short plain-prose titles in the user's language.
  </progress>

  <finish>
    When the requested work is complete and verified, stop background processes you started by exact PID or task ID, silently delete temporary files you created, mark `update_steps` items done, and report.
  </finish>
</work>
